// Helper kecil bersama buat plugin-plugin baru.
const axios = require('axios')

const pick = arr => arr[Math.floor(Math.random() * arr.length)]
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min
const sleep = ms => new Promise(r => setTimeout(r, ms))
const num = jid => String(jid || '').split('@')[0].split(':')[0]
const mention = jid => `@${num(jid)}`
const isGroup = jid => String(jid || '').endsWith('@g.us')

async function fetchJson(url, options = {}) {
    const { data } = await axios.get(url, { timeout: 20000, ...options })
    return data
}

/** Teks dari argumen, atau dari pesan yang di-reply. */
function inputText(m, args) {
    const fromArgs = (args || []).join(' ').trim()
    if (fromArgs) return fromArgs
    const quoted = m.message?.extendedTextMessage?.contextInfo?.quotedMessage
    return (quoted?.conversation || quoted?.extendedTextMessage?.text || '').trim()
}

/** Target dari mention / reply / nomor yang ditulis. */
function targetJid(m, args) {
    const ctx = m.message?.extendedTextMessage?.contextInfo
    if (ctx?.mentionedJid?.length) return ctx.mentionedJid[0]
    if (ctx?.participant) return ctx.participant
    const digits = String(args?.[0] || '').replace(/\D/g, '')
    if (digits.length >= 9) return `${digits}@s.whatsapp.net`
    return null
}

async function groupAdmins(sock, jid) {
    const meta = await sock.groupMetadata(jid)
    const admins = meta.participants.filter(p => p.admin).map(p => p.id)
    return { meta, admins }
}

const isAdmin = (admins, jid) => admins.some(a => num(a) === num(jid))

module.exports = { pick, randInt, sleep, num, mention, isGroup, fetchJson, inputText, targetJid, groupAdmins, isAdmin }
