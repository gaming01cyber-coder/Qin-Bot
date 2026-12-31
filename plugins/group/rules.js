const config = require('../../config')
const { getGroup } = require('../../lib/groups')
const { frame } = require('../../lib/frame')
const { isGroup } = require('../../lib/util')
module.exports = {
    name: 'rules', command: ['rules','rule','peraturan'], category: 'group',
    description: 'Lihat rules grup',
    async execute(sock, m) {
        if (!isGroup(m.chat)) return m.reply('Perintah ini cuma buat grup.')
        const rules = getGroup(m.chat).rules
        await m.reply(frame('RULES GRUP', [rules || ('Belum ada rules. Admin bisa atur pakai ' + config.PREFIX + 'setrules')]))
    },
}
