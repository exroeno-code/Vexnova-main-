# Import Vexnova-main- and redesign the Contact section

## Goal
Bring the VEXNOVA LABS site from the Vexnova-main- repository into this project so it looks and works the same as it does now. Then rebuild its "Request a Service" contact section, keeping the site's own look and borrowing the clean layout of meta.com.

## Step 1: Import the site
- Copy over every page and section: Hero, Immersive Story, Services, About, Team, Contact, Footer, the Team page, Privacy, Terms, Reset password and the 404 page.
- Bring over the images, award badges, team photos, hero videos and icons.
- Keep the current colours: the black and white base, the blue, emerald and purple accents, and the purple, pink and blue contact palette.
- Keep accounts and sign-in (the Account and profile screens) by moving them onto Lovable Cloud. Existing users choose a new password the first time they visit.
- Check each page in the preview against the screenshots saved in the repository.

## Step 2: Redesign the Contact section in the style of meta.com
Layout from top to bottom:

```text
┌──────────────────────────────────────────────┐
│  small label · "Contact"                     │
│  Big bold headline: "Let's build what's next"│
│  One-line subtitle      [Chat on WhatsApp ●] │
├──────────────────────────────────────────────┤
│ ┌─────────────┐ ┌─────────────┐ ┌──────────┐ │
│ │ WhatsApp    │ │ Discuss     │ │ What     │ │
│ │ large card, │ │ your needs  │ │ happens  │ │
│ │ gradient    │ │             │ │ next     │ │
│ │ (pill  →)   │ │ (pill  →)   │ │ 1·2·3    │ │
│ └─────────────┘ └─────────────┘ └──────────┘ │
├──────────────────────────────────────────────┤
│  Thin contact strip: Phone/WhatsApp number   │
└──────────────────────────────────────────────┘
```

- Lots of white space, a big headline in tight type, and short, plain copy, as on meta.com.
- Rounded pill buttons with an arrow, and large cards with soft rounded corners.
- The cards use the site's purple, pink and blue gradients in place of Meta's product photos.
- A calm fade and lift as the section scrolls into view. The tilted, stacked card effect goes away, and motion stays off for visitors who turn it off on their device.
- On phones the cards stack in one column, and the WhatsApp button stays easy to tap.
- Keep the existing WhatsApp link, its pre-filled message and the phone number +254 798 303 978.

## Technical details
- The source is a Vite single-page app with React Router-style path checks. It gets ported onto this project's TanStack Start file routes: `/`, `/team`, `/privacy`, `/terms`, `/reset-password` and the 404 page.
- Its Tailwind 3 config and HEX/HSL tokens move to Tailwind 4 `src/styles.css`, converted to oklch. The contact palette is kept as tokens.
- Packages it needs: framer-motion, lucide-react and the shadcn ui pieces it uses.
- Supabase: Lovable Cloud gets enabled, the `profiles` migration is applied, and the client and auth are replaced with Cloud equivalents. The repo's `.env` is left out.
- Large videos (up to about 7 MB) and images are moved into project assets.
- Contact work goes into `src/components/Contact.tsx` only. Logic stays the same: the WhatsApp URL and number.

## Optional ideas
- Add a short enquiry form that saves requests and emails you.
