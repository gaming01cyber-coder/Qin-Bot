const config = require('../../config')
const { frame } = require('../../lib/frame')
const { inputText } = require('../../lib/util')
module.exports = {
    name: 'encode', command: ['encode'], category: 'tools', description: 'Encode base64/hex/url: !encode halo',
    async execute(sock, m, args) {
        let mode = 'base64'
        if (['base64','hex','url'].includes((args[0] || '').toLowerCase())) mode = args.shift().toLowerCase()
        const text = inputText(m, args)
        if (!text) return m.reply('Contoh: ' + config.PREFIX + 'encode ' + (mode === 'base64' ? 'halo' : ''))
        try {
            const out = 'encode' === 'encode'
                ? mode === 'url' ? encodeURIComponent(text) : Buffer.from(text).toString(mode)
                : mode === 'url' ? decodeURIComponent(text) : Buffer.from(text, mode).toString()
            await m.reply(frame('ENCODE ' + mode.toUpperCase(), ['```' + out + '```']))
        } catch (e) { await m.reply('Gagal encode: format tidak valid.') }
    },
}
