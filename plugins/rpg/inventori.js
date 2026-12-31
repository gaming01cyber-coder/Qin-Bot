const { getUser, formatMoney } = require('../../lib/db')
const { frame } = require('../../lib/frame')
module.exports = {
    name: 'inventori', command: ['inventori','inventory','inv'], category: 'rpg', description: 'Lihat isi tas RPG kamu',
    async execute(sock, m) {
        const user = getUser(m.sender)
        const items = Object.entries(user.inventory || {})
        await m.reply(frame('INVENTORI', [
            `Uang: Rp${formatMoney(user.uang || 0)} · Level ${user.level || 1} · XP ${user.xp || 0}`,
            '',
            ...(items.length ? items.map(([k, v]) => `${k} x${v}`) : ['Tas kosong. Belanja di toko dulu.']),
        ]))
    },
}
