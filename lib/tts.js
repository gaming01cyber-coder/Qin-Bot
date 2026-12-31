// Suara Qin: Edge TTS id-ID-ArdiNeural (laki-laki), fallback Google.
// Voice note WhatsApp harus OGG/Opus, dikonversi pakai ffmpeg sistem.
const fs = require('fs')
const os = require('os')
const path = require('path')
const { execFile } = require('child_process')
const axios = require('axios')
const { edgeTextToSpeech } = require('./edgeTts')

async function googleTts(text) {
    const chunks = []
    let rest = String(text)
    while (rest.length) {
        chunks.push(rest.slice(0, 180))
        rest = rest.slice(180)
    }
    const parts = []
    for (const chunk of chunks) {
        const { data } = await axios.get('https://translate.google.com/translate_tts', {
            params: { ie: 'UTF-8', q: chunk, tl: 'id', client: 'tw-ob' },
            responseType: 'arraybuffer',
            headers: { 'User-Agent': 'Mozilla/5.0' },
            timeout: 20000,
        })
        parts.push(Buffer.from(data))
    }
    return Buffer.concat(parts)
}

/** Teks -> MP3 (suara laki-laki Ardi). */
async function textToSpeech(text) {
    try {
        return await edgeTextToSpeech(String(text).slice(0, 600))
    } catch (e) {
        console.log('[TTS] Edge gagal, fallback Google:', e.message)
        return googleTts(text)
    }
}

/** MP3 -> konten voice note siap kirim. */
async function toVoiceNote(mp3) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'qin-voice-'))
    const input = path.join(dir, 'in.mp3')
    const output = path.join(dir, 'out.ogg')
    try {
        fs.writeFileSync(input, mp3)
        await new Promise((resolve, reject) => {
            execFile('ffmpeg', ['-y', '-i', input, '-vn', '-c:a', 'libopus', '-b:a', '32k', output],
                err => (err ? reject(err) : resolve()))
        })
        return { audio: fs.readFileSync(output), mimetype: 'audio/ogg; codecs=opus', ptt: true }
    } catch (e) {
        console.log('[TTS] Konversi opus gagal, kirim MP3 biasa:', e.message)
        return { audio: mp3, mimetype: 'audio/mpeg', ptt: true }
    } finally {
        fs.rmSync(dir, { recursive: true, force: true })
    }
}

module.exports = { textToSpeech, toVoiceNote }
