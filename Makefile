.PHONY: help dev dev-superuser run webpack migrate makemigrations superuser shell test \
        build-frontend deploy logs shell-prod migrate-prod config

# ── Config ─────────────────────────────────────────────────────────────────────
HEROKU_APP     ?= cyantype
DJANGO_DIR     := backend
DJANGO_PORT    := 8002

# ── Help ───────────────────────────────────────────────────────────────────────
help:
	@echo "cyantype.press"
	@echo ""
	@echo "  Local development:"
	@echo "  make run              Start Django dev server (localhost:$(DJANGO_PORT))"
	@echo "  make webpack          Start webpack watch (rebuilds on save)"
	@echo "  make migrate          Run database migrations locally"
	@echo "  make makemigrations   Create new migration files"
	@echo "  make superuser        Create a Django superuser"
	@echo "  make shell            Open Django shell"
	@echo "  make test             Run the test suite"
	@echo ""
	@echo "  Frontend:"
	@echo "  make build-frontend   Build production webpack bundle"
	@echo ""
	@echo "  Heroku (app: $(HEROKU_APP)):"
	@echo "  make deploy           Push git main to Heroku"
	@echo "  make migrate-prod     Run migrations on Heroku (via release phase)"
	@echo "  make shell-prod       Open a bash shell on Heroku"
	@echo "  make logs             Tail Heroku logs"
	@echo "  make config           Show Heroku config vars"

# ── Local development ──────────────────────────────────────────────────────────
dev:
	docker compose up --build

dev-superuser:
	docker compose exec django python backend/manage.py createsuperuser

run:
	cd $(DJANGO_DIR) && python manage.py runserver $(DJANGO_PORT)

webpack:
	npm run watch

migrate:
	cd $(DJANGO_DIR) && python manage.py migrate

makemigrations:
	cd $(DJANGO_DIR) && python manage.py makemigrations

superuser:
	cd $(DJANGO_DIR) && python manage.py createsuperuser

shell:
	cd $(DJANGO_DIR) && python manage.py shell

test:
	cd $(DJANGO_DIR) && python manage.py test

# ── Frontend ───────────────────────────────────────────────────────────────────
build-frontend:
	npm run build-prod

# ── Heroku ─────────────────────────────────────────────────────────────────────
deploy:
	git push heroku main

migrate-prod:
	heroku run --app $(HEROKU_APP) "cd backend && python manage.py migrate --noinput"

shell-prod:
	heroku run --app $(HEROKU_APP) bash

logs:
	heroku logs --app $(HEROKU_APP) --tail

config:
	heroku config --app $(HEROKU_APP)
