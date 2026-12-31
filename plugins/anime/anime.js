const axios = require('axios');

async function getGoogleImage(query) {
    try {
        const googleIt = require('google-it')
        const result = await googleIt({ 
            query: `${query}`, 
            limit: 10, 
            disableConsole: true 
        });

        const images = result.filter(r => 
            r.link.match(/\.(jpg|jpeg|png|webp)(\?.*)?$/i) && 
            !r.link.includes('google') &&
            !r.link.includes('gstatic')
        );

        if (!images.length) return null;
        const randomImg = images[Math.floor(Math.random() * images.length)];
        return randomImg.link;

    } catch (e) {
        console.log('Google scrape error:', e);
        return null;
    }
}

module.exports = {
    command: ['waifu', 'husbu'],
    category: 'anime',
    description: 'Cari gambar waifu/husbu dari Google Images',

    execute: async (sock, m, args, command) => {
        const jid = m.key.remoteJid;
        const key = m.key;

        // ===== REAKSI PROSES =====
        await sock.sendMessage(jid, {
            react: { text: '🔍', key }
        });

        try {
            let query = '';
            if (command === 'waifu') {
                query = args.length ? `${args.join(' ')} anime girl` : 'random anime girl';
            } else if (command === 'husbu') {
                query = args.length ? `${args.join(' ')} anime boy` : 'random anime boy';
            }

            const imgUrl = await getGoogleImage(query);
            
            // Hapus reaksi loading, ganti jadi sukses/gagal
            if (!imgUrl) {
                await sock.sendMessage(jid, { react: { text: '❌', key } });
                return sock.sendMessage(jid, { text: '❌ Gambar tidak ditemukan.' }, { quoted: m });
            }

            const caption = args.length 
                ? `✨ ${args.join(' ')}` 
                : `✨ Random ${command}`;

            await sock.sendMessage(jid, {
                image: { url: imgUrl },
                caption
            }, { quoted: m });

            // Reaksi sukses
            await sock.sendMessage(jid, { react: { text: '✅', key } });

        } catch (err) {
            console.log(err);
            await sock.sendMessage(jid, { react: { text: '❌', key } });
            await sock.sendMessage(jid, { 
                text: '❌ Gagal ambil gambar. Coba lagi.' 
            }, { quoted: m });
        }
    }
};
