This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

## Staging configuration

Use the locked dependencies with Node 22 and build with `npm run build`.
Serve the build with `npm run start`. The shell has no application API or
database dependency. The build downloads Inter through `next/font` and serves
the font locally at runtime.

Leave `VOUGE_ALLOW_INDEXING` unset for staging and review builds. The pages
emit `noindex, nofollow` and use production canonical URLs under
`https://vougewebdesign.com`. Set `VOUGE_ALLOW_INDEXING=true` at build time
only for an approved public release. Apply the staging host's access controls
separately from search indexing settings.
