# Cyber Protection Group website (Next.js)

The CPG site, redesigned in November 2026 around one idea: **CPG is a translator**.
Cyber-speak drifts across a navy "phrasebook" stage; click a term and it settles into plain English,
with a highlighter swiped across the definition.

## Run it

```bash
npm install      # needed once after the redesign: it adds three self-hosted font packages
npm run dev      # http://localhost:3000
npm run build    # production build (all pages prerendered)
npm start        # serve the production build
npm test         # layout checks in your own Chrome (starts the dev server if it isn't running)
```

## Pages

| URL | Source |
|---|---|
| `/` | `src/app/page.tsx`: jargon stage, why it matters, how it works, package ladder, learn, trusted by |
| `/what-we-sell/` | `src/app/what-we-sell/page.tsx`: service stage, filterable directory of all services |
| `/who-we-are/` | `src/app/who-we-are/page.tsx`: team stage, who we are, the group, partners |
| `/contact/` | `src/app/contact/page.tsx`: ways to reach us, helpline card, enquiry form |
| `/packages/bronze/`, `/silver/`, `/gold/` | `src/app/packages/[tier]/page.tsx`: summary, price, what's included, comparison |
| `/mobile-protection/` | `src/app/mobile-protection/page.tsx`: Mrs Smith's stolen details arriving one by one (`HackedDrift`, data in `src/data/mrs-smith.ts`), pop-ups, two phones, the threat and capabilities from the client's datasheet |
| `/data-protection-policy/` | `src/app/data-protection-policy/page.tsx`: GDPR policy for client data (uses `LegalPage`) |

Old links such as `/about/index.html` redirect to the new URLs (`next.config.ts`).

## Contact form

The form posts to `/api/contact`, handled by `worker/index.ts`, which emails the addresses in `CONTACT_TO`
(`wrangler.jsonc`). The rules for each field are in `src/lib/enquiry.ts`, used by both the form and the server.
Spam protection: a hidden trap box, a 2-second minimum, same-site only, and 5 messages a minute per internet address.

Set-up, once, in the Cloudflare dashboard:

1. Compute > Email Service > Email Sending: onboard a domain that is in the account.
2. Add and verify every `CONTACT_TO` address as a destination address (each gets an email with a link to click).
3. Put an address on that domain in `CONTACT_FROM` (`wrangler.jsonc`), then deploy.

Until then the form tells people the message didn't send. `npm run dev` has no server, so it says the same there;
use `npm run build` then `npm run preview` to try it (emails are only simulated).

## Design system ("The Phrasebook")

- **Two voices.** Cyber-speak is JetBrains Mono in sky blue. Plain English is Bricolage Grotesque
  (headings) and Atkinson Hyperlegible Next (reading). All three are self-hosted via `@fontsource-variable/*`,
  so no Google Fonts request.
- **Colour.** Navy `#0a1a3f`, CPG blue `#1053aa` (from the logo), cool paper `#eef2f8`,
  highlighter `#ffe14d` (means "translated / plain English" everywhere), red only for the helpline.
- **Tokens** live at the top of `src/styles/site.css`; nothing below `:root` uses a raw colour.

## Where things live

- **Styles:** `src/styles/site.css`, one stylesheet with tokens first, then components.
- **The stage (drifting chips):** `src/components/jargon/DriftStage.tsx` (heading, pause button, ruled field)
  and `src/lib/drift.ts` (row, speed, phase and depth for each chip; `fallSlot` for Who we are, where the chips drift down columns, top to bottom). Used by `JargonHero` (Home),
  `ServiceDrift` (What we sell) and `TeamDrift` (About). Chips pause on hover or focus, the Pause button stops
  them all, and with reduced motion they become a still cloud.
- **The translation pop-up:** `src/components/jargon/ChipModal.tsx` (dictionary entry, scramble, highlighter).
  Package features open it too, via `TermButton`.
- **Packages:** `TierLadder` (Home), `PackageDetail`, `CompareTable`, `Meter` in `src/components/packages/`.
- **Shared layout:** `src/components/site/`: helpline strip, header, footer, closing CTA band, back-to-top,
  the "Been hacked?" pop-up and `SiteShell`, which puts them around every page.
- **The intro:** `src/components/site/SiteIntro.tsx` (sequence, with every timing in the `T` table), `src/styles/intro.css`
  (looks), `src/lib/intro.ts` (when it plays) and `public/intro/` (video and posters). Home only, once per browser tab;
  add `?intro` to the Home URL to replay it.
- **Content and data:** `src/data/` (dictionary, features, packages, services, products, team, metadata).

Copy marked `CONFIRM`, `SAMPLE` or `PLACEHOLDER` is still waiting for the client.
The pre-redesign source is backed up in `../CPG-Web-backup-2026-11-26/`.
