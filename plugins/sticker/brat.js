const Jimp = require('jimp')
const path = require('path')
const fs = require('fs')
const { exec } = require('child_process')

module.exports = {
    name: "brat",
    command: ["brat", "bratvid"],
    category: 'sticker',

    async execute(sock, msg, args) {

        const from = msg.key.remoteJid

        if (!args.length) {
            return sock.sendMessage(from, {
                text:
`Gunakan:
!brat halo
!bratvid halo dunia aku suka kamu`
            }, { quoted: msg })
        }

        const text = args.join(" ")

        // FORMAT 2 KATA PER BARIS
        const formatText = (txt) => {

            return txt
                .split(' ')
                .reduce((acc, word, i) => {

                    if (i % 2 === 0) {
                        acc.push(word)
                    } else {
                        acc[acc.length - 1] += ' ' + word
                    }

                    return acc

                }, [])
                .join('\n')
        }

        // react proses
        await sock.sendMessage(from, {
            react: {
                text: "⏳",
                key: msg.key
            }
        })

        try {

            // =========================
            // BRAT STICKER
            // =========================
            if (
                msg.message?.conversation?.startsWith('!brat ')
                ||
                msg.message?.extendedTextMessage?.text?.startsWith('!brat ')
            ) {

                const image =
                    new Jimp(512, 512, '#FFFFFF')

                const font =
                    await Jimp.loadFont(
                        Jimp.FONT_SANS_64_BLACK
                    )

                image.print(
                    font,
                    30,
                    120,
                    {
                        text: formatText(text),

                        alignmentX:
                            Jimp.HORIZONTAL_ALIGN_CENTER,

                        alignmentY:
                            Jimp.VERTICAL_ALIGN_MIDDLE
                    },
                    450,
                    300
                )

                const output =
                    path.join(
                        __dirname,
                        '../../media/brat.png'
                    )

                const webp =
                    path.join(
                        __dirname,
                        '../../media/brat.webp'
                    )

                await image.writeAsync(output)

                // PNG -> WEBP
                await new Promise((resolve, reject) => {

                    exec(
`ffmpeg -y -i ${output} -vcodec libwebp -lossless 1 -q:v 80 -preset default -loop 0 -an -vsync 0 ${webp}`,
                        (err) => {

                            if (err) reject(err)
                            else resolve()

                        }
                    )
                })

                await sock.sendMessage(from, {
                    sticker:
                        fs.readFileSync(webp)
                }, { quoted: msg })

                await sock.sendMessage(from, {
                    react: {
                        text: "✅",
                        key: msg.key
                    }
                })

                return
            }

            // =========================
            // BRATVID STICKER
            // =========================

            const words = text.split(" ")

            const framesDir =
                path.join(
                    __dirname,
                    '../../media/brat_frames'
                )

            if (!fs.existsSync(framesDir)) {
                fs.mkdirSync(framesDir)
            }

            // hapus frame lama
            fs.readdirSync(framesDir).forEach(f => {
                fs.unlinkSync(
                    path.join(framesDir, f)
                )
            })

            // buat frame
            for (let i = 0; i < words.length; i++) {

                const currentText =
                    words
                        .slice(0, i + 1)
                        .join(" ")

                const image =
                    new Jimp(512, 512, '#FFFFFF')

                const font =
                    await Jimp.loadFont(
                        Jimp.FONT_SANS_64_BLACK
                    )

                image.print(
                    font,
                    30,
                    120,
                    {
                        text:
                            formatText(currentText),

                        alignmentX:
                            Jimp.HORIZONTAL_ALIGN_CENTER,

                        alignmentY:
                            Jimp.VERTICAL_ALIGN_MIDDLE
                    },
                    450,
                    300
                )

                await image.writeAsync(
                    `${framesDir}/${i}.png`
                )
            }

            const outputWebp =
                path.join(
                    __dirname,
                    '../../media/bratvid.webp'
                )

            // FRAME -> ANIMATED WEBP
            await new Promise((resolve, reject) => {

                exec(
`ffmpeg -y -framerate 1 -i ${framesDir}/%d.png -vcodec libwebp -loop 0 -preset default -an -vsync 0 -s 512:512 ${outputWebp}`,
                    (err) => {

                        if (err) reject(err)
                        else resolve()

                    }
                )
            })

            await sock.sendMessage(from, {
                sticker:
                    fs.readFileSync(outputWebp)
            }, { quoted: msg })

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
`Error brat:

${e.message}`
            }, { quoted: msg })
        }
    }
}
