const config = require('../../config')
const { textToSpeech, toVoiceNote } = require('../../lib/tts')
const { inputText } = require('../../lib/util')
module.exports = {
    name: 'suara', command: ['suara','tts','vn'], category: 'ai',
    description: 'Teks jadi voice note suara laki-laki (Ardi)',
    async execute(sock, m, args) {
        const input = inputText(m, args)
        if (!input) return m.reply('Contoh: ' + config.PREFIX + 'suara halo, aku Qin')
        await sock.sendPresenceUpdate('recording', m.chat).catch(() => {})
        try {
            const audio = await textToSpeech(input.slice(0, 600))
            await sock.sendMessage(m.chat, await toVoiceNote(audio), { quoted: m })
        } catch (e) { await m.reply('Gagal bikin suara: ' + e.message) }
    },
}
