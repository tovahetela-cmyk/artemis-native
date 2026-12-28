# Artemis Native Android

Expo / React Native Android starter for Artemis by Etela Technologies Solutions (E-Tech).

## Important integration note
This project preserves the existing AppDeploy backend and calls its scan and history endpoints. The backend currently requires authenticated bearer tokens. The existing web application's browser session is not automatically available to a native app, so a supported native sign-in/token exchange must be implemented before real authenticated scans can work. Do not paste secrets into source code or commit them to GitHub.

## Build an installable APK
1. Open this repository in Expo's EAS Build workflow and create/link an Expo project.
2. Replace the placeholder EAS project ID in app.json with the project ID Expo assigns.
3. Install dependencies and run `npx expo install --fix`.
4. Run `eas build --platform android --profile preview`.
5. Download the APK from the completed EAS build page.

The preview profile is configured to produce an APK. The production profile produces an Android App Bundle.

## Existing services
- Web app remains at https://artemis-py2sx6.v2.appdeploy.ai/
- API base: https://api-v2.appdeploy.ai/app/artemis-py2sx6

This is a buildable starter, not a security-certified release.