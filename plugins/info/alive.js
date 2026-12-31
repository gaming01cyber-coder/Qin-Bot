module.exports = {
    command: ['alive', 'hidup'],
    category: 'info',
    execute: async (sock, m, args) => {
        const uptime = process.uptime();
        const h = Math.floor(uptime / 3600);
        const mnt = Math.floor((uptime % 3600) / 60);

        let text = `╔━━━━━━━━━━━━━─➢
┃ 『 BOT ALIVE 』
╚━❮✧❯━━━━━━━━━━━─➢

❯ Status: Online ✅
❯ Uptime: ${h}h ${mnt}m
❯ Platform: Termux
❯ Owner: Rey`;

        await sock.sendMessage(m.key.remoteJid, { text }, { quoted: m });
    }
};
