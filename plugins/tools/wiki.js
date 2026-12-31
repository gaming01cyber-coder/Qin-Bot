const config = require('../../config')
const { frame } = require('../../lib/frame')
const { fetchJson } = require('../../lib/util')
module.exports = {
    name: 'wiki', command: ['wiki','wikipedia'], category: 'tools', description: 'Cari di Wikipedia Indonesia: !wiki Soekarno',
    async execute(sock, m, args) {
        const query = args.join(' ').trim()
        if (!query) return m.reply('Contoh: ' + config.PREFIX + 'wiki Soekarno')
        try {
            const data = await fetchJson('https://id.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(query.replace(/ /g, '_')))
            if (!data.extract) return m.reply('Tidak ketemu di Wikipedia.')
            await m.reply(frame('WIKIPEDIA', [`*${data.title}*`, '', data.extract.slice(0, 900)]))
        } catch (e) { await m.reply('Tidak ketemu di Wikipedia.') }
    },
}
