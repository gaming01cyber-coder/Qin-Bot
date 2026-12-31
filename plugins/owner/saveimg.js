const fs = require('fs');
const path = require('path');

module.exports = {
    name: "saveimg",
    command: ["saveimg"],
    category: 'owner',
    async execute(sock, msg, args) {
        const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        const imageMsg = msg.message?.imageMessage || quoted?.imageMessage;

        if (!imageMsg) {
            return await sock.sendMessage(msg.key.remoteJid, {
                text: "Reply gambar dengan caption !saveimg"
            }, { quoted: msg });
        }

        try {
            const buffer = await sock.downloadMediaMessage({ message: { imageMessage: imageMsg } });
            const savePath = path.join(__dirname, '../../media/menu.jpg');

            fs.writeFileSync(savePath, buffer);
            await sock.sendMessage(msg.key.remoteJid, {
                text: `Sukses simpan ke media/menu.jpg\nSize: ${(buffer.length/1024).toFixed(1)}KB`
            }, { quoted: msg });

        } catch (e) {
            await sock.sendMessage(msg.key.remoteJid, {
                text: 'Gagal simpan: ' + e.message
            }, { quoted: msg });
        }
    }
}
