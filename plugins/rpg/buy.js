const fs = require('fs');
const path = require('path');

module.exports = {
    name: "buy",
    command: ["buy", "beli"],
    category: 'rpg',
    desc: "Beli limit pakai uang",
    usage: "!buy 3 @tag",

    async execute(sock, msg, args) {
        const sender = msg.key.participant || msg.key.remoteJid;

        // Cek target: dari mention, reply, atau diri sendiri
        let target = sender;
        if (msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.length > 0) {
            target = msg.message.extendedTextMessage.contextInfo.mentionedJid[0];
        } else if (msg.message?.extendedTextMessage?.contextInfo?.participant) {
            target = msg.message.extendedTextMessage.contextInfo.participant;
        }

        // Harga per paket
        const PAKET = {
            1: { limit: 1, harga: 1000 },
            3: { limit: 3, harga: 2500 },
            10: { limit: 10, harga: 7000 }
        };

        const usersPath = path.join(__dirname, '../../db/users.json');
        const ekonomiPath = path.join(__dirname, '../../db/ekonomi.json');

        const paketPilih = args[0];

        if (!paketPilih) {
            let text = `*Toko Limit*\n\n`;
            for (let key in PAKET) {
                text += `!buy ${key} [@tag/reply]\n`;
                text += `> ${PAKET[key].limit} Limit = Rp ${PAKET[key].harga.toLocaleString('id-ID')}\n\n`;
            }
            text += `_Contoh:!buy 3 @user_`;
            return await sock.sendMessage(msg.key.remoteJid, { text }, { quoted: msg });
        }

        if (!PAKET[paketPilih]) {
            return await sock.sendMessage(msg.key.remoteJid, {
                text: `Paket gak ada.\nPaket tersedia: 1, 3, 10`
            }, { quoted: msg });
        }

        // Load DB
        let users = {};
        let ekonomi = {};
        try {
            if (fs.existsSync(usersPath)) users = JSON.parse(fs.readFileSync(usersPath));
            if (fs.existsSync(ekonomiPath)) ekonomi = JSON.parse(fs.readFileSync(ekonomiPath));
        } catch (e) {
            return await sock.sendMessage(msg.key.remoteJid, { text: "Error baca database." }, { quoted: msg });
        }

        // Init user
        if (!users[sender]) users[sender] = { point: 0, xp: 0, limit: 20 };
        if (!users[target]) users[target] = { point: 0, xp: 0, limit: 20 };
        if (!ekonomi[sender]) ekonomi[sender] = { uang: 0 };

        const dataPaket = PAKET[paketPilih];
        const saldoUser = ekonomi[sender].uang;

        if (saldoUser < dataPaket.harga) {
            return await sock.sendMessage(msg.key.remoteJid, {
                text: `Uang gak cukup.\nButuh: Rp ${dataPaket.harga.toLocaleString('id-ID')}\nSaldo: Rp ${saldoUser.toLocaleString('id-ID')}`
            }, { quoted: msg });
        }

        // Transaksi
        ekonomi[sender].uang -= dataPaket.harga;
        users[target].limit += dataPaket.limit;

        // Simpan DB
        try {
            fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));
            fs.writeFileSync(ekonomiPath, JSON.stringify(ekonomi, null, 2));
        } catch (e) {
            return await sock.sendMessage(msg.key.remoteJid, { text: "Gagal simpan database." }, { quoted: msg });
        }

        // Ambil nama target buat tampilan
        let namaTarget = target.split('@')[0];
        try {
            let contact = await sock.onWhatsApp(target);
            if (contact[0]?.notify) namaTarget = contact[0].notify;
        } catch {}

        const isForSelf = target === sender;
        const textResult = isForSelf
           ? `✅ *Pembelian Berhasil*\n\nPaket: ${dataPaket.limit} Limit\nHarga: Rp ${dataPaket.harga.toLocaleString('id-ID')}\nSisa Uang: Rp ${ekonomi[sender].uang.toLocaleString('id-ID')}\nTotal Limit: ${users[sender].limit}`
            : `✅ *Hadiah Terkirim*\n\n@${sender.split('@')[0]} ngasih ${dataPaket.limit} Limit ke @${namaTarget}\nHarga: Rp ${dataPaket.harga.toLocaleString('id-ID')}\nSisa Uang: Rp ${ekonomi[sender].uang.toLocaleString('id-ID')}\nTotal Limit @${namaTarget}: ${users[target].limit}`;

        await sock.sendMessage(msg.key.remoteJid, {
            text: textResult,
            mentions: isForSelf? [] : [sender, target]
        }, { quoted: msg });
    }
}
