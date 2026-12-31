module.exports = {
    command: ['linkgc', 'linkgroup'],
    category: 'group',
    botAdmin: true,
    groupOnly: true,
    execute: async (sock, m) => {
        const jid = m.key.remoteJid;
        const link = await sock.groupInviteCode(jid);
        await sock.sendMessage(jid, {
            text: `🔗 Link Grup:\nhttps://chat.whatsapp.com/${link}`
        }, { quoted: m });
    }
}
