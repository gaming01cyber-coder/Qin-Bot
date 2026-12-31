const { getUser, saveDB } = require('../../lib/db')
const delay = ms => new Promise(resolve => setTimeout(resolve, ms))

module.exports = {
    command: ['slot'],
    category: 'game',
    execute: async (sock, m) => {
        try {
            const sender = m.key.participant || m.key.remoteJid;
            let user = getUser(sender);
            const symbols = ['🍒', '🍋', '🍊', '🍇', '💎', '⭐', '7️⃣'];

            // Generate hasil final dulu biar fair
            let finalResult = [];
            for (let i = 0; i < 9; i++) {
                finalResult.push(symbols[Math.floor(Math.random() * symbols.length)]);
            }

            // Kirim pesan awal buat di-edit
            let { key } = await sock.sendMessage(m.key.remoteJid, {
                text: `🎰 | *SLOT*\n\nMemutar... 🎲`
            }, { quoted: m });

            // State kolom: [col1, col2, col3], tiap col = [row1, row2, row3]
            let cols = [['?', '?', '?'], ['?', '?', '?'], ['?', '?', '?']];

            function render(animating = true) {
                return `🎰 | *SLOT*\n\n` +
                       `| ${cols[0][0]} | ${cols[1][0]} | ${cols[2][0]} |\n` +
                       `| ${cols[0][1]} | ${cols[1][1]} | ${cols[2][1]} |\n` +
                       `| ${cols[0][2]} | ${cols[1][2]} | ${cols[2][2]} |\n\n` +
                       `${animating? 'Memutar... 🎲' : ''}`;
            }

            // Animasi kolom 1
            for (let i = 0; i < 6; i++) {
                cols[0] = [
                    symbols[Math.floor(Math.random() * symbols.length)],
                    symbols[Math.floor(Math.random() * symbols.length)],
                    symbols[Math.floor(Math.random() * symbols.length)]
                ];
                await sock.sendMessage(m.key.remoteJid, { text: render(), edit: key });
                await delay(120);
            }
            cols[0] = [finalResult[0], finalResult[3], finalResult[6]];

            // Animasi kolom 2
            for (let i = 0; i < 6; i++) {
                cols[1] = [
                    symbols[Math.floor(Math.random() * symbols.length)],
                    symbols[Math.floor(Math.random() * symbols.length)],
                    symbols[Math.floor(Math.random() * symbols.length)]
                ];
                await sock.sendMessage(m.key.remoteJid, { text: render(), edit: key });
                await delay(120);
            }
            cols[1] = [finalResult[1], finalResult[4], finalResult[7]];

            // Animasi kolom 3
            for (let i = 0; i < 6; i++) {
                cols[2] = [
                    symbols[Math.floor(Math.random() * symbols.length)],
                    symbols[Math.floor(Math.random() * symbols.length)],
                    symbols[Math.floor(Math.random() * symbols.length)]
                ];
                await sock.sendMessage(m.key.remoteJid, { text: render(), edit: key });
                await delay(120);
            }
            cols[2] = [finalResult[2], finalResult[5], finalResult[8]];

            // Cek hasil baris tengah
            let win = (finalResult[3] === finalResult[4] && finalResult[4] === finalResult[5]);
            let jackpot = (finalResult[3] === '7️⃣' && finalResult[4] === '7️⃣' && finalResult[5] === '7️⃣');

            let uang = 0;
            let xp = 2;
            let msg = `💀 *Zonk!* Coba lagi`;

            if (jackpot) {
                uang = Math.floor(Math.random() * (50000 - 20000 + 1)) + 20000;
                xp = 20;
                msg = `🎉 *JACKPOT 777!* +Rp ${uang.toLocaleString('id-ID')} & 20 XP`;
            } else if (win) {
                uang = Math.floor(Math.random() * (15000 - 5000 + 1)) + 5000;
                xp = 10;
                msg = `🔥 *WIN!* +Rp ${uang.toLocaleString('id-ID')} & 10 XP`;
            }

            user.uang += uang;
            user.xp += xp;
            saveDB();

            // Hasil akhir
            let finalText = `🎰 | *SLOT*\n\n` +
                            `| ${cols[0][0]} | ${cols[1][0]} | ${cols[2][0]} |\n` +
                            `| ${cols[0][1]} | ${cols[1][1]} | ${cols[2][1]} |\n` +
                            `| ${cols[0][2]} | ${cols[1][2]} | ${cols[2][2]} |\n\n` +
                            `${msg}\n\n` +
                            `💰 Uang: Rp ${user.uang.toLocaleString('id-ID')}\n` +
                            `⭐ XP: ${user.xp}`;

            await sock.sendMessage(m.key.remoteJid, { text: finalText, edit: key });

        } catch (e) {
            console.log('[SLOT ERROR]:', e);
            await sock.sendMessage(m.key.remoteJid, { text: 'Error: ' + e.message }, { quoted: m });
        }
    }
}

