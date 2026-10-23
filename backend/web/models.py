import hashlib
import urllib.parse
import urllib.request
import uuid

from django.db import models
from django.db.models.signals import pre_save, post_save
from django.contrib.auth.models import User
from django.dispatch import receiver

# from web.tasks import send_welcome_email_task


class Profile(models.Model):
    user = models.OneToOneField(User, related_name='profile', on_delete=models.CASCADE)
    name = models.CharField(max_length=50, blank=True)
    avatar = models.ImageField(upload_to='avatars', null=True, blank=True)
    has_avatar = models.BooleanField(default=False)
    github_username = models.CharField(max_length=150, blank=True)
    discord_username = models.CharField(max_length=150, blank=True)
    stripe_session_id = models.CharField(max_length=150, blank=True)
    stripe_customer = models.CharField(max_length=150, blank=True)
    is_pro = models.BooleanField(default=False)
    is_deactivated = models.BooleanField(default=False)
    is_subscribed_email_summary = models.BooleanField(default=True)
    is_subscribed_email_activity = models.BooleanField(default=True)
    is_subscribed_email_marketing = models.BooleanField(default=True)

@receiver(pre_save, sender=User)
def random_username(sender, instance, **kwargs):
    if not instance.username:
        instance.username = uuid.uuid4().hex[:30]

@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
        Profile.objects.create(user=instance)
        gravatar_url = "https://www.gravatar.com/avatar/" + hashlib.md5(instance.email.lower().encode("utf-8")).hexdigest() + "?"
        gravatar_url += urllib.parse.urlencode({'d':"https://cyantype-press.s3.us-east-1.amazonaws.com/media/avatars/default-avatar-1.png", 's':str(128)})
        try:
            avatar_image_url = urllib.request.urlretrieve(gravatar_url)
            instance.profile.avatar.save('avatar-' + str(instance.id) + '.jpg', open(avatar_image_url[0], 'rb'))
        except Exception as e:
            # Avatar is best-effort: signup must not fail when Gravatar or the
            # S3 default image is unreachable.
            print(f"Avatar fetch failed for user {instance.id}: {e}")
        # send_welcome_email_task.delay(email=str(instance.email), avatar=str(instance.profile.avatar.url))

@receiver(post_save, sender=User)
def save_user_profile(sender, instance, **kwargs):
    instance.profile.save()


class MailingList(models.Model):
    email = models.EmailField(unique=True)
    confirmation_code = models.CharField(max_length=15)
    confirmed = models.BooleanField(default=False)
    unsubscribed = models.BooleanField(default=False)


class StripeEvent(models.Model):
    event_id = models.CharField(max_length=64, unique=True)
    event_type = models.CharField(max_length=128)
    received_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.event_type} {self.event_id}"
