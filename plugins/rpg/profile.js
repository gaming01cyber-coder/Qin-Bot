const {
    getUser,
    regenEnergy,
    formatMoney,
    isOwner
} = require('../../lib/db')

module.exports = {

    command: ['profile', 'profil'],

    category: 'rpg',

    execute: async (sock, m) => {

        const from =
            m.key.remoteJid

        // =========================
        // TARGET USER
        // =========================
        let target =
            m.key.participant ||
            m.key.remoteJid

        // tag user
        const mentioned =
            m.message?.extendedTextMessage
                ?.contextInfo
                ?.mentionedJid

        // reply user
        const quoted =
            m.message?.extendedTextMessage
                ?.contextInfo
                ?.participant

        if (mentioned && mentioned.length > 0) {

            target = mentioned[0]

        } else if (quoted) {

            target = quoted
        }

        // =========================
        // GET USER
        // =========================
        const user =
            getUser(target)

        regenEnergy(user)

        const xpButuh =
            user.level * 100

        const maxEnergy =
            100 + (
                (user.level - 1) * 10
            )

        const limitText =
            isOwner(target)
                ? '∞'
                : `${user.limit}/20`

        // =========================
        // GET PROFILE PHOTO
        // =========================
        let pp =
            'https://i.ibb.co/3Fh9V6p/avatar-contact.png'

        try {

            pp =
                await sock.profilePictureUrl(
                    target,
                    'image'
                )

        } catch {}

        // =========================
        // SEND PROFILE
        // =========================
        await sock.sendMessage(from, {

            image: {
                url: pp
            },

            caption:
`📊 *PROFILE USER*

👤 User:
@${target.split('@')[0]}

🏆 Tingkat:
${user.tingkat} [Lv.${user.level}]

💰 Uang:
Rp ${formatMoney(user.uang)}

⭐ XP:
${user.xp}/${xpButuh}

⚡ Energy:
${user.energy}/${maxEnergy}

🎫 Limit:
${limitText}`,

            mentions: [target]

        }, { quoted: m })
    }
}
