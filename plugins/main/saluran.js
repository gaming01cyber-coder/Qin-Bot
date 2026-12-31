const fs = require('fs')
const path = require('path')

module.exports = {
    name: "saluran",
    command: ["saluran", "channel", "ch"],
    category: 'main',
    description: "Kirim pesan dengan tampilan fake saluran",

    async execute(sock, msg, args) {
        try {
            const remoteJid = msg.key.remoteJid
            const pushname = msg.pushName || "User"
            
            // Text yang mau dikirim
            const text = args.join(" ") || `Halo ${pushname}! Ini pesan dari saluran fake.`
            
            // Path gambar thumbnail, ganti sesuai punya kamu
            const thumbPath = path.join(__dirname, '../../media/thumb.jpg')
            
            if (fs.existsSync(thumbPath)) {
                await sock.sendMessage(remoteJid, {
                    image: fs.readFileSync(thumbPath),
                    caption: text,
                    contextInfo: {
                        forwardingScore: 999,
                        isForwarded: true,
                        forwardedNewsletterMessageInfo: {
                            newsletterJid: '120363999@newsletter',
                            newsletterName: 'Rey x Hanzz Project Digital',
                            serverMessageId: -1
                        }
                    }
                }, { quoted: msg })
            } else {
                await sock.sendMessage(remoteJid, {
                    text: text,
                    contextInfo: {
                        forwardingScore: 999,
                        isForwarded: true,
                        forwardedNewsletterMessageInfo: {
                            newsletterJid: '120363999@newsletter',
                            newsletterName: 'Rey x Hanzz Project Digital',
                            serverMessageId: -1
                        }
                    }
                }, { quoted: msg })
            }

        } catch (e) {
            console.log('Saluran Error:', e)
            await sock.sendMessage(msg.key.remoteJid, {
                text: 'Gagal kirim pesan saluran.'
            }, { quoted: msg })
        }
    }
}
