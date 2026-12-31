const { pick } = require('../../lib/util')
const { frame } = require('../../lib/frame')
module.exports = {
    name: 'koin', command: ['koin','coinflip'], category: 'fun', description: 'Lempar koin, angka atau gambar',
    async execute(sock, m) { await m.reply(frame('KOIN', [`🪙 Hasilnya: *${pick(['Angka','Gambar'])}*`])) },
}
