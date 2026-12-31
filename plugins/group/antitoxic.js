const config = require('../../config')
const { getGroup, setGroup } = require('../../lib/groups')
const { groupAdmins, isAdmin, isGroup } = require('../../lib/util')
module.exports = {
    name: 'antitoxic', command: ['antitoxic'], category: 'group', description: 'Hapus pesan kata kasar dari member (on/off)',
    async execute(sock, m, args) {
        if (!isGroup(m.chat)) return m.reply('Perintah ini cuma buat grup.')
        const sub = (args[0] || '').toLowerCase()
        if (!['on','off'].includes(sub)) {
            return m.reply('Antitoxic: ' + (getGroup(m.chat).antitoxic ? 'menyala' : 'mati') + '\nContoh: ' + config.PREFIX + 'antitoxic on')
        }
        if (!m.isOwner) {
            const { admins } = await groupAdmins(sock, m.chat).catch(() => ({ admins: [] }))
            if (!isAdmin(admins, m.sender)) return m.reply('Cuma admin grup yang bisa mengatur ini.')
        }
        setGroup(m.chat, { antitoxic: sub === 'on' })
        await m.reply('Antitoxic ' + (sub === 'on' ? 'dinyalakan' : 'dimatikan') + ' di grup ini.')
    },
}
