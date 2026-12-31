module.exports = {
    OWNER_NUMBER: [] // isi nomor owner, format 628xxx, // owner bot
    PHONE_NUMBER: '' // isi nomor bot buat pairing, // nomor bot buat pairing
    PREFIX: '!',
    CHANNEL_JIDS: ['120363425801575179@newsletter'],
    SESSION_FOLDER: 'session',
    PAIRING_DELAY: 3000,
    RECONNECT_DELAY: 3000,
    BOT_NAME: 'Project Bot WhatsApp | DAMNST-AI',
    BOT_CALL_NAME: 'Qin',
    GEMINI_API_KEY: '',
    SNAPEDIT_API_KEY: '',
    // --- tambahan hasil rapihin total ---
    TMDB_API_KEY: '', // isi buat !film
    STATUS_REPLY: true, // bubble balasan tampil sebagai reply status
    AUTO_FRAME: true, // semua teks bot dibingkai template lib/frame.js
    MENU_LOCATION: { latitude: 0, longitude: 0, name: '', address: 'Thumbnail menu' },
    AI_MODEL: 'gemini-2.5-flash',
    OPENROUTER_API_KEY: '', // cadangan AI kalau Gemini gagal
    OPENROUTER_MODEL: 'nvidia/nemotron-3.5-lightning:free'
}
