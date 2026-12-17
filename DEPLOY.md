# Deploying ovamarcom.tech

The site is a **Next.js static export** (`output: 'export'` → `out/`) hosted on
**Hostinger** shared hosting and uploaded over **SSH/rsync**. Deployment is a
single command with a mandatory confirmation gate — nothing goes live until you
type `yes`.

```bash
npm run deploy
```

---

## What `npm run deploy` does

`npm run deploy` runs [`scripts/deploy.sh`](scripts/deploy.sh), which walks 5 steps:

| Step | Action                                                      | Touches the server? |
| ---: | ----------------------------------------------------------- | ------------------- |
|  1/5 | `npm run build` → produces `out/`                           | no                  |
|  2/5 | **rsync dry-run** — prints exactly what would upload/delete | read-only           |
|  3/5 | **Confirmation gate** — `Deploy now? (yes/no:)`             | no                  |
|  4/5 | `rsync` real upload (only if you typed `yes`)               | **writes**          |
|  5/5 | `curl -sI https://ovamarcom.tech` sanity check              | read-only           |

Anything other than exactly `yes` at Step 3 cancels the deploy (exit 0, no changes).

---

## Safety model

- **Confirmation gate is mandatory.** No `--yes` flag, no auto-push. You always
  see the dry-run diff _before_ deciding.
- **Preserved folders — never touched:** the entries in `PRESERVE` in
  `scripts/deploy.sh` (shown here as `other-project-a/` and `other-project-b/`,
  other projects living under the same `public_html`). Each one is passed to
  rsync as `--exclude=/<name>`, so `--delete` cannot remove it and it is never
  re-uploaded. Verified via dry-run: they appear in neither the
  transfer nor the deletion set.
- **`--delete` is intentional.** It removes stale files from previous builds
  (e.g. old hashed `_next/static/*` chunks) so the server exactly mirrors `out/`.
  Because of the excludes above, deletion is scoped to the app's own files only.

> To preserve additional server folders, add them to the `PRESERVE=(...)` array
> near the top of `scripts/deploy.sh`. Each entry becomes an `--exclude=/<name>`.

---

## Connection details

The script connects through the SSH alias **`ovamarcom-hostinger`**. The alias is
defined in `~/.ssh/config` on the deploying machine, so the host, port and user
stay out of the repo. The values below are placeholders: replace them with the
ones from your hosting account.

|             |                                              |
| ----------- | -------------------------------------------- |
| Host        | `SERVER_IP`                                  |
| Port        | `SSH_PORT`                                   |
| User        | `USER`                                       |
| Remote path | `/home/USER/domains/example.com/public_html` |
| Local build | `./out`                                      |

`~/.ssh/config` entry:

```sshconfig
Host ovamarcom-hostinger
  HostName SERVER_IP
  Port SSH_PORT
  User USER
  IdentityFile ~/.ssh/id_ed25519
  ServerAliveInterval 60
```

Quick manual login: `ssh ovamarcom-hostinger`

---

## One-time setup (already done on this machine)

If setting up a **new machine**, reproduce the passwordless flow:

```bash
# 1. Generate a deploy key (no passphrase, so the script runs unattended)
ssh-keygen -t ed25519 -C "ovamarcom-deploy" -f ~/.ssh/id_ed25519 -N ""

# 2. Install the public key on the server (enter the SSH password once)
ssh-copy-id -p SSH_PORT USER@SERVER_IP

# 3. Confirm passwordless login
ssh -p SSH_PORT USER@SERVER_IP "echo connected"   # → "connected", no prompt

# 4. Add the ~/.ssh/config block shown above, then:
ssh ovamarcom-hostinger "echo connected"                 # → works via the alias
```

---

## Typical workflow

1. Make edits in VSCode (with Claude Code).
2. `npm run deploy`.
3. Read the **Step 2/5 dry-run** — confirm the changed/deleted files look right.
4. Type `yes` to go live, or `no` to abort.
5. Step 5/5 prints the HTTP status; open <https://ovamarcom.tech> to eyeball it.

---

## Troubleshooting

| Symptom                              | Fix                                                                                                  |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| Prompts for an SSH password          | Public key not installed — rerun `ssh-copy-id` (setup step 2).                                       |
| `Host ovamarcom-hostinger not found` | Missing `~/.ssh/config` block — add it (setup step 4).                                               |
| `✗ Build failed — ./out not found`   | `next build` errored above; fix the build, then rerun.                                               |
| Dry-run lists a preserved folder     | **Stop.** The excludes aren't applying — do not type `yes`; check `PRESERVE` in `scripts/deploy.sh`. |
| Step 5 HTTP not `200`/`3xx`          | Hostinger/DNS/`.htaccess` issue — files uploaded, but check the server config.                       |

---

## Notes

- This is a **manual, gated** deploy — there is **no CI/CD auto-deploy** and no
  auto-commit. Committing/pushing to git is a separate, deliberate step.
- Server security headers live in `public/.htaccess` (Hostinger has no Node
  runtime, so `next.config.mjs` `headers()` do not apply to the static export).
