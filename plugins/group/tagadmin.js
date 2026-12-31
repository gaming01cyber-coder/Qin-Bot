const { frame } = require('../../lib/frame')
const { groupAdmins, isGroup, mention } = require('../../lib/util')
module.exports = {
    name: 'tagadmin', command: ['tagadmin'], category: 'group',
    description: 'Panggil semua admin grup',
    async execute(sock, m, args) {
        if (!isGroup(m.chat)) return m.reply('Perintah ini cuma buat grup.')
        const { admins } = await groupAdmins(sock, m.chat)
        const pesan = args.join(' ') || 'Admin dipanggil.'
        await sock.sendMessage(m.chat, {
            text: frame('TAG ADMIN', [pesan, '', ...admins.map(mention)]),
            mentions: admins,
        }, { quoted: m })
    },
}
