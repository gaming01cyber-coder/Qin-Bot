const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

module.exports = {
    name: "play",
    command: ["play", "lagu", "song"],
    category: 'downloader',
    async execute(sock, msg, args) {
        const from = msg.key.remoteJid;
        const query = args.join(" ");

        if (!query) {
            return sock.sendMessage(from, { text: "Contoh:.play alan walker faded" }, { quoted: msg });
        }

        await sock.sendMessage(from, { text: `🔍 Mencari & downloading: *${query}*` }, { quoted: msg });

        const filePath = path.join(__dirname, `../../tmp/${Date.now()}.mp3`);

        // Buat folder tmp kalau belum ada
        if (!fs.existsSync(path.join(__dirname, '../../tmp'))) {
            fs.mkdirSync(path.join(__dirname, '../../tmp'));
        }

        exec(`yt-dlp -x --audio-format mp3 -o "${filePath}" "ytsearch1:${query}"`, async (err) => {
            if (err) {
                console.error(err);
                return sock.sendMessage(from, { text: "Gagal download. Cek yt-dlp udah keinstall belum." }, { quoted: msg });
            }

            try {
                await sock.sendMessage(from, {
                    audio: fs.readFileSync(filePath),
                    mimetype: 'audio/mpeg',
                    fileName: `${query}.mp3`
                }, { quoted: msg });

                fs.unlinkSync(filePath); // hapus file biar gak numpuk
            } catch (e) {
                await sock.sendMessage(from, { text: "Gagal kirim audio" }, { quoted: msg });
            }
        });
    }
}
