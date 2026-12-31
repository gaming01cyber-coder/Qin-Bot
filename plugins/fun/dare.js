module.exports = {
    command: ['dare'],
    category: 'fun',
    execute: async (sock, m) => {
        const data = [
            "Nyanyi 1 bait lagu anak-anak pake voice note",
            "Ganti nama WA jadi 'Aku Jomblo' selama 1 jam",
            "Chat mantan bilang kangen",
            "Post story foto kamu pas bangun tidur",
            "Tlp temen tengah malam cuma bilang 'halo'",
            "Kirim foto kamu lagi konyol ke grup",
            "Ganti foto profil jadi meme 24 jam",
            "Bilang 'aku sayang kalian semua' di grup keluarga",
            "Nyanyi lagu dangdut pake suara bayi",
            "Chat orang random 'kamu cantik/ganteng banget'",
            "Post status 'aku gabut banget' 5x berturut-turut",
            "Kirim voice note ketawa 10 detik",
            "Bilang ke ortu 'aku laper masakin dong' pake bahasa alay",
            "Ganti bio WA jadi 'Admin Grup WA Galaxy'",
            "Kirim sticker kucing ke semua chat",
            "Nyanyi lagu K-POP pake bahasa Jawa",
            "Chat gebetan 'kangen suaramu'",
            "Post story sambil joget 15 detik",
            "Kirim foto makanan terakhir yang kamu makan",
            "Bilang ke temen 'kamu gendut' tapi sambil ketawa",
            "Ganti nama kontak pacar jadi 'Aset Negara'",
            "Kirim meme cringe ke grup kerja/sekolah",
            "Ngomong pake bahasa Inggris campur Sunda 1 menit",
            "Chat orang 'aku punya rahasia' terus diemin",
            "Post foto selfie pake filter anjing",
            "Bilang 'aku cinta kamu' ke orang pertama di chat list",
            "Kirim voice note baca puisi cinta",
            "Ganti status WA jadi 'Lagi nyari jodoh'",
            "Nyanyi lagu sedih sambil nangis beneran",
            "Chat bos/dosen 'aku izin sakit' padahal sehat",
            "Post story quote galau 3x",
            "Kirim foto kamu waktu kecil ke grup",
            "Bilang ke temen 'aku kangen pelukanmu'",
            "Ganti ringtone WA jadi suara kucing",
            "Chat orang 'kamu mirip artis' terus diemin",
            "Nyanyi lagu barat pake lirik ngawur",
            "Post status 'Aku mau nikah tahun ini'",
            "Kirim sticker kiss ke 5 orang",
            "Bilang ke ortu 'aku mau beli PS5'",
            "Chat mantan 'makasih ya udah ninggalin aku'"
        ];
        const r = data[Math.floor(Math.random() * data.length)];
        await sock.sendMessage(m.key.remoteJid, {
            text: `╔━─➢『 DARE 』\n${r}\n╚━❮✧❯━━━━━━━━━━━─➢`
        }, { quoted: m });
    }
};
