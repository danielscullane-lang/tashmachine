/* Encrypts lessons.js into lessons.locked.js, which is what the app loads.
   Run:  TASH_PIN=<the PIN> node lock-lessons.js
   lessons.js and the PIN must never be committed. */
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');

const pin = process.env.TASH_PIN || '';
if (!/^\d{6}$/.test(pin)) { console.error('Set TASH_PIN to the six-digit PIN.'); process.exit(1); }

const box = {};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'lessons.js'), 'utf8'), box);
const text = JSON.stringify({ CATS: box.CATS, LESSONS: box.LESSONS, TICKETS: box.TICKETS, TRACK: box.TRACK });

const iterations = 2000000, salt = crypto.randomBytes(16), iv = crypto.randomBytes(12);
const key = crypto.pbkdf2Sync(pin, salt, iterations, 32, 'sha256');
const c = crypto.createCipheriv('aes-256-gcm', key, iv);
const data = Buffer.concat([c.update(text, 'utf8'), c.final(), c.getAuthTag()]);

const out = { iterations, salt: salt.toString('base64'), iv: iv.toString('base64'), data: data.toString('base64') };
fs.writeFileSync(path.join(__dirname, 'lessons.locked.js'), 'var LOCKED = ' + JSON.stringify(out) + ';\n');

/* Stamp the page with this version, so browsers never pair a new page with an old saved copy of the lessons. */
const page = path.join(__dirname, 'index.html');
const v = crypto.createHash('sha256').update(out.data).digest('hex').slice(0, 10);
fs.writeFileSync(page, fs.readFileSync(page, 'utf8').replace(/lessons\.locked\.js\?v=\w+/, 'lessons.locked.js?v=' + v));
console.log('Locked', box.LESSONS.length, 'lessons');
