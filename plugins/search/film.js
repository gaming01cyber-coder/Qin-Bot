const axios = require('axios')

const config = require('../../config')
const TMDB_KEY = config.TMDB_API_KEY
const GENRES = {
    'action': 28, 'adventure': 12, 'animation': 16, 'comedy': 35, 'crime': 80,
    'documentary': 99, 'drama': 18, 'family': 10751, 'fantasy': 14, 'history': 36,
    'horror': 27, 'music': 10402, 'mystery': 9648, 'romance': 10749,
    'scifi': 878, 'thriller': 53, 'war': 10752, 'western': 37
}

async function handler(sock, msg, args) {
    const from = msg.key.remoteJid
    const query = args.join(' ').toLowerCase()

    if (!query) {
        return sock.sendMessage(from, {
            text: 'Contoh:!film action\n!film horror\n!film comedy\nGenre: action, comedy, horror, drama, romance, scifi, thriller, dll'
        }, { quoted: msg })
    }

    try {
        let url
        let genreId = GENRES[query]

        if (genreId) {
            // Search by genre/category
            url = `https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_KEY}&with_genres=${genreId}&sort_by=popularity.desc&page=1`
        } else {
            // Search by keyword/title
            url = `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_KEY}&query=${encodeURIComponent(query)}&page=1`
        }

        const { data } = await axios.get(url)

        if (!data.results || data.results.length === 0) {
            return sock.sendMessage(from, { text: 'Film gak ketemu.' }, { quoted: msg })
        }

        let text = `🎬 Hasil untuk *${query.toUpperCase()}*\n\n`

        data.results.slice(0, 5).forEach((film, i) => {
            text += `*${i+1}. ${film.title}*\n`
            text += ` 📅 Rilis: ${film.release_date || 'N/A'}\n`
            text += ` ⭐ Rating: ${film.vote_average}/10\n`
            text += ` 👥 Vote: ${film.vote_count}\n`
            text += ` 📖 ${film.overview.slice(0, 100)}...\n\n`
        })

        text += `_Data dari TMDB_`

        await sock.sendMessage(from, { text }, { quoted: msg })

    } catch (e) {
        console.log(e)
        sock.sendMessage(from, { text: 'Error ambil data film.' }, { quoted: msg })
    }
}

module.exports = {
    name: "film",
    command: ["film", "movie", "cari"],
    category: 'search',
    desc: "Cari film by genre atau judul",
    run: handler,
    execute: handler
}
