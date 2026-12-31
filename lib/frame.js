// ============================================================
//  TEMPLATE BINGKAI QIN-BOT — satu-satunya tempat gaya bingkai.
//  Mau ganti gaya? Ubah di file ini saja, semua pesan bot ikut.
//  Qin itu cowo: gaya tegas pakai ⚔, bukan hati/bunga.
//  Ujung kanan lurus & sejajar (tanpa lengkungan), garis tetap ada.
// ============================================================

const FRAME = {
    width: 26,          // lebar garis atas & bawah (selalu sama)
    topLeft: '┌─⚔',
    topRight: '⚔',
    side: '│',
    bottomLeft: '└',
    fill: '─',
    bullet: '▸',
}

function visibleLength(s) {
    return [...String(s).replace(/\*/g, '')].length
}

/**
 * Bingkai utama.
 * frame('MENU', ['Halo Rey', 'Prefix: !'])
 * frame('MENU', 'teks\nbanyak baris')
 */
function frame(title, body, footer) {
    const lines = Array.isArray(body) ? body : String(body ?? '').split('\n')
    const head = `${FRAME.topLeft} *${title}* ${FRAME.topRight}`
    const width = Math.max(FRAME.width, visibleLength(head) + 2)
    const top = head + FRAME.fill.repeat(Math.max(0, width - visibleLength(head)))
    const bottom = FRAME.bottomLeft + FRAME.fill.repeat(width - 1)
    const isi = lines.map(line => (line === '' ? FRAME.side : `${FRAME.side} ${line}`))
    if (footer) isi.push(FRAME.side, `${FRAME.side} ${FRAME.bullet} ${footer}`)
    return [top, ...isi, bottom].join('\n')
}

/** Daftar berbingkai: frameList('FUN', ['!dare', '!truth']) */
function frameList(title, items, footer) {
    return frame(title, items.map(i => `${FRAME.bullet} ${i}`), footer)
}

const BORDER_LINE = /^[╔╚╭╰┌└╮╯┐┘❯❮═━─⬣✧➢┃│\s]+$/
const LEADING_BORDER = /^[╔╚╭╰┃│\s─━═➢❮❯✧⬣]+/
const TRAILING_BORDER = /[┃│⬣\s]+$/

/** Lepas bingkai gaya lama dari teks plugin, sisakan isinya. */
function unframe(text) {
    return String(text)
        .split('\n')
        .filter(line => !BORDER_LINE.test(line.trim()))
        .map(line => line.replace(LEADING_BORDER, '').replace(TRAILING_BORDER, ''))
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim()
}

/**
 * Pastikan teks memakai bingkai template ini.
 * Teks yang sudah berbingkai gaya lama dibongkar dulu lalu dibingkai ulang,
 * jadi tampilan semua plugin seragam tanpa mengubah isi pesannya.
 */
function ensureFrame(text, title = 'QIN-BOT') {
    const raw = String(text ?? '')
    if (!raw.trim()) return raw
    if (raw.startsWith(FRAME.topLeft)) return raw        // sudah template ini
    if (raw.trimStart().startsWith('```')) return raw    // blok kode / ASCII art
    return frame(title, unframe(raw))
}

module.exports = { FRAME, frame, frameList, unframe, ensureFrame }
