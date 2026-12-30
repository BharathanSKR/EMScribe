# EMScribe — build brief

Voice-first patient care reports and hospital handoff for EMS. A **portfolio demo** with **synthetic data only**: never real patients. It will be published publicly (link on a resume), so it must work for a stranger with no setup.

## Constraints
- Free tools only. No paid APIs, no API keys shipped to the browser.
- Everything runs in the browser. No server for v1.
- Show a banner on every page: "Demo with synthetic data. Not for clinical use."
- Hospitals are **fictional names at real Maryland locations**. ED load and inbound ambulances are **simulated** and labelled "Simulated".

## Stack
- Next.js (App Router, static export) + React + TypeScript (strict) + Tailwind CSS
- Storage: IndexedDB via Dexie, behind one data-access module (so Supabase can replace it later). Seed synthetic data on first load; "Reset demo" button.
- Voice: Whisper in the browser (transformers.js, small English model, lazy-loaded) with the Web Speech API as a fast fallback.
- Extraction: rule-based parsers for vitals, doses, routes, times, allergies; keep an interface so an LLM can be plugged in later.
- Routing: openrouteservice or OSRM for drive time; fall back to straight-line distance x road factor if the API is unavailable.
- PDF: pdf-lib in the browser.
- Tests: Vitest (unit, especially extraction and ranking) + Playwright (one happy-path run).
- Hosting: Cloudflare Pages (free). CI with GitHub Actions.

## Design (follow the wireframes)
- The approved wireframes are static HTML files in `Design/Wireframes/` (see its README). Open them in a browser and match each screen's layout, content and styling; rebuild them as React + Tailwind components rather than copying inline styles.
- Desktop first, 1440 px. One light theme. Elegant, calm, professional, positive. Few colors.
- Header: flat #26467F, white text, 60 px. Logo + "EMScribe", Home button, breadcrumb, reassess timer during a run, sync status, user "K. Patel · EMT-P · Medic 14". Keep it flat (no gradient).
- Page #F6F7F9; white cards, 1px #E5E7EB border, radius 14. Primary blue #2F5BEA, tint #EEF2FD, blue text #2445C2. Ink #111827, muted #6B7280. Navy #0E1B33 for a few highlight panels.
- Red only for "Priority 1" and out-of-range vitals. Font Inter, tabular numbers.
- Not-yet-confirmed (heard by voice) fields: dashed blue outline + heard phrase + confidence %.
- Buttons at least 44 px tall.

## Screens
1. **Home**: greeting + shift; "New run" and "View previous runs" cards; stats (runs today, runs this month, avg time to close, reports to finish); recent runs table; runs-this-month by complaint chart.
2. **Previous runs**: search, status filter, date range, paginated table → Run detail.
3. **Run detail**: closed run, read-only banner, Add addendum, Handoff PDF; same step bar, audit trail, notes.
4. **New run** layout: step bar (Intake, Clinical record, Destination, Handoff, Close run) with status under each step; main area; right column 340 px with Audit trail (time chip + title + who/detail lines, no color coding; "Run activity · local time") and Notes (add note, mic). Footer: Back · "Step n of 5 · saved automatically" · next-step button. No big patient title row above the step bar.
   - **Step 1 Intake**: before recording, a large central Record button ("Tap to start recording", hold Space to talk), plus "Type the report" / "Fill fields by hand". While recording: live transcript, Edit by typing, Edit by voice ("change heart rate to 92", "delete the last sentence") with Undo, Stop recording. Extracted fields with heard phrase, confidence, Confirm/Edit, "Confirm all high-confidence".
   - **Step 2 Clinical record**: vitals tiles, Add vitals; voice-recorded treatments ("gave aspirin 324 mg by mouth at 02:14") extracted into Medication, Dose, Route, Time, Given by, Response to confirm; treatments table.
   - **Step 3 Destination**: context tiles (suspected condition, required center, protocol). "How ranking works" hover tooltip. Ranked hospital cards: effective minutes, "drive + penalty · miles", capability tags, ED beds in use % bar, ambulances inbound, reason, Choose. Optional reason for choice.
   - **Step 4 Handoff**: EMRC radio strip + Mark as given; SBAR cards from confirmed fields only; detail tiles; Handoff PDF panel (preview, Download, Send to ED (simulated), Print); PDF regenerates when confirmed fields change.
   - **Step 5 Close run**: at-hospital checklist (arrived, MRN, arrival vitals, patient signatures, nurse transfer of care); required-fields completeness by section with links to gaps; narrative drafted from confirmed fields, editable by voice; Save and finish later; Submit and go back in service (disabled until complete) → Home.
- "Try a sample run" button that plays a pre-recorded synthetic EMT report, for visitors without a microphone.

## Hospital ranking (draft logic, show it in the tooltip)
1. **Protocol and capability filter** (after Maryland Medical Protocols for EMS): STEMI → Cardiac Interventional Center; stroke → stroke center of the right level (thrombectomy-capable for suspected LVO); major trauma → trauma center by field triage; burn, pediatric, perinatal → those centers; other conditions → hospital must offer the needed service (orthopedics, labor and delivery, psychiatry...). Hide the rest, and say why when asked.
2. **Effective time = drive time + ED load penalty**: under 80% of capacity +0 min, 80–100% +5, over capacity +15. Penalties are settings.
3. Sort lowest first; ties go to fewer ambulances inbound. The EMT always chooses.

## Synthetic data
- ~15 fictional hospitals at real Maryland coordinates with designations and services.
- 40+ past runs for the home stats and history; 3–4 scripted sample reports (STEMI, stroke, trauma, fracture) with matching audio or transcript.
- All names, times and patients invented.

## Milestones
1. Scaffold, design tokens, layout shell, banner, deploy to Cloudflare Pages.
2. Synthetic data + Dexie store + Reset demo.
3. Home, Previous runs, Run detail.
4. Steps 1–5 with sample data (clickable end to end).
5. Real voice, extraction, ranking, PDF, sample-run mode.
6. README with screenshots, then make the repo public.
