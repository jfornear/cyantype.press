from allauth.socialaccount.adapter import DefaultSocialAccountAdapter

import logging
logging.basicConfig(filename='example.log',level=logging.DEBUG)


class SocialAccountAdapter(DefaultSocialAccountAdapter):
    def authentication_error(self, request, provider_id, error, exception, extra_context):
        try:
            logging.error(
                'Social Network Login Failure',
                'error',
                request,
                {'provider_id': provider_id, 'error': error.__str__(), 'exception': exception.__str__(), 'extra_context': extra_context.__str__()},
            )
        except Exception as e:
            logging.critical(e, exc_info=True)
