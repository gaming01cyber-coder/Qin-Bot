// Fitur utama: AI Talk seperti Orion. Kontrol khusus owner.
const config = require('../../config')
const aitalk = require('../../lib/aitalk')
const { aiReady } = require('../../lib/ai')
const { frame } = require('../../lib/frame')

module.exports = {
    name: 'aitalk',
    command: ['aitalk', 'qin'],
    category: 'ai',
    description: 'Qin ikut nimbrung obrolan grup (khusus owner: on/off/mode/chance/cd/max/status)',
    auto: true,
    autoPriority: 30,
    async run(sock, m, body) {
        if (body && !body.startsWith(config.PREFIX)) await aitalk.observe(sock, m, body)
    },
    async execute(sock, m, args) {
        const jid = m.chat
        if (!m.isOwner) return m.reply('AI Talk cuma bisa diatur owner.')
        if (!jid.endsWith('@g.us')) return m.reply('AI Talk cuma buat grup. Jalankan perintah ini di grupnya.')
        const sub = (args[0] || 'status').toLowerCase()
        const val = args[1]
        const p = config.PREFIX
        if (sub === 'on') {
            if (!aiReady()) return m.reply('AI belum siap. Isi GEMINI_API_KEY di config.js dulu.')
            const c = aitalk.setCfg(jid, { on: true })
            return m.reply(frame('AI TALK', [
                'Qin mulai nimbrung di grup ini ⚔',
                `Mode: ${c.mode} · Peluang: ${c.chance}%`,
                `Jeda: ${c.cooldown} detik · Maks: ${c.daily}/hari`,
                `Panggil namanya "Qin" biar pasti dibalas.`,
            ]))
        }
        if (sub === 'off') { aitalk.setCfg(jid, { on: false }); return m.reply('AI Talk dimatikan di grup ini.') }
        if (sub === 'mode') {
            if (!['teks', 'audio', 'mix'].includes(val)) return m.reply(`Contoh: ${p}aitalk mode mix (teks/audio/mix)`)
            aitalk.setCfg(jid, { mode: val })
            return m.reply(`Mode AI Talk: ${val}.`)
        }
        if (['chance', 'cd', 'max'].includes(sub)) {
            const n = Number(val)
            if (!Number.isFinite(n)) return m.reply(`Contoh: ${p}aitalk ${sub} ${sub === 'chance' ? 15 : sub === 'cd' ? 120 : 60}`)
            const patch = sub === 'chance' ? { chance: Math.min(100, Math.max(1, Math.round(n))) }
                : sub === 'cd' ? { cooldown: Math.min(3600, Math.max(15, Math.round(n))) }
                : { daily: Math.min(500, Math.max(1, Math.round(n))) }
            const c = aitalk.setCfg(jid, patch)
            return m.reply(`Tersimpan. Peluang ${c.chance}%, jeda ${c.cooldown} detik, maks ${c.daily}/hari, mode ${c.mode}.`)
        }
        const s = aitalk.status(jid)
        return m.reply(frame('AI TALK', [
            `Status: ${s.on ? 'menyala' : 'mati'}`,
            `Mode: ${s.mode} · Peluang: ${s.chance}%`,
            `Jeda: ${s.cooldown} detik · Hari ini: ${s.terpakai}/${s.daily}`,
            `AI: ${aiReady() ? 'siap' : 'key belum diisi'}`,
            '',
            `${p}aitalk on/off · mode teks|audio|mix`,
            `${p}aitalk chance 15 · cd 120 · max 60`,
        ]))
    },
}
