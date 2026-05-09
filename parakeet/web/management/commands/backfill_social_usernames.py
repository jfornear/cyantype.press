from django.core.management.base import BaseCommand
from allauth.socialaccount.models import SocialAccount


def _github_login(extra):
    return (extra or {}).get('login') or ''


def _discord_login(extra):
    extra = extra or {}
    username = extra.get('username') or ''
    discriminator = extra.get('discriminator') or ''
    if discriminator and discriminator != '0':
        return f"{username}#{discriminator}"
    return username


PROVIDERS = {
    'github': ('github_username', _github_login),
    'discord': ('discord_username', _discord_login),
}


class Command(BaseCommand):
    help = "Populate Profile.{github,discord}_username from existing SocialAccounts."

    def add_arguments(self, parser):
        parser.add_argument('--dry-run', action='store_true', help="Print without saving.")
        parser.add_argument(
            '--provider',
            choices=list(PROVIDERS.keys()) + ['all'],
            default='all',
            help="Limit to one provider.",
        )

    def handle(self, *args, **options):
        dry_run = options['dry_run']
        provider = options['provider']
        targets = list(PROVIDERS.items()) if provider == 'all' else [(provider, PROVIDERS[provider])]

        for name, (field, extractor) in targets:
            accounts = SocialAccount.objects.filter(provider=name).select_related('user__profile')
            updated = skipped = 0
            for account in accounts:
                profile = getattr(account.user, 'profile', None)
                value = extractor(account.extra_data)
                if not profile or not value:
                    skipped += 1
                    continue
                current = getattr(profile, field, '')
                if current == value:
                    skipped += 1
                    continue
                if dry_run:
                    self.stdout.write(f"[{name}] would set {profile.user.email}: '{current}' -> '{value}'")
                else:
                    setattr(profile, field, value)
                    profile.save(update_fields=[field])
                updated += 1
            verb = 'Would update' if dry_run else 'Updated'
            self.stdout.write(self.style.SUCCESS(f"[{name}] {verb} {updated}; skipped {skipped}."))
