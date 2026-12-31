const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../../db/ekonomi.json');

// Bikin folder db kalau belum ada
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
}

function loadDB() {
    if (!fs.existsSync(dbPath)) fs.writeFileSync(dbPath, '{}');
    return JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
}

function saveDB(db) {
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

function addLimit(jid, amount) {
    let db = loadDB();
    if (!db[jid]) db[jid] = { xp: 0, uang: 0, limit: 0, level: 1, energy: 100, tingkat: "Pemula", cooldown: {}, lastReset: "" };

    db[jid].limit += amount;
    saveDB(db);
    return amount;
}

module.exports = {
    command: ['tekateki', 'riddle', 'cipher'],
    category: 'game',

    execute: async (sock, m, args) => {
        const from = m.key.remoteJid;
        const prefix = '!';

        global.tekateki = global.tekateki || {};

        if (!args[0]) {
            return sock.sendMessage(from, {
                text: `╔━━━─➢『 TEKA TEKI KODE 』\n` +
                      `┃ Selesaikan puzzle untuk dapet LIMIT besar!\n` +
                      `┃\n` +
                      `┃ ${prefix}tekateki mudah\n` +
                      `┃ ${prefix}tekateki sedang\n` +
                      `┃ ${prefix}tekateki sulit\n` +
                      `┃ ${prefix}tekateki cipher\n` +
                      `┃\n` +
                      `┃ Hadiah Limit:\n` +
                      `┃ Mudah : 5-15\n` +
                      `┃ Sedang : 15-30\n` +
                      `┃ Sulit : 30-50\n` +
                      `┃ Cipher : 40-70\n` +
                      `╚━❮✧❯━━━━━━━━━━━─➢`
            }, { quoted: m });
        }

        const level = args[0].toLowerCase();
        const soalList = {
            mudah: [
                { soal: "Aku punya kunci tapi tidak punya pintu, aku punya ruang tapi tidak punya ruangan. Siapakah aku?", jawab: "keyboard" },
                { soal: "Apa yang naik tapi tidak pernah turun?", jawab: "umur" },
                { soal: "Aku bisa berjalan tanpa kaki, menangis tanpa mata. Siapakah aku?", jawab: "hujan" },
                { soal: "Semakin diambil semakin banyak. Apakah itu?", jawab: "lubang" },
                { soal: "Apa yang punya tangan tapi tidak punya jari?", jawab: "jam" }
            ],
            sedang: [
                { soal: "Aku berbicara tanpa mulut dan mendengar tanpa telinga. Aku tidak punya tubuh tapi aku hidup dengan angin. Siapakah aku?", jawab: "gema" },
                { soal: "Aku memiliki kota tapi tidak ada rumah, gunung tapi tidak ada pohon, air tapi tidak ada ikan. Siapakah aku?", jawab: "peta" },
                { soal: "Makin kamu lihat, makin tidak terlihat. Apakah itu?", jawab: "kegelapan" },
                { soal: "Aku punya kepala dan ekor tapi tidak punya badan. Siapakah aku?", jawab: "koin" },
                { soal: "Apa yang bisa kamu pecahkan tanpa menyentuhnya?", jawab: "janji" }
            ],
            sulit: [
                { soal: "Aku ada di awal setiap akhir, di akhir setiap waktu dan tempat. Aku ada dua kali dalam setiap menit. Siapakah aku?", jawab: "huruf e" },
                { soal: "Aku adalah awal dari keabadian, akhir dari waktu dan ruang. Aku penting untuk setiap orang. Siapakah aku?", jawab: "huruf e" },
                { soal: "Semakin banyak yang kamu ambil, semakin besar aku. Apakah aku?", jawab: "langkah" },
                { soal: "Aku bisa terbang tanpa sayap, menangis tanpa mata. Setiap malam aku pergi, setiap pagi aku kembali. Siapakah aku?", jawab: "bintang" },
                { soal: "Aku memiliki 13 hati tapi tidak punya organ lain. Siapakah aku?", jawab: "kartu remi" }
            ],
            cipher: [
                { soal: "Dekripsi ini: KHOOR ZRUOG\nClue: Caesar cipher geser 3 ke kiri", jawab: "hello world" },
                { soal: "Apa arti dari 01000 01001?\nClue: Binary to ASCII", jawab: "hi" },
                { soal: "Dekripsi ini: LIPPS\nClue: Caesar cipher geser 4 ke kiri", jawab: "hello" },
                { soal: "Apa kata dari: M 15-1-20-8\nClue: A=1, B=2, dst", jawab: "math" },
                { soal: "Dekripsi ini: ZOO\nClue: Atbash cipher", jawab: "all" },
                { soal: "Apa arti dari 7-5-12-12-15?\nClue: A=1, B=2, dst", jawab: "hello" },
                { soal: "Dekripsi ini: WKH TXLFN EURZQ IRA\nClue: Caesar cipher geser 3 ke kiri", jawab: "the quick brown fox" }
            ]
        };

        const selected = soalList[level];
        if (!selected) {
            return sock.sendMessage(from, {
                text: `╔━━━─➢『 ERROR 』\n` +
                      `┃ Level tidak ada!\n` +
                      `┃ Pilih: mudah, sedang, sulit, cipher\n` +
                      `╚━❮✧❯━━━━━━━━━━━─➢`
            }, { quoted: m });
        }

        // Hapus game lama kalau ada biar ga numpuk
        if (global.tekateki[from] && global.tekateki[from].timeout) {
            clearTimeout(global.tekateki[from].timeout);
        }

        const soal = selected[Math.floor(Math.random() * selected.length)];
        const timeLimit = level === 'cipher'? 60000 : level === 'sulit'? 45000 : 30000;
        const limitReward = {
            mudah: () => Math.floor(Math.random() * 11) + 5,
            sedang: () => Math.floor(Math.random() * 16) + 15,
            sulit: () => Math.floor(Math.random() * 21) + 30,
            cipher: () => Math.floor(Math.random() * 31) + 40
        };

        const reward = limitReward[level]();
        global.tekateki[from] = {
            jawab: soal.jawab.toLowerCase(),
            level: level,
            reward: reward,
            timeout: setTimeout(() => {
                sock.sendMessage(from, {
                    text: `╔━━━─➢『 WAKTU HABIS 』\n` +
                          `┃ Jawabannya: *${soal.jawab}*\n` +
                          `╚━❮✧❯━━━━━━━━━━━─➢`
                });
                delete global.tekateki[from];
            }, timeLimit)
        };

        return sock.sendMessage(from, {
            text: `╔━━━─➢『 TEKA TEKI ${level.toUpperCase()} 』\n` +
                  `┃ ${soal.soal}\n` +
                  `┃\n` +
                  `┃ ⏱️ Waktu: ${timeLimit/1000} detik\n` +
                  `┃ 🎁 Hadiah: ${reward} Limit\n` +
                  `┃ 💡 Ketik 'nyerah' untuk menyerah\n` +
                  `╚━❮✧❯━━━━━━━━━━━─➢`
        }, { quoted: m });
    },

    handleTekaTeki: async (sock, m) => {
        const from = m.key.remoteJid;
        const sender = m.key.participant || m.key.remoteJid; // INI PENTING
        const text = (m.message.conversation || m.message.extendedTextMessage?.text || '')
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9 ]/g, '');

        console.log(`[TEKATEKI] ${sender} | Pesan: "${text}" | Ada game: ${!!global.tekateki?.[from]}`);

        if (!global.tekateki ||!global.tekateki[from]) return;

        const game = global.tekateki[from];
        const correctAnswer = game.jawab.toLowerCase().trim();

        console.log(`[TEKATEKI] Jawaban user: "${text}" | Jawaban benar: "${correctAnswer}"`);

        if (text === 'nyerah') {
            clearTimeout(game.timeout);
            await sock.sendMessage(from, {
                text: `╔━━━─➢『 MENYERAH 』\n` +
                      `┃ Jawabannya: *${game.jawab}*\n` +
                      `╚━❮✧❯━━━━━━━━━━━─➢`
            });
            delete global.tekateki[from];
            return;
        }

        if (text === correctAnswer) {
            clearTimeout(game.timeout);

            // Simpan ke sender, bukan from
            const limit = addLimit(sender, game.reward);
            console.log(`[LIMIT] ${sender} +${limit} limit`);

            await sock.sendMessage(from, {
                text: `╔━━━─➢『 BENAR 』\n` +
                      `┃ Jawabannya: *${game.jawab}*\n` +
                      `┃\n` +
                      `┃ 🎉 Kamu dapet *${limit} Limit*!\n` +
                      `╚━❮✧❯━━━━━━━━━━━─➢`,
                mentions: [sender]
            });
            delete global.tekateki[from];
            return;
        }

        // Salah jawab
        clearTimeout(game.timeout);
        await sock.sendMessage(from, {
            text: `╔━━━─➢『 SALAH 』\n` +
                  `┃ Jawabannya: *${game.jawab}*\n` +
                  `╚━❮✧❯━━━━━━━━━━━─➢`
        });
        delete global.tekateki[from];
    }
};
