const { getUser, regenEnergy } = require('../../lib/db');

module.exports = {
    command: ['energy', 'energi'],
    category: 'rpg',
    execute: async (sock, m) => {
        const sender = m.key.participant || m.key.remoteJid;
        const user = getUser(sender);

        regenEnergy(user);

        const maxEnergy = 100 + (user.level - 1) * 10;
        const fullIn = Math.ceil((maxEnergy - user.energy) / 5);

        await sock.sendMessage(m.key.remoteJid, {
            text: `⚡ Energy: ${user.energy}/${maxEnergy}\nRegen +5/menit\nFull dalam ${fullIn} menit`
        }, { quoted: m });
    }
}
