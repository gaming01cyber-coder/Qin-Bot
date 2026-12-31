module.exports = {
    name: "zodiak",
    command: ["zodiak", "zodiac"],
    category: 'fun',
    description: "Cek zodiak dengan format DD/MM/nama",

    async execute(sock, msg, args) {
        const input = args.join(' ')
        
        // Validasi format
        const match = input.match(/^(\d{1,2})\/(\d{1,2})\/(.+)$/)
        if (!match) {
            return sock.sendMessage(msg.key.remoteJid, {
                text: `Format salah!\n\nPakai format:\n!zodiak DD/MM/nama\nContoh:\n!zodiak 15/08/Riko\n!zodiak 01/01/Budi`
            }, { quoted: msg })
        }

        const day = parseInt(match[1])
        const month = parseInt(match[2])
        const name = match[3].trim()

        // Validasi tanggal
        if (day < 1 || day > 31 || month < 1 || month > 12) {
            return sock.sendMessage(msg.key.remoteJid, {
                text: "Tanggal gak valid. Pastikan DD 1-31 dan MM 1-12\nContoh: !zodiak 15/08/Riko"
            }, { quoted: msg })
        }

        const zodiakData = getZodiakByDate(day, month)

        let text = `✨ *Hasil Zodiak*\n\n`
        text += `👤 Nama: ${name}\n`
        text += `📅 Tanggal: ${day}/${month}\n`
        text += `♐ Zodiak: *${zodiakData.nama}*\n`
        text += `📆 Periode: ${zodiakData.tgl}\n`
        text += `🧠 Sifat: ${zodiakData.sifat}`

        await sock.sendMessage(msg.key.remoteJid, { text }, { quoted: msg })
        await sock.sendMessage(msg.key.remoteJid, {
            react: { text: "♐", key: msg.key }
        })
    }
}

const zodiakList = [
    { nama: "Capricorn", tgl: "22 Des - 19 Jan", sifat: "Bertanggung jawab, ambisius, serius" },
    { nama: "Aquarius", tgl: "20 Jan - 18 Feb", sifat: "Unik, mandiri, suka mikir beda" },
    { nama: "Pisces", tgl: "19 Feb - 20 Mar", sifat: "Empati tinggi, kreatif, gampang baper" },
    { nama: "Aries", tgl: "21 Mar - 19 Apr", sifat: "Berani, ambisius, suka jadi pemimpin" },
    { nama: "Taurus", tgl: "20 Apr - 20 Mei", sifat: "Setia, sabar, suka hal yang nyaman" },
    { nama: "Gemini", tgl: "21 Mei - 20 Jun", sifat: "Cerdas, komunikatif, gampang bosen" },
    { nama: "Cancer", tgl: "21 Jun - 22 Jul", sifat: "Perasa, protektif, suka rumah" },
    { nama: "Leo", tgl: "23 Jul - 22 Ags", sifat: "Percaya diri, dramatis, suka dipuji" },
    { nama: "Virgo", tgl: "23 Ags - 22 Sep", sifat: "Perfeksionis, teliti, suka bantu" },
    { nama: "Libra", tgl: "23 Sep - 22 Okt", sifat: "Adil, suka damai, gak bisa mutusin" },
    { nama: "Scorpio", tgl: "23 Okt - 21 Nov", sifat: "Misterius, setia, intens" },
    { nama: "Sagitarius", tgl: "22 Nov - 21 Des", sifat: "Petualang, jujur, gak suka dikekang" }
]

function getZodiakByDate(day, month) {
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return zodiakList[3] // Aries
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return zodiakList[4] // Taurus
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return zodiakList[5] // Gemini
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return zodiakList[6] // Cancer
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return zodiakList[7] // Leo
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return zodiakList[8] // Virgo
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return zodiakList[9] // Libra
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return zodiakList[10] // Scorpio
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return zodiakList[11] // Sagitarius
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return zodiakList[0] // Capricorn
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return zodiakList[1] // Aquarius
    return zodiakList[2] // Pisces
}
