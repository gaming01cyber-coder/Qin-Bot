const { frame } = require('../../lib/frame')
const { isGroup } = require('../../lib/util')
module.exports = {
    name: 'groupinfo', command: ['groupinfo','infogrup','gcinfo'], category: 'group',
    description: 'Info grup ini',
    async execute(sock, m) {
        if (!isGroup(m.chat)) return m.reply('Perintah ini cuma buat grup.')
        const meta = await sock.groupMetadata(m.chat)
        const admins = meta.participants.filter(p => p.admin).length
        await m.reply(frame('INFO GRUP', [
            `Nama: ${meta.subject}`,
            `Anggota: ${meta.participants.length} (${admins} admin)`,
            `Dibuat: ${new Date(meta.creation * 1000).toLocaleDateString('id-ID')}`,
            '',
            meta.desc || 'Tidak ada deskripsi.',
        ]))
    },
}
