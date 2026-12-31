const { frame } = require('../../lib/frame')
const { fetchJson } = require('../../lib/util')
module.exports = {
    name: 'sholat', command: ['sholat','jadwalsholat'], category: 'tools', description: 'Jadwal sholat kota: !sholat Medan',
    async execute(sock, m, args) {
        const city = args.join(' ').trim() || 'Jakarta'
        try {
            const data = await fetchJson('https://api.aladhan.com/v1/timingsByCity?country=Indonesia&method=20&city=' + encodeURIComponent(city))
            const t = data.data.timings
            await m.reply(frame('JADWAL SHOLAT', [
                city, '',
                `Subuh ${t.Fajr}`, `Dzuhur ${t.Dhuhr}`, `Ashar ${t.Asr}`,
                `Maghrib ${t.Maghrib}`, `Isya ${t.Isha}`,
            ]))
        } catch (e) { await m.reply('Gagal ambil jadwal sholat: ' + e.message) }
    },
}
