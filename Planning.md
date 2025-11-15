# ME Promo Build – Planning

## Phase 0 – Docs & Setup (Today)
1. ✅ Create PRD, Planning, Styling docs
2. ✅ Confirm PocketBase fields + constraints
3. Define dev environment + repo structure (copy read-only assets from ME as needed)

## Phase 1 – Intake Experience
1. Scaffold static assets (HTML/CSS/JS) with Barlow Semi Condensed
2. Build lightweight form page
   - `watbenje` text input w/ placeholder
   - Character type selector (5 options)
   - 5 sliders (reuse labels/range presets)
   - Validation + Send CTA
3. Implement localStorage session handling & transition to loading page
4. Connect to PocketBase for initial record creation

## Phase 2 – AI Generation & Reveal
1. Wire API calls (reuse ME PHP endpoints or clone minimal versions)
2. Loading page polling + status messaging
3. Reveal UI: image, AI name, 5-line summary, ping sound, optional email capture
4. Endpoint to update PocketBase with generated assets + optional email send
5. Handle error/retry states

## Phase 3 – Gallery Loop
1. Build gallery page fetching latest records
2. Layout A (2x4 grid) + Layout B (2 feature cards) with auto-rotation
3. Random flip animations + timing controls
4. Auto-refresh data loop

## Phase 4 – QA & Delivery
1. Cross-device testing (iOS Safari, Android Chrome)
2. Performance + latency checks under event conditions
3. PocketBase data audit (fields populating correctly)
4. Prep deployment guide + QR instructions

## Dependencies & Risks
- AI generation latency; may need queue/backoff handling
- PocketBase auth/limits during events
- Image CDN/storage capacity
- Audio autoplay policies on mobile (ensure user interaction before ping)

## Milestones
1. **M1:** Form submission + PB record creation (ETA 1 day)
2. **M2:** AI generation + reveal experience (ETA +1 day)
3. **M3:** Gallery MVP (ETA +1 day)
4. **M4:** Polish & QA (ETA +0.5 day)
