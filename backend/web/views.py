import os
import random
import string
import urllib.parse
import urllib.request

from django.shortcuts import render
from django.http import Http404, HttpResponse
from django.conf import settings
from django.contrib.auth.models import User
from django.views import View
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_GET
# from django.contrib.sites.models import Site
from django.db import IntegrityError

from rest_framework.response import Response
from rest_framework import status, generics
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated

from allauth.socialaccount.models import SocialAccount
from allauth.socialaccount.providers.github.views import GitHubOAuth2Adapter
from allauth.socialaccount.providers.discord.views import DiscordOAuth2Adapter
from allauth.socialaccount.providers.oauth2.client import OAuth2Client
from dj_rest_auth.registration.views import SocialLoginView, SocialConnectView

from .serializers import UserSelfSerializer, UserProfileSelfSerializer, MailingListSerializer
from .models import MailingList, StripeEvent

from web.tasks import (
    send_github_invite,
    remove_github_member,
    send_pro_welcome_email,
    send_subscription_confirm_email,
)

from dotenv import dotenv_values
config = dotenv_values(".env")

import stripe

IS_PRODUCTION = os.environ.get("IS_PRODUCTION", False)

if IS_PRODUCTION:
    stripe_live_mode = os.environ.get("STRIPE_LIVE_MODE", False)
    if stripe_live_mode == 'True':
        stripe.api_key = os.environ.get("STRIPE_LIVE_SECRET_KEY", False)
        print('Stripe live mode is True!')
    else:
        stripe.api_key = os.environ.get("STRIPE_TEST_SECRET_KEY", False)
        print('Stripe live mode is False!')
else:
    stripe_live_mode = config['STRIPE_LIVE_MODE']
    if stripe_live_mode == 'True':
        stripe.api_key = config['STRIPE_LIVE_SECRET_KEY']
        print('Stripe live mode is True!')
    else:
        stripe.api_key = config['STRIPE_TEST_SECRET_KEY']
        print('Stripe live mode is False!')

print('IS_PRODUCTION: %s' % IS_PRODUCTION)
print('stripe_live_mode: %s' % stripe_live_mode)


import json
import logging
logging.basicConfig(filename='example.log',level=logging.DEBUG)

# Build paths inside the project like this: os.path.join(BASE_DIR, ...)
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def next_slug():
    next_slug = ''.join(random.choices(string.ascii_letters + string.digits, k=11))
    return next_slug


def random_digits():
    return "%0.12d" % random.randint(0, 999999999999)


# URL: cyantype.press/manifest.json
@require_GET
def manifest_json(request):
    file = open(os.path.join(BASE_DIR, 'manifest.json'), 'r')
    content = file.read()
    file.close()
    return HttpResponse(content, content_type="text/plain")


# URL: cyantype.press/meta.json
@require_GET
def meta_json(request):
    file = open(os.path.join(BASE_DIR, 'meta.json'), 'r')
    content = file.read()
    file.close()
    return HttpResponse(content, content_type="text/plain")


# URL: cyantype.press/robots.txt
@require_GET
def robots_txt(request):
    file = open(os.path.join(BASE_DIR, 'robots.txt'), 'r')
    content = file.read()
    file.close()
    return HttpResponse(content, content_type="text/plain")


# URL: cyantype.press/service-worker.js
@require_GET
def service_worker(request):
    file = open(os.path.join(BASE_DIR, 'service-worker.js'), 'r')
    content = file.read()
    file.close()
    return HttpResponse(content, content_type="text/javascript")


# URL: cyantype.press/sitemap.xml
@require_GET
def sitemap_xml(request):
    file = open(os.path.join(BASE_DIR, 'sitemap.xml'), 'r')
    content = file.read()
    file.close()
    return HttpResponse(content, content_type="text/plain")

#
# # URL: cyantype.press/.well-known/apple-developer-merchantid-domain-association
# @require_GET
# def apple_domain_association(request):
#     file = open(os.path.join(BASE_DIR, 'apple-developer-merchantid-domain-association'), 'r')
#     content = file.read()
#     file.close()
#     return HttpResponse(content, content_type="text/plain")
#

# URL: cyantype.press
class App(View):
    title = "Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press',
            'props': [],
        }

        return render(request, self.template, context)

# URL: learndjangreact.com/login
class AppLogin(View):
    title = "Login • Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/login',
            'props': [],
        }

        return render(request, self.template, context)


