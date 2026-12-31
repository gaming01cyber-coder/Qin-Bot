const crypto = require('crypto')
const { frame } = require('../../lib/frame')
module.exports = {
    name: 'password', command: ['password','genpass'], category: 'tools', description: 'Buat password acak kuat: !password 16',
    async execute(sock, m, args) {
        const len = Math.min(64, Math.max(8, parseInt(args[0]) || 16))
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%&*'
        const pw = [...crypto.randomBytes(len)].map(b => chars[b % chars.length]).join('')
        await m.reply(frame('PASSWORD', ['```' + pw + '```', '', 'Simpan baik-baik, jangan dibagikan.']))
    },
}
