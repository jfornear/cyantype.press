import requests
import os
import json

from celery import shared_task
from celery.utils.log import get_task_logger

from django.conf import settings
from django.contrib.auth.models import User

from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import *


logger = get_task_logger(__name__)

@shared_task()
def send_welcome_email_task(email, username, avatar):

    message = Mail()

    message.to = [
        To(
            email=email,
            p=0
        )
    ]
    message.bcc = [
        Bcc(
            email="jesse@learndjangoreact.com",
            name="Jesse",
            p=0
        )
    ]
    message.from_email = From(
        email="message@learndjangoreact.com",
        name="Learn Django & React",
        p=1
    )
    message.subject = Subject("Welcome to Learn Django & React")

    message.dynamic_template_data = {
        'email': email,
        'avatar': avatar,
    }
    message.template_id = TemplateId("d-26a8cb505d2a4f9f8f742cc19690eb28")
    message.asm = Asm(
        group_id=GroupId(18052),
    )

    tracking_settings = TrackingSettings()
    tracking_settings.click_tracking = ClickTracking(True, False)
    tracking_settings.open_tracking = OpenTracking(
        True,
        OpenTrackingSubstitutionTag("open_tracking"))
    message.tracking_settings = tracking_settings

    mail_settings = MailSettings()
    message.mail_settings = MailSettings(
        bypass_list_management=BypassListManagement(False),
        footer_settings=FooterSettings(False),
        sandbox_mode=SandBoxMode(False)
    )
    message.mail_settings = mail_settings

    try:
        sendgrid_client = SendGridAPIClient(settings.SENDGRID_API_KEY)
        # print(message)
        # response = sendgrid_client.send(message)
        # print(response.status_code)
        # print(response.body)
        # print(response.headers)
    except Exception as e:
        print(e)


@shared_task()
def send_subscription_confirm_email(email, confirmation_code):
    """Double-opt-in: emails the subscriber a link with their confirmation_code.
    Hitting the link writes confirmed=True on their MailingList row."""
    if not email or not confirmation_code:
        return
    from urllib.parse import urlencode
    qs = urlencode({'email': email, 'confirmation_code': confirmation_code})
    confirm_url = f"https://learndjangoreact.com/confirm?{qs}"
    subject = "Confirm your subscription to Learn Django & React"
    html = (
        "<p>Hi —</p>"
        "<p>Click the link below to confirm your subscription to the "
        "Learn Django &amp; React mailing list:</p>"
        '<p><a href="%s">Confirm my subscription</a></p>'
        "<p>If you didn&rsquo;t request this, ignore this email.</p>"
        "<p>— Jesse</p>"
    ) % confirm_url
    message = Mail(
        from_email=From(email="message@learndjangoreact.com", name="Learn Django & React"),
        to_emails=[To(email=email)],
        subject=Subject(subject),
        html_content=HtmlContent(html),
    )
    try:
        SendGridAPIClient(settings.SENDGRID_API_KEY).send(message)
        print('Confirmation email sent to %s' % email)
    except Exception as e:
        print('Confirmation email failed for %s: %s' % (email, e))


@shared_task()
def send_pro_welcome_email(email):
    """Send a plain welcome email with the repo link as a backup channel
    in case the GitHub OAuth invite is missed or filed elsewhere."""
    if not email:
        return
    discord_url = getattr(settings, 'DISCORD_INVITE_URL', '') or ''
    if discord_url:
        discord_block = (
            '<p>Join the private Discord: '
            '<a href="%s">%s</a></p>'
        ) % (discord_url, discord_url)
    else:
        discord_block = (
            '<p>For the private Discord invite link, '
            '<a href="mailto:jesse@learndjangoreact.com?subject=Discord%20invite">'
            'reply to this email</a>.</p>'
        )

    subject = "You're in — your Learn Django & React access"
    html = (
        "<p>Welcome aboard.</p>"
        "<p>Your annual subscription is active. We just sent a GitHub "
        "invite to <strong>%s</strong> for the private "
        '<a href="https://github.com/Learn-Django-React/dispatch">'
        "Learn-Django-React/dispatch</a> repo. If it doesn't "
        "land within a few minutes, check spam or your GitHub "
        '<a href="https://github.com/settings/organizations">org invitations</a>.</p>'
        '<p>Once you accept, clone the repo and follow the README to deploy '
        'your own newsletter and paid-subscription site to Heroku, AWS, or Cloudflare.</p>'
        '%s'
        '<p>Questions any time: jesse@learndjangoreact.com</p>'
        '<p>— Jesse</p>'
    ) % (email, discord_block)
    message = Mail(
        from_email=From(email="message@learndjangoreact.com", name="Learn Django & React"),
        to_emails=[To(email=email)],
        subject=Subject(subject),
        html_content=HtmlContent(html),
    )
    try:
        sendgrid_client = SendGridAPIClient(settings.SENDGRID_API_KEY)
        sendgrid_client.send(message)
        print('Pro welcome email sent to %s' % email)
    except Exception as e:
        print('Pro welcome email failed for %s: %s' % (email, e))


@shared_task()
def send_github_invite(email):
    try:
        # gh api -X PUT /orgs/:org/memberships/:username -f role=:role
        # gh api -X PUT repos/:org/:repo/collaborators/:username -f permission=:perm
        owner = "jfornear"
        org = "Learn-Django-React"
        repo = "dispatch"
        query_url = f"https://api.github.com/orgs/{org}/invitations"
        data = {
            "org": f"{org}",
            "email": f"{email}",
            "role":"direct_member",
        }
        headers = {'Authorization': f'token {settings.GITHUB_TOKEN}', 'Accept': 'application/vnd.github+json'}
        r = requests.post(query_url, headers=headers, data=json.dumps(data))
        print(r.json())
        print('GitHub invite sent to %s!' % (email))
    except Exception as e:
        print(e)


@shared_task()
def remove_github_member(username):
    try:
        owner = "jfornear"
        org = "Learn-Django-React"
        repo = "dispatch"
        query_url = f"https://api.github.com/orgs/{org}/members/{username}"
        headers = {'Authorization': f'token {settings.GITHUB_TOKEN}', 'Accept': 'application/vnd.github+json'}
        r = requests.delete(query_url, headers=headers)
        print(r.json())
        print('GitHub membership removed for %s!' % (username))
    except Exception as e:
        print(e)
