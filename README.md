#setup environment

- install choco : https://chocolatey.org/install
- Installing dependencies
  - open cmd and run code : choco install -y nodejs-lts openjdk11
- Android Studio : https://developer.android.com/studio
  - While on Android Studio installation wizard, make sure the boxes next to all of the following items are checked:
    Android SDK
    Android SDK Platform
    Android Virtual Device
    If you are not already using Hyper-V: Performance (Intel ® HAXM) (See here for AMD or Hyper-V)
  - Select the "SDK Platforms" tab from within the SDK Manager, then check the box next to "Show Package Details" in the bottom right corner. Look for and expand the Android 11 (R) entry, then make sure the following items are checked:
    Android SDK Platform 30
    Intel x86 Atom_64 System Image or Google APIs Intel x86 Atom System Image
  - Next, select the "SDK Tools" tab and check the box next to "Show Package Details" here as well. Look for and expand the "Android SDK Build-Tools" entry, then make sure that 30.0.2 is selected.
- Configure the ANDROID_HOME environment variable
  Open the Windows Control Panel.
  Click on User Accounts, then click User Accounts again
  Click on Change my environment variables
  Click on New... to create a new ANDROID_HOME user variable that points to the path to your Android SDK

- Add platform-tools to Path
  Open the Windows Control Panel.
  Click on User Accounts, then click User Accounts again
  Click on Change my environment variables
  Select the Path variable.
  Click Edit.
  Click New and add the path to platform-tools to the list.

Note: You can go to link to see description: https://reactnative.dev/docs/environment-setup

Go to git : https://gitlab.paracelsoft.com/jp-market/cheat-oyama/oyama-mobile-app and clone

please go to : src/config/ change index_Exam.js => index.js

For android:
-> run: npm install -> npx react-native run-android

For IOS:
-> run: npm install -> cd ios -> pod install -> cd.. -> npx react-native run-ios

Build file APK :  
-> run : cd android && ./gradlew assembleRelease

Build file AAB:
-> run : cd android && ./gradlew bundleRelease
NOTES:

1. Edit library : node_modules -> react-native-progress -> Bar.js -> render()
   -> progressStyle{} -> add property 'borderRadius : 8'
