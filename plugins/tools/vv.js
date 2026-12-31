const { downloadContentFromMessage } = require('@whiskeysockets/baileys');
const { useLimit } = require('../../lib/db'); // import fungsi limit

module.exports = {
    name: "vv",
    command: ["vv", "viewonce", "lihat"],
    category: 'tools',
    async execute(sock, msg, args) {
        const from = msg.key.remoteJid;
        const sender = msg.key.participant || msg.key.remoteJid;

        const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        if (!quoted) {
            return await sock.sendMessage(from, {
                text: `Reply foto/video sekali lihat pake .vv wak`
            }, { quoted: msg });
        }

        // Cek limit dulu sebelum proses
        if (!useLimit(sender)) {
            return await sock.sendMessage(from, {
                text: `❌ Limit habis!\nKetik *!limit* buat cek.\nReset tiap jam 24:00 WIB`
            }, { quoted: msg });
        }

        try {
            let mediaMsg;
            let type;

            // Deteksi viewonce
            if (quoted.imageMessage?.viewOnce) {
                mediaMsg = quoted.imageMessage;
                type = 'image';
            } else if (quoted.videoMessage?.viewOnce) {
                mediaMsg = quoted.videoMessage;
                type = 'video';
            } else if (quoted.audioMessage?.viewOnce) {
                mediaMsg = quoted.audioMessage;
                type = 'audio';
            } else {
                return await sock.sendMessage(from, {
                    text: `Itu bukan pesan sekali lihat wak 💀`
                }, { quoted: msg });
            }

            // Download media
            const stream = await downloadContentFromMessage(mediaMsg, type);
            let buffer = Buffer.from([]);
            for await (const chunk of stream) {
                buffer = Buffer.concat([buffer, chunk]);
            }

            // Kirim ulang
            if (type === 'image') {
                await sock.sendMessage(from, {
                    image: buffer,
                    caption: `*Nih hasil VV* 😏\n_Jangan nakal ya_\n\n🎫 Limit -1`
                }, { quoted: msg });
            } else if (type === 'video') {
                await sock.sendMessage(from, {
                    video: buffer,
                    caption: `*Nih hasil VV* 😏\n_Jangan nakal ya_\n\n🎫 Limit -1`
                }, { quoted: msg });
            } else if (type === 'audio') {
                await sock.sendMessage(from, {
                    audio: buffer,
                    mimetype: 'audio/mp4',
                    ptt: mediaMsg.ptt || false
                }, { quoted: msg });
                await sock.sendMessage(from, {
                    text: `🎫 Limit -1`
                }, { quoted: msg });
            }

            await sock.sendMessage(from, { react: { text: "👀", key: msg.key } });

        } catch (err) {
            console.error('Error VV:', err);
            await sock.sendMessage(from, {
                text: `Gagal buka VV wak 😭\nError: ${err.message}`
            }, { quoted: msg });
        }
    }
};
