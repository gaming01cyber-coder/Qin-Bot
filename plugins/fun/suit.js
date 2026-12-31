const config = require('../../config')
const { pick } = require('../../lib/util')
const { frame } = require('../../lib/frame')
const WIN = { batu: 'gunting', gunting: 'kertas', kertas: 'batu' }
const ICON = { batu: '✊', gunting: '✌️', kertas: '✋' }
module.exports = {
    name: 'suit', command: ['suit'], category: 'fun', description: 'Suit batu gunting kertas lawan Qin',
    async execute(sock, m, args) {
        const user = (args[0] || '').toLowerCase()
        if (!WIN[user]) return m.reply('Contoh: ' + config.PREFIX + 'suit batu')
        const bot = pick(Object.keys(WIN))
        const hasil = user === bot ? 'Seri.' : WIN[user] === bot ? 'Kamu menang ⚔' : 'Qin menang ⚔'
        await m.reply(frame('SUIT', [`Kamu: ${ICON[user]} ${user}`, `Qin: ${ICON[bot]} ${bot}`, '', hasil]))
    },
}
