const { downloadContentFromMessage } = require('@whiskeysockets/baileys');
const { useLimit } = require('../../lib/db');

module.exports = {
    command: ['toimg', 'img'],
    category: 'sticker',
    description: 'Ubah sticker jadi gambar',
    execute: async (sock, m) => {
        const sender = m.key.participant || m.key.remoteJid;

        // Cek limit dulu
        if (!useLimit(sender)) {
            return sock.sendMessage(m.key.remoteJid, {
                text: '❌ Limit habis!\nKetik *!limit* buat cek.\nReset tiap jam 24:00 WIB'
            }, { quoted: m });
        }

        // Ambil sticker dari 3 kemungkinan tempat
        let stickerMsg =
            m.quoted?.message?.stickerMessage ||
            m.message?.stickerMessage ||
            m.message?.extendedTextMessage?.contextInfo?.quotedMessage?.stickerMessage;

        if (!stickerMsg) {
            return sock.sendMessage(m.key.remoteJid, {
                text: 'Reply sticker dengan !toimg, atau kirim sticker + !toimg'
            }, { quoted: m });
        }

        try {
            const stream = await downloadContentFromMessage(stickerMsg, 'sticker');
            let buffer = Buffer.from([]);
            for await (const chunk of stream) buffer = Buffer.concat([buffer, chunk]);

            await sock.sendMessage(m.key.remoteJid, {
                image: buffer,
                caption: '🎫 Limit -1'
            }, { quoted: m });
        } catch (e) {
            console.error(e);
            await sock.sendMessage(m.key.remoteJid, {
                text: 'Gagal convert. Coba lagi.'
            }, { quoted: m });
        }
    }
};
