// Otak AI Qin. Utama Gemini (key sudah ada di config),
// cadangan OpenRouter kalau key-nya diisi.
const config = require('../config')

const PERSONA =
    'Kamu Qin, bot WhatsApp laki-laki. Gaya bicaramu tegas, santai, ' +
    'sedikit jahil, bahasa Indonesia sehari-hari. Jawab seperlunya, ' +
    'jangan bertele-tele, jangan mengaku manusia.'

const aiReady = () => Boolean(config.GEMINI_API_KEY || config.OPENROUTER_API_KEY)

async function askGemini(system, user, maxTokens = 800) {
    const model = config.AI_MODEL || 'gemini-2.5-flash'
    const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': config.GEMINI_API_KEY },
            body: JSON.stringify({
                systemInstruction: { parts: [{ text: system }] },
                contents: [{ role: 'user', parts: [{ text: user }] }],
                generationConfig: { maxOutputTokens: maxTokens, temperature: 0.85 },
            }),
            signal: AbortSignal.timeout(45000),
        }
    )
    const data = await res.json().catch(() => null)
    if (!res.ok) throw new Error(data?.error?.message || `Gemini membalas ${res.status}`)
    return (data?.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim()
}

async function askOpenRouter(system, user, maxTokens = 800) {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${config.OPENROUTER_API_KEY}`, 'Content-Type': 'application/json', 'X-Title': 'Qin-Bot' },
        body: JSON.stringify({
            model: config.OPENROUTER_MODEL || 'nvidia/nemotron-3.5-lightning:free',
            messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
            max_tokens: maxTokens,
            temperature: 0.85,
        }),
        signal: AbortSignal.timeout(45000),
    })
    const data = await res.json().catch(() => null)
    if (!res.ok || data?.error) {
        const e = new Error(data?.error?.message || `OpenRouter membalas ${res.status}`)
        e.status = Number(data?.error?.code) || res.status
        throw e
    }
    return String(data?.choices?.[0]?.message?.content || '').trim()
}

/** Tanya AI. system boleh kosong (pakai persona Qin). */
async function askAI(user, { system = PERSONA, maxTokens = 800 } = {}) {
    if (!aiReady()) throw new Error('AI belum dikonfigurasi. Isi GEMINI_API_KEY di config.js dulu.')
    if (config.GEMINI_API_KEY) {
        try { return await askGemini(system, user, maxTokens) }
        catch (e) { if (!config.OPENROUTER_API_KEY) throw e }
    }
    return askOpenRouter(system, user, maxTokens)
}

module.exports = { askAI, aiReady, PERSONA }
