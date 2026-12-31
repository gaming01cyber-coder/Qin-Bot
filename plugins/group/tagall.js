module.exports = {
    name: "tagall",
    command: ["tagall", "all", "mentionall"],
    category: 'group',
    desc: "Tag semua member grup",

    async execute(sock, msg, args) {
        try {
            const from = msg.key.remoteJid;

            if (!from.endsWith('@g.us')) {
                return await sock.sendMessage(from, { text: '❌ Cuma bisa dipake di grup!' }, { quoted: msg });
            }

            const metadata = await sock.groupMetadata(from);
            const sender = msg.key.participant || msg.key.remoteJid;
            const participant = metadata.participants.find(p => p.id === sender);

            if (!participant ||!participant.admin) {
                return await sock.sendMessage(from, { text: '❌ Cuma admin yang bisa pakai!' }, { quoted: msg });
            }

            const teks = args.length > 0? args.join(' ') : 'TAG ALL';
            const members = metadata.participants.map(p => p.id);

            // Bikin list mention turun kebawah
            const mentions = members.map(v => '@' + v.split('@')[0]).join('\n');

            const teksPesan = `📢 *${teks}*\n\n${mentions}`;

            await sock.sendMessage(from, {
                text: teksPesan,
                mentions: members
            }, { quoted: msg });

        } catch (e) {
            console.log('[TAGALL ERROR]:', e);
            await sock.sendMessage(msg.key.remoteJid, {
                text: '❌ Gagal tagall: ' + e.message
            }, { quoted: msg });
        }
    }
}
