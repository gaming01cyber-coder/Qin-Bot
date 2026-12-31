const config = require('../../config')
const { askAI } = require('../../lib/ai')
const { inputText } = require('../../lib/util')
module.exports = {
    name: 'ide', command: ['ide', 'idea'], category: 'ai', description: 'Minta ide segar soal apa pun',
    async execute(sock, m, args) {
        const input = inputText(m, args)
        if (!input) return m.reply('Contoh: ' + config.PREFIX + 'ide konten TikTok buat anak TKJ')
        await sock.sendPresenceUpdate('composing', m.chat).catch(() => {})
        try { await m.reply(await askAI('Beri 5 ide segar dan konkret soal: ' + input + '. Singkat saja, satu baris per ide.', { maxTokens: 800 })) }
        catch (e) { await m.reply('AI lagi gangguan: ' + e.message) }
    },
}
