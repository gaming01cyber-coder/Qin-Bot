const axios = require('axios');

const ENDPOINTS = {
    waifu: 'https://api.waifu.pics/sfw/waifu',
    neko: 'https://api.waifu.pics/sfw/neko',
    hentai: 'https://api.waifu.im/nsfw/hentai',
    ass: 'https://api.waifu.im/nsfw/ass',
    ero: 'https://api.waifu.im/nsfw/ero',
    lewd: 'https://api.waifu.im/nsfw/lewd' // ditambahin
};

module.exports = {
    command: ['nekos', 'nekolife2'],
    category: 'anime',
    desc: 'Ambil gambar anime',
    usage: '!nekos hentai --geser 5',

    execute: async (sock, m, args) => {
        const from = m.key.remoteJid
        const fullText = args.join(' ')

        // Parse kategori dan --geser
        let category = args[0]?.toLowerCase() || 'waifu'
        let limit = 1
        let useCarousel = false

        const geserMatch = fullText.match(/--geser\s+(\d+)/i)
        if (geserMatch) {
            limit = Math.min(parseInt(geserMatch[1]) || 1, 10)
            category = fullText.replace(/--geser\s+\d+/i, '').trim().toLowerCase()
            if (limit > 1) useCarousel = true
        }

        if (!ENDPOINTS[category]) {
            return sock.sendMessage(from, {
                text: `⚠️ List: ${Object.keys(ENDPOINTS).join(', ')}\n\nContoh:!nekos hentai --geser 5`
            }, { quoted: m })
        }

        await sock.sendMessage(from, { text: `🔍 Ngambil *${category}*...` }, { quoted: m })

        try {
            const images = []
            for (let i = 0; i < limit; i++) {
                try {
                    const { data } = await axios.get(ENDPOINTS[category], { timeout: 15000 })
                    const url = data?.url || data?.images?.[0]?.url
                    if (url && url.startsWith('http')) images.push(url)
                } catch (e) {
                    console.log(`Gagal fetch ${i + 1}:`, e.message)
                }
            }

            if (!images.length) {
                return sock.sendMessage(from, { text: '❌ Gagal ambil gambar. API nya lagi down.' }, { quoted: m })
            }

            if (!useCarousel) {
                return sock.sendMessage(from, { image: { url: images[0] }, caption: `📌 ${category}` }, { quoted: m })
            }

            const cards = []
            for (let i = 0; i < images.length; i++) {
                try {
                    const { imageMessage } = await sock.prepareWAMessageMedia(
                        { image: { url: images[i] } },
                        { upload: sock.waUploadToServer }
                    )
                    cards.push({
                        header: { imageMessage, hasMediaAttachment: true },
                        body: { text: `${category} ${i + 1}/${images.length}` }
                    })
                } catch (e) {
                    console.log(`Gagal upload ${i + 1}:`, e.message)
                }
            }

            if (cards.length === 0) {
                return sock.sendMessage(from, {
                    text: '❌ Gagal upload semua gambar. VPS lu kemungkinan ke-block.\nCoba pakai 1 gambar aja:!nekos hentai'
                }, { quoted: m })
            }

            await sock.sendMessage(from, {
                interactiveMessage: {
                    body: { text: `📌 *${category.toUpperCase()}* ${cards.length}/${images.length}` },
                    carouselMessage: { cards }
                }
            }, { quoted: m })

        } catch (err) {
            console.error('Error:', err)
            await sock.sendMessage(from, { text: `❌ Error: ${err.message}` }, { quoted: m })
        }
    }
}
