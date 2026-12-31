module.exports = {
    command: ['ping', 'speed', 'latency'],
    category: 'info',
    description: 'Cek kecepatan respon bot & info device',
    execute: async (sock, m, args) => {
        const from = m.key.remoteJid;
        const input = args.join(' ').toLowerCase().trim();

        // Data spek Realme C71 - sesuai AIDA64
        const realmeC71 = {
            nama: "realme C71",
            model: "RMX5303",
            rilis: "2025",
            chipset: "Unisoc T7250",
            platform: "ums9230",
            cpu: "8 Core",
            cpuDetail: "2x Cortex-A75 @ 1.82 GHz, 6x Cortex-A55 @ 1.61 GHz",
            gpu: "ARM Mali-G57",
            ram: "4 GB LPDDR4X",
            ramTotal: "3763 MB",
            penyimpanan: "104.11 GB UFS",
            penyimpananTersedia: "13.01 GB",
            layar: '6.67" IPS LCD',
            resolusi: "720 x 1604",
            refreshRate: "60-120 Hz",
            kamera: "Lihat di aplikasi kamera",
            baterai: "6300 mAh Li-ion",
            android: "Android 15",
            apiLevel: "35",
            patchKeamanan: "2026-04-01",
            bluetooth: "5.2",
            fitur: "Face Unlock, Fingerprint, NFC, GPS"
        };

        // Kalau ngetik !ping realme c71
        if (input === "realme c71" || input === "c71") {
            const teks = `╔━━─➢『 REALME C71 SPECS 』
┃ 📱 Model: ${realmeC71.nama} ${realmeC71.model}
┃ 🧠 Chipset: ${realmeC71.chipset}
┃ ⚙️ CPU: ${realmeC71.cpuDetail}
┃ 🎮 GPU: ${realmeC71.gpu}
╚━❮✧❯━━━━━━━━━━━━━━─➢

╔━━─➢『 MEMORI 』
┃ 💾 RAM: ${realmeC71.ram} [${realmeC71.ramTotal}]
┃ 🗂️ Storage: ${realmeC71.penyimpanan}
┃ 📂 Tersedia: ${realmeC71.penyimpananTersedia}
╚━❮✧❯━━━━━━━━━━━━━━─➢

╔━━─➢『 LAYAR 』
┃ 🖥️ Panel: ${realmeC71.layar}
┃ 📐 Resolusi: ${realmeC71.resolusi}
┃ 🔄 Refresh: ${realmeC71.refreshRate}
╚━❮✧❯━━━━━━━━━━━━━━─➢

╔━━─➢『 SISTEM 』
┃ 🤖 Android: ${realmeC71.android} [API ${realmeC71.apiLevel}]
┃ 🔒 Patch: ${realmeC71.patchKeamanan}
┃ 🔋 Baterai: ${realmeC71.baterai}
┃ 📡 Bluetooth: ${realmeC71.bluetooth}
╚━❮✧❯━━━━━━━━━━━━━━─➢

╔━━─➢『 FITUR 』
┃ ${realmeC71.fitur}
╚━❮✧❯━━━━━━━━━━━━━━─➢

_Data diambil dari AIDA64_`;

            return await sock.sendMessage(from, { text: teks }, { quoted: m });
        }

        // Kalau gak ada argumen, jalanin ping normal
        const msgTimestamp = m.messageTimestamp * 1000;
        const now = Date.now();
        const receiveDelay = now - msgTimestamp;

        const processStart = process.hrtime.bigint();
        await sock.sendMessage(from, { text: '🏓 Testing...' }, { quoted: m });
        const processEnd = process.hrtime.bigint();
        const processTime = Number(processEnd - processStart) / 1000000;

        const replyStart = Date.now();
        const sent = await sock.sendMessage(from, { text: '⚡ Mengukur...' });
        const replyTime = Date.now() - replyStart;

        const totalTime = Date.now() - now;

        const memUsage = process.memoryUsage();
        const memUsedMB = Math.round(memUsage.heapUsed / 1024 / 1024);
        const memPercent = Math.round((memUsage.heapUsed / memUsage.heapTotal) * 100);

        const barLength = 10;
        const filledBars = Math.round((memPercent / 100) * barLength);
        const emptyBars = barLength - filledBars;
        const memBar = '█'.repeat(filledBars) + '░'.repeat(emptyBars);

        const uptime = Math.floor(process.uptime());

        const text = `╔━━─➢『 PING STATS 』
┃ ⚡ Server: ${processTime.toFixed(2)}ms
┃ 📨 Terima: ${receiveDelay}ms
┃ 💬 Proses: ${totalTime}ms
┃ 📤 Balas: ${replyTime}ms
╚━❮✧❯━━━━━━━━━━━━━━─➢

╔━━─➢『 MEMORI 』
┃ ${memBar} ${memPercent}%
┃ ${memUsedMB}MB / Heap
╚━❮✧❯━━━━━━━━━━━━━━─➢

╔━━─➢『 SISTEM 』
┃ ⏱️ Uptime: ${Math.floor(uptime / 3600)}h ${Math.floor((uptime % 3600) / 60)}m
┃ 🟢 Status: Online
╚━❮✧❯━━━━━━━━━━━━━━─➢

_Ketik !ping realme c71 untuk lihat spek HP_`;

        await sock.sendMessage(from, {
            text,
            edit: sent.key
        });
    }
};
