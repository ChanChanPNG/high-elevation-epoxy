# High Elevation Epoxy — v1 client preview

Static HTML/CSS/JavaScript. No runtime dependencies or framework. Single scrolling homepage and four standalone legal pages. Run `npm run dev` then open http://localhost:5173. Deploy this directory with Vercel (Framework: Other; build command: npm run build; output directory: public).

## Preview behavior
- Noindex in HTML and Vercel response headers.
- Client Preview dialog appears on every page load, refresh, and browser history restore.
- Quote form is disabled. No collection, submission, tracking or SMS integration.
- Phone and Wayfinder links are real links; navigation and FAQ work.

## Before launch
1. Replace the quote placeholder with the supplied GHL embed. Confirm visible disclosures, optional unchecked consent, and mobile height.
2. Confirm legal policy facts: hosting, CRM, actual data retention, communication programs, postal address, business contact and any analytics. Current legal pages explicitly describe this preview; do not publish as final operational policies.
3. Verify written warranty and referral terms with the business.
4. Verify image loading and appearance after deployment. The original logo and five project images are served from `/assets/`.
5. Remove preview dialog and noindex from HTML and vercel.json only when launch is authorized.

## Content sources
- https://www.he-epoxy.com/
- https://www.he-epoxy.com/about
- https://www.he-epoxy.com/services
- Visual reference: user-provided Westlake Tint screenshots. No Westlake copy, images or testimonials reused.
- Primary brand color: #1C67C6.

`build.py` generates HTML and assembles public/. CSS and JS are edited directly. Rerun `python3 build.py` after changing generated content.

Requested delivery directory: /Users/chance/Documents/ChatGPT/Waypoint Site Builder 🌎/high elevation epoxy/v1 [draft]
This session could only write in its active workspace; delivery to that folder remains outstanding.
