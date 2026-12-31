const config = require('../../config')
const { fetchJson } = require('../../lib/util')
module.exports = {
    name: 'tiktokmp3', command: ['tiktokmp3','ttmp3'], category: 'downloader', description: 'Ambil audio dari video TikTok: !tiktokmp3 <link>',
    async execute(sock, m, args) {
        const url = args[0]
        if (!url || !url.includes('tiktok')) return m.reply('Contoh: ' + config.PREFIX + 'tiktokmp3 https://vt.tiktok.com/xxxx')
        try {
            const data = await fetchJson('https://www.tikwm.com/api/?url=' + encodeURIComponent(url))
            const music = data.data?.music
            if (!music) return m.reply('Audio tidak ketemu dari link itu.')
            await sock.sendMessage(m.chat, {
                audio: { url: music }, mimetype: 'audio/mpeg',
                fileName: (data.data.title || 'tiktok').slice(0, 40) + '.mp3',
            }, { quoted: m })
        } catch (e) { await m.reply('Gagal ambil audio TikTok: ' + e.message) }
    },
}
