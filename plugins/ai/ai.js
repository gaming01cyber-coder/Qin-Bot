const config = require('../../config')
const { askAI } = require('../../lib/ai')
const { inputText } = require('../../lib/util')
module.exports = {
    name: 'ai', command: ['ai', 'tanya'], category: 'ai', description: 'Tanya apa saja ke Qin AI',
    async execute(sock, m, args) {
        const input = inputText(m, args)
        if (!input) return m.reply('Contoh: ' + config.PREFIX + 'ai kenapa langit biru?')
        await sock.sendPresenceUpdate('composing', m.chat).catch(() => {})
        try { await m.reply(await askAI(input, { maxTokens: 800 })) }
        catch (e) { await m.reply('AI lagi gangguan: ' + e.message) }
    },
}
