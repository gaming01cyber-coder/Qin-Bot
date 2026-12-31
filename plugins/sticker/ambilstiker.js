const config = require('../../config')
const { downloadContentFromMessage } = require('@whiskeysockets/baileys')
module.exports = {
    name: 'ambilstiker', command: ['ambilstiker','getsticker'], category: 'sticker', description: 'Ambil file stiker yang di-reply sebagai dokumen webp',
    async execute(sock, m) {
        const quoted = m.message?.extendedTextMessage?.contextInfo?.quotedMessage
        const stickerMsg = quoted?.stickerMessage || m.message?.stickerMessage
        if (!stickerMsg) return m.reply('Reply stiker pakai ' + config.PREFIX + 'ambilstiker')
        const stream = await downloadContentFromMessage(stickerMsg, 'sticker')
        let buffer = Buffer.from([])
        for await (const chunk of stream) buffer = Buffer.concat([buffer, chunk])
        await sock.sendMessage(m.chat, {
            document: buffer, mimetype: 'image/webp', fileName: 'stiker-qin.webp',
        }, { quoted: m })
    },
}
