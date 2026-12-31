// Bantuan dibuat dari registry plugin, jadi tidak basi.
// !help          -> cara pakai + kategori
// !help ping     -> detail satu command
const config = require('../../config')
const loader = require('../../core/loader')
const { frame } = require('../../lib/frame')

module.exports = {
    name: 'help',
    command: ['help', 'bantuan'],
    category: 'main',
    description: 'Bantuan & penjelasan command',

    async execute(sock, m, args) {
        const jid = m.key.remoteJid
        const wanted = (args[0] || '').replace(config.PREFIX, '').toLowerCase()

        if (wanted) {
            const plugin = loader.getPlugin(wanted)
            if (!plugin) {
                return sock.sendMessage(jid,
                    { text: frame('BANTUAN', [`Command *${config.PREFIX}${wanted}* tidak ditemukan`]) },
                    { quoted: m })
            }
            const alias = plugin.commands.filter(c => c !== plugin.mainCommand)
            const lines = [
                `Command: ${config.PREFIX}${plugin.mainCommand}`,
                `Kategori: ${plugin.category}`,
            ]
            if (alias.length) lines.push(`Alias: ${alias.map(a => config.PREFIX + a).join(', ')}`)
            if (plugin.description) lines.push('', plugin.description)
            return sock.sendMessage(jid, { text: frame('BANTUAN', lines) }, { quoted: m })
        }

        const lines = [
            `Prefix: ${config.PREFIX}`,
            `${config.PREFIX}menu — menu list per kategori`,
            `${config.PREFIX}allmenu — semua command`,
            `${config.PREFIX}help <command> — detail command`,
            '',
            '*Kategori*',
            ...[...loader.categories().entries()].map(
                ([cat, plugins]) => `${cat} (${plugins.length} fitur)`),
        ]
        await sock.sendMessage(jid, { text: frame('BANTUAN', lines, '© DAMNST') }, { quoted: m })
    },
}
