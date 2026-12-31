module.exports = {
    command: ['revoke', 'resetlink', 'rvo'],
    category: 'group',
    adminOnly: true,
    botAdmin: true,
    groupOnly: true,
    execute: async (sock, m) => {
        const jid = m.key.remoteJid;
        await sock.groupRevokeInvite(jid);
        await sock.sendMessage(jid, { text: 'Link grup berhasil di-reset!' }, { quoted: m });
    }
}
