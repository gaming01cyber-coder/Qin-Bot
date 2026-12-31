const axios = require('axios');
const cheerio = require('cheerio');

module.exports = {
    name: "feeldream",
    command: ["feeldream", "fdream", "kreasi"],
    category: 'ai',
    description: "Ambil link play random dari feeldream.id",
    
    async execute(sock, msg, args) {
        const remoteJid = msg.key.remoteJid;
        
        try {
            await sock.sendMessage(remoteJid, { text: "Ngambil kreasi random..." }, { quoted: msg });
            
            // 1. Ambil daftar post dari homepage mobile
            const { data: home } = await axios.get('https://www.feeldream.id/?m=1', {
                timeout: 15000,
                headers: { "User-Agent": "Mozilla/5.0 (Linux; Android 10)" }
            });
            
            const $home = cheerio.load(home);
            let posts = [];
            
            $home('.post h3 a, article a').each((i, el) => {
                const link = $home(el).attr('href');
                if (link && link.includes('feeldream.id/') && !link.includes('/search/')) {
                    posts.push(link);
                }
            });
            
            if (posts.length === 0) throw new Error('Gak nemu post');
            
            // 2. Pilih 1 random, buka halaman post nya
            const randomPost = posts[Math.floor(Math.random() * posts.length)];
            const { data: postPage } = await axios.get(randomPost, {
                timeout: 15000,
                headers: { "User-Agent": "Mozilla/5.0 (Linux; Android 10)" }
            });
            
            const $post = cheerio.load(postPage);
            
            // 3. Cari link play di dalam post
            let playLink = '';
            let title = $post('h1.post-title, h1.entry-title').text().trim() || 'Kreasi Feeldream';
            
            // Cari link yang ngarah ke htmlku.com atau feeldreamplay
            $post('a').each((i, el) => {
                const href = $post(el).attr('href');
                if (href && (href.includes('htmlku.com') || href.includes('feeldreamplay'))) {
                    playLink = href;
                    return false; // break loop
                }
            });
            
            // Kalau gak ketemu, coba cari di iframe src
            if (!playLink) {
                $post('iframe').each((i, el) => {
                    const src = $post(el).attr('src');
                    if (src && (src.includes('htmlku.com') || src.includes('feeldreamplay'))) {
                        playLink = src;
                        return false;
                    }
                });
            }
            
            if (!playLink) {
                // Fallback: kirim link artikel aja
                playLink = randomPost;
                title += ' - Buka manual';
            }
            
            await sock.sendMessage(remoteJid, { 
                text: `*${title}*\n\n${playLink}\n\n_Langsung buka, gak perlu klik baca dulu_`
            }, { quoted: msg });
            
        } catch (e) {
            console.log('Feeldream error:', e.message);
            await sock.sendMessage(remoteJid, { 
                text: "Error: " + e.message 
            }, { quoted: msg });
        }
    }
};
