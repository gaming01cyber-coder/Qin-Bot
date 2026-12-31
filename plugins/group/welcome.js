const config = require('../../config')
const { getGroup, setGroup } = require('../../lib/groups')
const { groupAdmins, isAdmin, isGroup } = require('../../lib/util')
module.exports = {
    name: 'welcome', command: ['welcome'], category: 'group', description: 'Sambutan anggota baru + perpisahan (on/off)',
    async execute(sock, m, args) {
        if (!isGroup(m.chat)) return m.reply('Perintah ini cuma buat grup.')
        const sub = (args[0] || '').toLowerCase()
        if (!['on','off'].includes(sub)) {
            return m.reply('Welcome/goodbye: ' + (getGroup(m.chat).welcome ? 'menyala' : 'mati') + '\nContoh: ' + config.PREFIX + 'welcome on')
        }
        if (!m.isOwner) {
            const { admins } = await groupAdmins(sock, m.chat).catch(() => ({ admins: [] }))
            if (!isAdmin(admins, m.sender)) return m.reply('Cuma admin grup yang bisa mengatur ini.')
        }
        setGroup(m.chat, { welcome: sub === 'on', goodbye: sub === 'on' })
        await m.reply('Welcome/goodbye ' + (sub === 'on' ? 'dinyalakan' : 'dimatikan') + ' di grup ini.')
    },
}
