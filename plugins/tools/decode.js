const config = require('../../config')
const { frame } = require('../../lib/frame')
const { inputText } = require('../../lib/util')
module.exports = {
    name: 'decode', command: ['decode'], category: 'tools', description: 'Decode base64/hex/url: !decode aGFsbw==',
    async execute(sock, m, args) {
        let mode = 'base64'
        if (['base64','hex','url'].includes((args[0] || '').toLowerCase())) mode = args.shift().toLowerCase()
        const text = inputText(m, args)
        if (!text) return m.reply('Contoh: ' + config.PREFIX + 'decode ' + (mode === 'base64' ? 'halo' : ''))
        try {
            const out = 'decode' === 'encode'
                ? mode === 'url' ? encodeURIComponent(text) : Buffer.from(text).toString(mode)
                : mode === 'url' ? decodeURIComponent(text) : Buffer.from(text, mode).toString()
            await m.reply(frame('DECODE ' + mode.toUpperCase(), ['```' + out + '```']))
        } catch (e) { await m.reply('Gagal decode: format tidak valid.') }
    },
}
