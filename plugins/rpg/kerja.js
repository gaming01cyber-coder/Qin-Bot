const fs = require('fs');
const path = require('path');
const {
    proto,
    generateWAMessageFromContent
} = require('@whiskeysockets/baileys');

const { getUser, regenEnergy, saveDB, formatMoney, timeLeft, useLimit, isOwner } = require('../../lib/db');

const jobs = {
    mulung: { name: 'Mulung', emoji: '🗑️', energy: 10, min: 500, max: 3000, xp: 5, cooldown: 60, failRate: 0.1 },
    mancing: { name: 'Mancing', emoji: '🎣', energy: 15, min: 1000, max: 8000, xp: 10, cooldown: 120, failRate: 0.15 },
    berburu: { name: 'Berburu', emoji: '🏹', energy: 25, min: 3000, max: 15000, xp: 20, cooldown: 300, failRate: 0.2 },
    maling: { name: 'Maling', emoji: '🥷', energy: 20, min: 5000, max: 25000, xp: 15, cooldown: 600, failRate: 0.4 },
    ngojek: { name: 'Ngojek', emoji: '🏍️', energy: 12, min: 2000, max: 7000, xp: 12, cooldown: 180, failRate: 0.05 },
    tambang: { name: 'Nambang', emoji: '⛏️', energy: 30, min: 4000, max: 18000, xp: 25, cooldown: 400, failRate: 0.18 },
    petani: { name: 'Bertani', emoji: '🌾', energy: 18, min: 1500, max: 6000, xp: 15, cooldown: 240, failRate: 0.08 },
    programmer: { name: 'Ngoding', emoji: '💻', energy: 20, min: 6000, max: 22000, xp: 30, cooldown: 500, failRate: 0.12 },
    kurir: { name: 'Jadi Kurir', emoji: '📦', energy: 14, min: 2500, max: 9000, xp: 14, cooldown: 200, failRate: 0.07 },
    streamer: { name: 'Streaming', emoji: '🎮', energy: 16, min: 3000, max: 12000, xp: 18, cooldown: 300, failRate: 0.15 }
};

const jobKeys = Object.keys(jobs);
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

module.exports = {
    command: ['kerja', 'kerja2', 'mulung', 'mancing', 'berburu', 'maling', 'ngojek', 'tambang', 'petani', 'programmer', 'kurir', 'streamer'],
    category: 'rpg',
    execute: async (sock, m) => {
        try {
            const body = m.message?.conversation || m.message?.extendedTextMessage?.text || '';
            const prefix = body.charAt(0);
            const command = body.slice(1).trim().split(/ +/)[0].toLowerCase();
            const from = m.key.remoteJid;

            const sender = m.key.participant || m.key.remoteJid;
            const user = getUser(sender);

            regenEnergy(user);

            // Level up
            const xpButuh = user.level * 100;
            if (user.xp >= xpButuh) {
                user.xp -= xpButuh;
                user.level++;
                user.tingkat = user.level >= 30? 'Konglomerat' : user.level >= 20? 'Pengusaha' : user.level >= 10? 'Kaya' : 'Pemula';
                user.energy = 100 + (user.level - 1) * 10;
                await sock.sendMessage(from, { text: `🎉 Level Up! Sekarang Lv.${user.level} - ${user.tingkat}` }, { quoted: m });
            }

            // Eksekusi kerja
            if (jobs[command]) {
                const job = jobs[command];
                const cd = user.cooldown?.[command] || 0;
                const now = Date.now();

                if (user.energy < job.energy) {
                    return sock.sendMessage(from, { text: `⚡ Energi gak cukup! Butuh ${job.energy}, punya ${user.energy}` }, { quoted: m });
                }

                if (!isOwner(sender)) {
                    if (!useLimit(sender)) {
                        return sock.sendMessage(from, {
                            text: `🎫 Limit habis! Ketik *!limit* buat cek sisa limit.\nReset tiap jam 24:00 WIB`
                        }, { quoted: m });
                    }
                }

                if (now < cd) {
                    return sock.sendMessage(from, { text: `⏳ Tunggu ${timeLeft(cd - now)} buat kerja lagi` }, { quoted: m });
                }

                user.energy -= job.energy;
                user.cooldown = user.cooldown || {};
                user.cooldown[command] = now + job.cooldown * 1000;

                // Animasi "lagi bekerja"
                await sock.sendMessage(from, { text: `${job.emoji} Sedang ${job.name}... tunggu bentar` }, { quoted: m });
                await delay(2000);

                const failed = Math.random() < job.failRate;
                let uang = 0;
                let msg;

                if (!failed) {
                    uang = Math.floor(Math.random() * (job.max - job.min + 1)) + job.min;
                    user.uang += uang;
                    user.xp += job.xp;
                    msg = `Berhasil ${job.name}! Dapet Rp ${formatMoney(uang)}`;
                } else {
                    if (command === 'maling') {
                        uang = -Math.floor(Math.random() * 5000);
                        user.uang += uang;
                    }
                    user.xp += 2;
                    msg = command === 'maling'? `Ketangkep! Denda Rp ${formatMoney(Math.abs(uang))}` : `Gagal ${job.name}, coba lagi!`;
                }

                saveDB();

                return sock.sendMessage(from, {
                    text: `${job.emoji} *${job.name}* ${failed? '❌' : '✅'}\n\n${msg}\n\n💰 Uang: Rp ${formatMoney(user.uang)}\n⚡ Energy: ${user.energy}\n⭐ XP: ${user.xp}`
                }, { quoted: m });
            }

            // Menu kerja jadi carousel
            if (command === 'kerja' || command === 'kerja2') {
                let media = null;
                try {
                    const imagePath = path.join(__dirname, '../../media/thumb.jpg');
                    if (fs.existsSync(imagePath)) {
                        const imageBuffer = fs.readFileSync(imagePath);
                        media = await sock.prepareWAMessageMedia(
                            { image: imageBuffer },
                            { upload: sock.waUploadToServer }
                        );
                    }
                } catch (e) {
                    console.log('Gagal load thumbnail:', e.message);
                }

                // 1 slide = 1 pekerjaan
                const cards = jobKeys.map((key) => {
                    const j = jobs[key];
                    const bodyText = `💰 Gaji: Rp ${formatMoney(j.min)} - ${formatMoney(j.max)}\n⚡ Energy: ${j.energy}\n⭐ XP: ${j.xp}\n⏳ Cooldown: ${j.cooldown}s\nKetik *${prefix}${key}* buat kerja`;

                    return {
                        header: {
                            title: `${j.emoji} ${j.name}`,
                            hasMediaAttachment:!!media,
                            imageMessage: media?.imageMessage
                        },
                        body: { text: bodyText },
                        nativeFlowMessage: { buttons: [] }
                    };
                });

                const message = generateWAMessageFromContent(
                    from,
                    proto.Message.fromObject({
                        viewOnceMessage: {
                            message: {
                                interactiveMessage: {
                                    body: { text: "💼 *DAFTAR PEKERJAAN*\nSwipe buat liat semua kerjaan" },
                                    footer: { text: "DAMNST-AI Bot" },
                                    header: { hasMediaAttachment: false },
                                    carouselMessage: { cards }
                                }
                            }
                        }
                    }),
                    {}
                );

                await sock.relayMessage(from, message.message, { messageId: message.key.id });
                return;
            }

        } catch (e) {
            console.log('[KERJA ERROR]:', e);
            await sock.sendMessage(m.key.remoteJid, { text: 'Error: ' + e.message }, { quoted: m });
        }
    }
}
