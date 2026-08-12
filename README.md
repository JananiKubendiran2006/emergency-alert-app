# Emergency Alert App (React Native + Expo + Firebase)

A simple mobile app that displays live emergency alerts (image + message)
published in real time via Firebase Firestore. Includes optional
email/password login (Firebase Auth) with a "skip login" guest option.

## What's inside
- `App.js` — switches between Login and Alert screens based on auth state
- `screens/LoginScreen.js` — Firebase email/password login (auto-creates
  account if it doesn't exist yet, for quick demo purposes) + "Skip login"
- `screens/AlertScreen.js` — shows the latest emergency alert (image + text)
  in real time, and has a small form to publish a new alert to Firestore
- `firebaseConfig.js` — put your Firebase project keys here

## 1. Create a free Firebase project (5 min)
1. Go to https://console.firebase.google.com → **Add project**
2. Inside the project: **Build → Authentication → Sign-in method →
   Email/Password → Enable**
3. **Build → Firestore Database → Create database → Start in test mode**
   (fine for a demo/interview build)
4. Project settings (gear icon) → scroll to "Your apps" → click the
   **Web** icon (`</>`) → register an app (no need to add Hosting)
5. Copy the `firebaseConfig` object it shows you and paste the values
   into `firebaseConfig.js` in this project

## 2. Install dependencies
You'll need Node.js installed (https://nodejs.org, LTS version). Then, in
this project folder:

```bash
npm install -g expo-cli eas-cli   # one-time global install
npm install                       # installs project dependencies
```

## 3. Run it locally first (sanity check)
```bash
npx expo start
```
Scan the QR code with the **Expo Go** app (install from Play Store) on
your Android phone — the app should open and run instantly. Test the
login/skip flow and try publishing an alert.

## 4. Build the debug APK
The easiest path is Expo's cloud build service (EAS), which is free for
this kind of build and needs no Android Studio setup:

```bash
eas login          # sign in / create a free Expo account
eas build:configure
eas build -p android --profile preview
```

This creates a `preview` profile that outputs an installable `.apk`
(instead of the Play-Store `.aab` format). If prompted, choose:
- **Android build type: APK**

When the build finishes, EAS gives you a download link — that `.apk` is
what you send to the interviewer, or install directly on a phone via
`adb install app.apk`.

### Alternative: build fully offline with Android Studio
If you'd rather not use EAS's cloud build:
```bash
npx expo prebuild -p android
cd android
./gradlew assembleDebug
```
The debug APK will appear at
`android/app/build/outputs/apk/debug/app-debug.apk`.

## Notes for the interview
- Firestore collection used: **`emergencyAlerts`**, each document has
  `title`, `message`, `imageUrl`, `timestamp`.
- The app listens to Firestore in **real time** (`onSnapshot`) — publish
  an alert from one device/browser and it appears instantly on another.
- Auth is optional by design per the task — guests can view + publish
  alerts too, matching the "optional but preferred" requirement.

## 📱 Download APK
[Click here to download the APK](https://drive.google.com/file/d/1eaAJZTaD4k2TXf1ECuwoTV_kEkS_5MpT/view?usp=sharing)