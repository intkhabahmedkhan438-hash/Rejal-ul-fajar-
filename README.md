# Rijāl-e-Fajr — starter project

This is the first responsive, installable website/PWA prototype for the Rijāl-e-Fajr community.

## Included in this first version
- Responsive design for phones, tablets and desktop
- English / Urdu interface toggle
- Local prototype registration and login
- Daily tracker for five prayers and Jamaat
- Qur'an Ruku completion and daily reflection
- Fajr wake-up, 10 PM sleep target and screen-discipline check-ins
- Recent check-in history
- PWA manifest and service worker for install/offline shell

## Important limitation
This is a **front-end prototype**, not yet a live multi-user community platform. Accounts and daily updates are stored only in the current browser using localStorage. They do not sync across devices or between members. Passwords are not securely handled in this prototype. Do not use real/reused passwords or sensitive information.

Before public launch, the next development step is to connect a secure backend such as Supabase or Firebase:
1. Authentication with email verification and secure password handling
2. Database tables for profiles, challenge enrolments and daily check-ins
3. Row-level security so members can only edit/view their own private records
4. Admin roles and moderation tools
5. Privacy policy, terms, abuse reporting and data deletion process

## Run locally
You can open `index.html` in a browser for a quick preview. For service-worker/PWA testing, serve the folder over localhost, for example:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Publish
Deploy this folder to a static host such as Netlify or Vercel. A hosted HTTPS URL is required for normal PWA installation. The live multi-user backend is a separate next step.