# URL: learndjangreact.com/logout
class AppLogout(View):
    title = "Logout • Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/logout',
            'props': [],
        }

        return render(request, self.template, context)


# URL: learndjangreact.com/join
class AppJoin(View):
    title = "Get Started • Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/join',
            'props': [],
        }

        return render(request, self.template, context)


# URL: cyantype.press/success
class AppSuccess(View):
    title = "Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press',
            'props': [],
        }

        return render(request, self.template, context)


# URL: cyantype.press/cookies
class AppCookies(View):
    title = "Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/cookies',
            'props': [],
        }

        return render(request, self.template, context)


# URL: cyantype.press/privacy
class AppPrivacy(View):
    title = "Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/privacy',
            'props': [],
        }

        return render(request, self.template, context)


# URL: cyantype.press/terms
class AppTerms(View):
    title = "Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/terms',
            'props': [],
        }

        return render(request, self.template, context)


# URL: cyantype.press/refund-policy
class AppRefundPolicy(View):
    title = "Refund Policy • Cyantype"
    template = 'index.html'
    description = "Refund policy for Cyantype. The $99/year annual subscription is non-refundable; cancel anytime to stop future renewals."

    def get(self, request, *args, **kwargs):
        context = {
            'page_title': self.title,
            'page_description': self.description,
            'page_url': 'https://cyantype.press/refund-policy',
            'props': [],
        }
        return render(request, self.template, context)


# URL: cyantype.press/pricing
class AppPricing(View):
    title = "Pricing • Cyantype"
    template = 'index.html'
    description = "$99/year for the full Cyantype course: private GitHub repo, Discord community, and lifetime updates while subscribed."

    def get(self, request, *args, **kwargs):
        context = {
            'page_title': self.title,
            'page_description': self.description,
            'page_url': 'https://cyantype.press/pricing',
            'props': [],
        }
        return render(request, self.template, context)


# URL: cyantype.press/forgot-password
class AppForgotPassword(View):
    title = "Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/forgot-password',
            'props': [],
        }

        return render(request, self.template, context)


# URL: cyantype.press/password-reset
class AppResetPassword(View):
    title = "Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/password-reset',
            'props': [],
        }

        return render(request, self.template, context)


# URL: cyantype.press/complete-profile
class AppCompleteProfile(View):
    title = "Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/complete-profile',
            'props': [],
        }

        return render(request, self.template, context)


# URL: cyantype.press/tutorial
class AppTutorial(View):
    title = "Tutorial: Build something new with Django and React"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/tutorial',
            'props': [],
        }

        return render(request, self.template, context)


# URL: cyantype.press/docs
class AppDocs(View):
    title = "Docs • Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/docs',
            'props': [],
        }

        return render(request, self.template, context)


# URL: cyantype.press/jobs
class AppJobs(View):
    title = "Jobs • Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/jobs',
            'props': [],
        }

        return render(request, self.template, context)


# URL: cyantype.press/account
class AppAccount(View):
    title = "Account • Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/account',
            'props': [],
        }

        return render(request, self.template, context)


# URL: cyantype.press/blog
class AppBlog(View):
    title = "Blog • Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/blog',
            'props': [],
        }

        return render(request, self.template, context)


# URL: cyantype.press/confirm
class AppConfirmEmailSubscribe(View):
    title = "Confirm Email • Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/confirm',
            'props': [],
        }

        return render(request, self.template, context)


# URL: cyantype.press/accounts/github/login/callback/
class AuthGithub(View):
    title = "Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/accounts/github/login/callback/',
            'props': [],
        }

        return render(request, self.template, context)


# URL: cyantype.press/accounts/discord/login/callback/
class AuthDiscord(View):
    title = "Cyantype"
    template = 'index.html'

    def get(self, request, *args, **kwargs):

        context = {
            'page_title': self.title,
            'page_url': 'https://cyantype.press/accounts/discord/login/callback/',
            'props': [],
        }

        return render(request, self.template, context)


# URL: cyantype.press/api/users/self/
class APIUsersSelf(generics.RetrieveAPIView, generics.UpdateAPIView):
    """
    Get authenticated User's data.
    """
    queryset = ''
    def get(self, request, format=None):
        permission_classes = (IsAuthenticated,)
        user_queryset = request.user
        user_serializer = UserSelfSerializer(user_queryset, many=False)
        user_data = user_serializer.data
        user_profile_queryset = request.user.profile
        user_profile_serializer = UserProfileSelfSerializer(user_profile_queryset, many=False)
        user_profile_data = user_profile_serializer.data
        user_data['profile'] = user_profile_data
        data = user_data
        return Response(data, status=status.HTTP_200_OK)


