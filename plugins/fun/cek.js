const fs = require('fs');
const path = require('path');
const {
    proto,
    generateWAMessageFromContent
} = require('@whiskeysockets/baileys');

const traits = {
  fisik: [
    'ganteng','cantik','manis','cakep','jelek','burik','tinggi','sexy','bohay','bahenol','hitam','putih','pendek','langsing','gendut',
    'berot','kurus','mulus','berjerawat','berkumis','berjenggot','berkacamata','rambutpanjang','pink',
    'rambutpendek','botak','hidungmancung','bibirtebal','mataindah','kulitcerah','kulitgelap'
  ],
  sifat: [
    'baik','jahat','lucu','imut','gemes','kawai','cool','cuek','baperan','setia','pengkhianat',
    'ramah','sombong','rendahhati','dermawan','pelit','pemarah','penyabar','pemalu','pemberani',
    'jujur','bohong','rajin','malas','kreatif','kaku','peka','bebal','dewasa','kekanakkanakan'
  ],
  sikap: [
    'cerewet','pendiam','sokasik','soktau','sokganteng','sokcantik','alay','norak','lebay',
    'santuy','sopan','kasar','peduli','cuekbebek','friendly','dingin','bucin','posesif','clingy',
    'gentleman','toxic','redflag','greenflag','romantis','gombal','serius','santai','sukahelping'
  ],
  kepribadian: [
    'bucin','jomblo','playboy','playgirl','sange','jomok','mesum','polos','wibu','kpopers','gamers','anaksekolah',
    'mahasiswa','introvert','extrovert','ambivert','pekerja keras','rebahan','sultan','miskin',
    'anakmami','anakpapa','anakjalanan','anakrumahan','anakgaul','anaknolep','anakbaik','anaknakal'
  ],
  hoki: [
    'hoki','sial','beruntung','apes','jagoan','noob','pro','dewa','legend','cupu','sultanskin',
    'f2p','whaler','gacor','ngebug','karakterutama','npc','bosakhir'
  ]
};

const keys = Object.keys(traits);
const all = [...traits.fisik,...traits.sifat,...traits.sikap,...traits.kepribadian,...traits.hoki];

const getTarget = (m) => {
  try {
    return m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] ||
           m.message?.extendedTextMessage?.contextInfo?.participant ||
           m.key.participant || m.key.remoteJid;
  } catch {
    return m.key.participant || m.key.remoteJid;
  }
};

function getBar(p, aesthetic) {
  if (aesthetic) return '█'.repeat(Math.floor(p / 10)) + '░'.repeat(10 - Math.floor(p / 10));
  return '▓'.repeat(Math.floor(p / 10)) + '▒'.repeat(10 - Math.floor(p / 10));
}

function getEmoji(p, aesthetic) {
  if (aesthetic) {
    if (p >= 90) return '🌸';
    if (p >= 80) return '🍓';
    return '✨';
  }
  if (p >= 90) return '🔥';
  if (p >= 70) return '😎';
  if (p >= 50) return '😏';
  if (p >= 30) return '😐';
  return '💀';
}

function getComment(t, p, aesthetic) {
  if (aesthetic) {
    if (p >= 95) return `⋆ ˚｡⋆ PERFECT ${t.toUpperCase()} BEING ⋆｡˚ ⋆`;
    if (p >= 85) return `Aesthetic banget ${t}nya 🍓✨`;
    return `Cute ${t} vibes 🌸`;
  }
  if (p === 100) return `ANJIR ${t.toUpperCase()} 100% GAADA OBAT 🤯`;
  if (p === 0) return `0% BJIR GAADA ${t.toUpperCase()}NYA SAMA SEKALI ☠️`;
  if (p >= 75) return `Lumayan tinggi ${t}nya`;
  if (p >= 50) return `Standar lah ${t}nya`;
  return `Hampir gaada ${t}nya`;
}

