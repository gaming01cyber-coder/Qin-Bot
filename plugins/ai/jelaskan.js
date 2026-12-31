const config = require('../../config')
const { askAI } = require('../../lib/ai')
const { inputText } = require('../../lib/util')
module.exports = {
    name: 'jelaskan', command: ['jelaskan', 'explain'], category: 'ai', description: 'Jelaskan topik dengan bahasa sederhana',
    async execute(sock, m, args) {
        const input = inputText(m, args)
        if (!input) return m.reply('Contoh: ' + config.PREFIX + 'jelaskan fotosintesis')
        await sock.sendPresenceUpdate('composing', m.chat).catch(() => {})
        try { await m.reply(await askAI('Jelaskan dengan bahasa sederhana dan contoh sehari-hari: ' + input, { maxTokens: 800 })) }
        catch (e) { await m.reply('AI lagi gangguan: ' + e.message) }
    },
}
