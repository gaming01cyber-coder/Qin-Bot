module.exports = {
    command: ['roast'],
    category: 'fun',
    description: 'Roast random member group',

    execute: async (sock, m) => {

        // CEK GROUP
        if (!m.key.remoteJid.endsWith('@g.us')) {
            return sock.sendMessage(
                m.key.remoteJid,
                {
                    text: '❌ Fitur ini hanya untuk grup!'
                },
                { quoted: m }
            );
        }

        // AMBIL METADATA GROUP
        const metadata = await sock.groupMetadata(m.key.remoteJid);

        // AMBIL MEMBER VALID
        const members = metadata.participants
            .map(v => v.id)
            .filter(v =>
                v &&
                !v.includes('@newsletter') &&
                !v.includes('@broadcast')
            );

        // CEK MEMBER
        if (!members.length) {
            return sock.sendMessage(
                m.key.remoteJid,
                {
                    text: '❌ Tidak ada member valid!'
                },
                { quoted: m }
            );
        }

        // RANDOM TARGET
        const target = members[
            Math.floor(Math.random() * members.length)
        ];

        // FORMAT LID / NOMOR
        let mentionTag = target;

        if (target.includes('@lid')) {
            mentionTag = target.split('@lid')[0];
        } else if (target.includes('@s.whatsapp.net')) {
            mentionTag = target.split('@s.whatsapp.net')[0];
        } else {
            mentionTag = target.split('@')[0];
        }

        // LIST ROAST
        const roastList = [

`@${mentionTag} kalau jadi karakter anime pasti kalah pas intro.`,

`@${mentionTag} damage 0 tapi ego 999.`,

`@${mentionTag} login cuma buat read chat.`,

`@${mentionTag} vibes-nya kaya sinyal EDGE.`,

`@${mentionTag} kalau jadi villain malah diketawain hero.`,

`@${mentionTag} cocok jadi NPC lewat.`,

`@${mentionTag} kalau jadi boss game langsung discskip.`,

`@${mentionTag} kalau jadi AI jawabannya "coba ulangi lagi".`,

`@${mentionTag} kalau push rank malah nurunin winrate tim.`,

`@${mentionTag} level paniknya lebih tinggi dari damage.`,

`@${mentionTag} kalau jadi ninja langkahnya bunyi jedag jedug.`,

`@${mentionTag} kalau jadi streamer viewer-nya keluarga sendiri.`,

`@${mentionTag} kalau jadi hacker cuma bisa hack kalkulator.`,

`@${mentionTag} kalau jadi superhero kekuatannya telat datang.`,

`@${mentionTag} kalau jadi titan malah diinjak titan lain.`,

`@${mentionTag} cocok jadi stiker reaction grup.`,

`@${mentionTag} kalau jadi karakter RPG stat luck -100.`,

`@${mentionTag} vibes-nya seperti charger rusak.`,

`@${mentionTag} kalau jadi assassin ketahuan dari napasnya.`,

`@${mentionTag} kalau jadi gladiator senjatanya sendal Swallow.`,

`@${mentionTag} kalau jadi robot low battery terus.`,

`@${mentionTag} kalau jadi karakter horror malah jadi comic relief.`,

`@${mentionTag} kalau jadi petarung anime jurusnya buffering.`,

`@${mentionTag} kalau jadi karakter movie pasti mati duluan.`
        ];

        // FRAME ANIMASI
        const frames = [

`🔍 Searching target...`,
`melihat penampilan...`
`√ Target locked successfully...`
        ];

        // PESAN AWAL
        const msg = await sock.sendMessage(
            m.key.remoteJid,
            {
                text: '⚡ Initializing Roast Machine...'
            },
            { quoted: m }
        );

        // ANIMASI EDIT
        for (const frame of frames) {

            await new Promise(resolve =>
                setTimeout(resolve, 700)
            );

            await sock.sendMessage(
                m.key.remoteJid,
                {
                    text: frame,
                    edit: msg.key
                }
            );
        }

        // RANDOM ROAST
        const finalRoast = roastList[
            Math.floor(Math.random() * roastList.length)
        ];

        // HASIL AKHIR
        await sock.sendMessage(
            m.key.remoteJid,
            {
                text:
`🎯 *TARGET DETECTED*

👤 @${mentionTag}
💥 ${finalRoast}
━━━━━━━━━━━━━━━
☠️ *Roast Completed Successfully*`,
                mentions: [target],
                edit: msg.key
            }
        );
    }
};