module.exports = {
  name: "cek",
  command: ["cek", "check"],
  category: 'fun',
  desc: "Cek persentase trait",
  async execute(sock, msg, args) {
    const from = msg.key.remoteJid;
    const input = args.join(' ').toLowerCase().trim().replace(/\s+/g, '');
    const target = getTarget(msg);
    const targetNum = target.replace(/[^0-9]/g, '');
    const isSpecial = targetNum === '6281264043703';
    const name = target!== (msg.key.participant || msg.key.remoteJid)
    ? `@${target.split('@')[0]}`
      : `@${(msg.key.participant || msg.key.remoteJid).split('@')[0]}`;

    // 1. CEK LANGSUNG:.cek ganteng @tag
    if (input && all.includes(input)) {
      let p;
      if (isSpecial) {
        p = Math.floor(Math.random() * 21) + 80;
      } else {
        p = Math.floor(Math.random() * 80);
      }

      const header = isSpecial
      ? `⋆ ˚｡⋆୨୧˚ ᴀᴇsᴛʜᴇᴛɪᴄ ᴄʜᴇᴄᴋ ˚୨୧⋆｡˚ ⋆\n`
        : `${getEmoji(p, false)} *CEK ${input.toUpperCase()}*\n`;

      const teks = `${header}Nama: ${name}\nPersentase: *${p}%*\n${getBar(p, isSpecial)}\n\n${getComment(input, p, isSpecial)}${isSpecial? '\n\n_© Aesthetic Scanner_' : ''}`;

      return await sock.sendMessage(from, {
        text: teks,
        mentions: [target]
      }, { quoted: msg });
    }

    // 2. KATEGORI 1-5:.cek 1
    if (input &&!isNaN(input)) {
      const i = parseInt(input) - 1;
      if (keys[i]) {
        const k = keys[i];
        const list = traits[k].map(t => `• ${t}`).join('\n');
        const emoji = isSpecial? '🌸' : '📊';
        const teks = `${emoji} *KATEGORI: ${k.toUpperCase()} [${i+1}/5]*\n\n${list}\n\n*Contoh:*.cek ${traits[k][0]} @tag`;
        return await sock.sendMessage(from, { text: teks }, { quoted: msg });
      }
    }

    // 3. KALO INPUT ADA TAPI GA KETEMU
    if (input) {
      return await sock.sendMessage(from, {
        text: `❌ Trait *"${input}"* ga ada wak!\n\nKetik.cek buat liat daftar trait yang ada.`
      }, { quoted: msg });
    }

    // 4. MENU UTAMA:.cek -> diubah jadi Carousel
    // Thumbnail
    const imagePath = path.join(__dirname, '../../media/thumb.jpg');
    const imageBuffer = fs.readFileSync(imagePath);

    const media = await sock.prepareWAMessageMedia(
        { image: imageBuffer },
        { upload: sock.waUploadToServer }
    );

    // Bikin cards per kategori
    const cards = keys.map((k, i) => {
        const list = traits[k].slice(0, 8).map(t => `• ${t}`).join('\n');
        const more = traits[k].length > 8? `\n... +${traits[k].length - 8} lainnya` : '';

        const bodyText = isSpecial
           ? `⋆ ˚｡⋆ ${k.toUpperCase()} ˚｡⋆\n\n${list}${more}\n\nKetik *.cek ${k}* buat liat semua`
            : `📂 *${k.toUpperCase()}* [${i+1}/5]\n\n${list}${more}\n\nKetik *.cek ${i+1}* buat liat semua`;

        return {
            header: {
                title: isSpecial? `🌸 ${k}` : `📊 ${k}`,
                hasMediaAttachment: true,
                imageMessage: media.imageMessage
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
                        body: {
                            text: isSpecial
                               ? "⋆ ˚｡⋆୨୧˚ ᴀᴇsᴛʜᴇᴛɪᴄ ᴍᴇɴᴜ ˚୨୧⋆｡˚ ⋆"
                                : "📊 *MENU CEK PERSENTASE*"
                        },
                        footer: {
                            text: "Powered By DAMNST"
                        },
                        header: { hasMediaAttachment: false },
                        carouselMessage: { cards }
                    }
                }
            }
        }),
        {}
    );

    await sock.relayMessage(from, message.message, { messageId: message.key.id });
  }
};
