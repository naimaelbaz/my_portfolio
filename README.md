# My Project Showcase

A responsive developer portfolio built with React, TanStack Start, and Tailwind CSS.

## Development

Requires Node.js 22.12 or later and npm.

```sh
npm install
npm run dev
```

## Contact form email setup

The contact form sends messages through Resend from the server, so the API key is never exposed in the browser. To enable it locally:

1. Create a Resend account and API key at https://resend.com/api-keys.
2. Verify a sender domain in Resend. The sender address must use that verified domain.
3. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_EMAIL`.
4. Restart the development server.

Set the same environment variables in the production hosting provider before deploying. Resend's test sender can only deliver to the account owner's address; production delivery requires a verified domain.

## Scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run preview` - preview the production build
- `npm run lint` - run ESLint
