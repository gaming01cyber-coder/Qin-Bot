const axios = require('axios')

async function handler(sock, msg) {
    const { data } = await axios.get('https://meme-api.com/gimme')
    await sock.sendMessage(msg.key.remoteJid, { 
        image: { url: data.url }, 
        caption: data.title 
    }, { quoted: msg })
}

module.exports = { name: "meme", command: ["meme"],
    category: 'fun', run: handler, execute: handler }

