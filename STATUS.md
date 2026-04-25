# Impromptu — Project Status

**Last updated:** 2026-04-25
**Phase:** Clickable prototype — 9 of 9 screens built, all navigation wired

## Tl;dr

Full clickable Expo prototype with all 9 screens, React Navigation (tabs + modals),
Inter fonts, mock data, and every navigation transition working. Ready for backend
integration.

---

## What's done

### Design (100%)

- [x] Brand direction locked: dark-teal palette + warm photography + iOS-restraint type
- [x] 5 iteration rounds, 10+ variants generated, final set approved (v5)
- [x] 9 screen mockups in `mockups/*.png`
- [x] `DESIGN.md` — full design system spec (palette, type, icons, buttons, spacing)
- [x] Typed design tokens in `constants/tokens.ts`

### Implementation (100% of prototype scope)

- [x] Expo project scaffolded (SDK 54, blank-typescript template)
- [x] All dependencies installed: react-native-safe-area-context, @expo/vector-icons,
      expo-linear-gradient, expo-image, expo-font, @expo-google-fonts/inter,
      @react-navigation/native, @react-navigation/native-stack,
      @react-navigation/bottom-tabs, react-native-screens
- [x] Inter fonts loaded via useFonts, render gated until loaded
- [x] Design tokens with font family references (`constants/tokens.ts`)
- [x] Mock data: typed objects for meetups, requests, notifications, profile (`lib/mockData.ts`)

#### Screens (9 of 9)

- [x] `OnboardingScreen.tsx` — full-bleed hero, LinearGradient fade, wordmark, Apple + email CTAs, Terms footer
- [x] `FeedScreen.tsx` — filter pills (mustard active), featured + standard meetup cards, avatar stacks, FAB, profile avatar
- [x] `FeedEmptyStateScreen.tsx` — centered illustration placeholder, headline, "Start an impromptu" CTA, secondary link, radius hint
- [x] `MeetupDetailScreen.tsx` — full-bleed hero with LinearGradient, info card, host, attendee stack, "Request to Join" CTA, back button
- [x] `RequestToJoinScreen.tsx` — event summary card, 3-field form (why/how/guest toggle), privacy note, "Send Request" CTA
- [x] `ApprovalQueueScreen.tsx` — pending/approved/declined tabs with counts, request cards with quote + approve/decline buttons
- [x] `CreateMeetupScreen.tsx` — photo upload placeholder, title/description inputs, time/location pills, guest stepper, approval toggle, "Create Impromptu" CTA
- [x] `ProfileScreen.tsx` — mustard-ringed avatar, admin badge, 3-column stats card, upcoming meetup, hosted thumbnails scroll
- [x] `NotificationsScreen.tsx` — Activity header, All/You/Hosting segmented tabs, typed notification rows with badge overlays, unread dots, EARLIER section

#### Navigation

- [x] React Navigation: `RootStack` → `AuthStack` (Onboarding) or `TabNavigator` + modal group
- [x] Bottom tabs: Home (Feed), Activity (Notifications), Profile — with Feather icons, mustard active tint
- [x] Modal screens: MeetupDetail, RequestToJoin, ApprovalQueue, CreateMeetup
- [x] All taps wired: card → Detail, "Request to Join" → RequestToJoin, FAB → CreateMeetup, profile avatar → Profile tab
- [x] Fake auth toggle: `useState(true)` — set to `false` to see Onboarding flow
- [x] TypeScript: zero errors in strict mode

---

## What's remaining

### Backend (0%)

Pick one:

- [ ] **Supabase** (Postgres + auth + storage + realtime)
- [ ] **Firebase** (Firestore + auth + storage + FCM)
- [ ] **Custom** (your own API)

Needed regardless:

- [ ] **Auth flow** — Sign in with Apple (required for iOS), email magic link
- [ ] **Data schema** — users, meetups, requests, approvals, attendees, notifications
- [ ] **Image upload** (meetup cover photos, avatars)
- [ ] **Real-time updates** (new requests → host, approval → user)

### App logic (0%)

- [ ] **Feed query** — nearby meetups, time-filtered (Tonight / This week / etc.)
- [ ] **Location permission + geocoding** (expo-location, Maps SDK)
- [ ] **Request submission** + validation
- [ ] **Admin approval flow** — optimistic update + undo
- [ ] **Notifications** — push via FCM/APNs, in-app activity feed
- [ ] **Deep links** — share-a-meetup URL that opens Detail
- [ ] **Admin vs user permissions**

### Polish (0%)

- [ ] **App icon + splash screen** (proper assets)
- [ ] **Loading states** for every screen
- [ ] **Empty states** beyond Feed
- [ ] **Error states** — failed requests, no network
- [ ] **Accessibility audit** — screen reader labels, tap target sizes
- [ ] **Pull-to-refresh** on Feed and Activity
- [ ] **Haptics** on primary actions
- [ ] **FeedEmptyState** integration — swap to empty view when feed has no data

---

## Open product questions (flagged, not decided)

- **Admin model:** Role-based system vs per-meetup invite? Needs data-model decision before backend.
- **Approval-required vs open meetups:** Feed CTA currently shows "Join" — should switch
  between "Join" and "Request to Join" based on meetup's `requiresApproval` setting.
  The data model has the flag; the UI swap is not yet implemented.
- **Location picker UX:** Currently a static placeholder pill ("Bushwick rooftop") in
  CreateMeetup. No map, address search, or GPS integration designed yet.
- **Hero photos:** Stock photos from Unsplash won't scale. Need user-uploaded or curated library.
- **Past meetups screen** — users will want history of attended meetups.

---

## How to run

```bash
cd ~/impromptu
npx expo start
```

Scan QR with Expo Go. Set `isAuthenticated` to `false` in `App.tsx` to see the onboarding flow.

## File map

```
impromptu/
├── App.tsx                      # Root: fonts, SafeAreaProvider, navigation
├── app.json                     # Expo config
├── constants/
│   └── tokens.ts                # Design tokens (colors, type, spacing, etc.)
├── lib/
│   └── mockData.ts              # Typed mock data for all screens
├── navigation/
│   └── index.tsx                # React Navigation setup (stacks, tabs, modals)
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
├── mockups/                     # 9 approved design PNGs (reference)
├── DESIGN.md                    # Design system spec
├── README.md
└── STATUS.md                    # This file
```
