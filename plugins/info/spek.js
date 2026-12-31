console.log("[PLUGIN SPEK] File spek.js ke-load");

const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../../db/spek_hp.json');
let database = {};

try {
    if (fs.existsSync(dbPath)) {
        const raw = fs.readFileSync(dbPath, 'utf-8');
        database = JSON.parse(raw);
        console.log(`[PLUGIN SPEK] Database loaded: ${Object.keys(database).length} device`);
    } else {
        console.log(`[PLUGIN SPEK] File ${dbPath} tidak ditemukan`);
        database = {};
    }
} catch (e) {
    console.log('[PLUGIN SPEK] Error load JSON:', e.message);
    database = {};
}

function cariHP(query) {
    if (!query) return null;
    query = query.toLowerCase().trim().replace(/\s+/g, '');
    const keys = Object.keys(database);
    let found = keys.find(k => k.replace(/\s+/g, '') === query);
    if (found) return database[found];
    found = keys.find(k => k.replace(/\s+/g, '').includes(query) || query.includes(k.replace(/\s+/g, '')));
    return found? database[found] : null;
}

async function handler(sock, msg, args) {
    const from = msg.key.remoteJid;
    const query = args.join(' ');

    if (!query) {
        return await sock.sendMessage(from, {
            text: "Pakai:!spek poco f1\nKetik!spek list untuk lihat daftar"
        }, { quoted: msg });
    }

    if (query.toLowerCase() === 'list') {
        const list = [...new Set(Object.values(database).map(d => d.nama))];
        return await sock.sendMessage(from, {
            text: `📋 Daftar Device:\n${list.join('\n')}`
        }, { quoted: msg });
    }

    const data = cariHP(query);
    if (!data) {
        return await sock.sendMessage(from, {
            text: `Device "${query}" tidak ditemukan\nKetik!spek list`
        }, { quoted: msg });
    }

    const teks = `*${data.nama}*\n\n` +
                 `🧠 Chipset: ${data.chipset}\n` +
                 `⚙️ CPU: ${data.cpu}\n` +
                 `🎮 GPU: ${data.gpu}\n` +
                 `💾 RAM: ${data.ram}\n` +
                 `🗂️ Storage: ${data.storage}\n` +
                 `🖥️ Layar: ${data.layar}\n` +
                 `🔋 Baterai: ${data.baterai}`;

    await sock.sendMessage(from, { text: teks }, { quoted: msg });
}

module.exports = {
    name: "spek",
    command: ["spek", "spec"],
    category: 'info',
    desc: "Cek spek HP",
    run: handler,
    execute: handler
};
// END OF FILE
