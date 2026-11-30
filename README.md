# Wolfi's Bike Shop – Checklists

Live site: https://almirmujicdxb.github.io/Checklist/

| Path | What it is |
|---|---|
| `index.html` | **Checklists** home page — one card per checklist. |
| `final-check/` | **Final Check** — pre-delivery / handover inspection. |
| `dxq-facility/` | **DXQ Workshop Facility** — opening and closing checklists, sent on WhatsApp as a photo or text. |
| `daily-inspection/` | **Daily Inspection** — daily team check (workstation, tools, own checklist), sent on WhatsApp. |
| `final-check/Wolfis-Final-Check-A4-2-sided.pdf` | Print on A4 at 100% / "Actual size", **double-sided, flip on long edge**, then laminate and use with a whiteboard marker. |

## Password

All checklists ask for the workshop password once per phone (`gate.js`). To change it, put the SHA-256 of the new password in `HASH` in `gate.js`. This keeps casual visitors out; it is not real security.

## Adding a new checklist

1. Put it in its own folder, e.g. `pre-service/index.html`, and add `<script src="../gate.js"></script>` in its `<head>` for the password.
2. In the root `index.html`, copy one card block inside `<div class="grid">` and change the number, text and links.
3. Commit and push — the new card appears on the home page.

## Using the Final Check (HTML)

- Tick **OK** or **FIX** (big tick boxes), pick from dropdowns, type notes. Picking an answer in 9.1 fills in the time automatically; the "message sent" line only appears if the call failed.
- **WhatsApp photo** opens the phone's share menu with a picture of the filled-in checklist — pick WhatsApp. **WhatsApp text** opens WhatsApp with a written summary.
- **Reset** clears all ticks and answers for the next bike.
- For printing, use the A4 2-sided PDF from the home page.
- Answers save in the browser you're using until you press Reset.
