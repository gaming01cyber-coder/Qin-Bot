const { pick } = require('../../lib/util')
const { frame } = require('../../lib/frame')
const QUIZ = [
 ['Ibu kota Indonesia?', 'jakarta'], ['Planet terdekat dari Matahari?', 'merkurius'],
 ['Hasil 12 x 8?', '96'], ['Bahasa pemrograman buat bikin bot ini?', 'javascript'],
 ['Sungai terpanjang di dunia?', 'nil'], ['Unsur kimia lambang O?', 'oksigen'],
 ['Gunung tertinggi di dunia?', 'everest'], ['Berapa sisi segitiga?', '3'],
 ['Hewan tercepat di darat?', 'cheetah'], ['Mata uang Jepang?', 'yen'],
 ['Siapa penemu lampu pijar?', 'edison'], ['Air mendidih di suhu berapa derajat Celcius?', '100'],
]
const sessions = new Map()
module.exports = {
    name: 'kuis', command: ['kuis','quiz'], category: 'game',
    description: 'Kuis pengetahuan umum, jawab langsung',
    auto: true, autoPriority: 10,
    async run(sock, m, body) {
        const s = sessions.get(m.chat)
        if (!s || m.key.fromMe) return
        if ((body || '').trim().toLowerCase().includes(s.answer)) {
            sessions.delete(m.chat)
            await m.reply(frame('KUIS', [`Benar ⚔ Jawabannya *${s.answer}*.`]))
        }
    },
    async execute(sock, m) {
        const [q, answer] = pick(QUIZ)
        sessions.set(m.chat, { answer })
        await m.reply(frame('KUIS', [q, '', 'Jawab langsung tanpa prefix.']))
    },
}
