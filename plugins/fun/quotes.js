module.exports = {
    command: ['quotes'],
    category: 'fun',
    execute: async (sock, m) => {
        const data = [
            { q: "Jatuh tujuh kali, bangun delapan kali.", a: "Pepatah Jepang" },
            { q: "Masa depan tergantung pada apa yang kamu lakukan hari ini.", a: "Mahatma Gandhi" },
            { q: "Jangan takut gagal. Takutlah kalau tidak mencoba.", a: "Roy T. Bennett" },
            { q: "Lakukan sekarang. Kadang 'nanti' jadi 'tidak pernah'.", a: "Anonim" },
            { q: "Sukses bukan kunci kebahagiaan. Kebahagiaanlah kunci sukses.", a: "Albert Schweitzer" },
            { q: "Hidup itu 10% apa yang terjadi, 90% cara kamu meresponsnya.", a: "Charles Swindoll" },
            { q: "Jangan berhenti ketika lelah. Berhentilah ketika selesai.", a: "Marilyn Monroe" },
            { q: "Kesempatan nggak datang dua kali, tapi masalah iya.", a: "Anonim" },
            { q: "Kegagalan adalah bumbu yang membuat sukses terasa manis.", a: "Truman Capote" },
            { q: "Orang yang berhenti belajar akan jadi pemilik masa lalu.", a: "Henry Ford" },
            { q: "Lebih baik diam kalau nggak bisa ngomong yang baik.", a: "Pepatah Arab" },
            { q: "Sabar itu pahit, tapi buahnya manis.", a: "Jean Jacques Rousseau" },
            { q: "Waktu menyembuhkan luka, tapi luka mengubah waktu.", a: "Anonim" },
            { q: "Jangan bandingin hidupmu sama orang lain.", a: "Jim Rohn" },
            { q: "Motivasi bikin kamu mulai. Kebiasaan bikin kamu jalan terus.", a: "Jim Ryun" },
            { q: "Yang kamu cari juga lagi nyari kamu.", a: "Rumi" },
            { q: "Diam itu emas kalau ngomong cuma bikin ribut.", a: "Pepatah" },
            { q: "Jangan takut jalan pelan, takutlah kalau berhenti.", a: "Konfusius" },
            { q: "Rezeki nggak akan ketukar, tapi usaha harus jalan.", a: "Anonim" },
            { q: "Hidup itu pilihan. Pilihlah yang bikin kamu tumbuh.", a: "Oprah Winfrey" },
            { q: "Orang hebat nggak dilahirkan, tapi ditempa.", a: "Thomas Edison" },
            { q: "Kesulitan itu ujian, bukan hukuman.", a: "Anonim" },
            { q: "Senyum itu sedekah paling murah.", a: "Hadits" },
            { q: "Jangan tunggu sempurna buat mulai. Mulai dulu biar sempurna.", a: "Seth Godin" },
            { q: "Yang penting bukan seberapa cepat, tapi seberapa konsisten.", a: "Anonim" },
            { q: "Mimpi nggak kerja, kamu yang harus kerja.", a: "Steven J. Scott" },
            { q: "Orang bijak belajar dari kesalahan orang lain.", a: "Pepatah" },
            { q: "Hari ini adalah kesempatan kedua yang disebut 'besok'.", a: "Anonim" },
            { q: "Jangan biarkan suara kecil di kepalamu mengalahkanmu.", a: "Anonim" },
            { q: "Sukses itu akumulasi dari usaha kecil tiap hari.", a: "John Maxwell" },
            { q: "Kalau capek, istirahat. Jangan menyerah.", a: "Anonim" },
            { q: "Hidup itu singkat. Jangan buang buat orang toxic.", a: "Anonim" },
            { q: "Kerja keras ngalahin bakat kalau bakat malas.", a: "Tim Notke" },
            { q: "Jangan takut berbeda. Takutlah kalau sama semua orang.", a: "Anonim" },
            { q: "Rezeki itu kayak jodoh, datang pas waktunya.", a: "Anonim" },
            { q: "Orang kuat bukan yang nggak pernah jatuh, tapi yang selalu bangkit.", a: "Anonim" },
            { q: "Fokus ke solusi, bukan masalah.", a: "Albert Einstein" },
            { q: "Kebaikan kecil lebih baik dari rencana besar yang nggak jalan.", a: "Anonim" },
            { q: "Hari ini kamu, besok bisa siapa aja.", a: "Anonim" },
            { q: "Jangan cari validasi. Cari kemajuan.", a: "Anonim" }
        ];
        const r = data[Math.floor(Math.random() * data.length)];
        await sock.sendMessage(m.key.remoteJid, {
            text: `╔━─➢『 QUOTES 』\n"${r.q}"\n— ${r.a}\n╚━❮✧❯━━━━━━━━━━━─➢`
        }, { quoted: m });
    }
};