# URL: cyantype.press/api/edit-profile/
class APIEditProfile(generics.ListCreateAPIView):
    """
    Edit User's Profile.
    """
    http_method_names = ['GET', 'PATCH']
    queryset = ''
    def patch(self, request):
        permission_classes = (IsAuthenticated,)

        profile_object = request.user.profile
        profile_user_object = request.user

        if profile_user_object:
            serializer = UserProfileSelfSerializer(profile_user_object, data=request.data, context={'request': request}, partial=True)
            if serializer.is_valid():
                #print(request.data)
                serializer.save()
                if 'avatar' in request.data:
                    #print(request.data['avatar'])
                    avatar_image_url = urllib.request.urlretrieve(request.data['avatar'])
                    avatar_image_path = 'avatar-' + str(profile_object.id) + '-' + next_slug() + '.jpg'
                    #print(avatar_image_path)
                    profile_object.avatar.save(avatar_image_path, open(avatar_image_url[0], 'rb'))
                    profile_object.has_avatar = True
                    profile_object.save()
                    # for Post by User, save new avatar and clear cache
                    # post_objects = Post.objects.filter(user_id=profile_object.id)
                    # for post in post_objects:
                    #     post.avatar = 'https://d1y53h0rs2bp6k.cloudfront.net/media/avatars/' + avatar_image_path
                    #     post.save()
                        #cache.delete("p_%s" % (post.slug))
                return Response(serializer.data, status=status.HTTP_201_CREATED)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        return Response({'detail': 'unauthorized'}, status=status.HTTP_401_UNAUTHORIZED)


class GithubLogin(SocialLoginView):
    # current_site = Site.objects.get_current()
    # if current_site:
    #     if current_site.domain == 'localhost:8000' or current_site.domain == '127.0.0.1:8000':
    #         current_site_domain = 'http://' + current_site.domain
    #     else:
    #         current_site_domain = 'https://' + current_site.domain
    #     # print(current_site_domain)
    # else:
    if not IS_PRODUCTION:
        current_site_domain = 'https://2e9db7289376.ngrok.io'
    else:
        current_site_domain = 'https://cyantype.press'
    adapter_class = GitHubOAuth2Adapter
    callback_url = current_site_domain + '/accounts/github/login/callback/' # CALLBACK_URL_YOU_SET_ON_GITHUB
    client_class = OAuth2Client


class GithubConnect(SocialConnectView):
    # current_site = Site.objects.get_current()
    # if current_site:
    #     if current_site.domain == 'localhost:8000' or current_site.domain == '127.0.0.1:8000':
    #         current_site_domain = 'http://' + current_site.domain
    #     else:
    #         current_site_domain = 'https://' + current_site.domain
    #     # print(current_site_domain)
    # else:
    current_site_domain = 'https://cyantype.press'
    adapter_class = GitHubOAuth2Adapter
    callback_url = current_site_domain + '/accounts/github/login/callback/' # CALLBACK_URL_YOU_SET_ON_GITHUB
    client_class = OAuth2Client


class DiscordConnect(SocialConnectView):
    # current_site = Site.objects.get_current()
    # if current_site:
    #     if current_site.domain == 'localhost:8000' or current_site.domain == '127.0.0.1:8000':
    #         current_site_domain = 'http://' + current_site.domain
    #     else:
    #         current_site_domain = 'https://' + current_site.domain
    #     # print(current_site_domain)
    # else:
    current_site_domain = 'https://cyantype.press'
    adapter_class = DiscordOAuth2Adapter
    callback_url = current_site_domain + '/accounts/discord/login/callback/' # CALLBACK_URL_YOU_SET_ON_GITHUB
    client_class = OAuth2Client


# class GoogleLogin(SocialLoginView): # if you want to use Authorization Code Grant, use this
#     current_site = Site.objects.get_current()
#     if current_site:
#         if current_site.domain == 'localhost:8000' or current_site.domain == '127.0.0.1:8000':
#             current_site_domain = 'http://' + current_site.domain
#         else:
#             current_site_domain = 'https://' + current_site.domain
#         # print(current_site_domain)
#     else:
#         current_site_domain = 'https://cyantype.press'
#     adapter_class = GoogleOAuth2Adapter
#     callback_url = current_site_domain + '/accounts/google/login/callback/' # CALLBACK_URL_YOU_SET_ON_GOOGLE
#     client_class = OAuth2Client


