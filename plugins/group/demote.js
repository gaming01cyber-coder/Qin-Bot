module.exports = {
    command: ['demote', 'member'],
    category: 'group',
    adminOnly: true,
    botAdmin: true,
    groupOnly: true,
    execute: async (sock, m) => {
        const jid = m.key.remoteJid;
        const target = m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0];

        if (!target) return sock.sendMessage(jid, { text: 'Tag admin yang mau diturunin!' }, { quoted: m });

        await sock.groupParticipantsUpdate(jid, [target], 'demote');
        await sock.sendMessage(jid, { text: `@${target.split('@')[0]} udah diturunin jadi member`, mentions: [target] }, { quoted: m });
    }
}
