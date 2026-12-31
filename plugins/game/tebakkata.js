const { pick } = require('../../lib/util')
const { frame } = require('../../lib/frame')
const WORDS = ['komputer','sekolah','jaringan','internet','keyboard','monitor','program','database','server','router','whatsapp','indonesia','semangat','keluarga','sahabat','petualang','kemenangan','perpustakaan']
const sessions = new Map()
const scramble = w => w.split('').sort(() => Math.random() - 0.5).join('')
module.exports = {
    name: 'tebakkata', command: ['tebakkata'], category: 'game',
    description: 'Susun huruf acak jadi kata, jawab langsung',
    auto: true, autoPriority: 10,
    async run(sock, m, body) {
        const s = sessions.get(m.chat)
        if (!s || m.key.fromMe) return
        if ((body || '').trim().toLowerCase() === s.word) {
            sessions.delete(m.chat)
            await m.reply(frame('TEBAK KATA', [`Benar ⚔ Katanya *${s.word}*.`]))
        }
    },
    async execute(sock, m) {
        const word = pick(WORDS)
        sessions.set(m.chat, { word })
        await m.reply(frame('TEBAK KATA', [`Susun huruf ini: *${scramble(word).toUpperCase()}*`, 'Jawab langsung tanpa prefix.']))
    },
}
