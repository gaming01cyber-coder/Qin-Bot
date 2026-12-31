// !btn sekarang membuka menu list yang sama dengan !menu
// (dulu varian menu gambar sendiri dengan bingkai berbeda).
const menu = require('./menu')

module.exports = {
    name: 'btn',
    command: ['btn'],
    category: 'main',
    description: 'Menu bot (list message)',
    execute: (sock, m, args) => menu.execute(sock, m, args),
}
