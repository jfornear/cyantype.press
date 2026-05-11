release: cd backend && python manage.py migrate --noinput && python manage.py check_deploy --skip-stripe
web: gunicorn cyantypepress.wsgi --pythonpath=/app/backend
worker: cd backend && env PYTHONPATH=/app/backend celery -A cyantypepress worker -l info
