const { frame } = require('../../lib/frame')
const { fetchJson, pick } = require('../../lib/util')
module.exports = {
    name: 'hariini', command: ['hariini','onthisday'], category: 'info', description: 'Peristiwa sejarah di tanggal hari ini',
    async execute(sock, m) {
        try {
            const now = new Date()
            const mm = String(now.getMonth() + 1).padStart(2, '0')
            const dd = String(now.getDate()).padStart(2, '0')
            const data = await fetchJson(`https://api.wikimedia.org/feed/v1/wikipedia/en/onthisday/events/${mm}/${dd}`)
            const events = (data.events || []).slice(-5)
            if (!events.length) return m.reply('Tidak ada data hari ini.')
            await m.reply(frame('HARI INI DALAM SEJARAH', events.map(e => `${e.year} — ${e.text}`)))
        } catch (e) { await m.reply('Gagal ambil data: ' + e.message) }
    },
}
