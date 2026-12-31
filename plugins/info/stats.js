const os = require('os');
const process = require('process');

module.exports = {
    command: ['stats', 'status'],
    category: 'info',
    execute: async (sock, m, args) => {
        const uptime = process.uptime();
        const hours = Math.floor(uptime / 3600);
        const minutes = Math.floor((uptime % 3600) / 60);
        const seconds = Math.floor(uptime % 60);
        const ramUsed = (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2);
        const ramTotal = (os.totalmem() / 1024 / 1024 / 1024).toFixed(2);

        let text = `╔━━━━━━━━━━━━━─➢
┃ 『 BOT STATS 』
╚━❮✧❯━━━━━━━━━━━─➢

❯ Uptime: ${hours}h ${minutes}m ${seconds}s
❯ RAM: ${ramUsed}MB / ${ramTotal}GB
❯ Platform: ${os.platform()}
❯ Node: ${process.version}
❯ Owner: Rey`;

        await sock.sendMessage(m.key.remoteJid, { text }, { quoted: m });
    }
};
