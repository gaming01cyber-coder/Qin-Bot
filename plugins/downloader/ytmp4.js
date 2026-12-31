const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

module.exports = {
    name: "ytmp4",
    command: ["ytmp4", "ytv", "video"],
    category: 'downloader',
    description: "Download MP4 dari link YouTube",
    async execute(sock, msg, args) {
        const from = msg.key.remoteJid;
        const url = args[0];

        if (!url || (!url.includes('youtube.com') &&!url.includes('youtu.be'))) {
            return sock.sendMessage(from, {
                text: "Kirim link YouTube yang valid.\nContoh:.ytmp4 https://youtu.be/xxxx"
            }, { quoted: msg });
        }

        await sock.sendMessage(from, { text: "⏳ Downloading video..." }, { quoted: msg });

        const filePath = path.join(__dirname, `../../tmp/${Date.now()}.mp4`);
        const tmpDir = path.join(__dirname, '../../tmp');
        if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir);

        // Download video 360p biar file kecil + cepat
        exec(`yt-dlp -f "b[height<=360]/b" --merge-output-format mp4 --no-check-certificate --no-playlist --cookies-from-browser chrome -o "${filePath}" "${url}"`,
        async (err, stdout, stderr) => {
            if (err) {
                console.error("yt-dlp error:", stderr);
                return sock.sendMessage(from, {
                    text: "Gagal download. Cek linknya atau yt-dlp belum keinstall."
                }, { quoted: msg });
            }

            try {
                const stats = fs.statSync(filePath);
                if (stats.size > 100 * 1024 * 1024) {
                    fs.unlinkSync(filePath);
                    return sock.sendMessage(from, {
                        text: "File >100MB, gak bisa dikirim ke WhatsApp. Coba video yang lebih pendek."
                    }, { quoted: msg });
                }

                await sock.sendMessage(from, {
                    video: fs.readFileSync(filePath),
                    mimetype: 'video/mp4',
                    caption: "Done ✅"
                }, { quoted: msg });

                fs.unlinkSync(filePath);

            } catch (e) {
                console.error(e);
                await sock.sendMessage(from, { text: "Gagal kirim video" }, { quoted: msg });
            }
        });
    }
}
