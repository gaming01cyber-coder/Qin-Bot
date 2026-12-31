const { frame } = require('../../lib/frame')
const { fetchJson } = require('../../lib/util')
module.exports = {
    name: 'gempa', command: ['gempa'], category: 'tools', description: 'Gempa terbaru dari BMKG',
    async execute(sock, m) {
        try {
            const data = await fetchJson('https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json')
            const g = data.Infogempa.gempa
            await m.reply(frame('GEMPA BMKG', [
                `${g.Tanggal} ${g.Jam}`,
                `Magnitudo ${g.Magnitude} · Kedalaman ${g.Kedalaman}`,
                g.Wilayah, `Potensi: ${g.Potensi}`,
            ]))
        } catch (e) { await m.reply('Gagal ambil data BMKG: ' + e.message) }
    },
}
