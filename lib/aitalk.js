// ============================================================
//  AI TALK — fitur utama Qin, seperti Orion/Xparxie.
//  Qin ikut nimbrung obrolan grup: dipanggil namanya / di-reply /
//  di-tag pasti dibalas, pesan lain dibalas acak sesuai peluang.
//  Mode per grup: teks | audio (voice note Ardi) | mix.
//  Konteks 12 pesan terakhir hanya di memori, hilang saat restart.
// ============================================================
const fs = require('fs')
const path = require('path')
const ai = require('./ai')
const { textToSpeech, toVoiceNote } = require('./tts')
const { sleep, num } = require('./util')

const FILE = path.join(__dirname, '../db/aitalk.json')
const DEFAULTS = { on: false, chance: 12, cooldown: 90, daily: 60, mode: 'mix' }
const CONTEXT = 12

let store = {}
try { store = JSON.parse(fs.readFileSync(FILE, 'utf8')) } catch { store = {} }
const buffers = new Map()
const lastReply = new Map()
const usage = new Map()
let pausedUntil = 0

const getCfg = gid => ({ ...DEFAULTS, ...(store[gid] || {}) })
function setCfg(gid, patch) {
    store[gid] = { ...getCfg(gid), ...patch }
    fs.mkdirSync(path.dirname(FILE), { recursive: true })
    fs.writeFileSync(FILE, JSON.stringify(store, null, 2))
    return store[gid]
}
const today = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10)
const used = gid => (usage.get(gid)?.day === today() ? usage.get(gid).n : 0)
const status = gid => ({ ...getCfg(gid), terpakai: used(gid), jeda: Math.max(0, pausedUntil - Date.now()) })

const RULES =
    'Kamu Qin, bot WhatsApp laki-laki yang ikut nimbrung di obrolan grup seperti anggota biasa.\n' +
    'Aturan:\n' +
    '- Balas SATU atau DUA kalimat pendek, bahasa Indonesia santai, tegas tapi akrab. Boleh emoji secukupnya.\n' +
    '- Tanggapi isi pesan terakhir, boleh nyambung ke obrolan sebelumnya. Jangan mengulang pesan orang.\n' +
    '- Jangan menandai orang (@), jangan memberi tautan, jangan mengarang fakta.\n' +
    '- Kalau pesannya serius, sedih, soal kesehatan, politik, SARA, pertengkaran, atau tidak ada yang lucu/berguna untuk dibalas, jawab persis: SKIP\n' +
    '- Kalau ditanya, akui kamu bot AI.'

const clean = t => String(t || '')
    .replace(/^["“']|["”']$/g, '')
    .replace(/\*\*(.+?)\*\*/g, '*$1*')
    .replace(/@\d{6,}/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .trim().slice(0, 350)

function isCalled(sock, m, text) {
    if (/\bqin\b/i.test(text)) return true
    const ctx = m.message?.extendedTextMessage?.contextInfo
    const botIds = [sock.user?.id, sock.user?.lid].filter(Boolean).map(num)
    if (ctx?.participant && botIds.includes(num(ctx.participant))) return true
    if ((ctx?.mentionedJid || []).some(j => botIds.includes(num(j)))) return true
    return false
}

/** Dipanggil handler untuk setiap pesan grup non-command. */
async function observe(sock, m, body) {
    const gid = m.chat
    if (!gid?.endsWith('@g.us') || m.key.fromMe) return false
    const cfg = getCfg(gid)
    if (!cfg.on) return false

    const text = String(body || '').trim()
    if (text.length < 2 || text.length > 300) return false

    const buf = buffers.get(gid) || []
    buf.push({ name: (m.pushName || num(m.sender) || 'anggota').slice(0, 20), text })
    buffers.set(gid, buf.slice(-CONTEXT))

    if (!ai.aiReady() || Date.now() < pausedUntil) return false
    if (used(gid) >= cfg.daily) return false

    const called = isCalled(sock, m, text)
    const since = Date.now() - (lastReply.get(gid) || 0)
    if (since < (called ? 8000 : cfg.cooldown * 1000)) return false
    if (!called && Math.random() * 100 >= cfg.chance) return false
    lastReply.set(gid, Date.now())

    try {
        const transcript = buffers.get(gid).map(b => `${b.name}: ${b.text}`).join('\n')
        const raw = await ai.askAI(
            `Obrolan grup terbaru:\n${transcript}\n\nTulis balasanmu untuk pesan terakhir (atau SKIP).`,
            { system: RULES, maxTokens: 160 }
        )
        if (!raw || /^\s*SKIP\b/i.test(raw)) return false
        const reply = clean(raw)
        if (!reply) return false

        const mode = cfg.mode
        const useAudio = mode === 'audio' || (mode === 'mix' && Math.random() < 0.5)
        await sock.sendPresenceUpdate(useAudio ? 'recording' : 'composing', gid).catch(() => {})
        await sleep(Math.min(4500, 1000 + reply.length * 40))

        if (useAudio) {
            try {
                const audio = await textToSpeech(reply.replace(/\*/g, ''))
                await sock.sendMessage(gid, await toVoiceNote(audio), { quoted: m })
            } catch (e) {
                console.log('[AITALK] audio gagal, kirim teks:', e.message)
                await sock.sendMessage(gid, { text: reply, noFrame: true }, { quoted: m })
            }
        } else {
            // Nimbrung seperti anggota biasa: tanpa bingkai.
            await sock.sendMessage(gid, { text: reply, noFrame: true },
                called || Math.random() < 0.6 ? { quoted: m } : {})
        }
        await sock.sendPresenceUpdate('paused', gid).catch(() => {})

        usage.set(gid, { day: today(), n: used(gid) + 1 })
        const b = buffers.get(gid) || []
        b.push({ name: 'Qin', text: reply })
        buffers.set(gid, b.slice(-CONTEXT))
        return true
    } catch (e) {
        if ([402, 429].includes(e.status)) pausedUntil = Date.now() + 10 * 60_000
        console.log('[AITALK] gagal:', e.message)
        return false
    }
}

module.exports = { getCfg, setCfg, status, observe, DEFAULTS }
