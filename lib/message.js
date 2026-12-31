// Dekorasi pesan keluar, dipasang SEKALI per koneksi (dulu handler
// membungkus ulang sock.sendMessage di setiap pesan masuk).
// - teks bot otomatis memakai bingkai lib/frame.js
// - bubble balasan tampil sebagai reply status
// - pesan ke channel otomatis jadi forwarded newsletter
const fs = require('fs')
const path = require('path')
const config = require('../config')
const { ensureFrame } = require('./frame')

const digits = v => String(v || '').replace(/\D/g, '')

/** Quoted palsu: balasan terlihat membalas status bot. */
function statusQuoted(msg) {
    const botJid = `${digits(config.PHONE_NUMBER)}@s.whatsapp.net`
    return {
        key: {
            remoteJid: 'status@broadcast',
            fromMe: false,
            id: msg?.key?.id || Math.random().toString(16).slice(2).toUpperCase(),
            participant: botJid,
        },
        message: { conversation: config.BOT_CALL_NAME || config.BOT_NAME || 'Qin-Bot' },
    }
}

function decorateSend(sock) {
    if (sock.__qinDecorated) return sock
    const originalSend = sock.sendMessage.bind(sock)

    sock.sendMessage = async (jid, content = {}, options = {}) => {
        const isSpecial = content.react || content.delete || content.edit

        if (content.noFrame) {
            content = { ...content }
            delete content.noFrame
        } else if (config.AUTO_FRAME !== false && typeof content.text === 'string' && !isSpecial) {
            content = { ...content, text: ensureFrame(content.text, config.BOT_CALL_NAME || config.BOT_NAME || 'QIN-BOT') }
        }

        if (options.noStatusReply) {
            options = { ...options }
            delete options.noStatusReply
        } else if (config.STATUS_REPLY !== false && options.quoted && !isSpecial) {
            options = { ...options, quoted: statusQuoted(options.quoted) }
        }

        if ((config.CHANNEL_JIDS || []).includes(jid) && !isSpecial) {
            content = {
                ...content,
                contextInfo: {
                    ...(content.contextInfo || {}),
                    forwardingScore: 999,
                    isForwarded: true,
                    newsletterInfo: {
                        newsletterJid: jid,
                        serverMessageId: Math.floor(Math.random() * 100000),
                        newsletterName: config.BOT_CALL_NAME || config.BOT_NAME || 'Qin-Bot',
                        contentType: 1,
                        timestamp: Math.floor(Date.now() / 1000),
                    },
                },
            }
        }

        return originalSend(jid, content, options)
    }

    sock.__qinDecorated = true
    return sock
}

/**
 * Thumbnail menu sebagai location message:
 * gambar thumb.jpg jadi jpegThumbnail lokasi, nama bot jadi nama tempat.
 */
async function sendLocationThumbnail(sock, jid, quoted) {
    const thumbPath = path.join(__dirname, '../media/thumb.jpg')
    const loc = config.MENU_LOCATION || {}
    const content = {
        location: {
            degreesLatitude: loc.latitude ?? 0,
            degreesLongitude: loc.longitude ?? 0,
            name: loc.name || config.BOT_CALL_NAME || config.BOT_NAME || 'Qin-Bot',
            address: loc.address || 'Menu bot',
            ...(fs.existsSync(thumbPath) ? { jpegThumbnail: fs.readFileSync(thumbPath) } : {}),
        },
    }
    return sock.sendMessage(jid, content, quoted ? { quoted } : {})
}

module.exports = { decorateSend, statusQuoted, sendLocationThumbnail }
