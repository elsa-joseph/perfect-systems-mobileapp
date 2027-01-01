# Perfect Systems Solution — Mobile App Starter

## Framework
React Native + Expo (JavaScript). This gives a native-feeling Android/iOS application and a practical Figma-to-code handoff.

## Run locally
1. Install Node.js LTS.
2. Extract this project.
3. Open a terminal in the project folder.
4. Run `npm install`.
5. Run `npx expo start`.
6. Scan the QR code using Expo Go, or press `a` for Android emulator / `i` for iOS simulator (macOS required for the iOS simulator).

## File structure
- `App.js` — app shell and screen switching
- `src/theme/tokens.js` — central design tokens (colors, spacing, radius, typography, icon sizing)
- `src/theme/styles.js` — shared component styles
- `src/components/BrandHeader.js` — logo placeholder and brand name
- `src/components/BottomNav.js` — touch-friendly bottom navigation
- `src/components/ServiceCard.js` — reusable service card
- `src/components/SectionTitle.js` — reusable section heading
- `src/screens/` — Home, Services, Projects, About and Contact screens

## Replace with actual Figma values
Update `src/theme/tokens.js`:
- `COLORS`: primary, accent, background, surface, text, muted, border
- `TYPOGRAPHY.family` and font sizes
- `SPACING`: xs through xxl
- `RADIUS`: card and button corner radii
- `ICONS`: icon size and stroke width

Replace the `PS` text mark in `BrandHeader.js` with your real logo asset. Replace project placeholders, phone, email, address and service copy with approved business content. Replace the placeholder project artwork with exported Figma images.

## Assumptions
- Brand palette is a provisional navy/blue with warm amber accent.
- System font is used until the Figma font family and font files are known.
- Layout uses a scrollable content area and a persistent five-item bottom tab bar.
- Content and contact details are placeholders.
- Contact form currently displays a demo confirmation; it is not connected to a backend.
- This is a native mobile app starter, not a pixel-perfect recreation of the published Figma page. Exact matching requires inspecting the source Figma frames and design tokens.
