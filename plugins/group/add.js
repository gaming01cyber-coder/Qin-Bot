module.exports = {
    command: ['add', 'invite'],
    category: 'group',
    adminOnly: true,
    botAdmin: true,
    groupOnly: true,
    execute: async (sock, m, args) => {
        const jid = m.key.remoteJid;

        let number = args[0];
        if (!number) return sock.sendMessage(jid, { text: 'Masukin nomornya! Contoh:!add 628123456789' }, { quoted: m });

        // Bersihin nomor
        number = number.replace(/[^0-9]/g, '');
        if (number.length < 10) return sock.sendMessage(jid, { text: 'Nomor tidak valid!' }, { quoted: m });

        let target = number + '@s.whatsapp.net';

        try {
            const res = await sock.groupParticipantsUpdate(jid, [target], 'add');

            // Cek status
            if (res[0].status === '200') {
                await sock.sendMessage(jid, { text: `Berhasil add @${number}`, mentions: [target] }, { quoted: m });
            } else if (res[0].status === '408') {
                await sock.sendMessage(jid, { text: `Gagal add @${number}. Orang ini butuh invite manual atau privasi nya private.`, mentions: [target] }, { quoted: m });
            } else if (res[0].status === '403') {
                await sock.sendMessage(jid, { text: `Gagal add @${number}. Nomor ini gak bisa ditambahin ke grup.` }, { quoted: m });
            } else {
                await sock.sendMessage(jid, { text: `Gagal add @${number}. Status: ${res[0].status}` }, { quoted: m });
            }
        } catch (e) {
            console.log(e);
            await sock.sendMessage(jid, { text: 'Error: ' + e.message }, { quoted: m });
        }
    }
}
