# Impromptu — Design System

Locked 2026-04-24 after 5 iteration rounds. All 9 core screens in `./*.png`.

## Palette

| Token | Hex | Use |
|---|---|---|
| `bg` | `#0A1620` | App background (dark teal-tinted near-black) |
| `card` | `#084C61` | Card surface (deep teal) |
| `primary` | `#C94840` | Primary CTA fill (coral). Flat fill, no gradient. |
| `accent-mustard` | `#E3B505` | Active state: selected filter pills, admin badges, avatar rings, toggle ON |
| `accent-aqua` | `#56A3A6` | Success/confirmation: approval checkmarks, notification badges |
| `muted` | `#4F6D7A` | Muted text, meta, captions, secondary icons |
| `text` | `#EFEAE3` | Main text (warm cream) |
| `border` | `rgba(239,234,227,0.08)` | Hairlines and subtle outlines |

## Typography

Font: **Inter** (or Söhne if licensed). Tight letter-spacing on display sizes.

| Role | Size | Weight | Color |
|---|---|---|---|
| Screen title (top bar, empty headlines) | 17pt | Semibold | `text` |
| Section / card title | 15pt | Semibold | `text` |
| Body | 14pt | Regular | `text` or `muted` |
| Button label | 14pt | Medium | White on primary; `text` on ghost |
| Meta / captions | 11pt | Regular | `muted` |
| Overlines / labels | 10pt | Medium, uppercase, letterspaced +2% | `muted` |
| Wordmark (onboarding only) | 28pt | Semibold tight | `text` |

No other sizes. If a new size looks needed, question why.

## Icons

**SF Symbols** (or equivalent line-icon set). Never mix with filled icons.

- Stroke: **1.5px uniform**, rounded terminals
- Tab-bar: **22px**
- Row / inline: **18px**
- Meta (next to timestamps, pills): **14px**
- Overlay badges (on avatars, for notification types): **12px**

## Buttons

### Primary CTA (pill)
- Height **44px**
- Radius: fully rounded (pill)
- Fill: `primary` flat, no gradient, no shadow, no glow
- Text: 14pt medium, white, centered
- Width: full-width in forms, content-hug in cards

### In-card action (rectangular)
- Height **36px**
- Radius **10px**
- Fill: `primary` flat for positive, text-only for negative
- Text: 14pt medium

### Secondary / ghost (text-only)
- No background, no border
- Text: 14pt medium in `text` or `accent-mustard` (when representing a valid-state "Next")
- Sits inline like a link

### Floating action button (feed "+")
- 48px circle
- Fill `primary` flat
- 22px SF plus icon cream

## Spacing

8px base unit. Use: 4, 8, 12, 16, 20, 24, 32, 40.

- Card internal padding: **20px** (hero cards) or **12-14px** (compact list cards)
- Screen edge gutter: **20px**
- Stack gap between cards: **12px**
- Inline gap in a row (icon + text): **8px**

## Radius

- Cards: **16px**
- In-card buttons: **10px**
- Input fields: **12px**
- Primary pills: fully rounded
- Circular avatars, obviously circular

## Surfaces

- Solid `card` color — **no gradients on surfaces**, ever.
- Hairlines use `border` token above. Never pure white or full-opacity slate.
- Photography: warm golden-hour preferred for meetup heroes. Photos carry emotional weight; the palette is cool so warm photography keeps the UI from feeling clinical.

## Motion

Not captured in mockups. For implementation:
- Standard iOS spring for push/pop transitions (no custom curves)
- Button press: 95% scale + 150ms ease-out
- Success check: aqua draw-in 300ms
- Avoid parallax or gimmicks

## Screen inventory (this set)

1. **Onboarding** — full-bleed hero, wordmark, Apple + email CTAs
2. **Feed** — filter pills + scrolling meetup cards + FAB
3. **Feed Empty State** — line illustration, clear next-action CTAs
4. **Meetup Detail** — full-bleed photo hero, info card, Request to Join
5. **Request to Join** — form with 3 fields, privacy note, Send button
6. **Admin Approval Queue** — tabbed pending/approved/declined, request cards with quote + Approve/Decline
7. **Create Meetup** — photo upload + title + when/where + description + capacity + approval toggle
8. **Profile** — avatar with mustard ring + stats + upcoming + hosted
9. **Notifications** — Activity header + All/You/Hosting tabs + rows with overlay-badged avatars

## Not yet designed

- Search / discovery filters
- Profile edit
- Meetup chat (post-join group thread)
- Settings
- Past meetups
- Location picker
- Signed-out landing for a shared meetup link

## What to name this in code

Recommended tokens naming (Tailwind or design-tokens.json):

```ts
colors: {
  bg: '#0A1620',
  card: '#084C61',
  primary: '#C94840',
  mustard: '#E3B505',
  aqua: '#56A3A6',
  muted: '#4F6D7A',
  text: '#EFEAE3',
}
```

Don't bikeshed the names. Ship.
