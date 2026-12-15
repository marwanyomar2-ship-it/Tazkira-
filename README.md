# تَذْكِرَة (Tazkira)

Arabic-first Islamic companion app. This repository contains the existing single-page app and the Android packaging pipeline.

## Android APK

Open **Actions → Build Tazkira Android APK** and select **Run workflow**. When the workflow completes, download the `tazkira-android-debug` artifact and extract `app-debug.apk`.

The APK is a debug build for direct testing, not a Play Store release or a signed production release.

## Offline behavior

- The app shell and same-origin static assets are cached by the service worker for repeat launches.
- App preferences and user progress already use local storage; edits remain on the device while offline.
- Audio tracks that the user explicitly downloads are stored in IndexedDB by the existing app.

## What still requires internet

- First installation / first load and initial cache population.
- Supabase sign-in, account creation, cloud backup, and cross-device synchronization.
- Live radio streams, remote audio that has not been downloaded, AI responses, remote maps/search, and live data feeds.
- Some Quran text/tafsir content is only available after it has been fetched and cached by the app; the entire Quran/tafsir corpus is not yet bundled for guaranteed first-launch offline access.

This is an offline-capable shell with local persistence, not yet a guarantee that every feature works without a network. Test on a real Android device in airplane mode before calling the offline work complete.
