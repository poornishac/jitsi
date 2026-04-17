# JaaS video rooms

React app that embeds **[JaaSMeeting](https://jitsi.github.io/handbook/docs/dev-guide/dev-guide-react-sdk/)** from [`@jitsi/react-sdk`](https://github.com/jitsi/jitsi-meet-react-sdk) against [Jitsi as a Service](https://jaas.8x8.vc/).

## Setup

1. Copy `.env.example` to `.env` and set `REACT_APP_JAAS_APP_ID` to your JaaS App ID from the console.
2. Restart the dev server after changing `.env`.
3. `npm install` then `npm start` — open [http://localhost:3000](http://localhost:3000).

This demo does **not** send a JWT; who can join depends on your JaaS app settings. The App ID is still exposed in the built client bundle (normal for `REACT_APP_*` variables).

### “Can’t connect to meetings” even with an App ID

- **Development:** The key must be exactly `REACT_APP_JAAS_APP_ID` in `.env` (not `JAAS_APP_ID`). Restart **`npm start`** after every `.env` change; the dev server only reads env on startup.
- **Static hosting (`build/` folder):** Environment variables are applied when you run **`npm run build`**, not when someone opens the site. Put `REACT_APP_JAAS_APP_ID` in `.env` (or your host’s build env), then build and upload **`build/`**. A `.env` file sitting next to uploaded static files does nothing for CRA.
- **Zipped / copied project:** `.env` is often **gitignored**, so it may be missing on another machine unless you copy it manually.

## Deploy

Set `REACT_APP_JAAS_APP_ID` in the environment **before** `npm run build` (for example on Netlify or Vercel). CRA inlines those values at build time.

## Scripts

- **`npm start`** — development server  
- **`npm run build`** — production build in `build/`

