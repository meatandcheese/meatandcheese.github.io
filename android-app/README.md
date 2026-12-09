# Meat & Cheese App

This is a separate Capacitor mobile-app project built from the uploaded Meat & Cheese website source. The original website folder is not modified. Existing Supabase project configuration and website features are retained in `www/`.

## Requirements
- Node.js 20 or newer
- Android Studio + Android SDK for Android builds
- macOS + Xcode for iOS builds (Apple requires a Mac to produce/sign the App Store build)

## Setup on Windows (Android)
Open PowerShell in this folder and run:

```powershell
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

In Android Studio, wait for Gradle sync, then use **Build > Generate Signed Bundle / APK**. Choose **Android App Bundle (AAB)** for Google Play; choose APK for direct device testing.

## iPhone / App Store
On a Mac with Xcode installed:

```bash
npm install
npm run build
npx cap add ios
npx cap sync ios
npx cap open ios
```

Configure signing and App Store Connect in Xcode, then Archive and upload.

## Google OAuth setup required before release
The app uses the same Supabase project as the website. In Supabase Authentication URL Configuration, add this redirect URL:

`meatandcheese://auth/callback`

Also verify the Google provider is enabled and its OAuth client has the Supabase callback URL configured. The native app's Google sign-in bridge uses this deep link. The website's normal HTTPS login redirect remains unchanged.

## Important checks before store submission
- Verify Supabase Auth redirect allow-list and Google OAuth on a real Android device.
- Verify payment provider hand-off/return URLs on device. Payment gateway configuration may require adding the app callback URL with the provider.
- Confirm privacy policy, support contact, business details, screenshots, store listing, age rating, and Apple/Google developer account requirements.
- Test order submission, duplicate-tap protection, order history, admin updates, offline state, and push notifications if later added.

`www/` contains the supplied website and assets. `admin-panel-88.html` is preserved as a web admin page; it is not exposed as a customer app tab.
