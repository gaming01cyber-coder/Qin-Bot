# Qin-Bot v2.1 — 128 fitur, AI Talk jadi fitur utama

Bot WhatsApp Baileys **7.2.4**, struktur modular per kategori.

## Struktur

```
index.js            titik masuk
config.js           semua pengaturan (tanpa .env)
core/
  connection.js     koneksi + pairing code
  handler.js        pesan masuk -> command / pilihan list
  loader.js         registry plugin (rekursif, anti command dobel)
lib/
  frame.js          TEMPLATE BINGKAI — gaya bingkai hanya diubah di sini
  message.js        dekorasi kirim: auto-frame, reply status, thumbnail lokasi
  db.js             database ekonomi/limit (dulu nyasar di plugins/)
  media.js          helper gambar AI
plugins/<kategori>/<command>.js
db/  media/  tmp/
```

Kategori: main, info, group, fun, game, rpg, ai, anime, downloader,
search, tools, sticker, owner, auto, system.
Total 128 fitur tampil, 265 command + alias.

## Yang berubah dari versi lama

- Plugin datar 75 file -> `plugins/<kategori>/`, kategori diambil dari
  nama folder (tidak ada lagi FUN/fun/Fun).
- Command dobel dibereskan: `img` milik toimg, `neko` milik neko.js
  (file satunya jadi `!nekos`), `song` milik play, `ytv.js` yang
  duplikat persis ytmp4 dibuang.
- Varian menu lama (menu2, menu3, m4) dibuang. Satu menu saja:
  thumbnail **location message** + **list message** per kategori.
  Pilihan list diteruskan handler jadi command.
- Semua teks bot otomatis memakai bingkai `lib/frame.js`
  (bingkai gaya lama di dalam plugin dibongkar lalu dibingkai ulang).
  Matikan lewat `AUTO_FRAME: false` di config, atau per pesan
  dengan `{ text, noFrame: true }`.
- Bubble balasan tampil sebagai **reply status**
  (`STATUS_REPLY` di config; per pesan: opsi `noStatusReply: true`).
- Baileys dipin persis `7.2.4`. Dependensi yang tidak dipakai
  dibuang, `cheerio` yang hilang ditambahkan.
- `autorespon` sekarang benar-benar jalan (dulu handler lama
  tidak pernah memanggilnya), `detect` dipakai saat command salah ketik,
  `allmenu` tidak lagi bergantung `global.tempMenu`.
- Path database diseragamkan ke `db/`, folder sementara cukup `tmp/`.

## Jalanin

```bash
npm install
npm start
```

Nomor pairing & owner di `config.js`. Isi `TMDB_API_KEY` kalau mau
`!film` jalan. Beberapa fitur butuh `yt-dlp` / `ffmpeg` terinstall
di sistem (play, ytmp3, ytmp4, sticker, brat).

## Tambah plugin

Salin `template-plugin.js.example` ke `plugins/<kategori>/<nama>.js`.
Command utama tampil di menu, alias tetap jalan tapi tidak memenuhi menu.

## AI Talk (fitur utama)

Seperti Orion: Qin ikut nimbrung obrolan grup. Nyalakan per grup
(khusus owner) dengan `!aitalk on`. Dipanggil nama "Qin", di-reply,
atau di-tag pasti dibalas; pesan lain dibalas acak (default peluang
12%, jeda 90 detik, maks 60/hari). Mode per grup: `!aitalk mode
teks|audio|mix` — audio memakai voice note laki-laki Ardi.
Atur juga `!aitalk chance 15`, `cd 120`, `max 60`, lihat `!aitalk status`.
Otaknya Gemini (`GEMINI_API_KEY` di config), cadangan OpenRouter
kalau `OPENROUTER_API_KEY` diisi.

Fitur ngaco lama dibuang (fxmenu/bug, testing premium palsu, tes,
hack palsu) dan diganti 64 fitur baru: AI (ai, ringkas, terjemah,
jelaskan, koding, ide, caption, cerita, suara), grup (welcome,
antilink, antitoxic, mute, rules, absen, poll, tagadmin,
groupinfo), fun/game (pantun, gombal, suit, tebakangka, kuis,
hangman, tarung, sambungkata, dll), RPG (daily, toko, inventori,
transfer, leaderboard), tools (qr, password, hash, encode/decode,
suhu, cuaca, sholat, gempa, wiki), search, info, owner, sticker,
anime, daftar, dan tiktokmp3.
