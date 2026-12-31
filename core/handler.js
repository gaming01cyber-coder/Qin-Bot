// Handler pesan masuk: auto plugin, command berprefix, dan
// balasan list/button (pilihan menu) diteruskan jadi command.
const config = require('../config')
const loader = require('./loader')
const { frame } = require('../lib/frame')

function extractBody(m) {
    const msg = m.message || {}

    // Pilihan dari list message menu
    const rowId = msg.listResponseMessage?.singleSelectReply?.selectedRowId
    if (rowId) return rowId.startsWith('menu:') ? `${config.PREFIX}menu ${rowId.slice(5)}` : rowId

    const buttonId = msg.buttonsResponseMessage?.selectedButtonId
        || msg.templateButtonReplyMessage?.selectedId
    if (buttonId) return buttonId

    const nativeFlow = msg.interactiveResponseMessage?.nativeFlowResponseMessage?.paramsJson
    if (nativeFlow) {
        try {
            const id = JSON.parse(nativeFlow)?.id
            if (id) return id
        } catch {}
    }

    return msg.conversation
        || msg.extendedTextMessage?.text
        || msg.imageMessage?.caption
        || msg.videoMessage?.caption
        || msg.documentMessage?.caption
        || ''
}

async function handleMessage(sock, { messages }) {
    const m = messages?.[0]
    if (!m?.message) return

    const jid = m.key.remoteJid
    if (jid === 'status@broadcast') return

    const sender = m.key.participant || jid || ''
    const altSender = m.key.participantAlt || m.key.remoteJidAlt || ''
    const num = v => String(v).split('@')[0].split(':')[0]
    const owners = (config.OWNER_NUMBER || []).map(n => String(n).replace(/\D/g, ''))

    m.chat = jid
    m.effectiveJid = jid
    m.originalRemoteJid = jid
    m.sender = sender
    m.isOwner = owners.includes(num(sender)) || owners.includes(num(altSender))
    m.isChannel = (config.CHANNEL_JIDS || []).includes(jid)
    m.reply = (text, options = {}) => sock.sendMessage(jid, { text }, { quoted: m, ...options })
    m.frame = frame

    try {
        const body = extractBody(m).trim()
        for (const plugin of loader.autoPlugins()) {
            try { await (plugin.run || plugin.execute)(sock, m, body) }
            catch (e) { console.log('[AUTO ERROR]', plugin.file, e.message) }
            if (m.blocked) return
        }

        if (!body.startsWith(config.PREFIX)) return

        const args = body.slice(config.PREFIX.length).trim().split(/ +/).filter(Boolean)
        const command = (args.shift() || '').toLowerCase()
        if (!command) return

        const plugin = loader.getPlugin(command)
        if (!plugin) {
            const detect = loader.getPlugin('detect')
            if (detect?.handleNotFound) {
                await detect.handleNotFound(sock, m, command, loader.commandNames())
            }
            return
        }

        await plugin.execute(sock, m, args)
    } catch (e) {
        console.log('[HANDLER ERROR]', e)
        await sock.sendMessage(jid, { text: `Error: ${e.message}` }, { quoted: m }).catch(() => {})
    }
}

module.exports = { handleMessage, extractBody }
