const config = require('../../config')
const { getGroup, setGroup } = require('../../lib/groups')
const { groupAdmins, isAdmin, isGroup } = require('../../lib/util')
module.exports = {
    name: 'mute', command: ['mute'], category: 'group', description: 'Mute grup: pesan member dihapus (on/off)',
    async execute(sock, m, args) {
        if (!isGroup(m.chat)) return m.reply('Perintah ini cuma buat grup.')
        const sub = (args[0] || '').toLowerCase()
        if (!['on','off'].includes(sub)) {
            return m.reply('Mute grup: ' + (getGroup(m.chat).mute ? 'menyala' : 'mati') + '\nContoh: ' + config.PREFIX + 'mute on')
        }
        if (!m.isOwner) {
            const { admins } = await groupAdmins(sock, m.chat).catch(() => ({ admins: [] }))
            if (!isAdmin(admins, m.sender)) return m.reply('Cuma admin grup yang bisa mengatur ini.')
        }
        setGroup(m.chat, { mute: sub === 'on' })
        await m.reply('Mute grup ' + (sub === 'on' ? 'dinyalakan' : 'dimatikan') + ' di grup ini.')
    },
}
