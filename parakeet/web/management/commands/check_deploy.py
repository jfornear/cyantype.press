"""Pre-deploy smoke check.

Run before pushing to prod. Catches the obvious mistakes that would otherwise
be discovered by a paying customer: missing env vars, wrong Stripe price IDs,
malformed Discord URL.
"""
import os

from django.conf import settings
from django.core.management.base import BaseCommand


REQUIRED_KEYS = [
    'SECRET_KEY',
    'SENDGRID_API_KEY',
    'GITHUB_TOKEN',
    'STRIPE_LIVE_SECRET_KEY',
    'STRIPE_TEST_SECRET_KEY',
]

OPTIONAL_KEYS = [
    'DISCORD_INVITE_URL',
    'DISCORD_CLIENT_ID',
    'DISCORD_CLIENT_SECRET',
]

ANNUAL_LIVE_PRICE_ID = 'price_1Lap53B4XDVrmjF4exSJgCLV'
ANNUAL_TEST_PRICE_ID = 'price_1LapBwB4XDVrmjF467qGk1z3'


class Command(BaseCommand):
    help = "Verify env + Stripe configuration before deploying to production."

    def add_arguments(self, parser):
        parser.add_argument('--skip-stripe', action='store_true',
                            help="Don't hit the Stripe API (offline check).")

    def handle(self, *args, **options):
        ok = True

        for key in REQUIRED_KEYS:
            value = getattr(settings, key, None)
            if not value:
                self.stderr.write(self.style.ERROR(f"MISSING required setting: {key}"))
                ok = False
            else:
                self.stdout.write(f"OK    {key}")

        for key in OPTIONAL_KEYS:
            value = getattr(settings, key, None)
            if value:
                self.stdout.write(f"OK    {key}")
            else:
                self.stdout.write(self.style.WARNING(f"empty {key} (optional)"))

        # Discord URL sanity check
        discord_url = getattr(settings, 'DISCORD_INVITE_URL', '') or ''
        if discord_url and not discord_url.startswith(('https://discord.gg/', 'https://discord.com/invite/')):
            self.stderr.write(self.style.ERROR(
                f"DISCORD_INVITE_URL doesn't look right: {discord_url}"
            ))
            ok = False

        # Stripe sanity: confirm both annual price IDs resolve and are recurring annual.
        if not options['skip_stripe']:
            try:
                import stripe
                live_mode = os.environ.get('STRIPE_LIVE_MODE', 'False') == 'True'
                stripe.api_key = (
                    settings.STRIPE_LIVE_SECRET_KEY if live_mode else settings.STRIPE_TEST_SECRET_KEY
                )
                price_id = ANNUAL_LIVE_PRICE_ID if live_mode else ANNUAL_TEST_PRICE_ID
                price = stripe.Price.retrieve(price_id)
                if price.get('unit_amount') != 9900:
                    self.stderr.write(self.style.ERROR(
                        f"Stripe price {price_id} is {price.get('unit_amount')} cents, expected 9900"
                    ))
                    ok = False
                if price.get('currency') != 'usd':
                    self.stderr.write(self.style.ERROR(
                        f"Stripe price currency is {price.get('currency')}, expected usd"
                    ))
                    ok = False
                recurring = price.get('recurring') or {}
                if recurring.get('interval') != 'year':
                    self.stderr.write(self.style.ERROR(
                        f"Stripe price interval is {recurring.get('interval')}, expected year"
                    ))
                    ok = False
                if not recurring.get('interval'):
                    self.stderr.write(self.style.ERROR(
                        f"Stripe price {price_id} is one-time, but checkout uses mode='subscription'. Mismatch."
                    ))
                    ok = False
                self.stdout.write(self.style.SUCCESS(f"Stripe price {price_id}: ${price.unit_amount/100:.2f}/{recurring.get('interval')}"))
            except Exception as e:
                self.stderr.write(self.style.ERROR(f"Stripe check failed: {e}"))
                ok = False

        if ok:
            self.stdout.write(self.style.SUCCESS('\nAll checks passed.'))
        else:
            self.stderr.write(self.style.ERROR('\nFAILED. Fix issues above before deploying.'))
            raise SystemExit(1)
