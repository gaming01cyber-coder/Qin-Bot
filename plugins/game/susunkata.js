const kataList = [
    // Kota & Negara
    "JAKARTA", "BANDUNG", "SURABAYA", "MEDAN", "BALIKPAPAN",
    "YOGYAKARTA", "MALANG", "SEMARANG", "MAKASSAR", "PALEMBANG",
    "INDONESIA", "MALAYSIA", "SINGAPURA", "JEPANG", "KOREA",

    // Teknologi
    "KOMPUTER", "LAPTOP", "HANDPHONE", "TELEPON", "INTERNET",
    "JAVASCRIPT", "PYTHON", "NODEJS", "BAILEYS", "WHATSAPP",
    "TELEGRAM", "GITHUB", "CODING", "PROGRAM", "DATABASE",

    // Game & Hiburan
    "ANIME", "MANGA", "GAME", "CONSOLE", "PLAYSTATION",
    "XBOX", "MINECRAFT", "MOBILELEGENDS", "PUBG", "VALORANT",
    "MUSIK", "LAGU", "FILM", "SERIES", "KARAOKE",

    // Kendaraan
    "MOBIL", "MOTOR", "SEPEDA", "PESAWAT", "KAPAL",
    "BUS", "KERETA", "TRUK", "HELIKOPTER", "ROKET",

    // Sekolah & Kerja
    "SEKOLAH", "UNIVERSITAS", "KAMPUS", "GURU", "MURID",
    "DOSEN", "MAHASISWA", "KANTOR", "PEGAWAI", "DIREKTUR",

    // Umum
    "GAMBAR", "FOTO", "KAMERA", "VIDEO", "LAYAR",
    "MEJA", "KURSI", "LAMPU", "BUKU", "PENSIL",
    "MAKANAN", "MINUMAN", "KOPI", "TEH", "NASI",
    "BUAH", "APEL", "MANGGA", "JERUK", "ANGGUR",
    "HEWAN", "KUCING", "ANJING", "BURUNG", "IKAN",
    "TAMAN", "LAUT", "GUNUNG", "HUTAN", "SUNGAI"
];

global.susunkataGame = global.susunkataGame || {};

module.exports = {
    command: ['susunkata', 'scramble'],
    category: 'game',
    description: 'Game susun kata dengan efek scatter cepat',
    execute: async (sock, m) => {
        const chatId = m.key.remoteJid;

        if (global.susunkataGame[chatId]) {
            return sock.sendMessage(chatId, {
                text: `❌ Masih ada game berjalan!\nKetik *.nyerah* kalau mau stop\nJawab: *${global.susunkataGame[chatId].jawaban}*`
            }, { quoted: m });
        }

        const jawaban = kataList[Math.floor(Math.random() * kataList.length)];
        const kataAcak = jawaban.split('').sort(() => Math.random() - 0.5).join('');

        let display = Array(kataAcak.length).fill(' ');
        let msg = await sock.sendMessage(chatId, {
            text: `🎮 *SUSUN KATA*\n\nSusun huruf ini jadi kata yang benar:\n\`\`${display.join('')}\`\n\nWaktu: 30 detik\nKetik *.clue* untuk hint\nKetik *.nyerah* untuk stop`,
        }, { quoted: m });

        const delay = ms => new Promise(res => setTimeout(res, ms));

        // Efek scatter super cepat
        for (let j = 0; j < 6; j++) {
            for (let i = 0; i < kataAcak.length; i++) {
                display[i] = kataAcak.charAt(Math.floor(Math.random() * kataAcak.length));
            }
            await sock.sendMessage(chatId, {
                text: `🎮 *SUSUN KATA*\n\nSusun huruf ini jadi kata yang benar:\n\`\`${display.join('')}\`\n\nWaktu: 30 detik\nKetik *.clue* untuk hint\nKetik *.nyerah* untuk stop`,
                edit: msg.key
            }).catch(() => {});
            await delay(8);
        }

        await sock.sendMessage(chatId, {
            text: `🎮 *SUSUN KATA*\n\nSusun huruf ini jadi kata yang benar:\n\`\`${kataAcak}\`\n\nWaktu: 30 detik\nKetik *.clue* untuk hint\nKetik *.nyerah* untuk stop`,
            edit: msg.key
        }).catch(() => {});

        global.susunkataGame[chatId] = {
            jawaban: jawaban,
            kataAcak: kataAcak,
            timeout: setTimeout(async () => {
                await sock.sendMessage(chatId, {
                    text: `⏰ Waktu habis!\nJawaban yang benar: *${jawaban}*`
                });
                delete global.susunkataGame[chatId];
            }, 30000)
        };
    }
};
