module.exports = {
    command: ['promote', 'admin'],
    category: 'group',
    adminOnly: true,
    botAdmin: true,
    groupOnly: true,
    execute: async (sock, m) => {
        const jid = m.key.remoteJid;
        const target = m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0];

        if (!target) return sock.sendMessage(jid, { text: 'Tag orang yang mau dijadiin admin!' }, { quoted: m });

        await sock.groupParticipantsUpdate(jid, [target], 'promote');
        await sock.sendMessage(jid, { text: `@${target.split('@')[0]} sekarang jadi admin!`, mentions: [target] }, { quoted: m });
    }
}
