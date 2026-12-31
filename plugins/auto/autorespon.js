module.exports = {
    name: "autorespon",
    command: [],
    category: 'auto',
    auto: true,
    desc: "Auto reply tanpa prefix untuk chat pribadi",
    
    async execute(sock, msg) {
        if (msg.key.fromMe) return;
        if (!msg.key.remoteJid.endsWith('@s.whatsapp.net')) return;
        if (msg.key.remoteJid === 'status@broadcast') return;

        const text = (
            msg.message?.conversation ||
            msg.message?.extendedTextMessage?.text ||
            msg.message?.imageMessage?.caption ||
            ''
        ).trim();

        if (!text) return;

        const msgLower = text.toLowerCase();

        // Alias sapaan yang sering dipake org Indo
        const trigger = [
            'p', 'P', 
            'halo', 'haloo', 'halooo',
            'hai', 'haii', 'hey', 'heyy', 'hi',
            'permisi', 'permisi kak', 'permisi bang',
            'assalamualaikum', 'aslm', 'asalamualaikum',
            'salam', 'woi', 'oy', 'bro', 'sis', 'min'
        ];

        // Cek apakah pesan match salah satu trigger
        const isTriggered = trigger.some(word => 
            msgLower === word || 
            msgLower.startsWith(word + ' ') || 
            msgLower.startsWith(word + ',') ||
            msgLower.startsWith(word + '.')
        );

        if (!isTriggered) return;

        // Balasan sopan tapi gaul
        const balasan = [
            "Halo! 👋 Sebentar ya, pemilik nomor lagi sibuk. Nanti dibales kalo udah senggang",
            "Hai! 😅 Maaf ya, yang punya nomor lagi gak bisa bales sekarang. Ditunggu aja bentar",
            "Yo! Lagi AFK bentar nih. Ownernya balik langsung aku terusin ya",
            "Halo kak! Makasih udah chat. Owner lagi sibuk, nanti dibales secepatnya",
            "Haii! 🙏 Mohon tunggu sebentar, lagi ada urusan dulu nih"
        ];

        const randomBalas = balasan[Math.floor(Math.random() * balasan.length)];

        await sock.sendMessage(msg.key.remoteJid, {
            text: randomBalas
        }, { quoted: msg });
    }
}
