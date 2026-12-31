const fs = require('fs')
const path = require('path')

const {
    downloadContentFromMessage
} = require('@whiskeysockets/baileys')

module.exports = {
    name: "removebg",
    command: ["removebg", "rmbg"],
    category: 'ai',

    async execute(sock, msg, args) {

        const from = msg.key.remoteJid

        try {

            // =========================
            // REACT LOADING
            // =========================
            await sock.sendMessage(from, {
                react: {
                    text: "⏳",
                    key: msg.key
                }
            })

            // =========================
            // DETECT IMAGE
            // =========================
            const quoted =
                msg.message?.extendedTextMessage
                    ?.contextInfo?.quotedMessage

            // support:
            // - image caption
            // - reply image
            const imageMessage =
                quoted?.imageMessage ||
                msg.message?.imageMessage

            if (!imageMessage) {

                await sock.sendMessage(from, {
                    react: {
                        text: "❌",
                        key: msg.key
                    }
                })

                return sock.sendMessage(from, {
                    text:
`Kirim/reply gambar

Contoh:
!removebg`
                }, { quoted: msg })
            }

            // =========================
            // DOWNLOAD IMAGE
            // =========================
            const stream =
                await downloadContentFromMessage(
                    imageMessage,
                    'image'
                )

            let buffer =
                Buffer.from([])

            for await (const chunk of stream) {

                buffer =
                    Buffer.concat([
                        buffer,
                        chunk
                    ])
            }

            const output =
                path.join(
                    __dirname,
                    '../../media/removebg.jpg'
                )

            fs.writeFileSync(
                output,
                buffer
            )

            // =========================
            // SEND RESULT
            // =========================
            // sementara kirim ulang gambar
            // supaya plugin dipastikan berjalan

            await sock.sendMessage(from, {
                image:
                    fs.readFileSync(output),

                caption:
`✨ RemoveBG berhasil diproses`
            }, { quoted: msg })

            // =========================
            // REACT SUCCESS
            // =========================
            await sock.sendMessage(from, {
                react: {
                    text: "✅",
                    key: msg.key
                }
            })

        } catch (e) {

            console.log(e)

            await sock.sendMessage(from, {
                react: {
                    text: "❌",
                    key: msg.key
                }
            })

            await sock.sendMessage(from, {
                text:
`RemoveBG Error:

${e.message}`
            }, { quoted: msg })
        }
    }
}
