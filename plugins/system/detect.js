const fs = require('fs')
const path = require('path')

// Fungsi hitung jarak Levenshtein
function levenshtein(a, b) {
    const matrix = []
    for (let i = 0; i <= b.length; i++) {
        matrix[i] = [i]
    }
    for (let j = 0; j <= a.length; j++) {
        matrix[0][j] = j
    }
    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1]
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    Math.min(matrix[i][j - 1] + 1, matrix[i - 1][j] + 1)
                )
            }
        }
    }
    return matrix[b.length][a.length]
}

module.exports = {
    name: "detect",
    command: ["detect"], // gak dipanggil manual
    category: 'system',

    async execute(sock, msg, args) {
        // Plugin ini cuma helper, gak dipanggil langsung
    },

    // Fungsi ini dipanggil dari handler utama saat command not found
    async handleNotFound(sock, msg, wrongCmd, allCommands) {
        const wrong = wrongCmd.toLowerCase()

        // Hitung kemiripan, ambil yang jarak <= 3
        let suggestions = allCommands
           .map(cmd => ({
                cmd,
                dist: levenshtein(wrong, cmd.toLowerCase())
            }))
           .filter(x => x.dist > 0 && x.dist <= 3)
           .sort((a, b) => a.dist - b.dist)
           .slice(0, 3) // ambil 3 teratas

        if (suggestions.length === 0) {
            return sock.sendMessage(msg.key.remoteJid, {
                text: `❌ Command *${wrongCmd}* tidak ditemukan.\nKetik!menu buat liat daftar command`
            }, { quoted: msg })
        }

        let text = `❌ Command *${wrongCmd}* tidak ditemukan.\n\n`
        text += `Mungkin kamu mencari ini:\n`
        suggestions.forEach(s => {
            text += `•!${s.cmd}\n`
        })

        await sock.sendMessage(msg.key.remoteJid, { text }, { quoted: msg })
    }
}
