module.exports = {
    command: ['hitung', 'calc', 'math'],
    category: 'tools',
    execute: async (sock, m, args) => {
        const soal = args.join(' ');
        if (!soal) return sock.sendMessage(m.key.remoteJid, {
            text: 'Contoh:!hitung 2+2*5'
        }, { quoted: m });

        try {
            // Amanin biar cuma angka dan operator
            if (!/^[0-9+\-*/().\s]+$/.test(soal)) {
                return sock.sendMessage(m.key.remoteJid, {
                    text: 'Hanya boleh angka dan operator + - * / ( )'
                }, { quoted: m });
            }
            const hasil = eval(soal);
            await sock.sendMessage(m.key.remoteJid, {
                text: `🧮 ${soal} = ${hasil}`
            }, { quoted: m });
        } catch {
            await sock.sendMessage(m.key.remoteJid, {
                text: 'Rumusnya salah!'
            }, { quoted: m });
        }
    }
};
