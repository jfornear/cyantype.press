"""cyantypepress URL Configuration

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/4.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.contrib.staticfiles.urls import staticfiles_urlpatterns
from django.conf.urls.static import static
from django.conf.urls import include
from django.conf import settings
from django.views.generic import RedirectView
from django.urls import path, re_path
from rest_framework import routers

from web import views
from dj_rest_auth.registration.views import (
    SocialAccountListView, SocialAccountDisconnectView
)

admin.autodiscover()
router = routers.DefaultRouter()

urlpatterns = [
    re_path(r'^$', views.App.as_view()),
    # re_path(r'^.well-known/apple-developer-merchantid-domain-association?$', views.apple_domain_association),
    path('admin/', admin.site.urls),
    path('api-auth/', include('rest_framework.urls')),
    re_path(r'^tutorial/?$', views.AppTutorial.as_view()),
    re_path(r'^docs/?$', views.AppDocs.as_view()),
    re_path(r'^docs/getting-started/?$', views.AppDocs.as_view()),
    re_path(r'^docs/add-google-analytics/?$', views.AppDocs.as_view()),
    re_path(r'^jobs/?$', views.AppJobs.as_view()),
    re_path(r'^blog/?$', views.AppBlog.as_view()),
    re_path(r'^account/?$', views.AppAccount.as_view()),
    re_path(r'^login/?$', views.AppLogin.as_view()),
    re_path(r'^join/?$', views.AppJoin.as_view()),
    re_path(r'^complete-profile/?$', views.AppCompleteProfile.as_view()),
    re_path(r'^logout/?$', views.AppLogout.as_view()),
    re_path(r'^success/?$', views.AppSuccess.as_view()),
    re_path(r'^cancel/?$', views.App.as_view()),
    re_path(r'^cancelled/?$', views.App.as_view()),
    re_path(r'^cookies/?$', views.AppCookies.as_view()),
    re_path(r'^privacy/?$', views.AppPrivacy.as_view()),
    re_path(r'^terms/?$', views.AppTerms.as_view()),
    re_path(r'^refund-policy/?$', views.AppRefundPolicy.as_view()),
    re_path(r'^pricing/?$', views.AppPricing.as_view()),
    re_path(r'^forgot-password/?$', views.AppForgotPassword.as_view()),
    re_path(r'^password-reset/confirm/(?P<uidb64>[0-9A-Za-z_\-]+)/(?P<token>[0-9A-Za-z]{1,13}-[0-9A-Za-z]{1,40})/$', views.AppResetPassword.as_view(), name='password_reset_confirm'),
    re_path(r'^favicon\.ico$', RedirectView.as_view(url='https://d1y53h0rs2bp6k.cloudfront.net/static/favicon.ico'), name='favicon'),
    re_path(r'^robots\.txt$', views.robots_txt),
    re_path(r'^manifest\.json$', views.manifest_json),
    re_path(r'^meta\.json$', views.meta_json),
    re_path(r'^service-worker\.js$', views.service_worker),
    re_path(r'^sitemap\.xml$', views.sitemap_xml),
    re_path(r'^api/email-subscribe/$', views.APIEmailSubscribe.as_view(http_method_names=['post'])),
    re_path(r'^api/confirm-email-subscribe/$', views.APIConfirmEmailSubscribe.as_view()),
    re_path(r'^confirm/?$', views.AppConfirmEmailSubscribe.as_view()),
    re_path(r'^api/users/self/', views.APIUsersSelf.as_view()),
    re_path(r'^api/edit-profile/$', views.APIEditProfile.as_view(http_method_names=['get', 'patch'])),
    path('auth/github/', views.GithubLogin.as_view(), name='github_login'),
    # path('auth/google/', views.GoogleLogin.as_view(), name='google_login'),
    path('auth/github/connect/', views.GithubConnect.as_view(), name='github_connect'),
    path("auth/", include("dj_rest_auth.urls")),
    path("auth/r/", include("dj_rest_auth.registration.urls")),
    re_path(r'^accounts/github/login/callback/', views.AuthGithub.as_view(), name='github_callback'),
    re_path(r'^accounts/discord/login/callback/', views.AuthDiscord.as_view(), name='discord_callback'),
    # re_path(r'^accounts/google/login/callback/', views.AuthGoogle.as_view(), name='google_callback'),
    path('accounts/', include('allauth.urls')),
    path(
        'socialaccounts/',
        SocialAccountListView.as_view(),
        name='social_account_list'
    ),
    path(
        'socialaccounts/<int:pk>/disconnect/',
        SocialAccountDisconnectView.as_view(),
        name='social_account_disconnect'
    ),
    re_path(r'^api/create-checkout-session/$', views.APICreateCheckoutSession.as_view(http_method_names=['post'])),
    re_path(r'^api/checkout-session/(?P<session_id>[\w]+)/?$$', views.APICheckoutSession.as_view(http_method_names=['get'])),
    re_path(r'^api/checkout-subscription/(?P<session_id>[\w]+)/?$$', views.APICheckoutSubscription.as_view(http_method_names=['get'])),
    re_path(r'^api/deactive-subscription/(?P<session_id>[\w]+)/?$$', views.APIDeactivateSubscription.as_view(http_method_names=['get'])),
    re_path(r'^api/stripe-webhook/$', views.stripe_webhook_view),
    re_path(r'^api/stripe-customer-portal/(?P<session_id>[\w]+)/?$$', views.APIStripeCustomerPortalView.as_view(http_method_names=['get'])),
    re_path(r'^api/resend-github-invite/?$', views.APIResendGithubInvite.as_view()),
    re_path(r'^api/discord-invite/?$', views.APIDiscordInvite.as_view()),
]

if settings.DEBUG:
    urlpatterns += staticfiles_urlpatterns()
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
