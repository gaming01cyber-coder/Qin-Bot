const config = require('../../config')
const { askAI } = require('../../lib/ai')
const { inputText } = require('../../lib/util')
module.exports = {
    name: 'cerita', command: ['cerita', 'story'], category: 'ai', description: 'Cerita pendek dari tema yang kamu mau',
    async execute(sock, m, args) {
        const input = inputText(m, args)
        if (!input) return m.reply('Contoh: ' + config.PREFIX + 'cerita robot yang belajar masak')
        await sock.sendPresenceUpdate('composing', m.chat).catch(() => {})
        try { await m.reply(await askAI('Tulis cerita pendek bahasa Indonesia, maksimal 6 paragraf, tema: ' + input, { maxTokens: 1000 })) }
        catch (e) { await m.reply('AI lagi gangguan: ' + e.message) }
    },
}
