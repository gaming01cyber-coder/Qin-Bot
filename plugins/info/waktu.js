const { frame } = require('../../lib/frame')
module.exports = {
    name: 'waktu', command: ['waktu','jam'], category: 'info', description: 'Jam sekarang WIB/WITA/WIT',
    async execute(sock, m) {
        const fmt = tz => new Date().toLocaleTimeString('id-ID', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit' })
        await m.reply(frame('WAKTU', [`WIB  ${fmt('Asia/Jakarta')}`, `WITA ${fmt('Asia/Makassar')}`, `WIT  ${fmt('Asia/Jayapura')}`]))
    },
}
