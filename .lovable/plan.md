# Account icon and colourful contact cards

## Goal
Restore a clear account icon and give the contact section colourful overlapping cards inspired by the supplied Dribbble reference. Preserve the rest of the approved VEXNOVA LABS template and keep WhatsApp as the working enquiry path.

## Confirmed findings
- The account button currently displays a tiny looping video in both the initial navigation button and the loaded account panel. A browser check confirmed that clicking it opens the sign-in panel.
- The contact section currently contains a WhatsApp enquiry card and three supporting information cards.
- The supplied reference uses rounded, overlapping purple, pink, and blue cards. You chose this colourful stacked-card direction.
- The working tree was clean when inspected. GitHub connection and sync status cannot be verified from the agent's Git commands.

## Changes
1. **Restore the account icon**
   - Replace the tiny video with a crisp person-outline icon, consistently before loading, during loading, and after the account panel opens.
   - Keep its circular appearance, make the target comfortably tappable, and provide a visible keyboard-focus state.
   - Preserve sign-in, registration, password reset, sign-out, and private profiles; do not alter authentication or profile storage.

2. **Restyle only the contact section**
   - Create a colourful rounded-card composition: a prominent purple WhatsApp enquiry card, with pink and blue supporting cards for service discussion and next steps.
   - Use slight overlap and rotation on larger screens, with an uncluttered arrangement on phones so every message and button stays readable.
   - Add gentle entrance and pointer-interaction movement. Provide equivalent keyboard feedback and disable nonessential movement when reduced motion is preferred.
   - Adapt the reference to VEXNOVA using service-related icons and decorative shapes, rather than copying its learning-platform characters or content.
   - Keep “Chat on WhatsApp”, 0798303978, and the existing international WhatsApp destination. Clearly retain the note that an account is not required and the visitor sends the message in WhatsApp.
   - Do not reintroduce a contact form or invent contact channels, prices, or availability claims.

3. **Check and save all changes**
   - Check the account icon and panel on desktop, at your current compact viewport, and on a phone.
   - Verify registration and password-reset views still open, and run the existing profile checks with a temporary test account where available.
   - Check card readability, keyboard access, reduced-motion behaviour, lack of horizontal overflow, and the WhatsApp link destination.
   - Resolve reported build errors, review the final changes, and commit all request-related changes for Lovable's normal GitHub sync.
   - Do not run a manual Git push. Lovable handles syncing commits to its connected repository; if the connection is absent or reports an error, that must be resolved in Project settings → Git. Saving code does not publish the website.

## Technical details
- Update the account triggers in `src/components/Hero.tsx` and `src/components/Account.tsx` without changing their lazy-loading or session behaviour.
- Keep the contact composition in `src/components/Contact.tsx`.
- Define any new card colours, surfaces, shadows, and motion styles through semantic tokens in `src/index.css` and corresponding Tailwind configuration, not hard-coded colour classes in components.
- Reuse existing icon and animation libraries; no new service, database migration, or media-generation dependency is required.
- Update project guidance only where needed to preserve the consistent account trigger and reduced-motion card behaviour.

## Acceptance criteria
- A recognisable person icon replaces the looping-video account icon in every loading state.
- Clicking or keyboard-activating the icon still opens the account panel.
- The contact section visibly follows the approved colourful stacked-card direction while the rest of the template remains unchanged.
- The WhatsApp action stays easy to find and works without signing in.
- Cards remain readable and usable on phones and with reduced motion enabled.
- Checks pass and changes are committed for normal GitHub sync, with any unverified sync status clearly reported.
