const fs = require('fs');
const path = require('path');
const { proto, generateWAMessageFromContent } = require('@whiskeysockets/baileys');

const dbPath = path.join(__dirname, '../../db/ekonomi.json');

// Fungsi baca db
function loadDB() {
    if (!fs.existsSync(dbPath)) fs.writeFileSync(dbPath, '{}');
    return JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
}

// Fungsi simpan db
function saveDB(db) {
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

// Fungsi tambah XP & uang random 30-40
function addReward(jid) {
    let db = loadDB();
    if (!db[jid]) db[jid] = {
        xp: 0,
        uang: 0,
        limit: 0,
        level: 1,
        energy: 100,
        tingkat: "Pemula",
        cooldown: {},
        lastReset: ""
    };

    const xp = Math.floor(Math.random() * 11) + 30;
    const uang = Math.floor(Math.random() * 11) + 30;

    db[jid].xp += xp;
    db[jid].uang += uang;

    saveDB(db);
    return { xp, uang };
}

// List game untuk carousel
const games = {
    bendera: {
        name: 'Tebak Bendera',
        cmd: 'bendera',
        desc: 'Tebak negara dari bendera',
        reward: '30-40 XP & Uang'
    },
    suit: {
        name: 'Suit',
        cmd: 'suit batu/gunting/kertas',
        desc: 'Main suit melawan bot',
        reward: '30-40 XP & Uang jika menang'
    },
    math: {
        name: 'Math',
        cmd: 'math',
        desc: 'Selesaikan soal matematika cepat',
        reward: '30-40 XP & Uang'
    },
    hewan: {
        name: 'Tebak Hewan',
        cmd: 'hewan',
        desc: 'Tebak hewan dari clue yang dikasih',
        reward: '30-40 XP & Uang'
    },
    ibukota: {
        name: 'Tebak Ibukota',
        cmd: 'ibukota',
        desc: 'Tebak ibukota dari nama negara',
        reward: '30-40 XP & Uang'
    },
    tebakkata: {
        name: 'Tebak Kata',
        cmd: 'tebakkata',
        desc: 'Susun huruf acak jadi kata yang benar',
        reward: '30-40 XP & Uang'
    },
    arti: {
        name: 'Tebak Arti',
        cmd: 'arti',
        desc: 'Terjemahkan kalimat Inggris ke Indo',
        reward: '30-40 XP & Uang'
    },
    profesi: {
        name: 'Tebak Profesi',
        cmd: 'profesi',
        desc: 'Tebak profesi dari deskripsi pekerjaan',
        reward: '30-40 XP & Uang'
    },
    angka: {
        name: 'Tebak Angka',
        cmd: 'angka',
        desc: 'Tebak angka 1-100 dalam 7 percobaan',
        reward: '30-40 XP & Uang'
    },
    warna: {
        name: 'Tebak Warna',
        cmd: 'warna',
        desc: 'Tebak warna dari kode RGB',
        reward: '30-40 XP & Uang'
    }
};

const gameKeys = Object.keys(games);

module.exports = {
    command: ['game2', 'games2'],
    category: 'game',
    execute: async (sock, m, args) => {
        const from = m.key.remoteJid;
        const prefix = '!';
        global.game = global.game || {};
        global.game[from] = global.game[from] || {};

        if (!args[0]) {
            // Load thumbnail
            let media = null;
            try {
                const imagePath = path.join(__dirname, '../../media/thumb.jpg');
                if (fs.existsSync(imagePath)) {
                    const imageBuffer = fs.readFileSync(imagePath);
                    media = await sock.prepareWAMessageMedia(
                        { image: imageBuffer },
                        { upload: sock.waUploadToServer }
                    );
                }
            } catch (e) {
                console.log('Gagal load thumbnail:', e.message);
            }

            // Bikin carousel 1 slide = 1 game
            const cards = gameKeys.map((key) => {
                const g = games[key];
                const bodyText = `╭─⬣〔 *${g.name}* 〕
│
│ 🎮 Command: ${prefix}game ${g.cmd}
│ 📝 ${g.desc}
│ 🎁 Reward: ${g.reward}
╰────────────⬣`;

                return {
                    header: {
                        title: `🎮 ${g.name}`,
                        hasMediaAttachment:!!media,
                        imageMessage: media?.imageMessage
                    },
                    body: { text: bodyText },
                    nativeFlowMessage: { buttons: [] }
                };
            });

            const message = generateWAMessageFromContent(
                from,
                proto.Message.fromObject({
                    viewOnceMessage: {
                        message: {
                            interactiveMessage: {
                                body: { text: "🎮 *MEGA GAME CENTER*\nPilih game yang mau kamu mainkan" },
                                footer: { text: "Reward 30-40 XP & Uang per menang" },
                                header: { hasMediaAttachment: false },
                                carouselMessage: { cards }
                            }
                        }
                    }
                }),
                {}
            );

            await sock.relayMessage(from, message.message, { messageId: message.key.id });
            return;
        }

        const type = args[0].toLowerCase();

        // === TEBAK BENDERA ===
        if (type === 'bendera') {
            const data = [
                { bendera: '🇮🇩', jawab: 'indonesia' }, { bendera: '🇲🇾', jawab: 'malaysia' },
                { bendera: '🇸🇬', jawab: 'singapura' }, { bendera: '🇹🇭', jawab: 'thailand' },
                { bendera: '🇻🇳', jawab: 'vietnam' }, { bendera: '🇵🇭', jawab: 'filipina' },
                { bendera: '🇯🇵', jawab: 'jepang' }, { bendera: '🇰🇷', jawab: 'korea selatan' },
                { bendera: '🇰🇵', jawab: 'korea utara' }, { bendera: '🇨🇳', jawab: 'china' },
                { bendera: '🇮🇳', jawab: 'india' }, { bendera: '🇵🇰', jawab: 'pakistan' },
                { bendera: '🇸🇦', jawab: 'arab saudi' }, { bendera: '🇹🇷', jawab: 'turki' },
                { bendera: '🇮🇷', jawab: 'iran' }, { bendera: '🇮🇱', jawab: 'israel' },
                { bendera: '🇦🇪', jawab: 'uni emirat arab' }, { bendera: '🇶🇦', jawab: 'qatar' },
                { bendera: '🇷🇺', jawab: 'rusia' }, { bendera: '🇺🇦', jawab: 'ukraina' },
                { bendera: '🇬🇧', jawab: 'inggris' }, { bendera: '🇫🇷', jawab: 'prancis' },
                { bendera: '🇩🇪', jawab: 'jerman' }, { bendera: '🇮🇹', jawab: 'italia' },
                { bendera: '🇪🇸', jawab: 'spanyol' }, { bendera: '🇵🇹', jawab: 'portugal' },
                { bendera: '🇳🇱', jawab: 'belanda' }, { bendera: '🇧🇪', jawab: 'belgia' },
                { bendera: '🇸🇪', jawab: 'swedia' }, { bendera: '🇳🇴', jawab: 'norwegia' },
                { bendera: '🇫🇮', jawab: 'finlandia' }, { bendera: '🇨🇭', jawab: 'swiss' },
                { bendera: '🇦🇹', jawab: 'austria' }, { bendera: '🇵🇱', jawab: 'polandia' },
                { bendera: '🇬🇷', jawab: 'yunani' }, { bendera: '🇺🇸', jawab: 'amerika serikat' },
                { bendera: '🇨🇦', jawab: 'kanada' }, { bendera: '🇲🇽', jawab: 'meksiko' },
                { bendera: '🇧🇷', jawab: 'brazil' }, { bendera: '🇦🇷', jawab: 'argentina' },
                { bendera: '🇨🇱', jawab: 'chili' }, { bendera: '🇨🇴', jawab: 'kolombia' },
                { bendera: '🇵🇪', jawab: 'peru' }, { bendera: '🇦🇺', jawab: 'australia' },
                { bendera: '🇳🇿', jawab: 'selandia baru' }, { bendera: '🇿🇦', jawab: 'afrika selatan' },
                { bendera: '🇪🇬', jawab: 'mesir' }, { bendera: '🇳🇬', jawab: 'nigeria' },
                { bendera: '🇲🇦', jawab: 'maroko' }, { bendera: '🇰🇪', jawab: 'kenya' }
            ];

            const soal = data[Math.floor(Math.random() * data.length)];

            global.game[from].tebakbendera = {
                jawab: soal.jawab,
                timeout: setTimeout(() => {
                    sock.sendMessage(from, {
                        text: `
╭─⬣〔 *WAKTU HABIS* 〕
│
│ Jawabannya: *${soal.jawab}*
╰────────────⬣`
                    });
                    delete global.game[from].tebakbendera;
                }, 30000)
            };

            return sock.sendMessage(from, {
                text: `
╭─⬣〔 *TEBAK BENDERA* 〕
│ Bendera ini: ${soal.bendera}
│ Waktu: 30 detik
│ Jawab pakai huruf kecil
╰────────────⬣`
            }, { quoted: m });
        }

        // === SUIT ===
        if (type === 'suit') {
            const pilihan = ['batu', 'gunting', 'kertas'];
            const bot = pilihan[Math.floor(Math.random() * 3)];
            const user = args[1]?.toLowerCase();

            if (!user ||!pilihan.includes(user)) {
                return sock.sendMessage(from, {
                    text: `
╭─⬣〔 *SUIT* 〕
│ Contoh: ${prefix}game suit batu
│ Pilihan: batu, gunting, kertas
╰────────────⬣`
                }, { quoted: m });
            }

            let hasil = '';
            let win = false;
            if (user === bot) hasil = 'Seri!';
            else if (
                (user === 'batu' && bot === 'gunting') ||
                (user === 'gunting' && bot === 'kertas') ||
                (user === 'kertas' && bot === 'batu')
            ) {
                hasil = 'Kamu Menang!';
                win = true;
            } else hasil = 'Kamu Kalah!';

            if (win) {
                const reward = addReward(from);
                hasil += `\n\n🎉 Hadiah:\n+${reward.xp} XP\n+${reward.uang} Uang`;
            } else if (hasil === 'Kamu Kalah!') {
                hasil += `\n\n💀 ZONK! Ga dapet apa-apa`;
            }

            return sock.sendMessage(from, {
                text: `
╭─⬣〔 *SUIT* 〕
│ Kamu: ${user}
│ Bot: ${bot}
│ Hasil: ${hasil}
╰────────────⬣`
            }, { quoted: m });
        }

        // === MATH ===
        if (type === 'math') {
            const a = Math.floor(Math.random() * 50) + 1;
            const b = Math.floor(Math.random() * 50) + 1;
            const ops = ['+', '-', '*'];
            const op = ops[Math.floor(Math.random() * 3)];
            const soal = `${a} ${op} ${b}`;
            const jawab = eval(soal);

            global.game[from].math = {
                jawab: jawab,
                timeout: setTimeout(() => {
                    sock.sendMessage(from, {
                        text: `
╭─⬣〔 *WAKTU HABIS* 〕
│ Jawabannya: *${jawab}*
╰────────────⬣`
                    });
                    delete global.game[from].math;
                }, 20000)
            };

            return sock.sendMessage(from, {
                text: `
╭─⬣〔 *MATH* 〕
│ Berapa hasil dari:
│ ${soal} =?
│ Waktu: 20 detik
╰────────────⬣`
            }, { quoted: m });
        }

        // === TEBAK HEWAN ===
        if (type === 'hewan') {
            const data = [
                { clue: 'Suka makan bambu', jawab: 'panda' },
                { clue: 'Raja hutan', jawab: 'singa' },
                { clue: 'Hewan paling cepat di darat', jawab: 'cheetah' },
                { clue: 'Hewan berkantung dari australia', jawab: 'kangguru' },
                { clue: 'Hewan yang suka mengubur kacang', jawab: 'tupai' },
                { clue: 'Hewan laut terbesar', jawab: 'paus biru' },
                { clue: 'Hewan dengan leher panjang', jawab: 'jerapah' },
                { clue: 'Hewan yang bisa terbang malam hari', jawab: 'kelelawar' },
                { clue: 'Hewan yang suka makan wortel', jawab: 'kelinci' },
                { clue: 'Hewan berkaki delapan', jawab: 'laba laba' },
                { clue: 'Hewan yang suka bersembunyi di cangkang', jawab: 'kura kura' },
                { clue: 'Hewan yang suka mengaum', jawab: 'singa' },
                { clue: 'Hewan yang suka berayun di pohon', jawab: 'monyet' },
                { clue: 'Hewan yang punya gading', jawab: 'gajah' },
                { clue: 'Hewan yang suka berburu tikus', jawab: 'kucing' },
                { clue: 'Hewan sahabat manusia', jawab: 'anjing' },
                { clue: 'Hewan yang bisa berubah warna', jawab: 'bunglon' },
                { clue: 'Hewan yang hidup di kutub', jawab: 'beruang kutub' },
                { clue: 'Hewan yang suka makan pisang', jawab: 'monyet' },
                { clue: 'Hewan yang punya tanduk', jawab: 'rusa' }
            ];
            const soal = data[Math.floor(Math.random() * data.length)];

            global.game[from].tebakhewan = {
                jawab: soal.jawab,
                timeout: setTimeout(() => {
                    sock.sendMessage(from, {
                        text: `
╭─⬣〔 *WAKTU HABIS* 〕
│ Jawabannya: *${soal.jawab}*
╰────────────⬣`
                    });
                    delete global.game[from].tebakhewan;
                }, 30000)
            };

            return sock.sendMessage(from, {
                text: `
╭─⬣〔 *TEBAK HEWAN* 〕
│ Clue: ${soal.clue}
│ Waktu: 30 detik
╰────────────⬣`
            }, { quoted: m });
        }

        // === TEBAK IBUKOTA ===
        if (type === 'ibukota') {
            const data = [
                { negara: 'indonesia', jawab: 'jakarta' },
                { negara: 'malaysia', jawab: 'kuala lumpur' },
                { negara: 'jepang', jawab: 'tokyo' },
                { negara: 'china', jawab: 'beijing' },
                { negara: 'inggris', jawab: 'london' },
                { negara: 'prancis', jawab: 'paris' },
                { negara: 'jerman', jawab: 'berlin' },
                { negara: 'italia', jawab: 'roma' },
                { negara: 'spanyol', jawab: 'madrid' },
                { negara: 'amerika serikat', jawab: 'washington dc' },
                { negara: 'kanada', jawab: 'ottawa' },
                { negara: 'australia', jawab: 'canberra' },
                { negara: 'rusia', jawab: 'moskow' },
                { negara: 'india', jawab: 'new delhi' },
                { negara: 'thailand', jawab: 'bangkok' },
                { negara: 'vietnam', jawab: 'hanoi' },
                { negara: 'filipina', jawab: 'manila' },
                { negara: 'korea selatan', jawab: 'seoul' },
                { negara: 'korea utara', jawab: 'pyongyang' },
                { negara: 'brazil', jawab: 'brasilia' },
                { negara: 'argentina', jawab: 'buenos aires' },
                { negara: 'mesir', jawab: 'kairo' },
                { negara: 'arab saudi', jawab: 'riyadh' },
                { negara: 'turki', jawab: 'ankara' },
                { negara: 'swedia', jawab: 'stockholm' }
            ];
            const soal = data[Math.floor(Math.random() * data.length)];

            global.game[from].tebakibukota = {
                jawab: soal.jawab,
                timeout: setTimeout(() => {
                    sock.sendMessage(from, {
                        text: `
╭─⬣〔 *WAKTU HABIS* 〕
│ Jawabannya: *${soal.jawab}*
╰────────────⬣`
                    });
                    delete global.game[from].tebakibukota;
                }, 30000)
            };

            return sock.sendMessage(from, {
                text: `
╭─⬣〔 *TEBAK IBUKOTA* 〕
│ Ibukota dari: ${soal.negara}
│ Waktu: 30 detik
╰────────────⬣`
            }, { quoted: m });
        }

        // === TEBAK KATA ===
        if (type === 'tebakkata') {
            const kata = [
                'apel', 'rumah', 'sekolah', 'komputer', 'handphone',
                'sepeda', 'mobil', 'motor', 'pesawat', 'kapal',
                'meja', 'kursi', 'lemari', 'kasur', 'bantal',
                'buku', 'pensil', 'pulpen', 'penghapus', 'penggaris',
                'pisang', 'mangga', 'jeruk', 'anggur',
                'kucing', 'anjing', 'kelinci', 'gajah', 'singa',
                'laut', 'gunung', 'sungai', 'hutan', 'padang',
                'matahari', 'bulan', 'bintang', 'awan', 'hujan',
                'merah', 'biru', 'hijau', 'kuning', 'hitam',
                'senang', 'sedih', 'marah', 'takut', 'malu',
                'belajar', 'bekerja', 'bermain', 'tidur', 'makan'
            ];
            const pilih = kata[Math.floor(Math.random() * kata.length)];
            const acak = pilih.split('').sort(() => 0.5 - Math.random()).join('');

            global.game[from].tebakkata = {
                jawab: pilih,
                timeout: setTimeout(() => {
                    sock.sendMessage(from, {
                        text: `
╭─⬣〔 *WAKTU HABIS* 〕
│ Jawabannya: *${pilih}*
╰────────────⬣`
                    });
                    delete global.game[from].tebakkata;
                }, 30000)
            };

            return sock.sendMessage(from, {
                text: `
╭─⬣〔 *TEBAK KATA* 〕
│ Susun kata ini: ${acak}
│ Waktu: 30 detik
╰────────────⬣`
            }, { quoted: m });
        }

        // === TEBAK ARTI ===
        if (type === 'arti') {
            const data = [
                { en: 'Teacher', id: 'guru' },
                { en: 'Doctor', id: 'dokter' },
                { en: 'Beautiful', id: 'cantik' },
                { en: 'Happy', id: 'senang' },
                { en: 'Run fast', id: 'lari cepat' },
                { en: 'Eat rice', id: 'makan nasi' },
                { en: 'Go to school', id: 'pergi ke sekolah' },
                { en: 'Read a book', id: 'membaca buku' },
                { en: 'Write a letter', id: 'menulis surat' },
                { en: 'Play football', id: 'bermain sepak bola' },
                { en: 'Sleep well', id: 'tidur nyenyak' },
                { en: 'Good morning', id: 'selamat pagi' },
                { en: 'How are you?', id: 'apa kabar' },
                { en: 'Thank you very much', id: 'terima kasih banyak' },
                { en: 'See you later', id: 'sampai jumpa nanti' },
                { en: 'I love you', id: 'aku cinta kamu' },
                { en: 'Cat and dog', id: 'kucing dan anjing' },
                { en: 'Big house', id: 'rumah besar' },
                { en: 'Small car', id: 'mobil kecil' },
                { en: 'Hot coffee', id: 'kopi panas' },
                { en: 'Cold water', id: 'air dingin' },
                { en: 'Young boy', id: 'anak laki' },
                { en: 'Old woman', id: 'nenek' },
                { en: 'Red car', id: 'mobil merah' },
                { en: 'Blue sky', id: 'langit biru' }
            ]

            const soal = data[Math.floor(Math.random() * data.length)]

            global.game[from].tebakarti = {
                jawab: soal.id,
                timeout: setTimeout(() => {
                    sock.sendMessage(from, {
                        text: `
╭─⬣〔 *WAKTU HABIS* 〕
│ Jawabannya: *${soal.id}*
╰────────────⬣`
                    })
                    delete global.game[from].tebakarti
                }, 30000)
            }

            return sock.sendMessage(from, {
                text: `
╭─⬣〔 *TEBAK ARTI* 〕
│ Artikan ke Bahasa Indonesia:
│ *${soal.en}*
│ Waktu: 30 detik
╰────────────⬣`
            }, { quoted: m })
        }

        // === TEBAK PROFESI ===
        if (type === 'profesi') {
            const data = [
                { kalimat: 'Dia memadamkan api dan menyelamatkan orang', jawab: 'firefighter' },
                { kalimat: 'Dia mengajar murid di sekolah', jawab: 'teacher' },
                { kalimat: 'Dia menyembuhkan orang sakit di rumah sakit', jawab: 'doctor' },
                { kalimat: 'Dia membuat kue dan roti', jawab: 'baker' },
                { kalimat: 'Dia menerbangkan pesawat', jawab: 'pilot' },
                { kalimat: 'Dia menulis kode dan membuat aplikasi', jawab: 'programmer' },
                { kalimat: 'Dia memotong rambut orang', jawab: 'barber' },
                { kalimat: 'Dia mengambil foto untuk majalah', jawab: 'photographer' },
                { kalimat: 'Dia menjaga hukum dan menangkap penjahat', jawab: 'police officer' },
                { kalimat: 'Dia memasak makanan di restoran', jawab: 'chef' },
                { kalimat: 'Dia bekerja di kebun dan menanam sayur', jawab: 'farmer' },
                { kalimat: 'Dia menyanyi dan tampil di panggung', jawab: 'singer' },
                { kalimat: 'Dia menggambar bangunan dan desain rumah', jawab: 'architect' },
                { kalimat: 'Dia membetulkan pipa dan keran bocor', jawab: 'plumber' },
                { kalimat: 'Dia membela klien di pengadilan', jawab: 'lawyer' },
                { kalimat: 'Dia mengemudikan bus untuk penumpang', jawab: 'bus driver' },
                { kalimat: 'Dia menjual obat di apotek', jawab: 'pharmacist' },
                { kalimat: 'Dia menjaga kebersihan gedung', jawab: 'janitor' },
                { kalimat: 'Dia melukis gambar dan karya seni', jawab: 'painter' },
                { kalimat: 'Dia melaporkan berita di TV', jawab: 'reporter' }
            ]

            const soal = data[Math.floor(Math.random() * data.length)]

            global.game[from].tebakprofesi = {
                jawab: soal.jawab,
                timeout: setTimeout(() => {
                    sock.sendMessage(from, {
                        text: `
╭─⬣〔 *WAKTU HABIS* 〕
│ Jawabannya: *${soal.jawab}*
╰────────────⬣`
                    })
                    delete global.game[from].tebakprofesi
                }, 30000)
            }

            return sock.sendMessage(from, {
                text: `
╭─⬣〔 *TEBAK PROFESI* 〕
│ ${soal.kalimat}
│ Waktu: 30 detik
╰────────────⬣`
            }, { quoted: m })
        }

        // === TEBAK ANGKA ===
        if (type === 'angka') {
            const jawab = Math.floor(Math.random() * 100) + 1;
            global.game[from].tebakangka = {
                jawab: jawab,
                percobaan: 0,
                timeout: setTimeout(() => {
                    sock.sendMessage(from, {
                        text: `
╭─⬣〔 *WAKTU HABIS* 〕
│ Jawabannya: *${jawab}*
╰────────────⬣`
                    });
                    delete global.game[from].tebakangka;
                }, 40000)
            };

            return sock.sendMessage(from, {
                text: `
╭─⬣〔 *TEBAK ANGKA* 〕
│ Tebak angka 1-100
│ Kamu punya 7 percobaan
│ Waktu: 40 detik
╰────────────⬣`
            }, { quoted: m });
        }

        // === TEBAK WARNA ===
        if (type === 'warna') {
            const data = [
                { kode: '255,0,0', jawab: 'merah' },
                { kode: '0,0,255', jawab: 'biru' },
                { kode: '0,255,0', jawab: 'hijau' },
                { kode: '255,255,0', jawab: 'kuning' },
                { kode: '0,0,0', jawab: 'hitam' },
                { kode: '255,255,255', jawab: 'putih' },
                { kode: '128,0,128', jawab: 'ungu' },
                { kode: '255,165,0', jawab: 'oranye' },
                { kode: '255,192,203', jawab: 'pink' },
                { kode: '128,128,128', jawab: 'abu abu' }
            ];
            const soal = data[Math.floor(Math.random() * data.length)];

            global.game[from].tebakwarna = {
                jawab: soal.jawab,
                timeout: setTimeout(() => {
                    sock.sendMessage(from, {
                        text: `
╭─⬣〔 *WAKTU HABIS* 〕
│ Jawabannya: *${soal.jawab}*
╰────────────⬣`
                    });
                    delete global.game[from].tebakwarna;
                }, 30000)
            };

            return sock.sendMessage(from, {
                text: `
╭─⬣〔 *TEBAK WARNA* 〕
│ Warna RGB: ${soal.kode}
│ Waktu: 30 detik
╰────────────⬣`
            }, { quoted: m });
        }

        return sock.sendMessage(from, {
            text: `❌ Game *${type}* tidak ditemukan!\nKetik ${prefix}game buat liat daftar game`
        }, { quoted: m });
    }
}
