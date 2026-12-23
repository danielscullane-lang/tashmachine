# tashmachine

A private set of short lessons behind a six-digit PIN.

- `index.html` is the app. Open it in a browser. No build step.
- `lessons.locked.js` holds the lessons, encrypted with the PIN.
- `lock-lessons.js` makes that file from `lessons.js`. Run `TASH_PIN=<the PIN> node lock-lessons.js` after changing a lesson or the PIN.
- `lessons.js` (the readable lessons) and the PIN stay out of this repository.
- Progress is saved in the browser only. Nothing is sent anywhere.
