const database = {
    // Jujutsu Kaisen
    "gojo satoru": { tier: "Island level", speed: "Sub-Relativistic to Relativistic", hax: "Infinity, Six Eyes, Unlimited Void", wincon: "Domain Expansion 0.2s", loseTo: "Conceptual hax, Sealing, Domain spam" },
    "sukuna": { tier: "Island level", speed: "Relativistic", hax: "Cleave, Dismantle, Malevolent Shrine", wincon: "Domain + World Slash", loseTo: "Hollow Purple, Sealing" },

    // One Punch Man
    "saitama": { tier: "Multi-Solar System", speed: "Massively FTL+", hax: "Limitless Growth, Adaptation", wincon: "Serious Punch", loseTo: "Conceptual erasure, Death hax, Reality warping" },
    "garou cosmic": { tier: "Multi-Solar System", speed: "Massively FTL+", hax: "Cosmic Radiation, Adaptation", wincon: "Copy and overpower", loseTo: "Faster scaling opponents" },
    "boros": { tier: "Planet level", speed: "FTL", hax: "Regeneration, CSRC", wincon: "Planet busting cannon", loseTo: "Planet level+ AP" },

    // Dragon Ball
    "goku ui": { tier: "Multi-Galaxy", speed: "Massively FTL+", hax: "Ultra Instinct, Hakai", wincon: "Speed blitz + Hakai", loseTo: "Conceptual hax, Plot manipulation" },
    "beerus": { tier: "Multi-Galaxy", speed: "Massively FTL+", hax: "Hakai, Ki control", wincon: "Hakai erasure", loseTo: "Conceptual hax" },
    "jiren": { tier: "Multi-Galaxy", speed: "Massively FTL+", hax: "Power null resistance", wincon: "Raw power overwhelm", loseTo: "Hax and conceptual abilities" },

    // JoJo
    "giorno ger": { tier: "Multiversal", speed: "Irrelevant", hax: "Return to Zero, Life creation", wincon: "Nullify cause and effect", loseTo: "Passive abilities, Beings above causality" },
    "dio over heaven": { tier: "Multiversal", speed: "Irrelevant", hax: "Reality overwrite, Time stop", wincon: "Rewrite reality", loseTo: "Higher tier reality warpers" },

    // Tensei Slime
    "rimuru tempest": { tier: "Multiversal", speed: "Immeasurable", hax: "Ciel, Predation, Skill creation", wincon: "Absorb and nullify abilities", loseTo: "Power null on higher scale, Plot hax" },

    // Majo no Tabitabi
    "featherine augustus": { tier: "Outerversal", speed: "Omnipresent", hax: "Plot manipulation, Meta-reality warping", wincon: "Rewrite story itself", loseTo: "Authors beyond her" },

    // Instant Death
    "yogiri takatou": { tier: "Outerversal", speed: "Irrelevant", hax: "Instant Death, End of All Things", wincon: "Kill anything regardless of stats", loseTo: "Beings above concept of death" },

    // Mairimashita Iruma-kun
    "anos voldigoad": { tier: "Outerversal", speed: "Omnipresent", hax: "Venuzdonoa, Conceptual destruction", wincon: "Erase concept of power/space", loseTo: "Higher tier conceptual beings" },

    // Naruto
    "naruto": { tier: "Planet level", speed: "Relativistic", hax: "Sage Mode, Biju Mode, TSO", wincon: "Biju Bomb, Rasenshuriken", loseTo: "Sealing, Spatial hax" },
    "sasuke": { tier: "Planet level", speed: "Relativistic", hax: "Rinnegan, Susanoo, Amenotejikara", wincon: "Amenotejikara swap, Amaterasu", loseTo: "Speed blitz, Anti-genjutsu" },
    "madara uchiha": { tier: "Country level", speed: "Relativistic", hax: "Rinnegan, Limbo, Infinite Tsukuyomi", wincon: "Limbo + Genjutsu", loseTo: "Six Paths users, Sealing" },
    "kakashi": { tier: "City level", speed: "Relativistic", hax: "Kamui, Sharingan", wincon: "Kamui snipe", loseTo: "Speed blitz, Spatial bypass" },
    "itachi": { tier: "City level", speed: "Relativistic", hax: "Tsukuyomi, Amaterasu, Izanami", wincon: "Genjutsu one-shot", loseTo: "Resistance to genjutsu, Faster activation" },

    // One Piece
    "luffy gear 5": { tier: "Island to Country level", speed: "Massively Hypersonic+", hax: "Toon Force, Awakening", wincon: "Reality warping toon force", loseTo: "Conceptual hax, Law manipulation" },
    "zoro": { tier: "Island level", speed: "Hypersonic+", hax: "Haki, Asura", wincon: "Cutting power", loseTo: "Hax users, Logia intangibility" },

    // Marvel/DC
    "spider-man": { tier: "City level", speed: "Supersonic", hax: "Spider Sense, Webbing", wincon: "Agility and web combo", loseTo: "City level+ with hax" },
    "batman": { tier: "Street level", speed: "Subsonic", hax: "Prep time, Gadgets", wincon: "Strategy and prep", loseTo: "Anyone faster than bullet speed" },
    "superman": { tier: "Solar System level", speed: "Massively FTL+", hax: "Heat Vision, Invulnerability", wincon: "Speed blitz + raw power", loseTo: "Magic, Kryptonite, Hax" },

    // Bleach
    "ichigo": { tier: "Planet level", speed: "Relativistic", hax: "Getsuga Tensho, Mugetsu", wincon: "Raw AP and speed", loseTo: "Hax and conceptual abilities" },
    "aizen": { tier: "Planet level", speed: "Relativistic", hax: "Kyoka Suigetsu, Hogyoku", wincon: "Perfect hypnosis", loseTo: "Resistance to illusions, Sealing" },

    // Fate
    "gilgamesh": { tier: "Country level", speed: "Hypersonic+", hax: "Gate of Babylon, Ea", wincon: "Ea Enuma Elish", loseTo: "Faster servants, Conceptual hax" },

    // Demon Slayer
    "yoriichi": { tier: "City level", speed: "Massively Hypersonic", hax: "Transparent World, Sun Breathing", wincon: "Speed blitz", loseTo: "Regeneration + higher AP" },

    // Record of Ragnarok
    "adam": { tier: "Planet level", speed: "Massively FTL+", hax: "Eyes of the Lord - Copy any technique", wincon: "Copy and overpower opponent", loseTo: "Techniques faster than perception, Divine weapons" },
    "zeus": { tier: "Planet level", speed: "Massively FTL+", hax: "Time stop, Adamas form", wincon: "Adamas punch speed blitz", loseTo: "Higher AP, Conceptual hax" },
    "poseidon": { tier: "Country to Continent level", speed: "Massively Hypersonic+", hax: "Trident mastery, Water control", wincon: "Trident blitz", loseTo: "Higher tier AP and speed" },
    "thor": { tier: "Country level", speed: "Massively Hypersonic+", hax: "Mjölnir, Thunder", wincon: "Mjolnir crush", loseTo: "Higher AP, Hax" },
    "kojiro sasaki": { tier: "City level", speed: "Massively Hypersonic", hax: "Thousand Blades, Predictive eye", wincon: "Outskill and predict", loseTo: "Speed blitz, Higher AP" },
    "lu bu": { tier: "City level", speed: "Massively Hypersonic", hax: "Sky Eater, Divine weapon", wincon: "Raw strength and speed", loseTo: "Higher tier fighters" },
    "jack the ripper": { tier: "Building level", speed: "Supersonic", hax: "Divine Volund - Gloves, Stealth", wincon: "Hax weapons and strategy", loseTo: "Anyone with AoE or speed blitz" },
    "heracles": { tier: "City level", speed: "Hypersonic+", hax: "Twelve Labors, Regeneration", wincon: "Endurance and strength", loseTo: "Higher AP, Hax" },
    "shiva": { tier: "Country level", speed: "Massively Hypersonic+", hax: "Tandava, Heat", wincon: "Dance of destruction", loseTo: "Higher AP, Conceptual hax" },

    // Other
    "scaler": { tier: "Varies", speed: "Varies", hax: "Varies", wincon: "Depends on verse", loseTo: "Out of verse hax" }
};

