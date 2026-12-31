// Penjaga grup (mute/antilink/antitoxic), jalan sebelum plugin lain.
const { guard } = require('../../lib/groups')
module.exports = {
    name: 'groupguard', command: [], category: 'system', hidden: true,
    auto: true, autoPriority: 0,
    async run(sock, m, body) {
        if (await guard(sock, m, body)) m.blocked = true
    },
}
