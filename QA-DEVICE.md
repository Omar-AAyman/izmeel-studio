# Manual device QA

Run on a real **iPhone (Safari)** and a real **Android phone (Chrome)** against the live preview URL. Check both `/en` and `/ar`. Tick each box per device.

| Check | iPhone Safari | Android Chrome |
|---|---|---|
| **Keyboard tab order** (external keyboard, or Tab on desktop DevTools device mode): focus moves in visual order, every control shows a visible focus ring, no focus traps | ☐ | ☐ |
| **Skip link**: first Tab shows "Skip to content"; Enter jumps to main content and the next Tab lands inside it | ☐ | ☐ |
| **Mobile menu**: opens and closes; **Esc** (hardware keyboard) closes it and returns focus to the menu button; focus stays inside while open; page behind does not scroll | ☐ | ☐ |
| **Form labels** (`/contact`): every field has a visible label; tapping a label focuses its field; error messages are announced and tied to their field; correct mobile keyboard (email, tel) | ☐ | ☐ |
| **Reduced motion**: enable Reduce Motion (iOS: Settings → Accessibility → Motion; Android: Remove animations). Hero, loader, scroll reveals and 3D scene are static or simplified; nothing essential is lost | ☐ | ☐ |
| **RTL** (`/ar`): layout mirrors, text is right-aligned, arrows and chevrons point the right way, no clipped or overlapping text, numbers and Latin names read correctly, language switch keeps the same page | ☐ | ☐ |
| **General**: no horizontal scroll at 360–430 px width; tap targets at least 44 px; text readable at 200% zoom; no console errors | ☐ | ☐ |

Notes / bugs found:

-