# class GoogleLogin(SocialLoginView): # if you want to use Implicit Grant, use this
#     adapter_class = GoogleOAuth2Adapter

# URL: cyantype.press/api/email-subscribe/
class APIEmailSubscribe(generics.ListCreateAPIView):
    """
    Subscribe to email newsletter
    """
    queryset = ''
    def post(self, request):
        # Honeypot: a real user never fills this. Bots filling every field will.
        # Pretend success so they don't learn the field is the trap.
        if request.data.get('website'):
            return Response({'subscribed': True}, status=status.HTTP_201_CREATED)
        try:
            serializer = MailingListSerializer(data=request.data, context={'request': request})
            if serializer.is_valid():
                code = random_digits()
                instance = serializer.save(confirmation_code=code, confirmed=False, unsubscribed=False)
                send_subscription_confirm_email.delay(email=instance.email, confirmation_code=code)
                return Response(serializer.data, status=status.HTTP_201_CREATED)
        except IntegrityError as e:
            return Response({'error': {'message': 'Duplicate key value violates unique constraint'}}, status=status.HTTP_400_BAD_REQUEST)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# URL: cyantype.press/api/confirm-email-subscribe/
class APIConfirmEmailSubscribe(APIView):
    """
    Confirm email newsletter subscriber
    """
    http_method_names = ['post']

    def post(self, request):
        email = (request.data.get('email') or '').strip()
        code = (request.data.get('confirmation_code') or '').strip()
        if not email or not code:
            return Response(
                {'error': 'Missing email or confirmation_code.'},
                status=status.HTTP_400_BAD_REQUEST,
            )
        try:
            subscriber = MailingList.objects.get(email=email)
        except MailingList.DoesNotExist:
            return Response(
                {'error': 'Subscription not found.'},
                status=status.HTTP_404_NOT_FOUND,
            )
        if subscriber.confirmation_code != code:
            return Response(
                {'error': 'Invalid confirmation code.'},
                status=status.HTTP_400_BAD_REQUEST,
            )
        subscriber.confirmed = True
        subscriber.save(update_fields=['confirmed'])
        return Response(
            {'confirmed': True, 'email': subscriber.email},
            status=status.HTTP_200_OK,
        )


# URL: cyantype.press/api/checkout-session/<session_id>
# Fetch the Checkout Session to display the JSON result on the success page
class APICheckoutSession(APIView):
    http_method_names = ['GET']
    def get(self, request, session_id, *args, **kwargs):
        id = session_id
        checkout_session = stripe.checkout.Session.retrieve(id)

        return Response(checkout_session, status=status.HTTP_200_OK)


# URL: cyantype.press/api/checkout-subscription/<session_id>
# Fetch the Subscription to display the JSON result on the AccountModal
class APICheckoutSubscription(APIView):
    http_method_names = ['GET']
    def get(self, request, session_id, *args, **kwargs):
        #id = request.args.get('sessionId')
        id = session_id
        checkout_session = stripe.checkout.Session.retrieve(id)
        subscription_id = checkout_session["subscription"]
        checkout_subscription = stripe.Subscription.retrieve(subscription_id)

        return Response(checkout_subscription, status=status.HTTP_200_OK)


# URL: cyantype.press/api/create-checkout-session/
class APICreateCheckoutSession(APIView):
    """
    Create Stripe Checkout Session
    See https://stripe.com/docs/api/checkout/sessions/create
    for additional parameters to pass.
    CHECKOUT_SESSION_ID} is a string literal; do not change it!
    the actual Session ID is returned in the query parameter when your customer
    is redirected to the success page.
    """
    http_method_names = ['POST']
    def post(self, request):
        try:
            domain_url = ''
            if IS_PRODUCTION:
                domain_url = 'https://cyantype.press'
            else:
                domain_url = 'http://localhost:8000'

            if request.user.profile.stripe_customer:
                checkout_session = stripe.checkout.Session.create(
                    customer=request.user.profile.stripe_customer if request.user.is_authenticated else None,
                    #customer_email=request.user.email if request.user.is_authenticated else None,
                    client_reference_id=request.user.id if request.user.is_authenticated else None,
                    success_url=domain_url +
                    "/success?session_id={CHECKOUT_SESSION_ID}",
                    cancel_url=domain_url + "/pricing",
                    payment_method_types=["card"],
                    mode="subscription",
                    line_items=[
                        {
                            "price": request.data['priceId'],
                            "quantity": 1
                        }
                    ],
                )
            else:
                checkout_session = stripe.checkout.Session.create(
                    customer_email=request.user.email if request.user.is_authenticated else None,
                    client_reference_id=request.user.id if request.user.is_authenticated else None,
                    success_url=domain_url +
                    "/success?session_id={CHECKOUT_SESSION_ID}",
                    cancel_url=domain_url + "/pricing",
                    payment_method_types=["card"],
                    mode="subscription",
                    line_items=[
                        {
                            "price": request.data['priceId'],
                            "quantity": 1
                        }
                    ],
                )
            return Response({'sessionId': checkout_session['id']}, status=status.HTTP_201_CREATED)
        except Exception as e:
            return Response({'error': {'message': str(e)}}, status=status.HTTP_400_BAD_REQUEST)


