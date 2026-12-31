const config = require('../../config')
const { targetJid, mention } = require('../../lib/util')
module.exports = {
    name: 'block', command: ['block','unblock'], category: 'owner', description: 'Blokir/buka blokir nomor (owner): !block @user',
    async execute(sock, m, args) {
        if (!m.isOwner) return m.reply('Khusus owner.')
        const target = targetJid(m, args)
        if (!target) return m.reply('Contoh: ' + config.PREFIX + 'block @user')
        const unblock = m.message?.conversation?.includes('unblock')
        await sock.updateBlockStatus(target, unblock ? 'unblock' : 'block')
        await sock.sendMessage(m.chat, { text: `${mention(target)} ${unblock ? 'dibuka blokirnya' : 'diblokir'}.`, mentions: [target] }, { quoted: m })
    },
}
