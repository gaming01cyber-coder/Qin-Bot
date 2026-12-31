const crypto = require('crypto')
const config = require('../../config')
const { frame } = require('../../lib/frame')
const { inputText } = require('../../lib/util')
module.exports = {
    name: 'hash', command: ['hash'], category: 'tools', description: 'Hash teks (md5/sha1/sha256): !hash sha256 halo',
    async execute(sock, m, args) {
        let algo = 'sha256'
        if (['md5','sha1','sha256','sha512'].includes((args[0] || '').toLowerCase())) algo = args.shift().toLowerCase()
        const text = inputText(m, args)
        if (!text) return m.reply('Contoh: ' + config.PREFIX + 'hash sha256 halo dunia')
        await m.reply(frame('HASH ' + algo.toUpperCase(), ['```' + crypto.createHash(algo).update(text).digest('hex') + '```']))
    },
}
