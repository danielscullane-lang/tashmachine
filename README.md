# tashmachine

A private set of short lessons behind a six-digit PIN.

- `index.html` is the app. Open it in a browser. No build step.
- `lessons.locked.js` holds the lessons, encrypted with the PIN.
- `lock-lessons.js` makes that file from `lessons.js`. Run `TASH_PIN=<the PIN> node lock-lessons.js` after changing a lesson or the PIN, then publish `index.html` as well, because the script updates the version number in it.
- `lessons.js` (the readable lessons) and the PIN stay out of this repository.
- Progress is saved in the browser only. Nothing is sent anywhere.
- The weekly tracker saves its answers scrambled, with a key kept inside the locked file. That key must stay the same, or saved weeks can no longer be opened.
