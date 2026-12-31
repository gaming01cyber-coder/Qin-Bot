const axios = require('axios');

module.exports = {
    command: ['tt', 'tiktok', 'ig', 'instagram', 'yt', 'youtube'],
    category: 'downloader',
    description: 'Download video dari TikTok, Instagram, YouTube',

    async execute(sock, msg) {
        const from = msg.key.remoteJid;
        const text = msg.message?.conversation || msg.message?.extendedTextMessage?.text || '';
        const args = text.trim().split(' ');
        const command = args[0].slice(1).toLowerCase();
        const url = args[1];

        if (!url ||!url.startsWith('http')) {
            return sock.sendMessage(from, {
                text: `✿ *SOSMED DOWNLOADER* ✿\n\n` +
                      `Contoh:\n` +
                      `!tt https://tiktok.com/@user/video/123\n` +
                      `!ig https://instagram.com/reel/abc\n` +
                      `!yt https://youtube.com/watch?v=abc`
            }, { quoted: msg });
        }

        await sock.sendMessage(from, { text: '⏳ Sedang proses, tunggu 10-30 detik...' }, { quoted: msg });

        try {
            let result;

            if (command.includes('tt') || command.includes('tiktok')) {
                result = await downloadTikTok(url);
            } else if (command.includes('ig') || command.includes('instagram')) {
                result = await downloadInstagram(url);
            } else if (command.includes('yt') || command.includes('youtube')) {
                result = await downloadYouTube(url);
            }

            if (!result ||!result.url) {
                return sock.sendMessage(from, { text: '❌ Gagal ambil video. Coba link lain atau cek apakah akun private.' }, { quoted: msg });
            }

            await sock.sendMessage(from, {
                video: { url: result.url },
                caption: `✿ *Sukses*\nJudul: ${result.title || 'No Title'}\n\nKirim lagi kalau gagal`
            }, { quoted: msg });

        } catch (e) {
            console.log('Downloader Error:', e.response?.data || e.message);
            await sock.sendMessage(from, { text: `❌ Error: ${e.message}\n\nCoba lagi 1 menit lagi.` }, { quoted: msg });
        }
    }
};

async function downloadTikTok(url) {
    try {
        // API 1
        const res1 = await axios.get(`https://api.siputzx.my.id/api/dl/tiktok?url=${encodeURIComponent(url)}`, { timeout: 30000 });
        if (res1.data?.video || res1.data?.data?.video) {
            return { url: res1.data.video || res1.data.video, title: res1.data.title || res1.data?.title };
        }
    } catch (e) {}

    try {
        // API 2 fallback
        const res2 = await axios.get(`https://api.tikmate.app/api/lookup?url=${encodeURIComponent(url)}`, { timeout: 30000 });
        if (res2.data?.data?.wm_video_url) {
            return { url: res2.data.wm_video_url, title: res2.data.title };
        }
    } catch (e) {}

    throw new Error('Semua API TikTok gagal');
}

async function downloadInstagram(url) {
    const res = await axios.get(`https://api.siputzx.my.id/api/dl/instagram?url=${encodeURIComponent(url)}`, { timeout: 30000 });
    if (res.data?.[0]?.url) {
        return { url: res.data[0].url, title: 'Instagram Video' };
    }
    throw new Error('Gagal ambil data Instagram');
}

async function downloadYouTube(url) {
    const res = await axios.get(`https://api.siputzx.my.id/api/dl/youtube?url=${encodeURIComponent(url)}`, { timeout: 30000 });
    if (res.data?.mp4 || res.data?.data?.mp4) {
        return { url: res.data.mp4 || res.data.mp4, title: res.data.title || res.data?.title };
    }
    throw new Error('Gagal ambil data YouTube');
}
