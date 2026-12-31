// Semua command dalam satu pesan berbingkai (dulu bergantung
// global.tempMenu yang tidak pernah diisi, sekarang dari registry).
const config = require('../../config')
const loader = require('../../core/loader')
const { frame } = require('../../lib/frame')

const READMORE = String.fromCharCode(8206).repeat(4001)

module.exports = {
    name: 'allmenu',
    command: ['allmenu'],
    category: 'main',
    description: 'Semua command dalam satu pesan',

    async execute(sock, m) {
        const lines = []
        for (const [cat, plugins] of loader.categories()) {
            lines.push(`*${cat.toUpperCase()}*`, ...plugins.map(p => `${config.PREFIX}${p.mainCommand}`), '')
        }
        const s = loader.stats()
        const text = frame(config.BOT_CALL_NAME || config.BOT_NAME || 'QIN-BOT',
            [`Total fitur: ${s.totalFitur}`, READMORE, ...lines],
            `Prefix: ${config.PREFIX}`)
        await sock.sendMessage(m.key.remoteJid, { text }, { quoted: m })
    },
}
