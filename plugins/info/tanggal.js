const { frame } = require('../../lib/frame')
module.exports = {
    name: 'tanggal', command: ['tanggal','hari'], category: 'info', description: 'Tanggal hari ini',
    async execute(sock, m) {
        const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }))
        const start = new Date(now.getFullYear(), 0, 0)
        const dayOfYear = Math.floor((now - start) / 86400000)
        await m.reply(frame('TANGGAL', [
            now.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
            `Hari ke-${dayOfYear} tahun ${now.getFullYear()}`,
        ]))
    },
}
