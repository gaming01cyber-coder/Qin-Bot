const config = require('../../config')
module.exports = {
    name: 'poll', command: ['poll','voting'], category: 'group',
    description: 'Buat polling: !poll Makan apa? | Bakso | Mie | Nasi padang',
    async execute(sock, m, args) {
        const parts = args.join(' ').split('|').map(s => s.trim()).filter(Boolean)
        if (parts.length < 3) return m.reply('Contoh: ' + config.PREFIX + 'poll Makan apa? | Bakso | Mie ayam | Nasi padang')
        await sock.sendMessage(m.chat, {
            poll: { name: parts[0], values: parts.slice(1, 13), selectableCount: 1 },
        }, { quoted: m })
    },
}
