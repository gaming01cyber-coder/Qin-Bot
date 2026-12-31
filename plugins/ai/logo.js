const axios = require('axios');

module.exports = {
    command: ['aiimg', 'generate'],
    category: 'ai',
    description: 'Generate gambar AI bebas',

    execute: async (sock, m, args) => {

        const prompt = args.join(' ');

        if (!prompt) {
            return sock.sendMessage(m.key.remoteJid, {
                text:
`❌ Masukkan prompt gambar!

Contoh:
!aiimg cyberpunk city
!aiimg anime girl blue hair
!aiimg logo DAMNST-AI
!aiimg dragon fire neon
!aiimg gojo satoru dark aura`
            }, { quoted: m });
        }

        try {

            // ===== PESAN AWAL =====
            const msg = await sock.sendMessage(m.key.remoteJid, {
                text: '🎨 Membuat gambar AI...'
            }, { quoted: m });

            // ===== ANIMASI =====
            const frames = [
                '🧠 Menganalisis prompt...',
                '⚡ Membuat detail...',
                '🖌️ Rendering gambar...',
                '✨ Menambahkan efek...',
                '📦 Menyiapkan hasil...'
            ];

            for (const frame of frames) {

                await new Promise(r => setTimeout(r, 1200));

                await sock.sendMessage(m.key.remoteJid, {
                    text: frame,
                    edit: msg.key
                });
            }

            // ===== URL AI =====
            const imageUrl =
`https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`;

            // ===== KIRIM =====
            await sock.sendMessage(m.key.remoteJid, {
                image: { url: imageUrl },
                caption:
`✨ *AI IMAGE GENERATED*

📝 Prompt:
${prompt}

🤖 Powered By DAMNST-AI`
            }, { quoted: m });

        } catch (e) {

            console.log(e);

            await sock.sendMessage(m.key.remoteJid, {
                text:
`❌ Gagal membuat gambar AI.`
            }, { quoted: m });
        }
    }
};
