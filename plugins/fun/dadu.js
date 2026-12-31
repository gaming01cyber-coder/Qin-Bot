const { randInt } = require('../../lib/util')
const { frame } = require('../../lib/frame')
module.exports = {
    name: 'dadu', command: ['dadu','dice'], category: 'fun', description: 'Lempar dadu (bisa !dadu 20)',
    async execute(sock, m, args) {
        const sides = Math.min(1000, Math.max(2, parseInt(args[0]) || 6))
        await m.reply(frame('DADU', [`🎲 Keluar angka *${randInt(1, sides)}* dari ${sides} sisi.`]))
    },
}
