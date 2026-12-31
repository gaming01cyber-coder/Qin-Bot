const config = require('../../config')
const { frame } = require('../../lib/frame')
const { fetchJson } = require('../../lib/util')
module.exports = {
    name: 'lirik', command: ['lirik','lyrics'], category: 'search', description: 'Cari lirik: !lirik judul - artis',
    async execute(sock, m, args) {
        const query = args.join(' ').trim()
        if (!query) return m.reply('Contoh: ' + config.PREFIX + 'lirik Berubah - Tenxi')
        try {
            const results = await fetchJson('https://lrclib.net/api/search?q=' + encodeURIComponent(query))
            const song = results?.find(r => r.plainLyrics)
            if (!song) return m.reply('Lirik tidak ketemu.')
            await m.reply(frame('LIRIK', [`*${song.trackName}* — ${song.artistName}`, '', song.plainLyrics.slice(0, 3000)]))
        } catch (e) { await m.reply('Gagal cari lirik: ' + e.message) }
    },
}
