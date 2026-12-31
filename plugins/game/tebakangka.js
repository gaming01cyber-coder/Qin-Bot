const config = require('../../config')
const { randInt } = require('../../lib/util')
const { frame } = require('../../lib/frame')
const sessions = new Map()
module.exports = {
    name: 'tebakangka', command: ['tebakangka'], category: 'game',
    description: 'Tebak angka 1-100, jawab langsung pakai angka',
    auto: true, autoPriority: 10,
    async run(sock, m, body) {
        const s = sessions.get(m.chat)
        if (!s || m.key.fromMe || !/^\d+$/.test((body || '').trim())) return
        const guess = parseInt(body)
        s.tries++
        if (guess === s.answer) {
            sessions.delete(m.chat)
            return m.reply(frame('TEBAK ANGKA', [`Benar ⚔ Angkanya *${s.answer}*.`, `Ketebak dalam ${s.tries} kali coba.`]))
        }
        await m.reply(guess < s.answer ? 'Terlalu kecil, naik lagi.' : 'Terlalu besar, turun lagi.')
    },
    async execute(sock, m) {
        sessions.set(m.chat, { answer: randInt(1, 100), tries: 0 })
        await m.reply(frame('TEBAK ANGKA', ['Qin mikir angka 1–100.', 'Jawab langsung pakai angka, tanpa prefix.']))
    },
}
