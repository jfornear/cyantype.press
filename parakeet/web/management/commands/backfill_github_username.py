from django.core.management.base import BaseCommand
from allauth.socialaccount.models import SocialAccount

from web.models import Profile


class Command(BaseCommand):
    help = "Populate Profile.github_username from existing GitHub SocialAccounts."

    def add_arguments(self, parser):
        parser.add_argument(
            '--dry-run',
            action='store_true',
            help="Print what would change without saving.",
        )

    def handle(self, *args, **options):
        dry_run = options['dry_run']
        accounts = SocialAccount.objects.filter(provider='github').select_related('user__profile')

        updated = 0
        skipped = 0
        for account in accounts:
            login = (account.extra_data or {}).get('login')
            profile = getattr(account.user, 'profile', None)
            if not login or not profile:
                skipped += 1
                continue
            if profile.github_username == login:
                skipped += 1
                continue
            if dry_run:
                self.stdout.write(
                    f"Would set {profile.user.email}: '{profile.github_username}' -> '{login}'"
                )
            else:
                profile.github_username = login
                profile.save(update_fields=['github_username'])
            updated += 1

        verb = 'Would update' if dry_run else 'Updated'
        self.stdout.write(self.style.SUCCESS(f"{verb} {updated} profile(s); skipped {skipped}."))
