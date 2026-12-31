const config = require('../../config')
const { askAI } = require('../../lib/ai')
const { inputText } = require('../../lib/util')
module.exports = {
    name: 'koding', command: ['koding', 'code'], category: 'ai', description: 'Bantu menulis/memperbaiki kode',
    async execute(sock, m, args) {
        const input = inputText(m, args)
        if (!input) return m.reply('Contoh: ' + config.PREFIX + 'koding buat fungsi debounce di JavaScript')
        await sock.sendPresenceUpdate('composing', m.chat).catch(() => {})
        try { await m.reply(await askAI('Kamu programmer senior. Bantu permintaan kode berikut, beri kode siap pakai dan penjelasan singkat:\n' + input, { maxTokens: 1200 })) }
        catch (e) { await m.reply('AI lagi gangguan: ' + e.message) }
    },
}
