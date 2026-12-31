const config = require('../../config')
const { getGroup, setGroup } = require('../../lib/groups')
const { frame } = require('../../lib/frame')
const { isGroup, mention, num } = require('../../lib/util')
module.exports = {
    name: 'absen', command: ['absen','listabsen'], category: 'group',
    description: 'Absensi grup: !absen mulai, anggota ketik "hadir", !absen selesai',
    auto: true, autoPriority: 10,
    async run(sock, m, body) {
        if (!isGroup(m.chat) || m.key.fromMe) return
        if (!/^hadir\b/i.test(body || '')) return
        const cfg = getGroup(m.chat)
        if (!cfg.absen) return
        if (cfg.absen.list.some(j => num(j) === num(m.sender))) return
        cfg.absen.list.push(m.sender)
        setGroup(m.chat, { absen: cfg.absen })
        await sock.sendMessage(m.chat, { text: `Dicatat, ${mention(m.sender)} hadir (${cfg.absen.list.length})`, mentions: [m.sender] }, { quoted: m })
    },
    async execute(sock, m, args) {
        if (!isGroup(m.chat)) return m.reply('Perintah ini cuma buat grup.')
        const sub = (args[0] || '').toLowerCase()
        const cfg = getGroup(m.chat)
        if (sub === 'mulai' || (!cfg.absen && !sub)) {
            setGroup(m.chat, { absen: { started: Date.now(), list: [] } })
            return m.reply(frame('ABSEN', ['Absensi dibuka ⚔', 'Ketik *hadir* buat absen.', `Tutup pakai ${config.PREFIX}absen selesai`]))
        }
        if (!cfg.absen) return m.reply('Belum ada absensi berjalan. Mulai pakai ' + config.PREFIX + 'absen')
        const lines = cfg.absen.list.length
            ? cfg.absen.list.map((j, i) => `${i + 1}. ${mention(j)}`)
            : ['Belum ada yang hadir.']
        if (sub === 'selesai') setGroup(m.chat, { absen: null })
        await sock.sendMessage(m.chat, {
            text: frame(sub === 'selesai' ? 'ABSEN SELESAI' : 'DAFTAR HADIR', lines, `${cfg.absen.list.length} orang`),
            mentions: cfg.absen.list,
        }, { quoted: m })
    },
}
