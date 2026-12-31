const axios = require('axios')
const cheerio = require('cheerio')
const { generateWAMessageFromContent } = require('@whiskeysockets/baileys')

module.exports = {
    name: 'pinterest',
    command: ['pinterest', 'pint'],
    category: 'search',
    desc: 'Cari gambar ala Pinterest. Tambahin --geser <total> di akhir buat carousel.',

    async execute(sock, m, args) {
        const jid = m.effectiveJid

        try {
            await sock.sendMessage(jid, { react: { text: '⏳', key: m.key } })

            if (!args.length) {
                return sock.sendMessage(jid, {
                    text: `Gunakan:\n• ${m.usedPrefix || '!'}pinterest sukuna\n• ${m.usedPrefix || '!'}pinterest sukuna --geser 5`
                }, { quoted: m })
            }

            let text = args.join(' ')
            let limit = 1

            // mode carousel
            if (text.includes('--geser')) {
                const split = text.split('--geser')
                text = split[0].trim()
                limit = parseInt(split[1], 10) || 5
                if (limit > 10) limit = 10 // dibatasi 10 biar gak berat & gak lama
                if (limit < 1) limit = 1
            }

            const query = encodeURIComponent(text)
            const url = `https://www.bing.com/images/search?q=${query}&form=HDRSC2`

            const { data } = await axios.get(url, {
                headers: { 'User-Agent': 'Mozilla/5.0' }
            })

            const $ = cheerio.load(data)
            let results = []

            $('a.iusc').each((i, el) => {
                try {
                    const raw = $(el).attr('m')
                    if (!raw) return
                    const json = JSON.parse(raw)
                    if (json.murl && json.murl.startsWith('http')) {
                        results.push(json.murl)
                    }
                } catch (e) { /* skip item yang gagal parse */ }
            })

            results = [...new Set(results)]

            if (!results.length) {
                await sock.sendMessage(jid, { react: { text: '❌', key: m.key } })
                return sock.sendMessage(jid, { text: 'Gambar tidak ditemukan.' }, { quoted: m })
            }

            results = results.slice(0, limit)

            // =========================
            // MODE SINGLE IMAGE
            // =========================
            if (limit === 1) {
                await sock.sendMessage(jid, {
                    image: { url: results[0] },
                    caption: `Result: ${text}`
                }, { quoted: m })

                return sock.sendMessage(jid, { react: { text: '✅', key: m.key } })
            }

            // =========================
            // MODE CAROUSEL
            // =========================
            const cards = []

            for (let i = 0; i < results.length; i++) {
                try {
                    const media = await sock.prepareWAMessageMedia(
                        { image: { url: results[i] } },
                        { upload: sock.waUploadToServer }
                    )

                    cards.push({
                        body: { text: `Result ${i + 1}` },
                        footer: { text: 'Qin-bot' },
                        header: {
                            title: text,
                            hasMediaAttachment: true,
                            imageMessage: media.imageMessage
                        },
                        nativeFlowMessage: { buttons: [] }
                    })
                } catch (e) {
                    console.log('[PINTEREST] Gagal siapin media card:', e.message)
                }
            }

            if (!cards.length) {
                await sock.sendMessage(jid, { react: { text: '❌', key: m.key } })
                return sock.sendMessage(jid, {
                    text: 'Gagal menyiapkan carousel, coba kirim satuan aja tanpa --geser.'
                }, { quoted: m })
            }

            const msg = generateWAMessageFromContent(jid, {
                viewOnceMessage: {
                    message: {
                        interactiveMessage: {
                            body: { text: `Pinterest Style Search\n\nQuery: ${text}\nTotal: ${cards.length}` },
                            footer: { text: 'Qin-bot' },
                            header: { hasMediaAttachment: false },
                            carouselMessage: { cards }
                        }
                    }
                }
            }, { quoted: m })

            await sock.relayMessage(jid, msg.message, { messageId: msg.key.id })

            await sock.sendMessage(jid, { react: { text: '✅', key: m.key } })

        } catch (e) {
            console.log('[PINTEREST ERROR]', e.message)
            await sock.sendMessage(jid, { react: { text: '❌', key: m.key } })
            await sock.sendMessage(jid, {
                text: `Error Pinterest:\n${e.message}`
            }, { quoted: m })
        }
    }
}
