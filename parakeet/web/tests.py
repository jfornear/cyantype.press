from unittest.mock import patch, MagicMock

from django.contrib.auth.models import User
from django.test import TestCase, RequestFactory, override_settings

from web.models import Profile, StripeEvent
from web import views


def _make_event(event_id, event_type, customer_id='cus_test123'):
    """Build a stripe-event-shaped object."""
    obj = MagicMock()
    obj.id = event_id
    obj.type = event_type
    obj.data.object = {
        'id': 'cs_test_session',
        'customer': customer_id,
        'customer_details': {'email': 'buyer@example.com'},
    }
    return obj


@override_settings(IS_PRODUCTION=False)
class StripeWebhookTests(TestCase):
    """Critical-path coverage for the post-payment flow.

    These tests stub Stripe (we never want to hit the real API in CI) and
    assert: idempotency, is_pro flips correctly, GitHub invite is queued, and
    unknown-user events return 200 so Stripe doesn't retry forever."""

    def setUp(self):
        self.factory = RequestFactory()
        self.user = User.objects.create_user(
            username='buyer',
            email='buyer@example.com',
            password='unused',
        )
        # Profile is created by post_save signal but force a customer id for retrieval
        self.user.profile.stripe_customer = 'cus_test123'
        self.user.profile.save()

    def _post_webhook(self, event):
        request = self.factory.post(
            '/api/stripe-webhook/',
            data=b'',
            content_type='application/json',
            HTTP_STRIPE_SIGNATURE='unused',
        )
        with patch('stripe.Webhook.construct_event', return_value=event), \
             patch('stripe.Customer.retrieve', return_value={'email': 'buyer@example.com'}):
            return views.stripe_webhook_view(request)

    @patch('web.views.send_pro_welcome_email')
    @patch('web.views.send_github_invite')
    def test_subscription_created_flips_is_pro_and_queues_invite(self, mock_invite, mock_welcome):
        event = _make_event('evt_1', 'customer.subscription.created')
        response = self._post_webhook(event)

        self.assertEqual(response.status_code, 200)
        self.user.profile.refresh_from_db()
        self.assertTrue(self.user.profile.is_pro)
        mock_invite.delay.assert_called_once_with(email='buyer@example.com')
        mock_welcome.delay.assert_called_once_with(email='buyer@example.com')
        self.assertTrue(StripeEvent.objects.filter(event_id='evt_1').exists())

    @patch('web.views.send_pro_welcome_email')
    @patch('web.views.send_github_invite')
    def test_duplicate_event_is_idempotent(self, mock_invite, mock_welcome):
        event = _make_event('evt_2', 'customer.subscription.created')
        self._post_webhook(event)
        self._post_webhook(event)  # replay

        self.assertEqual(mock_invite.delay.call_count, 1)
        self.assertEqual(mock_welcome.delay.call_count, 1)
        self.assertEqual(StripeEvent.objects.filter(event_id='evt_2').count(), 1)

    @patch('web.views.send_pro_welcome_email')
    @patch('web.views.send_github_invite')
    def test_subscription_created_for_unknown_user_returns_200(self, mock_invite, mock_welcome):
        """Unknown emails must return 200 — returning 400 makes Stripe retry forever."""
        event = _make_event('evt_3', 'customer.subscription.created')
        with patch('stripe.Customer.retrieve', return_value={'email': 'stranger@example.com'}):
            request = self.factory.post(
                '/api/stripe-webhook/',
                data=b'',
                content_type='application/json',
                HTTP_STRIPE_SIGNATURE='unused',
            )
            with patch('stripe.Webhook.construct_event', return_value=event):
                response = views.stripe_webhook_view(request)

        self.assertEqual(response.status_code, 200)
        mock_invite.delay.assert_not_called()
        mock_welcome.delay.assert_not_called()

    def test_subscription_deleted_flips_is_pro_back(self):
        self.user.profile.is_pro = True
        self.user.profile.save()

        event = _make_event('evt_4', 'customer.subscription.deleted')
        response = self._post_webhook(event)

        self.assertEqual(response.status_code, 200)
        self.user.profile.refresh_from_db()
        self.assertFalse(self.user.profile.is_pro)


class ResendInviteTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='buyer',
            email='buyer@example.com',
            password='pw',
        )

    @patch('web.views.send_github_invite')
    def test_non_pro_user_is_forbidden(self, mock_invite):
        self.client.force_login(self.user)
        response = self.client.post('/api/resend-github-invite/')
        self.assertEqual(response.status_code, 403)
        mock_invite.delay.assert_not_called()

    @patch('web.views.send_github_invite')
    def test_pro_user_queues_invite(self, mock_invite):
        self.user.profile.is_pro = True
        self.user.profile.save()
        self.client.force_login(self.user)

        response = self.client.post('/api/resend-github-invite/')
        self.assertEqual(response.status_code, 200)
        mock_invite.delay.assert_called_once_with(email='buyer@example.com')

    def test_anonymous_is_unauthorized(self):
        response = self.client.post('/api/resend-github-invite/')
        self.assertIn(response.status_code, (401, 403))


class DiscordInviteTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='buyer',
            email='buyer@example.com',
            password='pw',
        )

    def test_non_pro_user_is_forbidden(self):
        self.client.force_login(self.user)
        response = self.client.get('/api/discord-invite/')
        self.assertEqual(response.status_code, 403)

    @override_settings(DISCORD_INVITE_URL='https://discord.gg/test123')
    def test_pro_user_gets_url(self):
        self.user.profile.is_pro = True
        self.user.profile.save()
        self.client.force_login(self.user)

        response = self.client.get('/api/discord-invite/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['url'], 'https://discord.gg/test123')

    @override_settings(DISCORD_INVITE_URL='')
    def test_pro_user_gets_null_when_unconfigured(self):
        self.user.profile.is_pro = True
        self.user.profile.save()
        self.client.force_login(self.user)

        response = self.client.get('/api/discord-invite/')
        self.assertEqual(response.status_code, 200)
        body = response.json()
        self.assertIsNone(body.get('url'))
        self.assertIn('not configured', body.get('message', ''))

    def test_anonymous_is_unauthorized(self):
        response = self.client.get('/api/discord-invite/')
        self.assertIn(response.status_code, (401, 403))


class EmailSubscribeHoneypotTests(TestCase):
    def test_honeypot_filled_returns_success_without_creating_record(self):
        from web.models import MailingList
        before = MailingList.objects.count()
        response = self.client.post(
            '/api/email-subscribe/',
            data={'email': 'bot@example.com', 'website': 'http://spam.com'},
            content_type='application/json',
        )
        self.assertEqual(response.status_code, 201)  # silent acceptance
        self.assertEqual(MailingList.objects.count(), before)  # but no row written
