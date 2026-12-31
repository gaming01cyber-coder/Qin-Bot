const { pick } = require('../../lib/util')
const { frame } = require('../../lib/frame')
const ITEMS = ['Kenapa programmer susah move on? Karena selalu ada cache kenangan.', 'Apa bedanya sarung sama kotak? Sarung bisa dipakai, kotak bisa... ya gitu deh.', 'Kenapa ikan tidak bisa main HP? Karena tangannya basah terus. Eh, ikan kan nggak punya tangan.', 'Apa bahasa Inggrisnya "aku lapar"? I am hungry. Kalau "aku lapar banget"? I am hungry banget.', 'Kenapa matematika selalu sedih? Karena terlalu banyak masalah.', 'Apa yang dilakukan kucing saat main komputer? Ngejar mouse.', 'Kenapa ban mobil bentuknya bulat? Kalau kotak, jalannya nggak enak.', 'Dokter: "Anda harus banyak istirahat." Pasien: "Tapi dok, saya pengangguran."']
module.exports = {
    name: 'joke', command: ['joke', 'lelucon'], category: 'fun', description: 'Lelucon receh',
    async execute(sock, m) { await m.reply(frame('JOKE', [pick(ITEMS)])) },
}
