# Auth Implementation & App Store Publishing — Handoff Notes

## Project Context

Impromptu is a React Native Expo (SDK 54) app for spontaneous meetups. The backend is Supabase. The full UI is built with mock data; your job is to wire real auth and publish to stores.

**Repo:** https://github.com/ashish921998/impromptu  
**Stack:** Expo SDK 54, React Native 0.81, TypeScript strict, Supabase  
**Bundle ID (iOS):** `com.impromptu.app`  
**URL Scheme:** `impromptu://`

---

## Part 1: Auth Implementation

### What's already done

| File | Status |
|---|---|
| `lib/supabase.ts` | Supabase client configured with AsyncStorage for session persistence |
| `providers/AuthProvider.tsx` | Context provider with session state, `onAuthStateChange` listener, `signOut` working. `signInWithApple` is a TODO stub. `sendMagicLink` calls `supabase.auth.signInWithOtp` |
| `hooks/useAuth.ts` | Hook that reads from AuthContext |
| `navigation/index.tsx` | Uses `useAuth()` — shows `OnboardingScreen` when `!session`, main app when authenticated |
| `screens/OnboardingScreen.tsx` | Two buttons: "Continue with Apple" and "Continue with email". Props: `onContinueWithApple` and `onContinueWithEmail` |
| `app.json` | `scheme: "impromptu"` and `bundleIdentifier: "com.impromptu.app"` already set |
| `supabase/config.toml` | `impromptu://auth/callback` added to `additional_redirect_urls` |

### What you need to implement

#### 1. Apple Sign-In

**Install:**
```bash
npx expo install expo-apple-authentication expo-crypto
```

**Add plugin to `app.json`:**
```json
"plugins": [
  "expo-font",
  "expo-apple-authentication"
]
```

**Fill in `signInWithApple` in `providers/AuthProvider.tsx`:**
```ts
import * as AppleAuthentication from 'expo-apple-authentication';
import * as Crypto from 'expo-crypto';

const signInWithApple = async () => {
  const rawNonce = Crypto.randomUUID();
  const hashedNonce = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    rawNonce,
  );

  const credential = await AppleAuthentication.signInAsync({
    requestedScopes: [
      AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
      AppleAuthentication.AppleAuthenticationScope.EMAIL,
    ],
    nonce: hashedNonce,
  });

  const { error } = await supabase.auth.signInWithIdToken({
    provider: 'apple',
    token: credential.identityToken!,
    nonce: rawNonce,
  });

  if (error) throw error;
};
```

**Supabase Dashboard config:**
- Go to Authentication → Providers → Apple
- Enable Apple provider
- Add your Apple Service ID (from Apple Developer portal)
- No secret key needed when using native `signInWithIdToken`

**Apple Developer Portal:**
- Register an App ID with "Sign in with Apple" capability
- Create a Services ID for your bundle identifier
- Note: Apple Sign-In only works on real devices, not simulators

**Important:** This requires a dev build (`npx expo run:ios`), NOT Expo Go.

#### 2. Email (Magic Link / OTP)

`sendMagicLink` already works in AuthProvider. You need to:

1. **Build an email entry UI.** The `onContinueWithEmail` callback in `navigation/index.tsx` is currently a TODO:
   ```ts
   onContinueWithEmail={() => {
     // TODO: Show email entry UI, then call sendMagicLink(email)
   }}
   ```
   Options:
   - Add an `EmailEntryScreen` to the Auth stack
   - Or use a bottom sheet / modal on the OnboardingScreen

2. **Handle the magic link redirect.** When the user taps the email link, it opens `impromptu://auth/callback?...`. Supabase + the auth listener in AuthProvider should handle this automatically since `detectSessionInUrl: false` is set and the session is persisted via AsyncStorage. Test this flow.

3. **Supabase Dashboard:** Go to Authentication → Email Templates → Magic Link and customize the email template if desired.

#### 3. Auto-profile creation

The migration (`supabase/migrations/00001_initial_schema.sql`) includes a trigger that auto-creates a `profiles` row when a user signs up:

```sql
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
```

It pulls `full_name` and `avatar_url` from `raw_user_meta_data` (Apple provides these). Verify this works for both Apple and email sign-ups.

#### 4. Sign Out

Already implemented. Add a sign-out button somewhere — `ProfileScreen` has a settings gear icon (`onSettingsPress` prop) that's a natural place.

### Auth testing checklist

- [ ] Apple Sign-In on a real device (dev build)
- [ ] Email magic link — sends, opens app, logs in
- [ ] Session persists across app restarts
- [ ] Sign out clears session, returns to OnboardingScreen
- [ ] Profile row created in `profiles` table after first sign-in
- [ ] `onAuthStateChange` fires correctly on sign-in/sign-out

---

## Part 2: Supabase Project Setup (Remote)

### If not done already

1. Create a Supabase project at https://supabase.com/dashboard
2. Run the migration against it:
   ```bash
   supabase link --project-ref <your-project-ref>
   supabase db push
   ```
