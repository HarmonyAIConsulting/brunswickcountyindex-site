# Index pages, private version 7, Dec 30 2026
Built from version 6 (base: live Index commit 0e723a1, still the live HEAD on Dec 30). PRIVATE. TEST ONLY. Nothing published, pushed, deployed or sent. $0.
Follows Astra's final decisions of Dec 30 2026 (10, 11, 12, 13). NEVER publish version 3. Version 6 is the rollback.

## What changed from version 6
Decision 10, paid Enhanced and Featured checkout paths are out, forms included:
1. Shared plan data (app-v8/indexPlans): the 4 Stripe checkout links are gone and both paid plans are marked "paused, not available now".
2. Add your business form: the plan picker offers Free Listing and Institutional Partnership only. A link with ?plan=enhanced or ?plan=featured now opens the plain free form. The checkout redirect after sending is gone. Intro line now says listing is free.
3. Membership page: the Enhanced and Featured cards show a grey "Not Available Now" button and "Paid upgrades are paused. Not available right now." The "Ask me about a plan" form no longer lists paid plans. Intro line says paid upgrades are paused.
4. Advertise page: the paid cards carry a "Paused" tag and a grey "Not Available Now" button; their 4 buy buttons are gone.
5. Home page: the "See your business here" preview is free only (no paid tabs, button says "List it free"), and the plans section shows the free card only.
6. The saved membership, advertise and add-your-business pages were redrawn from the app so the saved copies match (the old saved advertise page was older than the app; it now matches what the live app already draws).
7. New cache numbers for hali-chat.js and bx-home.js on every page, so browsers load the changed copies after a publish.
Decision 11: Terms section 9 keeps Brunswick Permit Radar and adds one line: "New enrollment in Brunswick Permit Radar is paused right now." Privacy already names Radar accurately, so it is unchanged.
Decision 13: both Southport room cards decoded offline (see below). Two-phone test stays deferred until the guide is online.

## Left as it is
Sunsational's existing Featured label on its listing (a paid spot already sold, no checkout). Prices still show on the paid cards, marked not available. Old app folders are rollback copies that no page loads.

## Tests on this copy (TEST ONLY)
Pages 228 of 228. Visitor guide 40 of 40 (guide byte-identical to v5/v6). Hidden street 22 of 22. Site-wide Radar check 555 of 555.
New v7 check 271 of 271 (phone and desktop): no Stripe address in any served file; all 111 pages drawn with no checkout link or paid buy button; paid plan links typed by hand open the free form; the plan picker has no paid plan; a free listing request arrives as Free Listing with no checkout; membership and advertise paid cards show Not Available Now; home preview and plans are free only; claim, take-down and correction still work; Terms show the pause line; Privacy still names Radar; card addresses a, b and the typed short address reach the Southport guide.
QR, offline: printed card A reads https://brunswickcountyindex.com/southport/?h=a and card B reads ?h=b, with two separate readers, at full, half and quarter size, blurred and dimmed: 10 of 10. The small preview picture (card.png) passes 4 of 5; at quarter size (about 56 pixels across the code) one of the two readers misses it. The printed PDF is what matters. Proof: BUILD-TOOLS/v7/qr/.

## To publish, only after Harmony's yes and the release path Astra approved (decision 12)
Lay every file except BUILD-TOOLS and the CHANGES files over commit 0e723a1 (142 files, 19 new). If the live site has moved past it, rebuild first. Undo: revert that one commit. No GitHub workaround.
