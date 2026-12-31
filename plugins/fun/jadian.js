module.exports = {
    command: ['jadian', 'ship'],
    category: 'fun',
    execute: async (sock, m, args) => {
        if (!args[0]) return sock.sendMessage(m.key.remoteJid, {
            text: 'Contoh:!jadian Andi Budi'
        }, { quoted: m });

        const nama1 = args[0];
        const nama2 = args[1] || m.pushName;
        const persen = Math.floor(Math.random() * 101);

        let status = 'Cocok banget!';
        if (persen < 30) status = 'Kurang cocok';
        else if (persen < 60) status = 'Lumayan';
        else if (persen < 90) status = 'Cocok!';

        const text = `💕 *CEK JADIAN* 💕\n\n${nama1} ❤️ ${nama2}\n\nKecocokan: *${persen}%*\n${status}`;

        await sock.sendMessage(m.key.remoteJid, { text }, { quoted: m });
    }
};
