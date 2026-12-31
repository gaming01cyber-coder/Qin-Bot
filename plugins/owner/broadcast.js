const config = require('../../config')
const { sleep } = require('../../lib/util')
module.exports = {
    name: 'broadcast', command: ['broadcast','bc'], category: 'owner', description: 'Kirim pengumuman ke semua grup (owner)',
    async execute(sock, m, args) {
        if (!m.isOwner) return m.reply('Khusus owner.')
        const text = args.join(' ').trim()
        if (!text) return m.reply('Contoh: ' + config.PREFIX + 'broadcast Bot maintenance jam 22.00')
        const groups = Object.keys(await sock.groupFetchAllParticipating())
        let ok = 0
        for (const gid of groups) {
            try { await sock.sendMessage(gid, { text }); ok++ } catch {}
            await sleep(1200)
        }
        await m.reply(`Broadcast terkirim ke ${ok}/${groups.length} grup.`)
    },
}
