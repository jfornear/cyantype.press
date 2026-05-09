from django.conf import settings
from django.db.models.signals import post_save
from django.dispatch import receiver
from rest_framework.authtoken.models import Token

from allauth.socialaccount.signals import social_account_added, social_account_updated


@receiver(post_save, sender=settings.AUTH_USER_MODEL)
def create_auth_token(sender, instance=None, created=False, **kwargs):
    if created:
        Token.objects.create(user=instance)


def _sync_social_username(sociallogin):
    account = sociallogin.account
    user = account.user
    profile = getattr(user, 'profile', None)
    if not profile:
        return
    extra = account.extra_data or {}
    if account.provider == 'github':
        login = extra.get('login')
        if login and profile.github_username != login:
            profile.github_username = login
            profile.save(update_fields=['github_username'])
    elif account.provider == 'discord':
        # Discord exposes either `username` or `username#discriminator`
        username = extra.get('username') or ''
        discriminator = extra.get('discriminator') or ''
        full = f"{username}#{discriminator}" if discriminator and discriminator != '0' else username
        if full and profile.discord_username != full:
            profile.discord_username = full
            profile.save(update_fields=['discord_username'])


@receiver(social_account_added)
def on_social_account_added(sender, request, sociallogin, **kwargs):
    _sync_social_username(sociallogin)


@receiver(social_account_updated)
def on_social_account_updated(sender, request, sociallogin, **kwargs):
    _sync_social_username(sociallogin)
