# ME Promo Experience – Product Requirements Document

## 1. Overview
- **Purpose:** Deliver a lightweight, mobile-first Masked Employee teaser that captures minimal inputs, generates an AI persona + image, and showcases a looping gallery for promotional events.
- **Audience:** Event visitors who scan a QR code; backstage team monitoring generated personas.
- **Constraints:**
  - Must not modify or depend on existing ME assets in-place—ME remains untouched.
  - PocketBase collection already provisioned with fields: `image`, `character_name`, `email`, `datum`, `watbenje`, `character_base`, `personality_traits`, `character_type`, `ai_summary`.
  - Font: Barlow Semi Condensed per brand guidelines (see `Styling.md`).

## 2. Core Flows
### 2.1 Player Intake
1. Player scans QR → lands on mobile form page.
2. Form collects:
   - `wat ben je?` free text (placeholder "DJ / Presentator / Magician …").
   - `wat wil je worden?` radio/list of 5 character archetypes (reuse ME list/order).
   - Five sliders (same labels/ranges as ME) to capture personality traits.
3. Player taps **Send** → Submit payload to PocketBase + trigger AI generation queue.
4. Show transition/loading page:
   - Heading: "We gaan keihard aan het werk voor je"
   - Body: "Dit duurt enkele ogenblikken"
   - Async status poll (localStorage/sessionStorage) until generation ready, then reveal.

### 2.2 Result Reveal
1. Display generated persona:
   - AI image
   - AI name format `DJ {adjective} {fancy name}` (prefix matches `wat ben je` input)
   - 5-line character description summary
2. Prompt for optional email delivery: "Waar mogen we jouw image naartoe mailen?" → email field + Send button (saves email + triggers email send if desired). Local reveal works even without email.
3. Provide subtle "ping" audio cue on reveal.

### 2.3 Gallery Loop
1. Dedicated gallery page fetching recent PocketBase records.
2. Two display modes that auto-rotate:
   - **Page A:** 2 rows × 4 cards (8 total). Each card shows image + name.
   - **Page B:** 2 cards full-width (desktop) or stacked (mobile) with names.
3. Cards randomly flip to reveal/re-hide names at staggered intervals for ambient motion.
4. Auto-loop through available personas; handles empty states gracefully.

## 3. Functional Requirements
1. **Form Page**
   - Client-side validation (required fields, slider defaults, max lengths).
   - LocalStorage object `MEpromoSession` to track submission + generation status.
   - API integration with new PocketBase endpoint + AI generation endpoints (reuse from ME but separate configs if needed).
2. **Loading/Reveal Page**
   - Polling mechanism (e.g., interval hitting lightweight status endpoint or checking local queue result).
   - Audio feedback when `image` URL becomes available.
   - Email capture optional; disable button until valid email.
3. **Gallery Page**
   - Fetch **all** available records and present them in randomized order each cycle (no 20-record cap).
   - Random flip animation per card (CSS/JS) with configurable interval.
   - Auto-advance between layouts every X seconds.
4. **PocketBase Sync**
   - Save initial record with `watbenje`, chosen character base, slider values (`personality_traits` JSON), timestamp.
   - Update same record with AI outputs: `character_name`, `ai_summary`, `image`, `character_type`, `character_base`.
   - Ensure duplicate prevention per player/device session (localStorage key or PB lookup on `watbenje + datum`).
5. **Accessibility & Localization**
   - Dutch copy as provided, but plan for quick translation swap if needed.
   - Mobile-first layout, high contrast, large tap targets.

## 4. Non-Functional Requirements
- **Performance:** Form load < 1s on 4G, gallery animations under 60fps.
- **Reliability:** Handle AI/image latency; show fallback messaging if generation exceeds timeout.
- **Security:** No ME credentials embedded. Use env-configured API keys; never expose Leonardo/OpenAI secrets client-side.
- **Scalability:** Support bursts (event traffic). Consider queue/backoff for generation.

## 5. Open Questions / Next Steps
1. Confirm AI generation path (reuse ME PHP endpoints vs. lightweight Node/PHP clone?).
2. Decide whether gallery auto-refreshes via SSE/WebSocket vs periodic fetch.
3. Determine if email sends need transactional service (Brevo/Mailgun) or simple mail() is fine.
4. Define "5 lines" constraint algorithm (truncate vs GPT prompt control).

## 6. Success Metrics
- ≥80% of scanners complete form.
- ≥90% of submissions receive AI result within 30 seconds.
- Gallery updates within 60 seconds of new persona creation.
- Zero regressions or edits to original ME codebase.
