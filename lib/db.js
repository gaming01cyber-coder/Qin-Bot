const fs = require('fs')
const pathLib = require('path')
const config = require('../config')

const path = pathLib.join(__dirname, '../db/ekonomi.json')

// =========================
// OWNER
// =========================
const OWNER = (config.OWNER_NUMBER || []).map(n => `${String(n).replace(/\D/g, '')}@s.whatsapp.net`)

// =========================
// LOAD DATABASE
// =========================
let db = {}

if (fs.existsSync(path)) {

    try {

        db = JSON.parse(
            fs.readFileSync(path)
        )

    } catch (e) {

        console.log(
            'Gagal load db:',
            e
        )

        db = {}
    }
}

// =========================
// SAVE DATABASE
// =========================
function saveDB() {

    try {

        if (!fs.existsSync(pathLib.dirname(path))) {

            fs.mkdirSync(pathLib.dirname(path), { recursive: true })
        }

        fs.writeFileSync(
            path,
            JSON.stringify(db, null, 2)
        )

    } catch (e) {

        console.log(
            'Gagal save db:',
            e
        )
    }
}

// =========================
// WIB DATE
// =========================
function getDateWIB() {

    return new Date().toLocaleDateString(
        'en-CA',
        {
            timeZone: 'Asia/Jakarta'
        }
    )
}

// =========================
// RESET USER
// =========================
function resetUser(user) {

    user.limit = 30

    // xp, uang, level dipertahankan antar hari

    user.energy = 100

    user.tingkat = 'Pemula'

    user.cooldown = {}

    user.lastRegen = Date.now()
}

// =========================
// GET USER
// =========================
function getUser(id) {

    if (!db[id]) {

        db[id] = {

            limit: 30,

            lastReset: getDateWIB(),

            xp: 0,

            uang: 0,

            level: 1,

            energy: 100,

            tingkat: 'Pemula',

            cooldown: {},

            lastRegen: Date.now()
        }

        saveDB()
    }

    const user = db[id]

    const today = getDateWIB()

    // =========================
    // AUTO RESET 24:00 WIB
    // =========================
    if (user.lastReset !== today) {

        resetUser(user)

        user.lastReset = today

        saveDB()

        console.log(
            `Reset harian user: ${id}`
        )
    }

    return user
}

// =========================
// OWNER CHECK
// =========================
function isOwner(id) {

    return OWNER.includes(id)
}

// =========================
// LIMIT SYSTEM
// =========================
function useLimit(id) {

    if (isOwner(id))
        return true

    const user = getUser(id)

    if (user.limit <= 0)
        return false

    user.limit -= 1

    saveDB()

    return true
}

// =========================
// ENERGY REGEN
// =========================
function regenEnergy(user) {

    const now = Date.now()

    const lastRegen =
        user.lastRegen || now

    const diff =
        now - lastRegen

    // +5 energy per minute
    const regen =
        Math.floor(diff / 60000) * 5

    if (regen > 0) {

        const maxEnergy =
            100 + (
                (user.level - 1) * 10
            )

        user.energy =
            Math.min(
                maxEnergy,
                user.energy + regen
            )

        user.lastRegen = now

        saveDB()
    }
}

// =========================
// FORMAT MONEY
// =========================
function formatMoney(num) {

    return Number(num)
        .toLocaleString('id-ID')
}

// =========================
// TIME LEFT
// =========================
function timeLeft(ms) {

    let s =
        Math.floor(ms / 1000)

    let m =
        Math.floor(s / 60)

    s %= 60

    return m > 0
        ? `${m}m ${s}d`
        : `${s}d`
}

// =========================
// EXPORT
// =========================
module.exports = {

    db,

    saveDB,

    getUser,

    isOwner,

    useLimit,

    regenEnergy,

    formatMoney,

    timeLeft,

    getDateWIB,

    resetUser
}
