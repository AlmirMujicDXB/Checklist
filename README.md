# Wolfi's Bike Shop – Checklists

Live site: https://almirmujicdxb.github.io/Checklist/

| Path | What it is |
|---|---|
| `index.html` | **Checklists** home page — one card per checklist. |
| `final-check/` | **Final Check** — pre-delivery / handover inspection. |
| `dxq-facility/` | **DXQ Workshop Facility** — opening and closing checklists, sent on WhatsApp as a photo or text. |
| `weekly-inspection/` | **Weekly Inspection** — weekly team check (workstation, tools, own checklist) with photos for each mechanic under each check; photos go into the WhatsApp photo and text reports. Starts fresh every Monday. |
| `team-checklists/` | **Workshop Team Checklists** — daily / weekly / monthly / quarterly tasks for each team member, with tick boxes and a workload report. Task edits save in the browser used. |
| `training-calendar/` | **Workshop Training** — month-by-month training calendar (any month/year): topic + trainer per day, several topics per day, Completed / Video ticks, comments with links, calendar reminders, WhatsApp text/photo, Excel export. Own password (see `data-hash` in the page). |
| `daily-inspection/` | Old link — forwards to Weekly Inspection. |
| `final-check/Wolfis-Final-Check-A4-2-sided.pdf` | Print on A4 at 100% / "Actual size", **double-sided, flip on long edge**, then laminate and use with a whiteboard marker. |

## Password

All checklists ask for the workshop password once per phone (`gate.js`). To change it, put the SHA-256 of the new password in `HASH` in `gate.js`. A page can have its own password with `<script src="../gate.js" data-hash="SHA-256 of password">` (the Training Calendar does this). This keeps casual visitors out; it is not real security.

## Adding a new checklist

1. Put it in its own folder, e.g. `pre-service/index.html`, and add `<script src="../gate.js"></script>` in its `<head>` for the password.
2. In the root `index.html`, copy one card block inside `<div class="grid">` and change the number, text and links.
3. Commit and push — the new card appears on the home page.

## Using the Final Check (HTML)

- Tick **OK** or **FIX** (big tick boxes), pick from dropdowns, type notes. Picking an answer in 9.1 fills in the time automatically; the "message sent" line only appears if the call failed.
- **↺ Reset** (top bar) clears all ticks and answers for the next bike.
- **📷 Send to WhatsApp as photo** / **💬 Send to WhatsApp as text** (bottom) — the same two buttons on every checklist.
- For printing, use the A4 2-sided PDF from the home page.
- Answers save in the browser you're using until you press Reset.

## Changing the Final Check wording

The checklist text lives in `DEFAULT` near the top of the script in `final-check/index.html`. Every phone always shows that text (old edited copies saved on a phone are ignored; ticks already filled in are kept).

To rebuild the printable PDF after changing the wording, open `final-check/#duplex` in Chrome and print to PDF (A4, margins none, background graphics on), then replace `final-check/Wolfis-Final-Check-A4-2-sided.pdf`.

