// Loader plugin rekursif: plugins/<kategori>/<command>.js
// Kategori diambil dari nama folder, jadi ejaannya selalu seragam.
// Command dobel tidak lagi diam-diam ketimpa: yang pertama menang,
// sisanya dicatat sebagai peringatan.
const fs = require('fs')
const path = require('path')

const PLUGIN_DIR = path.join(__dirname, '../plugins')
const HIDDEN_CATEGORIES = new Set(['auto', 'system'])

let commands = new Map()   // nama/alias -> plugin
let plugins = []           // semua plugin
let duplicates = []

function walk(dir) {
    return fs.readdirSync(dir, { withFileTypes: true })
        .sort((a, b) => a.name.localeCompare(b.name))
        .flatMap(entry => {
            const full = path.join(dir, entry.name)
            if (entry.isDirectory()) return walk(full)
            return entry.name.endsWith('.js') ? [full] : []
        })
}

function loadPlugins() {
    commands = new Map()
    plugins = []
    duplicates = []

    for (const file of walk(PLUGIN_DIR)) {
        try {
            delete require.cache[require.resolve(file)]
            const plugin = require(file)
            const category = path.basename(path.dirname(file))
            const cmds = (Array.isArray(plugin.command) ? plugin.command : [plugin.command])
                .filter(Boolean).map(c => String(c).toLowerCase())

            plugin.category = category
            plugin.file = path.relative(PLUGIN_DIR, file)
            plugin.commands = cmds
            plugin.mainCommand = cmds.includes(plugin.name) ? plugin.name : cmds[0] || null
            plugin.description = plugin.description || plugin.desc || ''
            plugin.hidden = plugin.hidden || HIDDEN_CATEGORIES.has(category)
            plugins.push(plugin)

            for (const cmd of cmds) {
                if (commands.has(cmd)) {
                    duplicates.push(`${cmd} (${plugin.file} kalah dari ${commands.get(cmd).file})`)
                    continue
                }
                commands.set(cmd, plugin)
            }
        } catch (e) {
            console.log(`[PLUGIN] Gagal load ${path.relative(PLUGIN_DIR, file)}: ${e.message}`)
        }
    }

    console.log(`[PLUGIN] ${plugins.length} plugin, ${commands.size} command/alias terdaftar`)
    duplicates.forEach(d => console.log(`[PLUGIN] Command dobel dilewati: ${d}`))
    return { plugins, commands, duplicates }
}

const getPlugin = cmd => commands.get(String(cmd || '').toLowerCase())
const allPlugins = () => plugins
const commandNames = () => [...commands.keys()]
const autoPlugins = () => plugins
    .filter(p => p.auto && typeof (p.run || p.execute) === 'function')
    .sort((a, b) => (a.autoPriority ?? 50) - (b.autoPriority ?? 50))

/** Map kategori -> plugin (yang tampil di menu), urut abjad. */
function categories() {
    const map = new Map()
    for (const plugin of plugins) {
        if (plugin.hidden || !plugin.mainCommand) continue
        if (!map.has(plugin.category)) map.set(plugin.category, [])
        map.get(plugin.category).push(plugin)
    }
    for (const list of map.values()) list.sort((a, b) => a.mainCommand.localeCompare(b.mainCommand))
    return new Map([...map.entries()].sort(([a], [b]) => a.localeCompare(b)))
}

function stats() {
    const visible = plugins.filter(p => !p.hidden && p.mainCommand)
    return {
        totalPlugin: plugins.length,
        totalFitur: visible.length,
        totalCommand: commands.size,
        totalKategori: categories().size,
        duplicates,
    }
}

// Exports dipasang sebelum load: plugin menu/help ikut require loader ini.
module.exports = { loadPlugins, getPlugin, allPlugins, commandNames, autoPlugins, categories, stats }

loadPlugins()
