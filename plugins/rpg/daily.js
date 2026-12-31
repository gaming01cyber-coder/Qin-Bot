const { getUser, saveDB, formatMoney, getDateWIB } = require('../../lib/db')
const { randInt } = require('../../lib/util')
const { frame } = require('../../lib/frame')
module.exports = {
    name: 'daily', command: ['daily','harian'], category: 'rpg', description: 'Klaim hadiah harian',
    async execute(sock, m) {
        const user = getUser(m.sender)
        user.cooldown = user.cooldown || {}
        if (user.cooldown.daily === getDateWIB()) return m.reply('Hadiah harian sudah diambil. Balik lagi besok.')
        const uang = randInt(500, 1500)
        user.cooldown.daily = getDateWIB()
        user.uang = (user.uang || 0) + uang
        user.xp = (user.xp || 0) + 20
        saveDB()
        await m.reply(frame('DAILY', [`+Rp${formatMoney(uang)}`, '+20 XP', `Saldo: Rp${formatMoney(user.uang)}`]))
    },
}
