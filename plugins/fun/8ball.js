module.exports = {
    command: ['8ball'],
    category: 'fun',
    execute: async (sock, m, args) => {
        const jawaban = [
            'Iya', 'Tidak', 'Mungkin', 'Pasti', 'Jangan berharap', 'Tanya lagi nanti', 'Kayaknya sih iya', 'Gatau dah',
            'Bisa jadi', 'Nggak mungkin', 'Kemungkinan besar iya', 'Kemungkinan besar nggak', 'Tergantung usahamu',
            'Waktunya belum tepat', 'Itu takdir', 'Jangan tanya gue', 'Ya jelas dong', 'Ngimpi kali ya',
            'Coba lagi besok', 'Fokus ke diri sendiri dulu', 'Kalau kamu yakin, gas aja', 'Mending jangan',
            'Rezekinya bakal dateng', 'Sabar aja dulu', 'Itu tanda bahaya', 'Go for it!', 'Stop mikirin itu',
            'Orang di sekitarmu tau jawabannya', 'Percaya instingmu', 'Nggak semudah itu', 'Ada harapan kok',
            'Lupakan aja', 'Itu bakal terjadi', 'Jangan terlalu berharap', 'Mungkin besok', 'Tanya ke hatimu',
            'Itu ujian hidup', 'Kalau jodoh nggak kemana', 'Nggak worth it', 'Waktunya berubah', 'Tetep semangat',
            'Itu cuma ilusi', 'Kamu udah tau jawabannya', 'Nggak usah dipikirin', 'Bisa, asal usaha',
            'Hati-hati aja', 'Itu jalan terbaik', 'Jangan buru-buru', 'Tunggu momen yang tepat', 'Udah pasti'
        ];
        const q = args.join(' ');
        if (!q) {
            return sock.sendMessage(m.key.remoteJid, {
                text: `╔━─➢『 8BALL 』\nContoh:!8ball besok hujan ga?\n╚━❮✧❯━━━━━━━━━━━─➢`
            }, { quoted: m });
        }
        const r = jawaban[Math.floor(Math.random() * jawaban.length)];
        await sock.sendMessage(m.key.remoteJid, {
            text: `╔━─➢『 8BALL 』\nPertanyaan: ${q}\nJawaban: *${r}*\n╚━❮✧❯━━━━━━━━━━━─➢`
        }, { quoted: m });
    }
};
