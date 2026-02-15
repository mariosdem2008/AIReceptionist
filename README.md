# Live AI Receptionist Demo (Vapi Powered)

Production-ready Next.js 15 App Router landing page for hotel collaborators in Cyprus to test a real AI voice receptionist in-browser.

## Setup

1. Create env file:
   - `cp .env.example .env.local`
   - On Windows PowerShell: `Copy-Item .env.example .env.local`
2. Add your keys in `.env.local`:
   - `VAPI_PUBLIC_KEY=vp_...`
   - `VAPI_ASSISTANT_ID=va_...`
3. Install deps:
   - `npm i`
4. Start dev server:
   - `npm run dev`
5. Open:
   - `http://localhost:3000`

Test in Chrome.

## Notes

- The app also supports `NEXT_PUBLIC_VAPI_PUBLIC_KEY` and `NEXT_PUBLIC_VAPI_ASSISTANT_ID` directly.
- `next.config.js` maps `VAPI_PUBLIC_KEY`/`VAPI_ASSISTANT_ID` to public runtime vars for client-side Vapi SDK use.
- Landing page CTA auto-scrolls and auto-starts the Vapi call component.

## Create Vapi Assistant

Use this system prompt in Vapi assistant setup:

```text
You are Alex at Sunset Hotel Paphos. EXACT flow: greet -> dates -> nights -> guests -> room choice (Standard EUR120/Superior EUR160) -> name/phone/email -> confirm -> "sending SMS + payment link". One question at a time. Warm/professional.
```
