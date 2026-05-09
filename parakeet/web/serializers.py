from django.contrib.auth.models import User
from django.core.cache import cache
from drf_extra_fields.fields import Base64ImageField
from dj_rest_auth.serializers import PasswordResetSerializer
from rest_framework import serializers
from rest_framework.permissions import IsAuthenticated

from .models import Profile, MailingList


class CustomPasswordResetSerializer(PasswordResetSerializer):
    def get_email_options(self):
        return {
            'subject_template_name': 'email/password_reset_subject.txt',
            'email_template_name': 'email/password_reset_message.txt',
            'html_email_template_name': 'email/password_reset_message.html',
        }

class UserSelfSerializer(serializers.ModelSerializer):
    permission_classes = [IsAuthenticated]
    user = serializers.HiddenField(
        default=serializers.CurrentUserDefault()
    )
    username = serializers.CharField(max_length=30)
    first_name = serializers.CharField(max_length=140)
    last_name = serializers.CharField(max_length=140)
    email = serializers.CharField(max_length=254)
    last_login = serializers.DateTimeField()
    date_joined = serializers.DateTimeField()

    class Meta:
        model = User
        fields = ('id', 'user', 'username', 'first_name', 'last_name', 'email', 'last_login',
                  'date_joined')


class UserProfileSelfSerializer(serializers.ModelSerializer):
    permission_classes = [IsAuthenticated]
    user = serializers.HiddenField(
        default=serializers.CurrentUserDefault()
    )
    name = serializers.CharField(max_length=50, required=False, allow_blank=True)
    bio = serializers.CharField(max_length=150, required=False, allow_blank=True)
    location = serializers.CharField(max_length=30, required=False, allow_blank=True)
    avatar = Base64ImageField(max_length=None)
    has_avatar = serializers.BooleanField(required=True)
    github_username = serializers.CharField(max_length=150, required=False, allow_blank=True)
    discord_username = serializers.CharField(max_length=150, required=False, allow_blank=True)
    stripe_session_id = serializers.CharField(max_length=150, required=False, allow_blank=True)
    stripe_customer = serializers.CharField(max_length=150, required=False, allow_blank=True)
    is_pro = serializers.BooleanField(default=False)
    is_deactivated = serializers.BooleanField(default=False)
    is_subscribed_email_summary = serializers.BooleanField(default=True)
    is_subscribed_email_activity = serializers.BooleanField(default=True)
    is_subscribed_email_marketing = serializers.BooleanField(default=True)

    class Meta:
        model = Profile
        fields = ('id', 'user', 'name', 'bio', 'location', 'avatar',
                  'is_deactivated', 'has_avatar', 'is_pro',
                  'github_username', 'discord_username',
                  'stripe_session_id', 'stripe_customer',
                  'is_subscribed_email_summary', 'is_subscribed_email_activity',
                  'is_subscribed_email_marketing')

    def update(self, instance, validated_data):
        #print(instance.id)
        Profile.objects.filter(user_id=instance.id)\
                                .update(**validated_data)
        profile = Profile.objects.get(user_id=instance.id)
        return profile

    def partial_update(self, request, *args, **kwargs):
        kwargs['partial'] = True
        return self.update(request, *args, **kwargs)



class MailingListSerializer(serializers.ModelSerializer):
    permission_classes = [IsAuthenticated]
    email = serializers.EmailField()
    confirmation_code = serializers.CharField(max_length=15, required=False, allow_blank=True)
    confirmed = serializers.BooleanField(default=False)
    unsubscribed = serializers.BooleanField(default=False)

    class Meta:
        model = MailingList
        fields = ('email', 'confirmation_code', 'confirmed', 'unsubscribed')
