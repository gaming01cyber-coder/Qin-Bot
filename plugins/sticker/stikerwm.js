const config = require('../../config')
const { downloadContentFromMessage } = require('@whiskeysockets/baileys')
module.exports = {
    name: 'stikerwm', command: ['stikerwm','wm'], category: 'sticker', description: 'Kirim ulang stiker dengan packname/author kamu: reply stiker + !stikerwm NamaPack|Author',
    async execute(sock, m, args) {
        const quoted = m.message?.extendedTextMessage?.contextInfo?.quotedMessage
        const stickerMsg = quoted?.stickerMessage || m.message?.stickerMessage
        if (!stickerMsg) return m.reply('Reply stiker pakai ' + config.PREFIX + 'stikerwm NamaPack|Author')
        const [packname, author] = args.join(' ').split('|').map(s => s.trim())
        const stream = await downloadContentFromMessage(stickerMsg, 'sticker')
        let buffer = Buffer.from([])
        for await (const chunk of stream) buffer = Buffer.concat([buffer, chunk])
        await sock.sendMessage(m.chat, { sticker: buffer }, {
            quoted: m, packname: packname || 'Qin-Bot', author: author || 'DAMNST',
        })
    },
}