3. Copy the project URL and anon key from Settings → API
4. Create `.env` in the project root:
   ```
   EXPO_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
   ```
5. In the Supabase Dashboard → Authentication → URL Configuration:
   - Add `impromptu://auth/callback` to Redirect URLs

---

## Part 3: App Store Publishing

### Prerequisites

- Apple Developer account ($99/year) — for iOS
- Google Play Developer account ($25 one-time) — for Android
- EAS (Expo Application Services) account — free at expo.dev

### Step 1: Install EAS CLI

```bash
npm install -g eas-cli
eas login
```

### Step 2: Configure EAS

```bash
eas build:configure
```

This creates `eas.json`. Suggested config:

```json
{
  "cli": { "version": ">= 15.0.0" },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal"
    },
    "production": {}
  },
  "submit": {
    "production": {
      "ios": {
        "ascAppId": "<your-app-store-connect-app-id>"
      },
      "android": {
        "serviceAccountKeyPath": "./google-service-account.json"
      }
    }
  }
}
```

### Step 3: Set environment variables for EAS

```bash
eas secret:create --name EXPO_PUBLIC_SUPABASE_URL --value "https://xxxxx.supabase.co"
eas secret:create --name EXPO_PUBLIC_SUPABASE_ANON_KEY --value "eyJhbGci..."
```

### Step 4: Update `app.json` for stores

Fields to add/update before submitting:

```json
{
  "expo": {
    "version": "1.0.0",
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.impromptu.app",
      "buildNumber": "1",
      "infoPlist": {
        "NSCameraUsageDescription": "Upload a cover photo for your meetup",
        "NSPhotoLibraryUsageDescription": "Choose a cover photo for your meetup"
      }
    },
    "android": {
      "package": "com.impromptu.app",
      "versionCode": 1,
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#0A1620"
      }
    }
  }
}
```

**Note:** Camera/photo permissions are listed for future use (image upload for meetup cover photos). Remove if not needed at launch.

### Step 5: Build

```bash
# iOS
eas build --platform ios --profile production

# Android
eas build --platform android --profile production
```

### Step 6: Submit

```bash
# iOS — submits to App Store Connect (TestFlight / App Store)
eas submit --platform ios

# Android — submits to Google Play Console
eas submit --platform android
```

### App Store Review checklist

- [ ] App icon (1024×1024) — currently placeholder at `assets/icon.png`
- [ ] Splash screen — currently placeholder at `assets/splash-icon.png`
- [ ] Screenshots for App Store (6.7", 6.5", 5.5" iPhones; iPad if supporting)
- [ ] Screenshots for Play Store (phone + 7" tablet + 10" tablet)
- [ ] Privacy Policy URL (required by both stores)
- [ ] App description, keywords, categories
- [ ] Apple: Sign in with Apple review — Apple requires you to support account deletion if you offer Apple Sign-In
- [ ] Android: Data safety form in Play Console

### Account deletion requirement

Since the app uses Apple Sign-In, Apple requires an account deletion feature. Add this to the Profile/Settings screen:

```ts
// Delete account flow
const deleteAccount = async () => {
  // 1. Delete user data from Supabase tables (profiles, memberships, etc.)
  // 2. Call supabase.auth.admin.deleteUser() via an Edge Function (admin key required)
  // 3. Sign out locally
};
```

This needs a Supabase Edge Function since `admin.deleteUser` requires the service role key.

---

## Key Files Reference

| File | Purpose |
|---|---|
| `providers/AuthProvider.tsx` | **Your main work area** — fill in `signInWithApple` |
| `hooks/useAuth.ts` | Hook for screens to read auth state |
| `navigation/index.tsx:115-117` | TODO: wire `onContinueWithEmail` to an email entry flow |
| `screens/OnboardingScreen.tsx` | Auth UI — two buttons, ready to go |
| `lib/supabase.ts` | Client config — no changes needed |
| `supabase/config.toml` | Local dev auth config — redirect URL already set |
| `supabase/migrations/00001_initial_schema.sql` | DB schema with auto-profile trigger |
| `app.json` | Scheme + bundle ID already configured |
| `.env.example` | Template for required env vars |

---

## Design Rules (do not break)

- All colors/spacing/fonts from `constants/tokens.ts` — no hardcoded values
- Feather icons only (from `@expo/vector-icons`)
- Primary buttons: 44px height, pill radius, flat fill
- `SafeAreaView` + `useSafeAreaInsets` on all screens
- Dark theme only (`colors.bg: #0A1620`)

---

## Open Question: Admin Model

Currently there are two admin concepts:
- **`meetups.host_id`** — the person who created a meetup (controls approval queue)
- **`profiles.is_admin`** — global admin flag (used for the "Admin" badge on ProfileScreen)

This hasn't been finalized. For auth purposes, it doesn't matter — both Apple and email users get the same permissions. RLS policies already handle host-level access (only `host_id` can approve/decline requests for their meetup).
