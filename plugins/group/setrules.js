const config = require('../../config')
const { setGroup } = require('../../lib/groups')
const { groupAdmins, isAdmin, isGroup, inputText } = require('../../lib/util')
module.exports = {
    name: 'setrules', command: ['setrules','setrule'], category: 'group',
    description: 'Atur rules grup (admin)',
    async execute(sock, m, args) {
        if (!isGroup(m.chat)) return m.reply('Perintah ini cuma buat grup.')
        const text = inputText(m, args)
        if (!text) return m.reply('Contoh: ' + config.PREFIX + 'setrules Dilarang spam dan kirim link.')
        if (!m.isOwner) {
            const { admins } = await groupAdmins(sock, m.chat).catch(() => ({ admins: [] }))
            if (!isAdmin(admins, m.sender)) return m.reply('Cuma admin grup yang bisa mengatur rules.')
        }
        setGroup(m.chat, { rules: text })
        await m.reply('Rules grup disimpan. Lihat pakai ' + config.PREFIX + 'rules')
    },
}
