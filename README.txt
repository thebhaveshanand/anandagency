ANAND AGENCY - EXPO APK BUILD

On a computer with Node.js installed, open a terminal in this folder:

1.  npm install
2.  npm install -g eas-cli
3.  eas login            (free account at expo.dev)
4.  eas init             (say yes to create the project)
5.  eas build -p android --profile preview

Wait 10-20 minutes. You get a download link and QR code for the APK.
Open it on your phone, download, install (allow "install unknown apps").

To change the panel later: edit panelHtml.js (the whole panel is inside it) and build again.
Orders are saved inside the app on that phone only.
