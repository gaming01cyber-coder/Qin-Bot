const config = require('../../config')
const { randInt } = require('../../lib/util')
const { frame } = require('../../lib/frame')
const sessions = new Map()
module.exports = {
    name: 'tarung', command: ['tarung','battle'], category: 'game',
    description: 'Tarung turn-based lawan Qin: !tarung lalu !tarung serang / sembuh',
    async execute(sock, m, args) {
        let s = sessions.get(m.chat)
        const act = (args[0] || '').toLowerCase()
        if (!s || !act) {
            s = { player: 100, qin: 100 }
            sessions.set(m.chat, s)
            return m.reply(frame('TARUNG', ['Kamu 100 HP vs Qin 100 HP ⚔', `${config.PREFIX}tarung serang — menyerang`, `${config.PREFIX}tarung sembuh — +20 HP (Qin tetap menyerang)`]))
        }
        let log = []
        if (act === 'sembuh') { s.player = Math.min(100, s.player + 20); log.push('Kamu sembuh +20 HP.') }
        else if (act === 'serang') {
            const dmg = randInt(8, 24); const crit = Math.random() < 0.15
            s.qin -= crit ? dmg * 2 : dmg
            log.push(`Kamu menyerang ${crit ? 'CRITICAL ' : ''}-${crit ? dmg * 2 : dmg} HP.`)
        } else return m.reply('Pilih: ' + config.PREFIX + 'tarung serang / sembuh')
        if (s.qin <= 0) { sessions.delete(m.chat); return m.reply(frame('TARUNG', [...log, '', 'Qin tumbang. Kamu menang ⚔'])) }
        const dmg = randInt(7, 22); s.player -= dmg
        log.push(`Qin membalas -${dmg} HP.`)
        if (s.player <= 0) { sessions.delete(m.chat); return m.reply(frame('TARUNG', [...log, '', 'Kamu tumbang. Qin menang ⚔'])) }
        await m.reply(frame('TARUNG', [...log, '', `Kamu: ${s.player} HP · Qin: ${s.qin} HP`]))
    },
}
