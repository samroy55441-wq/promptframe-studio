# PromptLens

PromptLens turns uploaded images, short videos, and ringtones into detailed recreation prompts. The site includes a copy-ready prompt library and does not require signup.

## Run locally

Use Node.js 22.12 or newer and npm. From the repository root—the folder containing `package.json` and `src/routes/index.tsx`—run:

```sh
npm ci
npm run dev
```

Open the local address printed in the terminal. The home page should be titled **PromptLens** and show the image, video, and audio upload experience. If a different site opens, check that the terminal is in this repository's root folder and that the browser address matches the URL printed by this dev server.

## Local AI analysis

The site and sample prompt library run locally without an account. Generating prompts from uploads also requires an AI service key in the local server environment; that private key is intentionally not included in GitHub. Never commit private keys to the repository.
