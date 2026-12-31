const fs = require('fs')
const path = require('path')
const { execFile } = require('child_process')
module.exports = {
    name: 'backup', command: ['backup'], category: 'owner', description: 'Backup database bot jadi file tar.gz (owner)',
    async execute(sock, m) {
        if (!m.isOwner) return m.reply('Khusus owner.')
        const out = path.join(__dirname, '../../tmp', `backup-${Date.now()}.tar.gz`)
        await new Promise((resolve, reject) => {
            execFile('tar', ['-czf', out, '-C', path.join(__dirname, '../..'), 'db'], err => err ? reject(err) : resolve())
        }).catch(e => { throw new Error('tar gagal: ' + e.message) })
        await sock.sendMessage(m.chat, {
            document: fs.readFileSync(out), mimetype: 'application/gzip',
            fileName: path.basename(out), caption: 'Backup database Qin-Bot',
        }, { quoted: m })
        fs.unlinkSync(out)
    },
}
