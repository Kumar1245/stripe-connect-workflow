# Stripe – Connect to Existing Systems

Pixel-accurate recreation of the Stripe "Connect to existing systems" section using **Next.js 14** and **Tailwind CSS** only — no external UI libraries.

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS**
- TypeScript
- Zero external UI / animation libraries

## Local Setup

```bash
# 1. Clone the repo
git clone: https://github.com/Kumar1245/stripe-connect-workflow.git
cd stripe-section

# 2. Install dependencies
npm install

# 3. Run dev server
npm run dev
```

Open [http://localhost:3000]:-https://stripe-connect-helv6dsmo-kumar1245s-projects.vercel.app/ in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
app/
  layout.tsx          # Root layout + metadata
  page.tsx            # Home route (/)
  globals.css         # Tailwind base + custom utilities
  components/
    ConnectSection.tsx  # Main section component
tailwind.config.js
next.config.js
tsconfig.json
```

## Responsive Behaviour

| Breakpoint | Layout |
|---|---|
| < 768px (mobile) | Vertical stacked flow, all nodes in a column |
| ≥ 768px (md+) | Full diagram with horizontal connectors matching reference |
| ≥ 1024px (lg) | Wider spacing, larger connector gaps |

The responsiveness follows the [stripe.com/in](https://stripe.com/in) reference layout.

## Notes

- All connector lines are rendered with CSS borders (`border-style: dashed`) — no SVG libraries needed.
- The fan connector below "Orchestration" uses an inline `<svg>` with `<line>` elements.
- App icons (Salesforce, Notion, SAP, Adobe) are inline SVGs — no external image assets required.
- Snowflake badge uses an inline SVG icon.
