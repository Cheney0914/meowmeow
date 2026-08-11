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

Set `GITHUB_TOKEN` as a Codex environment variable or secret, then run:

```bash
./scripts/safe-push.sh
```

The script verifies that `main` is current with `origin/main` before pushing and refuses to push if the remote needs a rebase. Do not put `GITHUB_TOKEN` in `.env.local`, and never commit the token.
