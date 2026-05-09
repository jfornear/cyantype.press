release: cd parakeet && python manage.py migrate --noinput && python manage.py check_deploy --skip-stripe
web: gunicorn parakeet.wsgi --pythonpath=/app/parakeet
worker: cd parakeet && env PYTHONPATH=/app/parakeet celery -A parakeet worker -l info
