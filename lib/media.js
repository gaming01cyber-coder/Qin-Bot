// Helper media yang dulu hilang (cocok.js memanggil ../lib/media).
const axios = require('axios')

/** Buat gambar AI dari prompt, hasil Buffer siap kirim. */
async function createImage(prompt, ratio = 'square') {
    const size = ratio === 'vertical' ? 'width=768&height=960' : 'width=1024&height=1024'
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?${size}&nologo=true`
    const { data } = await axios.get(url, { responseType: 'arraybuffer', timeout: 60000 })
    return Buffer.from(data)
}

module.exports = { createImage }
