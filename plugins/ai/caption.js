const config = require('../../config')
const { askAI } = require('../../lib/ai')
const { inputText } = require('../../lib/util')
module.exports = {
    name: 'caption', command: ['caption'], category: 'ai', description: 'Buatkan caption buat foto/postingan',
    async execute(sock, m, args) {
        const input = inputText(m, args)
        if (!input) return m.reply('Contoh: ' + config.PREFIX + 'caption foto sunset di sawah')
        await sock.sendPresenceUpdate('composing', m.chat).catch(() => {})
        try { await m.reply(await askAI('Buatkan 3 pilihan caption singkat dan keren buat: ' + input, { maxTokens: 800 })) }
        catch (e) { await m.reply('AI lagi gangguan: ' + e.message) }
    },
}
