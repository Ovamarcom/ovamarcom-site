# Rollback playbook

> **Status note.** This playbook covers the VPS/PM2 deployment described in [DEPLOY.md](DEPLOY.md). The current deployment is a static export uploaded with `scripts/deploy.sh`; for that path the rollback is re-uploading a previous build. See [DEPLOY.md](../DEPLOY.md) at the repository root.

If the new release is broken or degraded, follow these — in order of preference.

## Option A · Git revert + redeploy (cleanest)

```bash
ssh user@hostinger
cd /var/www/ovamarcom
git log --oneline -5                # find the last known-good commit
git reset --hard <good-commit-sha>
pnpm install --frozen-lockfile
NEXT_PUBLIC_SITE_URL=https://ovamarcom.tech pnpm build
pm2 reload ecosystem.config.cjs --update-env
curl -fsS https://ovamarcom.tech/api/healthz   # verify
```

## Option B · Atomic swap of pre-deploy backup

The deploy workflow snapshots `.next` → `.next.backup` before every build.

```bash
cd /var/www/ovamarcom
mv .next .next.broken
mv .next.backup .next
pm2 reload ecosystem.config.cjs --update-env
```

## Option C · DNS failback (worst case)

If Hostinger is fully down:

1. DNS provider → change `ovamarcom.tech` A record back to Vercel anycast `76.76.21.21`.
2. Vercel dashboard → re-add `ovamarcom.tech` to the project domains.
3. Promote the last known-good Vercel deployment.

Temporary measure — fix Hostinger and cut DNS back.

## Triggers — when to roll back

- Homepage returns 500 for > 2 minutes
- LCP regression > 25 % vs baseline
- Security headers missing (run `curl -I` against production)
- Critical user flow (contact form) broken
- `/api/healthz` returns non-200 for > 3 consecutive minutes

## Post-rollback

Open an incident note in `audit/incidents/YYYY-MM-DD-short-slug.md`. Record:

- Trigger (what alert fired, what user reported)
- Action taken (which option above)
- Time-to-detect, time-to-recover
- Root cause analysis
- Follow-up tasks with owners

The doctrine: **no incident closes without a written post-mortem.**
