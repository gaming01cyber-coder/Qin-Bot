const config = require('../../config')
const { frame } = require('../../lib/frame')
const { fetchJson } = require('../../lib/util')
module.exports = {
    name: 'resep', command: ['resep','recipe'], category: 'search', description: 'Cari resep masakan (Inggris): !resep chicken',
    async execute(sock, m, args) {
        const query = args.join(' ').trim()
        try {
            const data = query
                ? await fetchJson('https://www.themealdb.com/api/json/v1/1/search.php?s=' + encodeURIComponent(query))
                : await fetchJson('https://www.themealdb.com/api/json/v1/1/random.php')
            const meal = data.meals?.[0]
            if (!meal) return m.reply('Resep tidak ketemu. Coba kata Inggris, contoh: ' + config.PREFIX + 'resep chicken')
            const bahan = []
            for (let i = 1; i <= 20; i++) {
                if (meal['strIngredient' + i]) bahan.push(`${meal['strIngredient' + i]} ${meal['strMeasure' + i] || ''}`.trim())
            }
            await sock.sendMessage(m.chat, {
                image: { url: meal.strMealThumb },
                caption: frame('RESEP', [`*${meal.strMeal}* (${meal.strArea})`, '', '*Bahan:*', ...bahan.slice(0, 15), '', meal.strInstructions.slice(0, 1200)]),
            }, { quoted: m })
        } catch (e) { await m.reply('Gagal cari resep: ' + e.message) }
    },
}
