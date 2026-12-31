module.exports = {
    command: ['owner'],
    category: 'info',
    description: 'Tampilkan nama owner dengan efek gacha huruf + kirim kontak',
    execute: async (sock, m) => {
        const name = "DAMNST"; // nama yang ditampilin
        const number = "6283824041067"; // nomor lu, pakai 62 bukan 0
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890?!@#$%&*";

        let display = Array(name.length).fill(' ');
        let msg = await sock.sendMessage(m.key.remoteJid, {
            text: `\`\`${display.join('')}\`\``
        }, { quoted: m });

        const delay = ms => new Promise(res => setTimeout(res, ms));

        for (let i = 0; i < name.length; i++) {
            for (let j = 0; j < 3; j++) {
                display[i] = chars.charAt(Math.floor(Math.random() * chars.length));
                await sock.sendMessage(m.key.remoteJid, {
                    text: `\`\`${display.join('')}\`\``,
                    edit: msg.key
                }).catch(() => {});
                await delay(6);
            }
            display[i] = name[i];
            await sock.sendMessage(m.key.remoteJid, {
                text: `\`\`${display.join('')}\`\``,
                edit: msg.key
            }).catch(() => {});
            await delay(50);
        }

        // Kirim vCard kontak
        const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${name}
TEL;type=CELL;type=VOICE;waid=${number}:${number}
END:VCARD`;

        await sock.sendMessage(m.key.remoteJid, {
            contacts: {
                displayName: name,
                contacts: [{ vcard }]
            }
        });

        await sock.sendMessage(m.key.remoteJid, {
            text: `Owner: \`${name}\`\nKontak Owner ada dibawah`,
            edit: msg.key
        }).catch(() => {});
    }
};
