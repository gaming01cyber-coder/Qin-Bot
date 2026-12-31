const config = require('../../config')
const { getUser, saveDB, formatMoney } = require('../../lib/db')
const { targetJid, mention } = require('../../lib/util')
module.exports = {
    name: 'transfer', command: ['transfer','kirimuang'], category: 'rpg', description: 'Transfer uang RPG ke teman: !transfer @teman 1000',
    async execute(sock, m, args) {
        const target = targetJid(m, args)
        const amount = parseInt(args.find(a => /^\d+$/.test(a)) || '0')
        if (!target || !amount) return m.reply('Contoh: ' + config.PREFIX + 'transfer @teman 1000')
        if (target === m.sender) return m.reply('Tidak bisa transfer ke diri sendiri.')
        const from = getUser(m.sender)
        if ((from.uang || 0) < amount) return m.reply('Saldo kamu tidak cukup.')
        const to = getUser(target)
        from.uang -= amount; to.uang = (to.uang || 0) + amount
        saveDB()
        await sock.sendMessage(m.chat, {
            text: `Transfer Rp${formatMoney(amount)} ke ${mention(target)} berhasil. Sisa saldo Rp${formatMoney(from.uang)}.`,
            mentions: [target],
        }, { quoted: m })
    },
}
