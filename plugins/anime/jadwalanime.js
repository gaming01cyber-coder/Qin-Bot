const { frame } = require('../../lib/frame')
const { fetchJson } = require('../../lib/util')
module.exports = {
    name: 'jadwalanime', command: ['jadwalanime','animebaru'], category: 'anime', description: 'Anime musim ini dari MyAnimeList',
    async execute(sock, m) {
        try {
            const data = await fetchJson('https://api.jikan.moe/v4/seasons/now?limit=10')
            const lines = data.data.map((a, i) => `${i + 1}. ${a.title} (★${a.score || '-'})`)
            await m.reply(frame('ANIME MUSIM INI', lines))
        } catch (e) { await m.reply('Gagal ambil jadwal anime: ' + e.message) }
    },
}
