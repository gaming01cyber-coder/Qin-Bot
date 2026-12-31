const config = require('../../config')
const { frame } = require('../../lib/frame')
const { fetchJson } = require('../../lib/util')
const CODE = {0:'Cerah',1:'Cerah berawan',2:'Berawan',3:'Mendung',45:'Berkabut',51:'Gerimis',61:'Hujan ringan',63:'Hujan',65:'Hujan lebat',80:'Hujan lokal',95:'Badai petir'}
module.exports = {
    name: 'cuaca', command: ['cuaca','weather'], category: 'tools', description: 'Cuaca kota: !cuaca Medan',
    async execute(sock, m, args) {
        const city = args.join(' ').trim()
        if (!city) return m.reply('Contoh: ' + config.PREFIX + 'cuaca Medan')
        try {
            const geo = await fetchJson('https://geocoding-api.open-meteo.com/v1/search?count=1&language=id&name=' + encodeURIComponent(city))
            const place = geo.results?.[0]
            if (!place) return m.reply('Kota tidak ditemukan.')
            const w = await fetchJson(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=1`)
            await m.reply(frame('CUACA', [
                `${place.name}, ${place.country || ''}`,
                `${CODE[w.current.weather_code] || 'Kode ' + w.current.weather_code} · ${w.current.temperature_2m}°C`,
                `Kelembapan ${w.current.relative_humidity_2m}% · Angin ${w.current.wind_speed_10m} km/j`,
                `Hari ini ${w.daily.temperature_2m_min[0]}–${w.daily.temperature_2m_max[0]}°C, peluang hujan ${w.daily.precipitation_probability_max?.[0] ?? '-'}%`,
            ]))
        } catch (e) { await m.reply('Gagal ambil cuaca: ' + e.message) }
    },
}
