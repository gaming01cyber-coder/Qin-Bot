const { pick } = require('../../lib/util')
const { frame } = require('../../lib/frame')
const ITEMS = ['Kamu itu kayak WiFi, soalnya aku selalu nyari sinyalmu.', 'Kalau kamu jadi jam, aku mau jadi jarumnya, biar selalu muter di sekitarmu.', 'Kamu tahu bedanya kamu sama bintang? Bintang di langit, kamu di hatiku. Cie.', 'Aku bukan fotografer, tapi aku bisa membayangkan kita bersama.', 'Kamu kayak charger, tanpamu aku lowbat.', 'Kalau senyummu itu dosa, aku rela jadi pendosa paling bahagia.', 'Kamu itu kopi ya? Soalnya bikin aku melek terus mikirin kamu.', 'Jangan dekat-dekat api, nanti kamu meleleh. Soalnya kamu manis banget.']
module.exports = {
    name: 'gombal', command: ['gombal'], category: 'fun', description: 'Gombalan receh',
    async execute(sock, m) { await m.reply(frame('GOMBAL', [pick(ITEMS)])) },
}
