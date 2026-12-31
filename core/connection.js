// Koneksi Baileys 7.2.4 + pairing code.
const path = require('path')
const pino = require('pino')
const {
    makeWASocket,
    useMultiFileAuthState,
    DisconnectReason,
    fetchLatestBaileysVersion,
} = require('@whiskeysockets/baileys')
const config = require('../config')
const { decorateSend } = require('../lib/message')
const { handleParticipants } = require('../lib/groups')

let pairingRequested = false
let lastPairTime = 0
let conflictCount = 0
let lastConflictTime = 0

async function startBot(onMessage) {
    const { state, saveCreds } = await useMultiFileAuthState(
        path.join(__dirname, '..', config.SESSION_FOLDER || 'session')
    )
    const { version } = await fetchLatestBaileysVersion().catch(() => ({}))

    const sock = makeWASocket({
        version,
        auth: state,
        logger: pino({ level: 'silent' }),
        printQRInTerminal: false,
        browser: ['Qin-Bot', 'Chrome', '2.0.0'],
        markOnlineOnConnect: false,
    })
    decorateSend(sock)

    sock.ev.on('creds.update', saveCreds)

    sock.ev.on('connection.update', async update => {
        const { connection, lastDisconnect } = update

        if (connection === 'connecting' && !sock.authState.creds.registered && !pairingRequested) {
            const now = Date.now()
            if (now - lastPairTime < 30000) return
            pairingRequested = true
            lastPairTime = now

            await new Promise(r => setTimeout(r, config.PAIRING_DELAY || 4000))
            try {
                let code = await sock.requestPairingCode(String(config.PHONE_NUMBER).replace(/\D/g, ''))
                code = code?.match(/.{1,4}/g)?.join('-') || code
                console.log('\x1b[32m╔═══════════════════════╗\x1b[0m')
                console.log('\x1b[32m║  PAIRING CODE: ' + code.padEnd(8) + '║\x1b[0m')
                console.log('\x1b[32m╚═══════════════════════╝\x1b[0m')
            } catch (err) {
                pairingRequested = false
                console.log('[PAIRING] Gagal:', err.message)
            }
        }

        if (connection === 'open') {
            pairingRequested = false
            conflictCount = 0
            console.log('\x1b[32m[BOT] Berhasil terhubung!\x1b[0m')
        }

        if (connection === 'close') {
            const statusCode = lastDisconnect?.error?.output?.statusCode
            console.log('[BOT] Koneksi terputus:', statusCode)
            pairingRequested = false

            if (statusCode === 405 || statusCode === DisconnectReason.loggedOut) {
                console.log('[BOT] Stop. Hapus session & restart manual')
                process.exit(1)
            } else if (statusCode === 440) {
                const now = Date.now()
                if (now - lastConflictTime > 60000) conflictCount = 0
                lastConflictTime = now
                conflictCount++
                if (conflictCount >= 3) {
                    console.log('\x1b[31m[BOT] Konflik sesi (440) berulang, bot dihentikan.\x1b[0m')
                    console.log('[BOT] Cek sesi/device lain yang login akun sama, lalu jalankan ulang manual.')
                    process.exit(1)
                }
                setTimeout(() => startBot(onMessage), config.RECONNECT_DELAY || 5000)
            } else {
                setTimeout(() => startBot(onMessage), config.RECONNECT_DELAY || 5000)
            }
        }
    })

    sock.ev.on('messages.upsert', update => onMessage(sock, update))
    sock.ev.on('group-participants.update', update => handleParticipants(sock, update).catch(() => {}))
    return sock
}

module.exports = startBot
