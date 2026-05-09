# Deploy checklist

Steps to ship the recent batch of changes safely. Do them in this order; the
later ones depend on the earlier ones.

## 1. Rotate the leaked SendGrid API key

The previous codebase had a SendGrid API key hardcoded in `parakeet/web/tasks.py`.
Treat it as compromised:

1. SendGrid dashboard → Settings → API Keys → revoke the old key
2. Create a new key with the same scopes
3. Set it on Heroku: `heroku config:set SENDGRID_API_KEY=SG.xxx`
4. Update your local `.env`

## 2. Set the new env vars

Set on Heroku (and locally in `.env`):

- `DISCORD_INVITE_URL` — permanent invite link from your Discord server.
  Without this, paying users see "Discord is not configured" on the account
  page and the welcome email falls back to the manual reply-to-this-email path.

The full list of env vars the app expects is in `parakeet/.env.example`.

## 3. Database migration (automatic on Heroku)

The `Procfile` now has a `release:` phase that runs `manage.py migrate
--noinput` followed by `manage.py check_deploy --skip-stripe` before the new
slug starts taking traffic. If the migration or smoke check fails, the
release aborts and the previous version keeps serving — no broken state.

This creates the `web_stripeevent` table for webhook idempotency. If you're
deploying somewhere without release phases, run it manually first:

```sh
python manage.py migrate web
```

## 4. Backfill existing social usernames

If you have existing customers who connected GitHub/Discord before the signal
was wired up:

```sh
python manage.py backfill_social_usernames --dry-run
python manage.py backfill_social_usernames
```

This populates `Profile.github_username` and `Profile.discord_username` from
existing `SocialAccount.extra_data` records, so cancellation can find them.

## 5. Pre-deploy smoke check (run locally before pushing)

```sh
python manage.py check_deploy
```

This verifies:
- All required env vars are set
- The Stripe annual price ID resolves and is $99/year recurring
- `DISCORD_INVITE_URL` looks like a real Discord invite

Use `--skip-stripe` to run offline (no Stripe API call). The release phase
runs the `--skip-stripe` variant automatically; running with the Stripe check
locally before push catches misconfigured price IDs without holding up
release-phase boots.

## 6. Run the Python tests

```sh
python manage.py test web
```

Coverage:
- Stripe webhook idempotency
- `subscription.created` flips `is_pro` and queues GitHub invite + welcome email
- Unknown user returns 200 (not 400 — 400 makes Stripe retry forever)
- `subscription.deleted` flips `is_pro` back
- Resend-invite endpoint (anonymous → 401, non-pro → 403, pro → queues invite)
- Discord-invite endpoint (same auth matrix; URL when configured, message when not)
- Email-subscribe honeypot silently 201s without writing a row

## 7. Build the frontend

```sh
npm install --legacy-peer-deps
npm run build-prod
```

`node-sass` was removed (deprecated, broke on modern Node). The Dart-based
`sass` package is now pinned via `webpack.config.js`'s `implementation` option.

## 8. Verify the post-payment flow end-to-end

In Stripe **test mode**:

1. Subscribe with `4242 4242 4242 4242` and a throwaway GitHub account
2. Verify `Profile.is_pro` flips to `True`
3. Check the GitHub invite email arrives — invites to the **Learn-Django-React/dispatch** repo
4. Check the welcome email arrives, and includes the Discord link
5. Open `/account` — confirm "Manage billing" and "Get Discord invite" both work
6. Cancel the subscription in Stripe portal
7. Verify `is_pro` flips back to `False`

## 9. Production checks after deploy

- Hit `/pricing` and `/refund-policy` while logged out — both should render
- Hit `/account` while logged in — should show subscription state and noindex
- View source of `/pricing` and confirm the JSON-LD `<script type="application/ld+json">` block is present
- `curl https://learndjangoreact.com/robots.txt` and confirm the `Sitemap:` line
- `curl https://learndjangoreact.com/sitemap.xml` and confirm `/pricing` and `/refund-policy` are listed

## Build artifacts in git

`parakeet/web/static/bundles/`, `parakeet/web/static/prod/`, and
`webpack-stats*.json` are now in `.gitignore` but were previously tracked. If
your Heroku deploy runs `npm run build-prod` during release (check the
Procfile / build pack), you can untrack them safely:

```sh
git rm --cached -r parakeet/web/static/bundles parakeet/web/static/prod
git rm --cached parakeet/webpack-stats.json parakeet/webpack-stats-prod.json parakeet/meta.json
git commit -m "Stop tracking build artifacts"
```

If your deploy *depends* on committed bundles, leave them tracked and revert
this part of `.gitignore`.
