# ME Promo – Styling Guide

## 1. Typography
- **Primary Font:** Barlow Semi Condensed (Google Fonts)
  - Include weights 400, 500, 600, 700.
  - `body` defaults to 400.
  - Headings use 600/700.
- **Fallback Stack:** `"Barlow Semi Condensed", "Helvetica Neue", Arial, sans-serif`.
- **Line Height:** 1.4 body, 1.2 headings.
- **Letter Spacing:** +0.02em for uppercase labels.

## 2. Color Palette
| Purpose | Color | Usage |
| --- | --- | --- |
| Background Dark | `#05060B` | Global background, gallery backdrop |
| Accent Neon | `#FDEE21` | Primary buttons, highlights |
| Accent Pink | `#FF4FD8` | Slider active track, hover states |
| Secondary Cyan | `#37F0FF` | Status text, subtle highlights |
| Neutral Light | `#F5F5F9` | Body text on dark surfaces |
| Neutral Mid | `#6E6F80` | Secondary text, labels |
| Error Red | `#FF4B6E` | Validation errors |

## 3. Layout Principles
- Mobile-first (375px baseline). Max width 480px for form card.
- Use generous padding (24px) and rounded corners (20px) for cards.
- Background gradient suggestion: `linear-gradient(135deg, #05060B 0%, #121527 100%)`.

## 4. Components
### Buttons
- Height 56px, pill radius 28px.
- Primary: accent neon background, dark text `#05060B`.
- Disabled: `#2A2B35` background, text `#6E6F80`.
- Add subtle glow: `box-shadow: 0 10px 30px rgba(253, 238, 33, 0.25)`.

### Inputs & Sliders
- Inputs: dark field `#0E111F`, 2px border `#2C2F45`, focus border accent pink.
- Text placeholder color `rgba(245,245,249,0.4)`.
- Sliders: track `#1D2035`, active track accent pink, thumb 20px circle with cyan border.

### Cards (Gallery)
- Use glassmorphism overlay: `background: rgba(14, 17, 31, 0.65); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.08)`.
- Names uppercase, weight 600, letter spacing 0.08em.
- Random flip animation: CSS 3D transform `rotateY(180deg)` with 0.8s duration, perspective 1200px.

> **Note:** Avoid green accents entirely to keep promo branding aligned with neon yellow/pink palette.

## 5. Motion & Audio
- Loading page: subtle pulsating dots using keyframes opacity 0.3→1.
- Gallery flips triggered with randomized delays (2–6s).
- Reveal ping sound subtle (<0.5s), triggered on user interaction to comply with mobile autoplay.

## 6. Assets
- Store AI images at 3:4 ratio, max width 640px.
- Ensure consistent corner radius (16px) for images.

## 7. Accessibility
- Maintain contrast ratio ≥ 4.5 for text vs background.
- Provide focus styles (glow border) for keyboard navigation.
- Support reduced motion media query by disabling flip animations and substituting fade transitions.