# URL: cyantype.press/api/stripe-webhook/
@csrf_exempt
def stripe_webhook_view(request):
    payload = request.body
    sig_header = request.META['HTTP_STRIPE_SIGNATURE']
    event = None

    print('stripe_webhook_view!')
    print('IS_PRODUCTION: %s' % IS_PRODUCTION)

    if IS_PRODUCTION:
        endpoint_secret = os.environ.get("STRIPE_WEBHOOK_SECRET_DEVELOPMENT", False)
    else:
        stripe_live_mode = config['STRIPE_LIVE_MODE']
        if stripe_live_mode == 'True':
            endpoint_secret = config['STRIPE_WEBHOOK_SECRET_PRODUCTION']
        else:
            endpoint_secret = config['STRIPE_WEBHOOK_SECRET_DEVELOPMENT']

    try:
        event = stripe.Webhook.construct_event(
            payload, sig_header, endpoint_secret
        )
    except ValueError as e:
        # Invalid payload
        # print(e)
        return HttpResponse(status=400)
    except stripe.error.SignatureVerificationError as e:
        # print(e)
        # Invalid signature
        return HttpResponse(status=400)

    _, created = StripeEvent.objects.get_or_create(
        event_id=event.id,
        defaults={'event_type': event.type},
    )
    if not created:
        print('Stripe event %s already processed; skipping.' % event.id)
        return HttpResponse(status=200)

    # Handle the event
    if event.type == 'payment_intent.succeeded':
        payment_intent = event.data.object # contains a stripe.PaymentIntent
        print('PaymentIntent was successful!')
    elif event.type == 'payment_method.attached':
        payment_method = event.data.object # contains a stripe.PaymentMethod
        print('PaymentMethod was attached to a Customer!')
    elif event.type == 'checkout.session.completed':
        customer_email = event.data.object["customer_details"]["email"]
        try:
            user = User.objects.get(email=customer_email)
            profile = user.profile
            profile.stripe_session_id = event.data.object["id"]
            profile.stripe_customer = event.data.object["customer"]
            profile.save()
            print('Payment succeeded for %s!' % customer_email)
        except User.DoesNotExist:
            print('Checkout completed for unknown user: %s' % customer_email)
            return HttpResponse(status=200)
    elif event.type == 'customer.created':
        # TODO - send an email to the customer
        print('Customer created!')
    elif event.type == 'customer.subscription.created':
        customer_id = event.data.object["customer"]
        customer = stripe.Customer.retrieve(customer_id)
        customer_email = customer["email"]
        try:
            user = User.objects.get(email=customer_email)
        except User.DoesNotExist:
            print('Subscription created for unknown user: %s' % customer_email)
            return HttpResponse(status=200)

        profile = user.profile
        profile.is_pro = True

        github_account = SocialAccount.objects.filter(user=user, provider='github').first()
        if github_account and github_account.extra_data.get('login'):
            profile.github_username = github_account.extra_data['login']

        profile.save()
        send_github_invite.delay(email=str(user.email))
        send_pro_welcome_email.delay(email=str(user.email))
        print('Subscription created for %s!' % customer_email)
    elif event.type == 'customer.subscription.deleted':
        customer_id = event.data.object["customer"]
        try:
            customer_exists = User.objects.filter(profile__stripe_customer=customer_id)
            if customer_exists:
                print('Subscription deleted!')
                customer = stripe.Customer.retrieve(customer_id)
                customer_email = customer["email"]
                user = User.objects.get(email=customer_email)
                profile = user.profile
                if profile:
                    profile.is_pro = False
                    profile.save()
                    # cache.delete("%s" % (user.username))
            else:
                print('Customer does not exist!')
        except Exception as e:
             return HttpResponse(status=400)
        # TODO - send an email to the customer
        #print('Subscription deleted!')
    elif event.type == 'customer.deleted':
        customer_email = event.data.object["email"]
        try:
            user = User.objects.get(email=customer_email)
            profile = user.profile
            if profile:
                profile.stripe_customer = ''
                profile.stripe_session_id = ''
                profile.is_pro = False
                profile.save()
                # cache.delete("%s" % (user.username))
            remove_github_member.delay(username=str(user.profile.github_username))
        except Exception as e:
             return HttpResponse(status=400)
        # TODO - send an email to the customer
        print('Subscription deleted!')
    else:
        print('Unhandled event type {}'.format(event.type))

    return HttpResponse(status=200)


