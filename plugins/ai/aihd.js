const { downloadContentFromMessage } = require('@whiskeysockets/baileys')
const axios = require('axios')
const Jimp = require('jimp')
const config = require('../../config')

const SNAPEDIT_API_KEY = config.SNAPEDIT_API_KEY
const MAX_SIZE = 1500 // batas maksimal SnapEdit

module.exports = {
    name: 'hd',
    command: ['hd', 'upscale', 'enhance', 'hdfoto'],
    category: 'ai',
    desc: 'Pertajam/upscale foto jadi HD pakai SnapEdit AI',

    async execute(sock, m, args) {
        const jid = m.effectiveJid

        try {
            await sock.sendMessage(jid, { react: { text: '⏳', key: m.key } })

            if (!SNAPEDIT_API_KEY) {
                await sock.sendMessage(jid, { react: { text: '❌', key: m.key } })
                return sock.sendMessage(jid, {
                    text: 'Fitur HD belum dikonfigurasi. Owner perlu isi SNAPEDIT_API_KEY di config.js dulu ya.'
                }, { quoted: m })
            }

            const quoted = m.message?.extendedTextMessage?.contextInfo?.quotedMessage
            const imageMessage = quoted?.imageMessage || m.message?.imageMessage

            if (!imageMessage) {
                await sock.sendMessage(jid, { react: { text: '❌', key: m.key } })
                return sock.sendMessage(jid, {
                    text: `Kirim atau reply foto yang mau diperjelas\n\nContoh: ${config.PREFIX}hd (kirim/reply gambar)\n\nBisa juga: ${config.PREFIX}hd 4 (buat upscale 4x, default 2x)`
                }, { quoted: m })
            }

            const zoomFactor = args[0] === '4' ? '4' : '2'

            const stream = await downloadContentFromMessage(imageMessage, 'image')
            let buffer = Buffer.from([])
            for await (const chunk of stream) {
                buffer = Buffer.concat([buffer, chunk])
            }

            const img = await Jimp.read(buffer)
            if (img.bitmap.width > MAX_SIZE || img.bitmap.height > MAX_SIZE) {
                img.scaleToFit(MAX_SIZE, MAX_SIZE)
                buffer = await img.getBufferAsync(Jimp.MIME_JPEG)
            }

            const form = new FormData()
            form.append('input_image', new Blob([buffer], { type: 'image/jpeg' }), 'photo.jpg')
            form.append('zoom_factor', zoomFactor)
            form.append('enhance_faces', 'true')

            const res = await axios.post('https://api.snapedit.app/v1/images/enhance', form, {
                headers: { 'api-key': SNAPEDIT_API_KEY }
            })

            const resultUrl = res.data?.data?.[0]?.url
            if (!resultUrl) {
                await sock.sendMessage(jid, { react: { text: '❌', key: m.key } })
                return sock.sendMessage(jid, {
                    text: 'SnapEdit gagal menghasilkan foto HD. Coba lagi nanti ya.'
                }, { quoted: m })
            }

            const resultRes = await axios.get(resultUrl, { responseType: 'arraybuffer' })
            const outBuffer = Buffer.from(resultRes.data)

            await sock.sendMessage(jid, {
                image: outBuffer,
                caption: `✨ Foto berhasil diperjelas (${zoomFactor}x HD)`
            }, { quoted: m })

            await sock.sendMessage(jid, { react: { text: '✅', key: m.key } })

        } catch (e) {
            const apiError = e.response?.data
            console.log('[HD ERROR]', apiError || e.message)
            await sock.sendMessage(jid, { react: { text: '❌', key: m.key } })
            await sock.sendMessage(jid, {
                text: `Gagal proses HD foto:\n${apiError?.message || e.message}`
            }, { quoted: m })
        }
    }
}
