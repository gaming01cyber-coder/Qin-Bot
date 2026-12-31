const { pick } = require('../../lib/util')
const { frame } = require('../../lib/frame')
const ITEMS = ['Pergi ke pasar membeli pepaya,\npulangnya mampir beli kelapa.\nKalau kamu lagi bahagia,\njangan lupa traktir saya.', 'Anak ayam turun sepuluh,\nmati satu tinggal sembilan.\nTuntutlah ilmu bersungguh-sungguh,\nsatu pun jangan ketinggalan.', 'Buah mangga buah kedondong,\ndimakan bareng di tepi rawa.\nDaripada bengong melongo doang,\nmending kita ngopi berdua.', 'Jalan-jalan ke kota Blitar,\njangan lupa beli suvenir.\nKalau chat cuma dibaca sebentar,\nitu tandanya harus sabar.', 'Ikan hiu makan tomat,\nberenang jauh sampai ke Bali.\nKalau kamu merasa penat,\nistirahat dulu, jangan dipaksain lagi.', 'Ke warung beli mie instan,\nsekalian beli telur dua.\nHidup memang penuh cobaan,\ntapi senyummu obatnya.', 'Pohon jati daunnya lebar,\ntumbuh subur di tanah basah.\nKalau rezeki terasa seret dan sukar,\nusaha lagi, jangan menyerah.', 'Beli sate di pinggir jalan,\nmakannya pakai lontong saja.\nKalau rindu jangan ditahan,\nchat saja, aku di sini juga.']
module.exports = {
    name: 'pantun', command: ['pantun'], category: 'fun', description: 'Pantun acak',
    async execute(sock, m) { await m.reply(frame('PANTUN', [pick(ITEMS)])) },
}
