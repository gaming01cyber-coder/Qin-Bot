const config = require('../../config')
const { getUser, saveDB, formatMoney } = require('../../lib/db')
const { frame } = require('../../lib/frame')
const ITEMS = { potion: 300, pedang: 2500, perisai: 2000, sepatu: 1200, jimat: 5000, ransel: 800 }
module.exports = {
    name: 'toko', command: ['toko','shop'], category: 'rpg', description: 'Toko RPG: !toko beli potion',
    async execute(sock, m, args) {
        const user = getUser(m.sender)
        if ((args[0] || '').toLowerCase() === 'beli') {
            const item = (args[1] || '').toLowerCase()
            if (!ITEMS[item]) return m.reply('Barang tidak ada. Lihat daftar pakai ' + config.PREFIX + 'toko')
            if ((user.uang || 0) < ITEMS[item]) return m.reply(`Uangmu kurang. ${item} harganya Rp${formatMoney(ITEMS[item])}.`)
            user.uang -= ITEMS[item]
            user.inventory = user.inventory || {}
            user.inventory[item] = (user.inventory[item] || 0) + 1
            saveDB()
            return m.reply(`Berhasil beli *${item}*. Sisa saldo Rp${formatMoney(user.uang)}.`)
        }
        await m.reply(frame('TOKO', [
            ...Object.entries(ITEMS).map(([k, v]) => `${k} — Rp${formatMoney(v)}`),
            '', `Saldo kamu: Rp${formatMoney(user.uang || 0)}`,
            `Beli: ${config.PREFIX}toko beli potion`,
        ]))
    },
}
