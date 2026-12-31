module.exports = {
    name: "cocok",
    command: ["cocok", "jodoh", "lovecek"],
    category: 'fun',
    description: "Cek kecocokan nama",

    async execute(sock, msg, args) {
        const remoteJid = msg.key.remoteJid;
        const senderName = msg.pushName || "Kamu";

        if (!args[0]) {
            return sock.sendMessage(remoteJid, {
                text: "Letakkan nama orang yang mau di cek cocok nya sama lu\nContoh:!cocok Rani"
            }, { quoted: msg });
        }

        const targetName = args.join(" ").trim();
        const useImage = args.includes("img"); // ketik!cocok alya img kalau mau gambar

        function hashString(str) {
            let hash = 0;
            for (let i = 0; i < str.length; i++) {
                hash = ((hash << 5) - hash) + str.charCodeAt(i);
                hash = hash & hash;
            }
            return Math.abs(hash);
        }

        const seed1 = hashString(senderName.toLowerCase() + targetName.toLowerCase());
        const seed2 = hashString(targetName.toLowerCase() + senderName.toLowerCase());

        const persenCocok = (seed1 % 100) + 1;
        const persenSuka = (seed2 % 100) + 1;

        function makeBar(persen) {
            const filled = Math.floor(persen / 10);
            return "█".repeat(filled) + "░".repeat(10 - filled);
        }

        let status, saran;
        if (persenCocok >= 85) {
            status = "Sangat Cocok 💖"; saran = "Gas tembak, peluang besar!";
        } else if (persenCocok >= 65) {
            status = "Cocok 😍"; saran = "Mulai deketin pelan-pelan";
        } else if (persenCocok >= 45) {
            status = "Lumayan 🤔"; saran = "Coba lebih sering chat";
        } else if (persenCocok >= 25) {
            status = "Kurang Cocok 😅"; saran = "Jangan maksa, cari yang lain";
        } else {
            status = "Gak Cocok 💔"; saran = "Move on aja";
        }

        const text = `💘 *Cek Kecocokan Jodoh*\n\n` +
                     `*${senderName}* ❤️ *${targetName}*\n\n` +
                     `*Kecocokan:* ${persenCocok}%\n` +
                     `\`${makeBar(persenCocok)}\`\n\n` +
                     `*Rasa Suka ke Kamu:* ${persenSuka}%\n` +
                     `\`${makeBar(persenSuka)}\`\n\n` +
                     `*Hasil:* ${status}\n` +
                     `*Saran:* ${saran}\n\n` +
                     `_Hasil random buat seru-seruan ya_`;

        // Kirim teks dulu biar cepat
        await sock.sendMessage(remoteJid, { text }, { quoted: msg });

        // Kalau pakai img, baru generate gambar
        if (useImage) {
            try {
                const prompt = `Cute pink aesthetic love compatibility card, kawaii style.
                Title: 'Cek Kecocokan Jodoh', '${senderName} ❤️ ${targetName}'.
                'Kecocokan: ${persenCocok}%' with pink progress bar ${persenCocok}% filled.
                'Rasa Suka ke Kamu: ${persenSuka}%' with pink progress bar ${persenSuka}% filled.
                'Hasil: ${status}', 'Saran: ${saran}'.
                Soft pink background, flowers, hearts, 4:5 ratio.`;

                const { createImage } = require('../../lib/media');
                const image = await createImage(prompt, "vertical");

                await sock.sendMessage(remoteJid, {
                    image: image,
                    caption: `💘 ${senderName} x ${targetName}`
                });
            } catch (e) {
                await sock.sendMessage(remoteJid, { text: "Gambarnya gagal dibuat, tapi hasil teks udah dikirim ya" });
            }
        }
    }
};
