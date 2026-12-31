const config = require('../../config')
module.exports = {
    name: 'qr', command: ['qr','qrcode'], category: 'tools', description: 'Buat QR code dari teks/link',
    async execute(sock, m, args) {
        const text = args.join(' ').trim()
        if (!text) return m.reply('Contoh: ' + config.PREFIX + 'qr https://xparxie.falix.org')
        await sock.sendMessage(m.chat, {
            image: { url: 'https://api.qrserver.com/v1/create-qr-code/?size=512x512&data=' + encodeURIComponent(text) },
            caption: 'QR: ' + text.slice(0, 100),
        }, { quoted: m })
    },
}
