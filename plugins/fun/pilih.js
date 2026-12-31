const config = require('../../config')
const { pick } = require('../../lib/util')
const { frame } = require('../../lib/frame')
module.exports = {
    name: 'pilih', command: ['pilih','choose'], category: 'fun', description: 'Qin pilihkan: !pilih bakso | mie | sate',
    async execute(sock, m, args) {
        const options = args.join(' ').split('|').map(s => s.trim()).filter(Boolean)
        if (options.length < 2) return m.reply('Contoh: ' + config.PREFIX + 'pilih bakso | mie ayam | sate')
        await m.reply(frame('PILIH', [`Dari ${options.length} pilihan, Qin pilih:`, `*${pick(options)}*`]))
    },
}
