# Project rules
- The live single-page template is composed directly in src/App.tsx; preserve its section structure and existing presentation when changing brand copy.
- Put crawler-visible branding metadata in the root index.html because this app is a static Vite SPA.

- Account.tsx owns account-session UI using the generated Lovable Cloud client; keep auth callbacks lightweight and avoid extra profile tables unless profile data is requested.
- ResetPassword.tsx is the public /reset-password entry handled by App; require a recovery session before displaying its password form.
- AccountProfile owns private profile editing with user-keyed TanStack Query queries; main.tsx provides the query client, and sign-out removes cached profiles to prevent cross-account display.
- Store profile fields in public.profiles with owner-only access policies; keep credentials in managed authentication rather than duplicating them in profiles.

- Keep the same static person icon and account-trigger style in Hero loading states and Account to avoid visual changes during lazy loading.
- Contact card colours use scoped HSL semantic tokens; preserve readable mobile stacking and reduced-motion support when changing the card composition.
