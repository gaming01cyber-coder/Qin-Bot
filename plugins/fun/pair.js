module.exports = {
    name: "pair",
    command: ["pair"],
    category: 'fun',
    description: "Fake pairing biar dikira lagi nyari jodoh",

    async execute(sock, msg, args) {
        const from = msg.key.remoteJid;

        if (!args[0]) {
            return sock.sendMessage(from, {
                text: "Masukin nomornya dong.\nContoh:!pair 628123456789"
            }, { quoted: msg });
        }

        const target = args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net';

        // Pesan proses pura-pura
        await sock.sendMessage(from, {
            text: "🔄 Sedang membuat code...\n⏳ Mohon tunggu sebentar..."
        }, { quoted: msg });

        // Delay 3-5 detik biar keliatan proses
        await new Promise(resolve => setTimeout(resolve, 5000 + Math.random() * 3000));

        // Hasil prank
        await sock.sendMessage(from, {
            text: "yaaa nungguin yaa?? 😏\nbuat bot sendiri sana."
        }, { quoted: msg });
    }
}
