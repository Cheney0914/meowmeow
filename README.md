# MewMew

## Field Gallery uploads

Connect a Vercel Blob store to the project and set this server environment variable before starting the app:

```bash
BLOB_READ_WRITE_TOKEN=
MEWMEW_UPLOAD_PASSCODE=
```

`BLOB_READ_WRITE_TOKEN` is used only by the server-side `/api/cat-photos` route; do not prefix it with `NEXT_PUBLIC_`.
`MEWMEW_UPLOAD_PASSCODE` protects upload, edit, and delete requests. In local development it may be omitted (with a server warning); set it for production.

Uploaded images are stored publicly in Vercel Blob at paths such as:

```text
cat-photos/black-boss/1720000000000-yard-photo.jpg
cat-photos/black-boss/manifest.json
```

Each cat’s `manifest.json` stores the photo URL, pathname, caption/note/location, and creation timestamp. There is no database or Supabase setup.

To test, configure the variables, run `npm run dev`, open a cat profile, choose **Upload Photo**, optionally add a caption or note, and save. The image should appear in the Field Gallery and open in the existing lightbox.

## Codex safe push

The safe-push script builds the app, rejects secret/generated files in Git status, checks that local `HEAD` contains the latest `origin/main`, and pushes with token-based Basic authentication. It does not require `gh` or Homebrew.

Configure `GITHUB_TOKEN` so Codex injects it into the shell environment:

- In Codex cloud, open **Codex settings → Environments**, select this project's environment, and add `GITHUB_TOKEN` under **Environment variables**.
- Do not use the Codex cloud **Secrets** field for this script. [Codex cloud environment documentation](https://learn.chatgpt.com/docs/environments/cloud-environment) says secrets are available only to setup scripts and are removed before the agent phase; this push script needs the variable during the agent phase.
- In a local or managed Codex environment, store the token in its environment/secrets configuration so it is exposed to the project shell as `GITHUB_TOKEN`. Restart the task or environment if required for the new variable to take effect.

Run:

```bash
./scripts/safe-push.sh
```

Never put the `GITHUB_TOKEN` value in `.env`, `.env.local`, source files, documentation, or command output. Never commit or share the token.
