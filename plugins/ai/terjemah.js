const config = require('../../config')
const { askAI } = require('../../lib/ai')
const { inputText } = require('../../lib/util')
const LANGS = ['inggris','jepang','korea','arab','jawa','sunda','indonesia','mandarin','spanyol','prancis','jerman']
module.exports = {
    name: 'terjemah', command: ['terjemah','translate','tr'], category: 'ai',
    description: 'Terjemahkan teks (contoh: !terjemah jepang selamat pagi)',
    async execute(sock, m, args) {
        let input = inputText(m, args)
        if (!input) return m.reply('Contoh: ' + config.PREFIX + 'terjemah jepang selamat pagi')
        let target = 'Indonesia'
        const first = input.split(/\s+/)[0].toLowerCase()
        if (LANGS.includes(first)) { target = first; input = input.slice(first.length).trim() }
        try {
            await m.reply(await askAI(`Terjemahkan ke bahasa ${target}, jawab hasil terjemahannya saja:\n${input}`, { maxTokens: 500 }))
        } catch (e) { await m.reply('AI lagi gangguan: ' + e.message) }
    },
}
