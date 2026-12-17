# Deployment · Hostinger VPS

> **Status note.** This document describes an earlier plan to run the site on a Hostinger VPS with Node, PM2 and Nginx. The site now ships as a Next.js static export to Hostinger shared hosting, uploaded with `scripts/deploy.sh`. See [DEPLOY.md](../DEPLOY.md) at the repository root for the current process.

Production runtime: Hostinger VPS · Ubuntu LTS · Node 20 · pnpm 9 · PM2 cluster · Nginx · Let's Encrypt.

This document is the only acceptable source of truth for deployment. If a step here is wrong, fix the document — never the live server out-of-band.

## 0 · Prerequisites

- Hostinger VPS provisioned with **Ubuntu 22.04 LTS** (or newer LTS)
- Domain `ovamarcom.tech` pointing to the VPS IP (A + AAAA if IPv6 available)
- SSH access as a non-root sudo user
- GitHub repo with the secrets configured (see §5)

## 1 · One-time VPS hardening

```bash
# Update + autoremove
sudo apt update && sudo apt upgrade -y && sudo apt autoremove -y
sudo apt install -y unattended-upgrades
sudo dpkg-reconfigure --priority=low unattended-upgrades

# Disable root SSH and password auth (after copying your pubkey)
sudo sed -i 's/^#\?PermitRootLogin.*/PermitRootLogin no/' /etc/ssh/sshd_config
sudo sed -i 's/^#\?PasswordAuthentication.*/PasswordAuthentication no/' /etc/ssh/sshd_config
sudo systemctl reload ssh

# Firewall — open only what we serve
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw --force enable

# Fail2ban
sudo apt install -y fail2ban
sudo systemctl enable --now fail2ban
```

## 2 · Runtime stack

```bash
# Node 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
sudo corepack enable
sudo corepack prepare pnpm@9 --activate

# PM2
sudo npm install -g pm2

# Nginx + Certbot
sudo apt install -y nginx certbot python3-certbot-nginx

# Redis (self-hosted rate limit)
sudo apt install -y redis-server
sudo systemctl enable --now redis-server
```

## 3 · Application directory

```bash
sudo mkdir -p /var/www/ovamarcom /var/log/ovamarcom
sudo chown -R $USER:$USER /var/www/ovamarcom /var/log/ovamarcom

cd /var/www/ovamarcom
git clone git@github.com:Ovamarcom/web.git .

cp .env.example .env
# Edit .env — at minimum:
#   NEXT_PUBLIC_SITE_URL=https://ovamarcom.tech
#   RESEND_API_KEY=re_…
#   CONTACT_EMAIL_TO=hello@ovamarcom.tech
#   REDIS_URL=redis://127.0.0.1:6379

pnpm install --frozen-lockfile
NEXT_PUBLIC_SITE_URL=https://ovamarcom.tech pnpm build

pm2 start ecosystem.config.cjs
pm2 save
pm2 startup systemd -u $USER --hp $HOME
# Run the printed command as root once
```

## 4 · Nginx + TLS

```bash
sudo cp /var/www/ovamarcom/deploy/nginx/ovamarcom.conf /etc/nginx/sites-available/
sudo ln -sf /etc/nginx/sites-available/ovamarcom.conf /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t

# First-time cert issuance
sudo certbot --nginx -d ovamarcom.tech -d www.ovamarcom.tech \
  --agree-tos -m hello@ovamarcom.tech --no-eff-email --redirect

sudo systemctl reload nginx
# Verify
sudo systemctl list-timers | grep certbot
```

## 5 · GitHub Secrets (Settings → Secrets and variables → Actions)

| Secret                 | Value                          |
| ---------------------- | ------------------------------ |
| `HOSTINGER_HOST`       | VPS IP or hostname             |
| `HOSTINGER_USER`       | non-root sudo user             |
| `HOSTINGER_SSH_KEY`    | private key with deploy access |
| `HOSTINGER_PORT`       | SSH port (22 unless changed)   |
| `NEXT_PUBLIC_SITE_URL` | `https://ovamarcom.tech`       |

## 6 · DNS cutover from Vercel

1. **T-7 days** — lower TTL on `ovamarcom.tech` A record to 300 seconds.
2. **T-3 days** — full staging test at `staging.ovamarcom.tech` (separate VPS/subdomain).
3. **T-1 day** — `pm2 ls` shows 2 online; `curl https://ovamarcom.tech/api/healthz` returns 200.
4. **T-0** — change DNS A/AAAA to Hostinger VPS IP. Add CAA: `0 issue "letsencrypt.org"`.
5. **T+1 hour** — verify `dig ovamarcom.tech +short`, `curl -I https://ovamarcom.tech`.
6. **T+1 day** — Vercel project → Settings → Domains → remove `ovamarcom.tech`. Cancel Vercel billing.

## 7 · Verification checklist

- [ ] `https://ovamarcom.tech` returns 200, page is visible immediately
- [ ] `https://www.ovamarcom.tech` 301s to apex
- [ ] `http://ovamarcom.tech` 301s to HTTPS
- [ ] `curl -I https://ovamarcom.tech` shows HSTS, CSP, X-Frame-Options DENY
- [ ] [securityheaders.com](https://securityheaders.com) → **A+**
- [ ] [ssllabs.com](https://www.ssllabs.com/ssltest/) → **A+**
- [ ] Lighthouse mobile ≥ 95 across all categories
- [ ] `pm2 ls` shows 2 online instances
- [ ] `pm2 logs ovamarcom-web --lines 50` is clean
- [ ] `curl https://ovamarcom.tech/api/healthz` returns `ok:true, doctrine:"OV—001 · MMXXVI"`

## 8 · Operating notes

| Task                 | Command                                        |
| -------------------- | ---------------------------------------------- |
| Zero-downtime reload | `pm2 reload ecosystem.config.cjs --update-env` |
| Tail logs            | `pm2 logs ovamarcom-web`                       |
| Process monitor      | `pm2 monit`                                    |
| Restart Nginx safely | `sudo nginx -t && sudo systemctl reload nginx` |
| Test cert renewal    | `sudo certbot renew --dry-run`                 |
| Rotate Redis         | `sudo systemctl restart redis-server`          |
| Update Node          | `nvm install --lts && pm2 restart all`         |
