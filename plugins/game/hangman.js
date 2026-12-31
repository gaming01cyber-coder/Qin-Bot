const config = require('../../config')
const { pick } = require('../../lib/util')
const { frame } = require('../../lib/frame')
const WORDS = ['komputer','jaringan','semangat','petualang','kemenangan','indonesia','keluarga','sahabat','perpustakaan','matahari']
const sessions = new Map()
const view = s => s.word.split('').map(c => s.guessed.has(c) ? c.toUpperCase() : '_').join(' ')
module.exports = {
    name: 'hangman', command: ['hangman'], category: 'game',
    description: 'Tebak huruf kata rahasia, 6x salah kalah',
    async execute(sock, m, args) {
        let s = sessions.get(m.chat)
        const guess = (args[0] || '').toLowerCase()
        if (!s || !guess) {
            s = { word: pick(WORDS), guessed: new Set(), wrong: 0 }
            sessions.set(m.chat, s)
            return m.reply(frame('HANGMAN', [view(s), '', `Tebak huruf: ${config.PREFIX}hangman a`]))
        }
        if (!/^[a-z]$/.test(guess)) return m.reply('Satu huruf saja. Contoh: ' + config.PREFIX + 'hangman a')
        if (s.guessed.has(guess)) return m.reply('Huruf itu sudah ditebak.')
        s.guessed.add(guess)
        if (!s.word.includes(guess)) s.wrong++
        if (s.word.split('').every(c => s.guessed.has(c))) {
            sessions.delete(m.chat)
            return m.reply(frame('HANGMAN', [view(s), '', 'Menang ⚔']))
        }
        if (s.wrong >= 6) {
            sessions.delete(m.chat)
            return m.reply(frame('HANGMAN', [`Kalah. Katanya *${s.word}*.`]))
        }
        await m.reply(frame('HANGMAN', [view(s), '', `Salah: ${s.wrong}/6`]))
    },
}
