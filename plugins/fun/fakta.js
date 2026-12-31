module.exports = {
    command: ['fakta'],
    category: 'fun',
    execute: async (sock, m) => {
        const data = [
            "Gurita punya 3 jantung dan darahnya berwarna biru.",
            "Madu nggak akan basi. Arkeolog pernah nemu madu 3000 tahun masih bisa dimakan.",
            "Cumi punya 3 hati dan 9 otak.",
            "Di luar angkasa, air bisa membentuk bola karena gravitasi nol.",
            "Ubur-ubur Turritopsis bisa hidup abadi secara biologis.",
            "Sehari di Venus lebih lama dari setahun di Venus.",
            "Jantung udang ada di kepalanya.",
            "Kelinci nggak bisa muntah.",
            "Kupu-kupu ngerasain rasa pake kakinya.",
            "Siput bisa tidur 3 tahun nonstop.",
            "Lidah jerapah panjangnya 50cm.",
            "Satu awan beratnya bisa sampe 500 ton.",
            "Bawang bikin nangis karena gas sulfur yang keluar.",
            "Bayi punya 300 tulang, dewasa cuma 206.",
            "Kucing nggak bisa ngerasain rasa manis.",
            "Paus biru jantungnya sebesar mobil.",
            "Tikus bisa ketawa kalau digelitik.",
            "Berang-berang pegangan tangan pas tidur biar nggak hanyut.",
            "Kuda nggak bisa muntah.",
            "Satu sendok teh madu = kerja seumur hidup 12 lebah.",
            "Kulit manusia ganti total tiap 28 hari.",
            "Otak manusia 60% lemak.",
            "Bumi punya 2 bulan tambahan tapi kecil banget namanya Kamoʻoalewa.",
            "Petir 5x lebih panas dari permukaan matahari.",
            "Gajah nggak bisa lompat.",
            "Singa betina yang berburu, bukan jantannya.",
            "Napas paus bisa nyembur 9 meter ke atas.",
            "Kutu rambut cuma hidup di kepala manusia.",
            "Satu hari di Jupiter cuma 10 jam.",
            "Warna favorit sapi itu merah.",
            "Gigi manusia sekuat hiu.",
            "Kambing punya pupil mata persegi.",
            "Alpukat itu buah beri, bukan sayur.",
            "Keringat manusia sebenarnya nggak bau, bakterinya yang bau.",
            "Bumi bergetar tiap detik tapi kita nggak ngerasain."
        ];
        const r = data[Math.floor(Math.random() * data.length)];
        await sock.sendMessage(m.key.remoteJid, {
            text: `╔━─➢『 FAKTA RANDOM 』\n${r}\n╚━❮✧❯━━━━━━━━━━━─➢`
        }, { quoted: m });
    }
};
