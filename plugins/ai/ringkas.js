const config = require('../../config')
const { askAI } = require('../../lib/ai')
const { inputText } = require('../../lib/util')
module.exports = {
    name: 'ringkas', command: ['ringkas', 'summary'], category: 'ai', description: 'Ringkas teks panjang (tulis atau reply teksnya)',
    async execute(sock, m, args) {
        const input = inputText(m, args)
        if (!input) return m.reply('Contoh: ' + config.PREFIX + 'ringkas <teks panjang>')
        await sock.sendPresenceUpdate('composing', m.chat).catch(() => {})
        try { await m.reply(await askAI('Ringkas teks berikut jadi poin-poin singkat bahasa Indonesia:\n\n' + input, { maxTokens: 800 })) }
        catch (e) { await m.reply('AI lagi gangguan: ' + e.message) }
    },
}
