const config = require('../../config')
const { randInt } = require('../../lib/util')
const { frame } = require('../../lib/frame')
module.exports = {
    name: 'acak', command: ['acak','random'], category: 'fun', description: 'Angka acak: !acak 1 100',
    async execute(sock, m, args) {
        let [a, b] = [parseInt(args[0]), parseInt(args[1])]
        if (Number.isNaN(a)) return m.reply('Contoh: ' + config.PREFIX + 'acak 1 100')
        if (Number.isNaN(b)) { b = a; a = 1 }
        if (a > b) [a, b] = [b, a]
        await m.reply(frame('ACAK', [`Angka acak ${a}–${b}: *${randInt(a, b)}*`]))
    },
}
