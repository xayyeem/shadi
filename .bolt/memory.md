# Project memory

## Product intent & audience

- Single-page luxury Islamic wedding invitation website (Walima, "Dawat-e-Walima") for Syed Asheer Ali & Urooj Mirza; wedding details live in a centralized config object in `src` so content is editable without touching components.
- Primary audience: wedding guests, mostly opening via WhatsApp on mobile (9:16 portrait-first, fully responsive).
- Event facts (authoritative, do not alter or invent): Tuesday, 29 December 2026, 8:00 PM onwards (Asia/Kolkata); venue "The Four Season", Karelabagh, Kareli, Prayagraj. Only the Walima ceremony exists — no other ceremonies, phone numbers, or fabricated details.
- Family invitation wording references: hosts Mrs. & Mr. Syed Muzaffar Ali; groom's grandfather Late Haji Syed Akhtar Ali; bride Urooj Mirza, daughter of Mr. Mirza Niyaz Beig (Prayagraj). Closing compliments from "Syed's Family".

## Brand personality & voice

- Timeless, regal, emotionally warm; language centered on Allah's blessings, gratitude, and duas (e.g., "blessed by Allah", "your presence and duas will make our happiness complete").
- Strictly Islamic cultural framing: use "Dawat-e-Walima", never generic wedding labels; avoid Hindu wedding symbols (mandap, sindoor, mangalsutra, sacred fire) and any religious imagery inappropriate to Islamic tradition.
- Arabic calligraphy used tastefully: Bismillah on welcome screen, barakallah blessing at close, each with English translations.

## Visual design & UX direction

- Palette: Ivory #F8F5EF and Champagne Gold #C5A46D dominant; Deep Emerald #123B32 sparingly for Islamic elegance; Warm Beige #EAE0D2, Soft White, Dark Charcoal #252525 for text/accents.
- Typography: Playfair Display / Cormorant Garamond headings; Great Vibes (or similar calligraphy) for romantic accents; Inter/Lato body; dedicated Arabic calligraphy font for Islamic phrases.
- Decorative language: Islamic geometric patterns, Mughal-inspired golden arches (arch is the recurring centerpiece motif), crescent motifs, delicate florals, golden particles, ornamental borders, warm glow, textured backgrounds. Avoid cartoonish graphics, excess glitter, loud animations, clutter.
- Experience flow: cinematic welcome screen (Bismillah reveal → quote → "Open Invitation") transitioning into the invitation via an envelope/arch-opening animation; sections follow as: couple reveal (grandest section), family invitation card, date + live countdown, venue with directions, heartfelt invitation, closing blessings + footer.
- Motion: slow graceful text reveals, gold shimmer, parallax, scroll-triggered fades (Framer Motion), floating gold particles — all subtle and performant; prefer CSS over heavy libraries where possible; respect `prefers-reduced-motion`.
- Components built: WelcomeScreen, InvitationHero, IslamicOrnament, CoupleReveal, FamilyInvitation, EventCountdown, VenueSection, BlessingsSection, ShareInvitation, MusicToggle, Footer; `@/` path alias used throughout.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript, Tailwind CSS, Framer Motion, lucide-react icons; no other UI/icon/theme packages installed.
- Countdown computes against event date in Asia/Kolkata timezone; shows "The Celebration Has Begun" once started.
- Google Maps directions button uses the venue address string only — no invented coordinates.
- WhatsApp share builds a personalized message (names, ceremony, date, time, site link); Add to Calendar downloads an ICS event.
- Background music: soft ambient/instrumental track, muted by default, visible toggle appearing after invitation opens, never autoplays audibly. Current track is a placeholder royalty-free ambient — user may supply a preferred nasheed/instrumental.
- No backend/database; nothing on the invitation needs persistence. RSVP collection was noted as a possible future addition.
- Build verified clean (typecheck + production build); one fix applied to time phrasing in the share message.
- Mobile-first priority for touch targets, large readable names, and appropriately sized Arabic type.

## Open questions & assumptions

- Background music track is placeholder; confirm preferred nasheed/instrumental and provide the audio file.
- Website link for WhatsApp sharing not yet confirmed — verify the production URL before launch.
- RSVP responses (guest submissions) are not implemented; clarify if needed.
- Assumes the uploaded invitation card's ivory/pale-blue/floral/gold aesthetic only as inspiration; final palette follows the specified emerald-gold-ivory direction rather than the card's pale blue.