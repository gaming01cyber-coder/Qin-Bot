const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

module.exports = {
    name: "ytmp3",
    command: ["ytmp3", "yta"],
    category: 'downloader',
    description: "Download MP3 dari link YouTube",
    async execute(sock, msg, args) {
        const from = msg.key.remoteJid;
        const url = args[0];

        if (!url ||!url.includes('youtube.com') &&!url.includes('youtu.be')) {
            return sock.sendMessage(from, {
                text: "Kirim link YouTube yang valid.\nContoh:.ytmp3 https://youtu.be/xxxx"
            }, { quoted: msg });
        }

        await sock.sendMessage(from, { text: "⏳ Downloading audio..." }, { quoted: msg });

        const filePath = path.join(__dirname, `../../tmp/${Date.now()}.mp3`);

        // Buat folder tmp
        const tmpDir = path.join(__dirname, '../../tmp');
        if (!fs.existsSync(tmpDir)) {
            fs.mkdirSync(tmpDir);
        }

        exec(`yt-dlp -x --audio-format mp3 --audio-quality 0 -o "${filePath}" "${url}"`,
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
                        text: "File terlalu besar. Maks 100MB."
                    }, { quoted: msg });
                }

                await sock.sendMessage(from, {
                    audio: fs.readFileSync(filePath),
                    mimetype: 'audio/mpeg',
                    fileName: path.basename(filePath)
                }, { quoted: msg });

                fs.unlinkSync(filePath); // hapus file biar gak numpuk storage

            } catch (e) {
                console.error(e);
                await sock.sendMessage(from, { text: "Gagal kirim audio" }, { quoted: msg });
            }
        });
    }
}