# URL: cyantype.press/api/deactivate-subscription/<session_id>
class APIDeactivateSubscription(APIView):
    http_method_names = ['GET']
    def get(self, request, session_id, *args, **kwargs):
        id = session_id
        checkout_session = stripe.checkout.Session.retrieve(id)
        # delete Subscription
        subscription_id = checkout_session["subscription"]
        #subscription = stripe.Subscription.retrieve(subscription_id)
        stripe.Subscription.delete(subscription_id)

        client_reference_id = int(checkout_session.client_reference_id)
        try:
            profile = Profile.objects.get(user_id=client_reference_id)
            if profile and not profile.is_pro:
                profile.is_pro = False
                profile.save()
                user = User.objects.get(id=client_reference_id)
                # cache.delete("%s" % (user.username))
        except Exception as e:
             print(e)

        return Response(checkout_session, status=status.HTTP_200_OK)


# URL: cyantype.press/api/stripe-customer-portal/<session_id>
class APIStripeCustomerPortalView(APIView):
    """
    Open a Stripe billing portal session. Pass ?flow=cancel to deep-link
    straight into the cancellation flow.
    """
    http_method_names = ['GET']
    def get(self, request, session_id, *args, **kwargs):
        try:
            checkout_session = stripe.checkout.Session.retrieve(session_id)

            domain_url = ''
            if IS_PRODUCTION:
                domain_url = ('https://cyantype.press/account')
            else:
                domain_url = ('http://localhost:8000/account')

            kwargs = {
                'customer': checkout_session.customer,
                'return_url': domain_url,
            }
            if request.GET.get('flow') == 'cancel' and checkout_session.subscription:
                kwargs['flow_data'] = {
                    'type': 'subscription_cancel',
                    'subscription_cancel': {
                        'subscription': checkout_session.subscription,
                    },
                }

            session = stripe.billing_portal.Session.create(**kwargs)
            return Response({'url': session.url}, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({'error': {'message': str(e)}}, status=status.HTTP_400_BAD_REQUEST)


# URL: cyantype.press/api/discord-invite/
class APIDiscordInvite(APIView):
    """Return the private Discord invite URL for a logged-in pro user."""
    permission_classes = (IsAuthenticated,)
    http_method_names = ['get']

    def get(self, request):
        if not getattr(request.user.profile, 'is_pro', False):
            return Response(
                {'error': {'message': 'A pro subscription is required.'}},
                status=status.HTTP_403_FORBIDDEN,
            )
        url = getattr(settings, 'DISCORD_INVITE_URL', '') or ''
        if not url:
            return Response(
                {'url': None, 'message': 'Discord invite is not configured. Email jesse@cyantype.press.'},
                status=status.HTTP_200_OK,
            )
        return Response({'url': url}, status=status.HTTP_200_OK)


# URL: cyantype.press/api/resend-github-invite/
class APIResendGithubInvite(APIView):
    """Re-queue a GitHub org invite for the logged-in pro user."""
    permission_classes = (IsAuthenticated,)
    http_method_names = ['post']

    def post(self, request):
        user = request.user
        if not getattr(user.profile, 'is_pro', False):
            return Response(
                {'error': {'message': 'A pro subscription is required to receive a GitHub invite.'}},
                status=status.HTTP_403_FORBIDDEN,
            )
        send_github_invite.delay(email=str(user.email))
        return Response({'sent': True}, status=status.HTTP_200_OK)
