const fs = require('fs')
const path = require('path')
const Jimp = require('jimp')

const {
    downloadContentFromMessage
} = require('@whiskeysockets/baileys')

module.exports = {
    name: "tofigure",
    command: ["tofigure", "jadifigur"],
    category: 'tools',

    async execute(sock, msg) {
        try {
            const remoteJid = msg.key.remoteJid

            const quoted =
                msg.message?.extendedTextMessage?.contextInfo?.quotedMessage

            if (!quoted) {
                return sock.sendMessage(remoteJid, {
                    text: 'Reply gambar dengan caption !tofigure'
                }, { quoted: msg })
            }

            let imageMessage =
                quoted.imageMessage ||
                quoted.documentMessage

            if (!imageMessage) {
                return sock.sendMessage(remoteJid, {
                    text: 'Reply gambar/foto.'
                }, { quoted: msg })
            }

            // ===== REACT =====
            await sock.sendMessage(remoteJid, {
                react: {
                    text: '🛠️',
                    key: msg.key
                }
            })

            // ===== DOWNLOAD IMAGE =====
            const stream = await downloadContentFromMessage(
                imageMessage,
                'image'
            )

            let buffer = Buffer.from([])

            for await (const chunk of stream) {
                buffer = Buffer.concat([buffer, chunk])
            }

            // ===== LOAD IMAGE =====
            const bgPath = path.join(
                __dirname,
                '../../media/thumb.jpg'
            )

            if (!fs.existsSync(bgPath)) {
                return sock.sendMessage(remoteJid, {
                    text: 'Background tidak ditemukan.'
                }, { quoted: msg })
            }

            const bg = await Jimp.read(bgPath)
            const chara = await Jimp.read(buffer)

            // ===== RESIZE CHARACTER =====
            chara.contain(340, 340)

            // ===== SHADOW =====
            const shadow = chara.clone()
                .brightness(-0.8)
                .blur(15)
                .opacity(0.35)

            // ===== POSISI =====
            const x = 520
            const y = 240

            bg.composite(shadow, x + 10, y + 15)
            bg.composite(chara, x, y)

            // ===== OUTPUT =====
            const outPath = path.join(
                __dirname,
                `../../tmp/figure-${Date.now()}.jpg`
            )

            await bg.quality(95).writeAsync(outPath)

            // ===== SEND =====
            await sock.sendMessage(remoteJid, {
                image: fs.readFileSync(outPath),
                caption: 'Berhasil membuat figure ✨'
            }, { quoted: msg })

            // ===== DELETE =====
            fs.unlinkSync(outPath)

            // ===== SUCCESS REACT =====
            await sock.sendMessage(remoteJid, {
                react: {
                    text: '✅',
                    key: msg.key
                }
            })

        } catch (e) {
            console.log(e)

            await sock.sendMessage(
                msg.key.remoteJid,
                {
                    text: `Gagal membuat figure.\n${e.message}`
                },
                { quoted: msg }
            )
        }
    }
}
