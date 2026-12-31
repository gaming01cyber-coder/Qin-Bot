module.exports = {
    command: ['truth'],
    category: 'fun',
    execute: async (sock, m) => {
        const data = [
            "Hal paling memalukan yang pernah kamu lakukan?",
            "Pernah stalking mantan nggak?",
            "Bohong terbesar apa yang pernah kamu bilang ke ortu?",
            "Pernah suka temen sendiri nggak?",
            "Rahasia yang belum pernah kamu ceritain ke siapa-siapa?",
            "Siapa orang yang paling kamu iri'in?",
            "Pernah nangis gara-gara film apa?",
            "Chat terakhir sama mantan isinya apa?",
            "Pernah ghosting orang nggak?",
            "Hal toxic apa yang masih kamu lakuin?",
            "Pernah ngambil barang orang tanpa izin?",
            "Kebohongan apa yang kamu bilang ke diri sendiri?",
            "Pernah suka 2 orang sekaligus?",
            "Paling takut kehilangan siapa?",
            "Pernah selingkuh atau diselingkuhin?",
            "Hal cringe apa yang kamu lakuin pas SMP?",
            "Pernah kepo sosmed gebetan sampe jam 3 pagi?",
            "Pernah pura-pura sibuk biar nggak diajak ngomong?",
            "Siapa orang yang kamu pengen blokir?",
            "Pernah baca chat orang tanpa izin?",
            "Hal paling konyol yang bikin kamu jatuh cinta?",
            "Pernah ngerasa iri sama temen deket?",
            "Pernah bohongin umur?",
            "Pernah ngirim chat ke orang yang salah?",
            "Pernah suka guru/dosen?",
            "Hal apa yang bikin kamu insecure?",
            "Pernah nangis di tempat umum?",
            "Pernah ngomongin temen di belakang?",
            "Pernah pura-pura tidur biar nggak disuruh?",
            "Siapa orang pertama yang kamu kepoin pas bangun tidur?",
            "Pernah ngerasa kesepian di tengah keramaian?",
            "Pernah nyimpen chat lama buat dibaca ulang?",
            "Pernah ngerasa gagal jadi diri sendiri?",
            "Pernah nge-stalk mantan pacar gebetanmu?",
            "Hal apa yang pengen kamu ubah dari dirimu?",
            "Pernah pura-pura ngerti padahal nggak?",
            "Pernah ngerasa jealous sama pasangan temen?",
            "Pernah bohong buat dapetin sesuatu?",
            "Pernah ngerasa nggak dihargain?",
            "Pernah ngerasa nyesel kenal seseorang?"
        ];
        const r = data[Math.floor(Math.random() * data.length)];
        await sock.sendMessage(m.key.remoteJid, {
            text: `╔━─➢『 TRUTH 』\n${r}\n╚━❮✧❯━━━━━━━━━━━─➢`
        }, { quoted: m });
    }
};
