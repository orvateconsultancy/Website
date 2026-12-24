# Orvate Consultancy website (Astro)

    npm run dev      # edit with live reload, http://localhost:4321
    npm run build    # production site in dist/

Company details: `src/data/site.ts`. Services, industries, guides, clients and FAQs: `src/data/`.
Photos are in `src/assets/photos/`, with licences in `src/data/credits.json` (keep the /credits/ page if you keep the photos).

## Before going live
- Confirm the email, address and services. Add clients, quotes or figures only if they are real and you have permission.
- Set `formEndpoint` in `src/data/site.ts` so the contact form sends without opening an email app.
