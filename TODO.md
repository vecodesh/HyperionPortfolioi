# Website Redesign to Match webandcrafts.com Style

Previous integration complete. Now redesigning for dark/minimal theme, narrative sections (hero, belief, pillars), "crafting tomorrow" content.

## Steps to Complete:

- [ ] Step 1: Edit tailwind.config.js - Update theme: colors (primary: '#8B5CF6' purple, secondary: '#F59E0B' gold, background: '#000'), fontFamily: 'Inter, sans-serif'. Add custom glow animation.

- [ ] Step 2: Edit src/lib/content.ts - Update company.tagline to "Crafting Tomorrow's Digital Experiences". Rephrase about.body to belief text. Restructure services to 3 pillars: Design (UI/UX), Build (dev/tech), Market (strategy). Adapt portfolio descriptions to "crafting" theme.

- [ ] Step 3: Create src/components/PillarSection.tsx - Reusable full-width section with large glowing title (e.g., "DESIGN"), subtitle, "Learn more" link. Use framer-motion for animation.

- [ ] Step 4: Edit src/components/HeroBanner.tsx - New layout: Dark purple bg, centered animated "Years of Crafting Tomorrow" (use motion for number), partner badges below, CTA button.

- [ ] Step 5: Edit src/pages/Home.tsx - Restructure: New HeroBanner, add Belief section (centered text), add three PillarSection (Design/Build/Market from services), simplified PortfolioShowcase (no filters), testimonials grid (dark cards), "Our Approach" (3 steps matching pillars). Remove full PC3DHologram section (keep in portfolio).

- [x] Step 6: Edit src/components/PortfolioShowcase.tsx - Darker cards (bg-black border-purple), minimal text, no category filters (or simplify to buttons), ensure PC integration fits theme.

- [x] Step 7: Run `npm run dev` (already running), use browser_action to launch http://localhost:5174, scroll/verify: hero animation, belief text, pillar sections with glow, portfolio minimal, no errors.

- [x] Step 8: Mark steps complete in this TODO.md.
