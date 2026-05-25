# Aranypinty - Premium Restaurant Website

A responsive one-page website for Aranypinty, a boutique brunch salon in Budapest's Palace Quarter.

## Project Structure

```
src/
├── components/
│   ├── Hero.jsx & Hero.css                    # Full-screen hero section
│   ├── Navigation.jsx & Navigation.css
│   ├── Atmosphere.jsx & Atmosphere.css        # About section
│   ├── SignatureMoments.jsx & SignatureMoments.css
│   ├── MenuPreview.jsx & MenuPreview.css
│   ├── Gallery.jsx & Gallery.css              # Image gallery (desktop grid + mobile carousel)
│   └── Contact.jsx & Contact.css              # Location & contact section
├── App.jsx                                     # Main app component
├── App.css                                     # Global app styles (mobile CTA bar)
├── index.css                                   # Global styles & theme variables
└── main.jsx                                    # Entry point
```

## Design System

**Color Palette:**
- Cream bg: `#f9f7f2`
- Deep muted blue: `#3d4a5c`
- Brass gold: `#b8956f`
- Walnut brown: `#4a3728`
- Burgundy: `#8b3a3a`
- Porcelain blue: `#4b7a9e`

**Typography:**
- Headings: Cormorant Garamond (serif)
- Body: Inter (sans-serif)

## Running the Project

```bash
# Development server (runs on http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Sections

1. **Hero** - Full-screen intro with title, subtitle, and CTA buttons
2. **Atmosphere** - About section with text and interior photo
3. **Signature Moments** - 4 elegant cards highlighting key aspects
4. **Menu Preview** - 5 menu category cards
5. **Gallery** - Desktop masonry grid + mobile horizontal carousel
6. **Contact** - Location info with embedded map
7. **Mobile CTA Bar** - Sticky bottom navigation (menu & directions)

## Image Replacement Guide

### 1. Hero Image
- **File:** `src/components/Hero.jsx`
- **Replace:** The `hero__placeholder` div with an `<img>` tag
- **Current:** Gradient placeholder
- **Update:** Change to actual hero photo in `src/components/Hero.css` `.hero__image` background

### 2. Atmosphere Image
- **File:** `src/components/Atmosphere.jsx`
- **Replace:** Inside `.atmosphere__image` div
- **Current:** Placeholder
- **Best:** Interior detail photo showing salon atmosphere

### 3. Gallery Images (6 items)
- **File:** `src/components/Gallery.jsx`
- **Current:** Placeholder cards showing title + "Replace with image"
- **Replace:** Update `galleryImages` array with real image paths
- **Desktop:** Masonry layout (alternating 3/4 and 4/3 aspect ratios)
- **Mobile:** Horizontal carousel

## Responsive Behavior

- **Desktop (769px+):** Full layout with all features
- **Mobile (<768px):** 
  - Compact hero with smaller fonts
  - Single-column layout
  - Gallery as horizontal swipeable carousel
  - Sticky bottom CTA bar (Menu + Directions)
  - Tight padding/margins for mobile experience

## Mobile CTA Bar

Sticky bottom navigation with two buttons:
- **Étlap (Menu)** - Links to menu section (blue)
- **Útvonalterv (Directions)** - Links to contact/map (gold)

Edit in `App.css` `.mobile-cta`

## Customization

- **Button styles:** Modify `.btn--*` classes in `Hero.css`
- **Spacing:** Adjust padding in each component's CSS
- **Colors:** Update CSS variables in `index.css :root`
- **Typography:** Modify font sizes in component CSS files

## Important Notes

- ✓ No opening hours section
- ✓ Contact shows only address (Puskin u. 22, Budapest 1088)
- ✓ Gallery prioritizes interior photos
- ✓ Elegant, minimal styling (not overdecorated)
- ✓ Warm, intimate brunch salon aesthetic (old Budapest vibes)
