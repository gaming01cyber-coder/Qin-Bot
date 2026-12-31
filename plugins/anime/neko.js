const axios = require('axios');

module.exports = {
    command: ['neko', 'nekosapi'],
    category: 'anime',
    desc: 'Kirim gambar neko random dari nekosapi.com',

    execute: async (sock, m, args) => {
        const from = m.key.remoteJid;

        try {
            await sock.sendMessage(from, { react: { text: '🐱', key: m.key } });

            // Pakai endpoint v4 yang baru
            let res = await axios.get('https://api.nekosapi.com/v4/images/random', {
                params: {
                    rating: ['safe'], // cuma SFW
                    limit: 1
                },
                timeout: 10000
            });

            let imageData = res.data[0]; // v4 return array
            let imageUrl = imageData.url;
            let tags = imageData.tags? imageData.tags.join(', ') : 'neko';

            await sock.sendMessage(from, {
                image: { url: imageUrl },
                caption: `🐱 *Neko Random*\nTags: ${tags}\n\nPowered by nekosapi.com`
            }, { quoted: m });

        } catch (err) {
            console.error('Neko Error:', err.message);
            await sock.sendMessage(from, {
                text: `❌ Gagal ambil gambar neko: ${err.message}`
            }, { quoted: m });
            await sock.sendMessage(from, { react: { text: '❌', key: m.key } });
        }
    }
}
