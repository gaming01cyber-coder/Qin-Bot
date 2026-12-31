const { db, formatMoney } = require('../../lib/db')
const { frame } = require('../../lib/frame')
const { mention } = require('../../lib/util')
module.exports = {
    name: 'leaderboard', command: ['leaderboard','lb','top'], category: 'rpg', description: 'Peringkat pemain terkaya',
    async execute(sock, m) {
        const top = Object.entries(db).sort((a, b) => (b[1].uang || 0) - (a[1].uang || 0)).slice(0, 10)
        if (!top.length) return m.reply('Belum ada pemain.')
        await sock.sendMessage(m.chat, {
            text: frame('LEADERBOARD', top.map(([jid, u], i) => `${i + 1}. ${mention(jid)} — Rp${formatMoney(u.uang || 0)}`)),
            mentions: top.map(([jid]) => jid),
        }, { quoted: m })
    },
}
