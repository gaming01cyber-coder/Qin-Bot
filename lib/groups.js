// Pengaturan per grup (welcome, antilink, antitoxic, mute, rules, absen)
// disimpan di db/groups.json.
const fs = require('fs')
const path = require('path')
const { frame } = require('./frame')
const { num, mention } = require('./util')

const FILE = path.join(__dirname, '../db/groups.json')
let data = {}
try { data = JSON.parse(fs.readFileSync(FILE, 'utf8')) } catch { data = {} }

const DEFAULTS = {
    welcome: false, goodbye: false, antilink: false, antitoxic: false,
    mute: false, rules: '', absen: null,
}

function getGroup(jid) {
    if (!data[jid]) data[jid] = { ...DEFAULTS }
    return { ...DEFAULTS, ...data[jid] }
}
function setGroup(jid, patch) {
    data[jid] = { ...getGroup(jid), ...patch }
    fs.mkdirSync(path.dirname(FILE), { recursive: true })
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2))
    return data[jid]
}

const TOXIC = ['anjing', 'bangsat', 'kontol', 'memek', 'ngentot', 'bajingan', 'tolol', 'goblok', 'asu', 'jancok']
const LINK = /(chat\.whatsapp\.com|wa\.me\/|https?:\/\/|www\.)/i

/**
 * Penjaga grup, dipanggil handler untuk setiap pesan grup.
 * Mengembalikan true kalau pesan diblokir (dihapus) dan command tidak boleh jalan.
 */
async function guard(sock, m, body) {
    const jid = m.chat
    if (!jid?.endsWith('@g.us') || m.key.fromMe || m.isOwner) return false
    const cfg = getGroup(jid)
    if (!cfg.mute && !cfg.antilink && !cfg.antitoxic) return false

    let admins = []
    try {
        const meta = await sock.groupMetadata(jid)
        admins = meta.participants.filter(p => p.admin).map(p => num(p.id))
    } catch { return false }
    if (admins.includes(num(m.sender))) return false

    const text = String(body || '')
    const hit = (cfg.mute && 'Grup lagi dimute admin')
        || (cfg.antilink && LINK.test(text) && 'Link tidak diizinkan di grup ini')
        || (cfg.antitoxic && TOXIC.some(w => new RegExp(`\\b${w}\\b`, 'i').test(text)) && 'Jaga bahasa di grup ini')
    if (!hit) return false

    await sock.sendMessage(jid, { delete: m.key }).catch(() => {})
    await sock.sendMessage(jid, {
        text: frame('PENJAGA GRUP', [`${mention(m.sender)} ${hit}.`]),
        mentions: [m.sender],
    }).catch(() => {})
    return true
}

/** Welcome/goodbye saat anggota masuk/keluar. */
async function handleParticipants(sock, { id, participants, action }) {
    const cfg = getGroup(id)
    if (action === 'add' && !cfg.welcome) return
    if ((action === 'remove' || action === 'leave') && !cfg.goodbye) return
    if (!['add', 'remove', 'leave'].includes(action)) return

    let subject = 'grup ini'
    try { subject = (await sock.groupMetadata(id)).subject || subject } catch {}
    for (const p of participants) {
        const jid = typeof p === 'string' ? p : p.id
        const lines = action === 'add'
            ? [`Selamat datang ${mention(jid)} di *${subject}*`, 'Kenalan dulu, baca rules grup ya.']
            : [`${mention(jid)} keluar dari *${subject}*`, 'Sampai jumpa lagi.']
        if (action === 'add' && cfg.rules) lines.push('', '*Rules:*', cfg.rules)
        await sock.sendMessage(id, {
            text: frame(action === 'add' ? 'WELCOME' : 'GOODBYE', lines),
            mentions: [jid],
        }).catch(() => {})
    }
}

module.exports = { getGroup, setGroup, guard, handleParticipants }
