const { pick } = require('../../lib/util')
const { frame } = require('../../lib/frame')
const WORDS = ['apel','laut','taman','nasi','ikan','kopi','ibu','ular','rumah','hujan','naga','api','awan','nanas','sapi','ular','roti','tikus','sungai','elang','gajah','harimau','ular','rusa','ayam','matahari','indonesia','angin','nangka','anggur','rambutan','nuri','ikan','kucing','gula','air','rumput','tomat','telur','roket','tanah','hutan','nusa','antena','asap','padi','indah','hias','sabar','rajin','niat','tulus','sukses','senang','gembira','aman','nyaman','nasi','impian','nyata','arif','fajar','rakyat','tani','ilmu','usaha','amal','lancar','rindu','unggas','sawah','harapan','nasihat','tujuan','nada','alun','nuri','insan','nabi','iman','nur','raja','agung','gagah','harum','manis','segar','rimbun','nanas','srikaya','anggrek','kembang','gading','gunung','gelombang','gurun','nelayan','nelayan']
const sessions = new Map()
module.exports = {
    name: 'sambungkata', command: ['sambungkata'], category: 'game',
    description: 'Sambung kata lawan Qin, jawab kata dari huruf terakhir',
    auto: true, autoPriority: 10,
    async run(sock, m, body) {
        const s = sessions.get(m.chat)
        if (!s || m.key.fromMe) return
        const word = (body || '').trim().toLowerCase()
        if (!/^[a-z]{3,}$/.test(word)) return
        if (word[0] !== s.last) return m.reply(`Harus mulai huruf *${s.last.toUpperCase()}*, bro.`)
        if (s.used.has(word)) return m.reply('Kata itu sudah dipakai.')
        s.used.add(word); s.score++
        const next = WORDS.find(w => w[0] === word[word.length - 1] && !s.used.has(w))
        if (!next) { sessions.delete(m.chat); return m.reply(frame('SAMBUNG KATA', [`Qin kehabisan kata ⚔ Kamu menang, skor ${s.score}.`])) }
        s.used.add(next); s.last = next[next.length - 1]
        await m.reply(`Qin: *${next}*
Giliranmu, huruf *${s.last.toUpperCase()}* (skor ${s.score})`)
    },
    async execute(sock, m) {
        const start = pick(WORDS)
        sessions.set(m.chat, { last: start[start.length - 1], used: new Set([start]), score: 0 })
        await m.reply(frame('SAMBUNG KATA', [`Qin mulai: *${start}*`, `Balas kata mulai huruf *${start[start.length-1].toUpperCase()}*, langsung tanpa prefix.`]))
    },
}
