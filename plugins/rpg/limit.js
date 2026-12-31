const { getUser, isOwner, getDateWIB } = require('../../lib/db');

module.exports = {
    command: ['limit'],
    category: 'rpg',
    execute: async (sock, m) => {
        const sender = m.key.participant || m.key.remoteJid;
        const user = getUser(sender);

        if (isOwner(sender)) {
            return sock.sendMessage(m.key.remoteJid, {
                text: `🎫 Limit: ∞`
            }, { quoted: m });
        }

        // Hitung waktu sampai jam 24:00 WIB
        const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
        const resetTime = new Date(now);
        resetTime.setHours(24, 0, 0, 0);
        const diff = resetTime - now;

        const hours = Math.floor(diff / 1000 / 60 / 60);
        const minutes = Math.floor((diff / 1000 / 60) % 60);

        await sock.sendMessage(m.key.remoteJid, {
            text: `🎫 Limit: ${user.limit}/20\n⏳ Reset dalam ${hours}j ${minutes}m\n📅 Reset tiap jam 24:00 WIB`
        }, { quoted: m });
    }
}
