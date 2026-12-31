const config = require('../../config')
const { frame } = require('../../lib/frame')
module.exports = {
    name: 'suhu', command: ['suhu','temp'], category: 'tools', description: 'Konversi suhu: !suhu 30c / !suhu 86f / !suhu 300k',
    async execute(sock, m, args) {
        const match = (args[0] || '').toLowerCase().match(/^(-?\d+(?:\.\d+)?)([cfk])$/)
        if (!match) return m.reply('Contoh: ' + config.PREFIX + 'suhu 30c')
        const v = parseFloat(match[1]); const unit = match[2]
        const c = unit === 'c' ? v : unit === 'f' ? (v - 32) * 5 / 9 : v - 273.15
        const f = c * 9 / 5 + 32; const k = c + 273.15
        await m.reply(frame('SUHU', [`${c.toFixed(1)}°C`, `${f.toFixed(1)}°F`, `${k.toFixed(1)}K`]))
    },
}
