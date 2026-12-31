module.exports = {

    name: "getjid",

    command: [
        "getjid",
        "jid",
        "cekjid"
    ],

    category: 'owner',

    async execute(sock, m, args) {

        try {

            const currentJid =
                m.key.remoteJid

            const originalJid =
                m.originalRemoteJid ||
                currentJid

            const sender =
                m.key.participant ||
                originalJid

            const info =
`📌 *JID INFORMATION*

🗂️ CurrentJid:
${currentJid}

📢 OriginalJid:
${originalJid}

👤 Sender:
${sender}

📍 Is Group:
${originalJid.endsWith('@g.us')}

📢 Is Channel:
${originalJid.endsWith('@newsletter')}

💬 Pushname:
${m.pushName || '-'}`

            await sock.sendMessage(
                currentJid,
                {
                    text: info
                },
                {
                    quoted: m
                }
            )

            console.log(info)

        } catch (e) {

            console.log(e)

            await sock.sendMessage(
                m.key.remoteJid,
                {
                    text:
`Error:

${e.message}`
                },
                {
                    quoted: m
                }
            )
        }
    }
}
