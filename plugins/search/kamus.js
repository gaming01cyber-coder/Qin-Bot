const config = require('../../config')
const { frame } = require('../../lib/frame')
const { fetchJson } = require('../../lib/util')
module.exports = {
    name: 'kamus', command: ['kamus','dictionary'], category: 'search', description: 'Arti kata Inggris: !kamus brave',
    async execute(sock, m, args) {
        const word = (args[0] || '').trim()
        if (!word) return m.reply('Contoh: ' + config.PREFIX + 'kamus brave')
        try {
            const data = await fetchJson('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(word))
            const entry = data[0]
            const lines = [`*${entry.word}* ${entry.phonetic || ''}`, '']
            for (const meaning of entry.meanings.slice(0, 3)) {
                lines.push(`_${meaning.partOfSpeech}_`, meaning.definitions[0].definition, '')
            }
            await m.reply(frame('KAMUS', lines))
        } catch (e) { await m.reply('Kata tidak ketemu di kamus.') }
    },
}
