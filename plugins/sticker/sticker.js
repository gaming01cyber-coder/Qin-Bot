const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');
const { downloadContentFromMessage } = require('@whiskeysockets/baileys');

module.exports = {
    name: "sticker",
    command: ["s", "sticker", "stiker"],
    category: 'sticker',
    async execute(sock, msg, args) {
        const from = msg.key.remoteJid;
        
        const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        const mediaMsg = msg.message?.imageMessage || msg.message?.videoMessage || 
                        quoted?.imageMessage || quoted?.videoMessage;
        
        if (!mediaMsg) {
            return sock.sendMessage(from, {
                text: "Reply gambar/video dengan caption .s"
            }, { quoted: msg });
        }

        await sock.sendMessage(from, { text: "⏳ Bikin sticker..." }, { quoted: msg });

        const tmpDir = path.join(__dirname, '../../tmp');
        if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true });

        const inputPath = path.join(tmpDir, `${Date.now()}.tmp`);
        const outputPath = path.join(tmpDir, `${Date.now()}.webp`);

        try {
            const stream = await downloadContentFromMessage(mediaMsg, mediaMsg.mimetype.includes('video') ? 'video' : 'image');
            let buffer = Buffer.from([]);
            for await (const chunk of stream) {
                buffer = Buffer.concat([buffer, chunk]);
            }
            
            if (buffer.length < 100) {
                return sock.sendMessage(from, { text: "Gagal download media. Kirim ulang gambarnya." }, { quoted: msg });
            }
            
            fs.writeFileSync(inputPath, buffer);

            const isVideo = mediaMsg.mimetype?.includes('video');
            
            // Cuma convert, jangan pakai library tambahan biar gak stuck
            const cmd = isVideo 
                ? `ffmpeg -y -i "${inputPath}" -t 10 -vf "scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2" -c:v libwebp -q:v 50 -loop 0 -an "${outputPath}"`
                : `ffmpeg -y -i "${inputPath}" -vf "scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2" -c:v libwebp -q:v 50 "${outputPath}"`;

            exec(cmd, { timeout: 30000 }, async (err, stdout, stderr) => {
                if (err) {
                    console.error("ffmpeg error:", stderr);
                    fs.unlinkSync(inputPath);
                    return sock.sendMessage(from, { 
                        text: `Gagal convert.\n${stderr.split('\n').slice(-2).join('\n')}` 
                    }, { quoted: msg });
                }

                // Kirim langsung pakai packname & author
                await sock.sendMessage(from, {
                    sticker: fs.readFileSync(outputPath)
                }, { 
                    quoted: msg,
                    packname: "Sticker Pack 1",
                    author: "You"
                });

                fs.unlinkSync(inputPath);
                fs.unlinkSync(outputPath);
            });

        } catch (e) {
            console.error("Error:", e);
            await sock.sendMessage(from, { text: `Error: ${e.message}` }, { quoted: msg });
        }
    }
}
