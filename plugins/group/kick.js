module.exports = {
    command: ['kick', 'out'],
    category: 'group',
    adminOnly: true,
    botAdmin: true,
    groupOnly: true,
    execute: async (sock, m) => {
        const jid = m.key.remoteJid;
        const target = m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] || m.message?.extendedTextMessage?.contextInfo?.participant;

        if (!target) return sock.sendMessage(jid, { text: 'Tag orang yang mau dikick!' }, { quoted: m });
        if (target === m.key.participant) return sock.sendMessage(jid, { text: 'Gak bisa kick diri sendiri!' }, { quoted: m });

        await sock.groupParticipantsUpdate(jid, [target], 'remove');
        await sock.sendMessage(jid, { text: `Berhasil kick @${target.split('@')[0]}`, mentions: [target] }, { quoted: m });
    }
}
