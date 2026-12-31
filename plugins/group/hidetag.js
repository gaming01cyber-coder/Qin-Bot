module.exports = {
    command: ['hidetag', 'h'],
    category: 'group',
    adminOnly: true, // biar cuma admin yang bisa pakai
    groupOnly: true,
    execute: async (sock, m, args) => {
        const jid = m.key.remoteJid;

        // Ambil metadata grup buat ambil semua member
        const metadata = await sock.groupMetadata(jid);
        const participants = metadata.participants.map(p => p.id);

        // Ambil teks setelah command
        const text = args.join(' ') || '📢 Hidetag';

        await sock.sendMessage(jid, {
            text: text,
            mentions: participants // ini yang bikin semua ke-tag tapi gak kelihatan
        }, { quoted: m });
    }
}
