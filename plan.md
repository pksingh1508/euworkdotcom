# Implementation Plan

## Current Starting Point

- The app is a fresh Next.js `16.2.7` project using the App Router in `src/app`.
- Tailwind CSS `4` is already set up.
- Clerk is not installed yet.
- Available mobile screenshots in `public/UI/`:
  - `home.jpg`
  - `profile.jpg`
  - `saved.jpg`
  - `search.jpg`
  - `single_country.jpg`

## Target Flow

1. User opens the landing page.
2. User clicks the `Request Access` button in the navbar.
3. User is taken to the sign-up page.
4. User enters email and password.
5. Clerk sends an OTP / email verification code.
6. User verifies the code and the account is created successfully.
7. User is redirected to the request-access page.
8. The request-access page tells the user that access will be granted in 2 to 3 working days and that they will be notified by email.

## Step-by-Step Plan

1. Install and configure Clerk.
   - Add `@clerk/nextjs` to the project.
   - Add Clerk environment variables to `.env.local`.
   - Keep secrets out of git and document required variables in `.env.example` if needed.

2. Connect Clerk to the App Router.
   - Wrap the app with `ClerkProvider` in `src/app/layout.tsx`.
   - Add `middleware.ts` now called `proxy.ts` with Clerk middleware so Clerk auth routes work correctly.
   - Confirm the matcher only covers the expected app routes and skips static assets.

3. Replace the default home page with the landing page.
   - Update `src/app/page.tsx`.
   - Add a top navbar with:
     - website name on the left - (EU Work Support)
     - `Request Access` button on the right
   - Build a hero section focused on the mobile app.
   - Show 3 screenshots from `public/UI/`.
   - Use `next/image` for optimized image loading.
   - Make the layout responsive for desktop and mobile.

4. Decide which 3 screenshots to feature.
   - Recommended first set:
     - `home.jpg`
     - `saved.jpg`
     - `single_country.jpg`
   - Keep the implementation simple so these can be swapped later if you want `saved.jpg` or `single_country.jpg` instead.

5. Create the sign-up route.
   - Add a sign-up page such as `src/app/sign-up/[[...sign-up]]/page.tsx`.
   - Use Clerk's sign-up UI so email + password + OTP verification is handled by Clerk.
   - Configure the success redirect to `/request-access` after the user finishes verification.

6. Create the request-access page.
   - Add `src/app/request-access/page.tsx`.
   - Show a simple confirmation message, for example:
     - `Hello, we will grant you access in 2 to 3 working days.`
     - `We will also notify you by email.`
   - Keep this page minimal and clear.

7. Wire the landing page CTA to the sign-up flow.
   - Make the navbar button link to `/sign-up`.
   - Ensure this is the main call to action across the landing page.

8. Handle signed-in user behavior.
   - If a user is already signed in and visits `/sign-up`, redirect them to `/request-access` or home.
   - This avoids showing sign-up again after account creation.

9. Update metadata and branding.
   - Change the default `Create Next App` title and description in `src/app/layout.tsx`.
   - Use the actual app / website name in the navbar and metadata.

10. Polish the styling.

- Update `src/app/globals.css` only as needed for the new visual direction.
- Keep the design clean and mobile-first.
- Make sure the screenshots, spacing, button styling, and typography feel consistent.

11. Test the full flow locally.

- Start the app.
- Open the landing page.
- Click `Request Access`.
- Complete Clerk sign-up with email verification.
- Confirm redirect to `/request-access`.
- Verify the layout works on both desktop and mobile widths.

## Files Likely To Be Added Or Updated

- `src/app/page.tsx`
- `src/app/layout.tsx`
- `src/app/globals.css`
- `src/app/sign-up/[[...sign-up]]/page.tsx`
- `src/app/request-access/page.tsx`
- `middleware.ts`
- `.env.example` or setup notes for Clerk variables

## Notes

- The simplest and safest approach is to use Clerk's built-in sign-up flow instead of building a custom OTP form from scratch.
- The request-access page is only a confirmation screen; it does not grant app access automatically.
- If you want, the next step after this plan is to implement the pages and Clerk integration directly in this repo.
