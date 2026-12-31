const loader = require('../../core/loader')
const { frame } = require('../../lib/frame')

module.exports = {
    name: 'totalfitur',
    command: ['totalfitur', 'tf', 'featurecount'],
    category: 'info',
    description: 'Jumlah plugin, command, dan kategori',

    async execute(sock, m) {
        const s = loader.stats()
        const text = frame('TOTAL FITUR', [
            `Total plugin: ${s.totalPlugin}`,
            `Total fitur: ${s.totalFitur}`,
            `Total command + alias: ${s.totalCommand}`,
            `Total kategori: ${s.totalKategori}`,
            `Kategori: ${[...loader.categories().keys()].join(', ')}`,
            'Status: Online',
        ])
        await sock.sendMessage(m.key.remoteJid, { text }, { quoted: m })
    },
}
