const config = require('../../config')
const { getUser, saveDB } = require('../../lib/db')
const { frame } = require('../../lib/frame')
module.exports = {
    name: 'daftar', command: ['daftar','register'], category: 'main', description: 'Daftar jadi pengguna Qin: !daftar Nama',
    async execute(sock, m, args) {
        const user = getUser(m.sender)
        if (user.registered) return m.reply(`Kamu sudah terdaftar sebagai *${user.name}* (serial ${user.serial}).`)
        const name = args.join(' ').trim() || m.pushName || 'Pengguna'
        user.registered = true
        user.name = name
        user.serial = 'QIN-' + Math.random().toString(36).slice(2, 8).toUpperCase()
        saveDB()
        await m.reply(frame('TERDAFTAR', [`Nama: ${name}`, `Serial: ${user.serial}`, '', `Selamat datang. Ketik ${config.PREFIX}menu buat mulai.`]))
    },
}
