# Impromptu

> Small meetups, happening right now.

A React Native (Expo) mobile app where admins create impromptu meetups, users
request to join via a short form, and admins approve or reject. Dark-mode,
photo-forward, restrained iOS feel.

**Status:** Clickable prototype — 9 of 9 screens, full navigation, mock data.
See [STATUS.md](./STATUS.md) for details.

---

## Quick start

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ (tested on 24.x)
- [Expo Go](https://expo.dev/go) app on your phone (iOS or Android)
- npm (comes with Node)

### Setup

```bash
git clone <this-repo-url>
cd impromptu
npm install
npx expo start
```

Scan the QR code with Expo Go. That's it.

### Switching to the onboarding screen

By default the app boots into the main feed (authenticated state). To see the
onboarding/login screen, open `App.tsx` and change:

```ts
const [isAuthenticated, setIsAuthenticated] = useState(true);
//                                                    ^^^^
// Change to false to see the Onboarding screen
```

---

## The 9 screens

| # | Screen | Mockup | Code |
|---|--------|--------|------|
| 1 | Onboarding | [`mockups/onboarding.png`](./mockups/onboarding.png) | [`screens/OnboardingScreen.tsx`](./screens/OnboardingScreen.tsx) |
| 2 | Feed | [`mockups/feed.png`](./mockups/feed.png) | [`screens/FeedScreen.tsx`](./screens/FeedScreen.tsx) |
| 3 | Feed Empty State | [`mockups/empty.png`](./mockups/empty.png) | [`screens/FeedEmptyStateScreen.tsx`](./screens/FeedEmptyStateScreen.tsx) |
| 4 | Meetup Detail | [`mockups/detail.png`](./mockups/detail.png) | [`screens/MeetupDetailScreen.tsx`](./screens/MeetupDetailScreen.tsx) |
| 5 | Request to Join | [`mockups/request.png`](./mockups/request.png) | [`screens/RequestToJoinScreen.tsx`](./screens/RequestToJoinScreen.tsx) |
| 6 | Approval Queue | [`mockups/approval.png`](./mockups/approval.png) | [`screens/ApprovalQueueScreen.tsx`](./screens/ApprovalQueueScreen.tsx) |
| 7 | Create Meetup | [`mockups/create.png`](./mockups/create.png) | [`screens/CreateMeetupScreen.tsx`](./screens/CreateMeetupScreen.tsx) |
| 8 | Profile | [`mockups/profile.png`](./mockups/profile.png) | [`screens/ProfileScreen.tsx`](./screens/ProfileScreen.tsx) |
| 9 | Notifications | [`mockups/notifications.png`](./mockups/notifications.png) | [`screens/NotificationsScreen.tsx`](./screens/NotificationsScreen.tsx) |

## Navigation flow

```
Onboarding (auth screen)
    ↓ login
TabNavigator
├── Home (FeedScreen) ──tap card──→ MeetupDetail (modal)
│                                       ↓ "Request to Join"
│                                   RequestToJoin (modal)
│   ──── FAB ──→ CreateMeetup (modal)
├── Activity (NotificationsScreen)
└── Profile (ProfileScreen) ──tap meetup──→ MeetupDetail (modal)
```

## Project structure

```
impromptu/
├── App.tsx                        # Root: fonts, auth state, navigation
├── app.json                       # Expo config
├── index.ts                       # Entry point
├── tsconfig.json
├── package.json
│
├── constants/
│   └── tokens.ts                  # Design tokens (colors, type, spacing, radii, icons)
│
├── lib/
│   └── mockData.ts                # Typed mock data for all screens
│
├── navigation/
│   └── index.tsx                  # React Navigation (stacks, tabs, modals)
│
├── screens/
│   ├── OnboardingScreen.tsx
│   ├── FeedScreen.tsx
│   ├── FeedEmptyStateScreen.tsx
│   ├── MeetupDetailScreen.tsx
│   ├── RequestToJoinScreen.tsx
│   ├── ApprovalQueueScreen.tsx
│   ├── CreateMeetupScreen.tsx
│   ├── ProfileScreen.tsx
│   └── NotificationsScreen.tsx
│
├── mockups/                       # 9 approved design PNGs
├── assets/                        # Expo default assets (icon, splash)
├── DESIGN.md                      # Design system spec
└── STATUS.md                      # What's done, what's next
```

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | React Native + Expo SDK 54 |
| Language | TypeScript (strict) |
| Navigation | React Navigation 7 (native stack + bottom tabs) |
| Fonts | Inter (Regular, Medium, SemiBold) via `@expo-google-fonts/inter` |
| Icons | Feather set via `@expo/vector-icons` |
| Gradients | `expo-linear-gradient` |

## Design system

Dark mode, photo-forward, restrained iOS feel. Full spec in [DESIGN.md](./DESIGN.md).

| Token | Hex | Use |
|-------|-----|-----|
| `bg` | `#0A1620` | Background |
| `card` | `#084C61` | Card surface |
| `primary` | `#C94840` | Primary CTA |
| `mustard` | `#E3B505` | Active state, badges |
| `aqua` | `#56A3A6` | Success, checkmarks |
| `muted` | `#4F6D7A` | Secondary text |
| `text` | `#EFEAE3` | Main text |

All values live in `constants/tokens.ts`. No hardcoded colors or sizes in screens.

## What's next

This is a clickable prototype with mock data. Next steps for a real app:

1. **Backend** — Supabase or Firebase (auth, database, storage, realtime)
2. **Real auth** — Sign in with Apple + email magic link
3. **Data wiring** — replace mock data with real queries
4. **Location** — expo-location + map picker
5. **Push notifications** — FCM/APNs
6. **Polish** — loading/error states, haptics, accessibility

See [STATUS.md](./STATUS.md) for the full roadmap.

## Open product questions

- **Admin model:** Role-based system vs per-meetup invite
- **Approval-required vs open meetups:** CTA should switch based on meetup setting
- **Location picker UX:** Not yet designed
- **Past meetups:** No history screen yet
