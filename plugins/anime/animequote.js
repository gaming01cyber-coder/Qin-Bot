const { frame } = require('../../lib/frame')
const { fetchJson } = require('../../lib/util')
module.exports = {
    name: 'animequote', command: ['animequote','quoteanime'], category: 'anime', description: 'Quote anime acak',
    async execute(sock, m) {
        try {
            const data = await fetchJson('https://api.animechan.io/v1/quotes/random')
            const q = data.data
            await m.reply(frame('ANIME QUOTE', [`"${q.content}"`, '', `— ${q.character.name} (${q.anime.name})`]))
        } catch (e) { await m.reply('Gagal ambil quote: ' + e.message) }
    },
}