module.exports = {
    command: ['deathbattle', 'db'],
    category: 'fun',
    description: 'Analisis matchup Death Battle untuk 2 karakter',
    execute: async (sock, m, args) => {
        if (!args.length) {
            const list = Object.keys(database).map(k => k.split(' ').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')).slice(0, 15).join(', ');
            return sock.sendMessage(m.key.remoteJid, {
                text: `❌ Format salah!\n\nContoh:!deathbattle Gojo vs Saitama\nKarakter tersedia:\n${list}... dan lainnya`
            }, { quoted: m });
        }

        const input = args.join(' ').split(' vs ');
        if (input.length < 2) {
            return sock.sendMessage(m.key.remoteJid, {
                text: `❌ Format salah!\nGunakan:!deathbattle [Karakter 1] vs [Karakter 2]`
            }, { quoted: m });
        }

        const char1Key = input[0].trim().toLowerCase();
        const char2Key = input[1].trim().toLowerCase();
        const char1 = input[0].trim();
        const char2 = input[1].trim();

        const data1 = database[char1Key];
        const data2 = database[char2Key];

        let text = `*${char1} vs ${char2} Death Battle Matchup Analysis*\n\n`;

        // Section 1: Char 1 Stats
        text += `### *1. ${char1} Stats - Estimated*\n`;
        if (data1) {
            text += `*Tier*: ${data1.tier}\n`;
            text += `*Speed*: ${data1.speed}\n`;
            text += `*Key Abilities*:\n1. *Hax*: ${data1.hax}\n2. *Wincon*: ${data1.wincon}\n`;
            text += `*Limitations*:\n1. ${data1.loseTo}\n`;
        } else {
            text += `*Tier*: Unknown, tergantung feats canon\n`;
            text += `*Speed*: Diukur dari feats tercepat\n`;
            text += `*Key Abilities*: Hax utama, Durability, Speed feats\n`;
            text += `*Limitations*: Kelemahan terhadap hax dan stamina\n`;
        }

        // Section 2: Char 2 Stats
        text += `\n### *2. ${char2} Stats - Estimated*\n`;
        if (data2) {
            text += `*Tier*: ${data2.tier}\n`;
            text += `*Speed*: ${data2.speed}\n`;
            text += `*Key Abilities*:\n1. *Hax*: ${data2.hax}\n2. *Wincon*: ${data2.wincon}\n`;
            text += `*Limitations*:\n1. ${data2.loseTo}\n`;
        } else {
            text += `*Tier*: Unknown, tergantung feats canon\n`;
            text += `*Speed*: Diukur dari feats tercepat\n`;
            text += `*Key Abilities*: Hax utama, Durability, Speed feats\n`;
            text += `*Limitations*: Kelemahan terhadap hax dan stamina\n`;
        }

        // Section 3: Matchup
        text += `\n### *3. Matchup Analysis*\n`;
        let result = "50/50";
        let reason = "Tergantung versi dan interpretasi feats";

        if (data1 && data2) {
            const char2HasHax = data2.loseTo.includes("Conceptual");
            const char1HasHax = data1.loseTo.includes("Conceptual");

            if (char2HasHax &&!char1HasHax) {
                result = `${char2} 8/10`;
                reason = `${char2} memiliki hax yang bypass stats ${char1}`;
            } else if (char1HasHax &&!char2HasHax) {
                result = `${char1} 8/10`;
                reason = `${char1} outscales ${char2} dalam AP dan speed`;
            } else if (data1.speed.includes("FTL") &&!data2.speed.includes("FTL")) {
                result = `${char1} 7/10`;
                reason = `Speed blitz dari ${char1}`;
            } else if (data2.speed.includes("FTL") &&!data1.speed.includes("FTL")) {
                result = `${char2} 7/10`;
                reason = `Speed blitz dari ${char2}`;
            }
        }

        text += `**Matchup**\t**Result**\t**Reason**\n`;
        text += `${char1} vs ${char2}\t${result}\t${reason}\n`;

        // Section 4: Conclusion
        text += `\n### *4. Conclusion*\n`;
        text += `*${char1} menang jika*:\n`;
        text += `1. Memiliki speed blitz atau AP lebih tinggi\n`;
        text += `2. Lawan tidak punya resistance terhadap hax utama\n`;
        text += `3. Tidak ada wincon bypass dari lawan\n`;

        text += `*${char1} kalah jika*:\n`;
        text += `1. Lawan punya conceptual hax atau death hax\n`;
        text += `2. Speed blitz dari lawan\n`;
        text += `3. AP gap terlalu jauh\n`;

        text += `_Note: Analisis berdasarkan feats canon. Hasil bisa beda di versi anime/manga/live action._`;

        await sock.sendMessage(m.key.remoteJid, { text }, { quoted: m });
    }
};
