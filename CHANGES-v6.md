# Index pages, private version 6, Dec 30 2026
Built from version 5 (base: live Index commit 0e723a1, still the live HEAD on Dec 30). PRIVATE. TEST ONLY. Nothing published, pushed or sent.
NEVER publish version 3.

## What changed from version 5
Permit Radar is on hold, so every Radar link is out of the Index, site-wide (Prompt 02: "Remove Radar and See plans from drafts").
1. Top menu "Permit Radar" button, the "Permit Radar For Contractors" item in the Partner With Us menu, and the footer "Permit Radar for Contractors" link: removed from the shared app (app-v8/index-CquxQZDH.js) and from every saved page (108 links in 70 pages).
2. Home page: the Permit Radar section (8 new homes on one street, RADAR49 price line) and the two "Permit Radar" picks in the home lists are removed, in the saved page and in the app.
3. "See plans" link on claimed business pages: removed from the business page app (app-v8/BusinessProfilePage-BLY6D8Nc.js) and from the 8 saved claimed pages.
4. Hali text on the Index no longer mentions Permit Radar (app answer text and hali-chat.js greeting).

## Left as it is, on purpose
- Paid Featured and Enhanced plans: 4 Stripe checkout links still show on /, /advertise/ and /membership/ (and in the Add your business plan chooser). Prompt 02 says pausing paid entry on the Index needs its own approval, so this is a question for Astra, not done here. Ready to remove in a v7 on a yes.
- Terms and Privacy still name Brunswick Permit Radar as a service of the company (legal text, no links).
- Old app folders (app-dec22, app-v3, app-v4, app-v7, assets) are rollback copies that no page loads. Untouched.
- Free listing, claim, correction and take-down paths: unchanged and tested. Sunsational's street stays hidden.

## Tests on this copy (TEST ONLY, nothing published)
Pages 228 of 228 (two v5 checks flipped on purpose: claimed page now has no See plans, home page now has no Radar).
Visitor guide 40 of 40 (rebuilt guide is byte-identical to v5).
Hidden street 22 of 22.
New site-wide check 555 of 555: all 111 pages, saved file plus drawn at phone and desktop width, no Radar link, no See plans, no Permit Radar wording outside Terms and Privacy, menus opened, no page errors.
Proof files: BUILD-TOOLS/v6/.

## To publish, only after Harmony's yes
Lay every file except BUILD-TOOLS and the CHANGES files over commit 0e723a1 (135 files, 19 of them new). If the live site has moved past it, rebuild first. Undo: revert that one commit.
