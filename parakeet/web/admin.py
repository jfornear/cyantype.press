from django.contrib import admin
from django.urls import path
from django.shortcuts import redirect
from django.contrib import messages

from .models import Profile, MailingList, StripeEvent
from .tasks import send_github_invite, send_pro_welcome_email


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ('user_email', 'is_pro', 'github_username', 'discord_username', 'stripe_customer', 'is_deactivated')
    list_filter = ('is_pro', 'is_deactivated', 'is_subscribed_email_marketing')
    search_fields = ('user__email', 'user__username', 'github_username', 'stripe_customer', 'stripe_session_id')
    readonly_fields = ('user', 'stripe_customer', 'stripe_session_id')
    actions = ('resend_github_invite_action', 'resend_welcome_email_action')

    @admin.display(ordering='user__email', description='Email')
    def user_email(self, obj):
        return obj.user.email

    @admin.action(description='Re-queue GitHub invite')
    def resend_github_invite_action(self, request, queryset):
        sent = 0
        for profile in queryset:
            if profile.user.email:
                send_github_invite.delay(email=str(profile.user.email))
                sent += 1
        self.message_user(request, f'Queued GitHub invite for {sent} user(s).', messages.SUCCESS)

    @admin.action(description='Re-send pro welcome email')
    def resend_welcome_email_action(self, request, queryset):
        sent = 0
        for profile in queryset:
            if profile.user.email and profile.is_pro:
                send_pro_welcome_email.delay(email=str(profile.user.email))
                sent += 1
        self.message_user(request, f'Queued welcome email for {sent} pro user(s).', messages.SUCCESS)


@admin.register(MailingList)
class MailingListAdmin(admin.ModelAdmin):
    list_display = ('email', 'confirmed', 'unsubscribed')
    list_filter = ('confirmed', 'unsubscribed')
    search_fields = ('email',)


@admin.register(StripeEvent)
class StripeEventAdmin(admin.ModelAdmin):
    list_display = ('event_id', 'event_type', 'received_at')
    list_filter = ('event_type',)
    search_fields = ('event_id',)
    readonly_fields = ('event_id', 'event_type', 'received_at')
    date_hierarchy = 'received_at'

    def has_add_permission(self, request):
        return False
