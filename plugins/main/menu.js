// Menu utama: thumbnail location message + list message per kategori.
// !menu          -> list message
// !menu fun      -> daftar command kategori fun (juga dari pilihan list)
// !menu all      -> semua command
const config = require('../../config')
const loader = require('../../core/loader')
const { frame } = require('../../lib/frame')
const { sendLocationThumbnail } = require('../../lib/message')

const READMORE = String.fromCharCode(8206).repeat(4001)

function categoryText(cat, plugins) {
    const lines = plugins.map(p => {
        const alias = p.commands.filter(c => c !== p.mainCommand)
        return `${config.PREFIX}${p.mainCommand}${alias.length ? ` (${alias.map(a => config.PREFIX + a).join(', ')})` : ''}`
    })
    return frame(cat.toUpperCase(), lines, `${plugins.length} fitur`)
}

function allText() {
    const lines = []
    for (const [cat, plugins] of loader.categories()) {
        lines.push(`*${cat.toUpperCase()}*`, ...plugins.map(p => `${config.PREFIX}${p.mainCommand}`), '')
    }
    const s = loader.stats()
    return frame(config.BOT_CALL_NAME || config.BOT_NAME || 'QIN-BOT',
        [`Total fitur: ${s.totalFitur}`, READMORE, ...lines],
        `Prefix: ${config.PREFIX}`)
}

module.exports = {
    name: 'menu',
    command: ['menu', 'm', 'listmenu', 'list'],
    category: 'main',
    description: 'Menu bot (list message)',

    async execute(sock, m, args) {
        const jid = m.key.remoteJid
        const cats = loader.categories()
        const wanted = (args[0] || '').toLowerCase()

        if (wanted === 'all') {
            return sock.sendMessage(jid, { text: allText() }, { quoted: m })
        }
        if (cats.has(wanted)) {
            return sock.sendMessage(jid, { text: categoryText(wanted, cats.get(wanted)) }, { quoted: m })
        }

        // 1) Thumbnail sebagai location message
        await sendLocationThumbnail(sock, jid, m).catch(e => console.log('[MENU] location gagal:', e.message))

        // 2) Menu sebagai list message
        const s = loader.stats()
        const sections = [
            {
                title: 'Kategori',
                rows: [...cats.entries()].map(([cat, plugins]) => ({
                    id: `menu:${cat}`,
                    title: `⚔ ${cat.toUpperCase()}`,
                    description: `${plugins.length} fitur: ${plugins.slice(0, 4).map(p => config.PREFIX + p.mainCommand).join(' ')}${plugins.length > 4 ? ' ...' : ''}`,
                })),
            },
            {
                title: 'Lainnya',
                rows: [
                    { id: `${config.PREFIX}allmenu`, title: '⚔ Semua Menu', description: 'Seluruh command dalam satu pesan' },
                    { id: `${config.PREFIX}help`, title: '⚔ Bantuan', description: 'Cara pakai & penjelasan command' },
                    { id: `${config.PREFIX}totalfitur`, title: '⚔ Total Fitur', description: 'Jumlah plugin, command, dan kategori' },
                ],
            },
        ]

        try {
            await sock.sendMessage(jid, {
                list: {
                    title: config.BOT_CALL_NAME || config.BOT_NAME || 'Qin-Bot',
                    body: frame('MENU', [
                        `Halo ${m.pushName || 'User'}`,
                        `Prefix: ${config.PREFIX}`,
                        `Total fitur: ${s.totalFitur}`,
                        '',
                        'Pilih kategori di bawah ya',
                    ]),
                    buttonText: 'Pilih Menu',
                    footer: '© DAMNST',
                    sections,
                },
            }, { quoted: m })
        } catch (e) {
            console.log('[MENU] list message gagal, fallback teks:', e.message)
            await sock.sendMessage(jid, { text: allText() }, { quoted: m })
        }
    },
}
