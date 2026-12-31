const os = require('os');
const process = require('process');

module.exports = {
    command: ['botinfo', 'bi', 'about'],
    category: 'info',
    execute: async (sock, m, args) => {
        try {
            const uptime = process.uptime();
            const hours = Math.floor(uptime / 3600);
            const minutes = Math.floor((uptime % 3600) / 60);

            let text = `╔━━━━━━━━━━━━━─➢
┃ 『 DAMNST BOT 』 ┃
╚━━━━━━━━━━━━━─➢

❯ Nama: DAMNST Bot
❯ Owner: Rey
❯ Version: 1.0.0
❯ Library: Baileys
❯ Node: ${process.version}
❯ Uptime: ${hours}h ${minutes}m

╔━━━─➢『 ASAL USUL 』
┃ Bot ini dibuat iseng-iseng sama Rey
┃ Tujuannya buat ngeramein grup WA
╚━━━━━━━━━━━━━━─➢

╔━━━─➢『 SERVER 』
┃ Platform: Termux Android
┃ Hosting: Gratisan bro 😎
┃ Panel: Gapunya, males beli panel +(zir)
┃ Yang penting jalan & gratisan
╚━━━━━━━━━━━━━━─➢

❯ Dibuat dengan kopi & begadang
❯ © 2025 DAMNST x Rey`;

            await sock.sendMessage(m.key.remoteJid, { text }, { quoted: m });

        } catch (e) {
            console.log('Error botinfo:', e);
            await sock.sendMessage(m.key.remoteJid, { 
                text: 'Gagal load botinfo' 
            }, { quoted: m });
        }
    }
};
