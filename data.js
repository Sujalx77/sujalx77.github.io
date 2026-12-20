/**
 * Verified creator, mod releases (with Sujal's uploaded thumbnails), upload profiles, and social links.
 */
window.CREATOR_DATA = {
  creator: {
    name: "Sujal",
    handle: "SUJALx7",
    heroPortrait: "./assets/youtube-banner.jpg",
    heroPortraitAlt: "Moody crimson and ember rim-lit creator silhouette with headphones",
    heroBanner: "./assets/hero-banner.jpg",
    heroBannerAlt: "Pixel-art twilight sky with clouds, crescent moon, stars, and mountain silhouettes",
    youtube: {
      url: "https://www.youtube.com/@sujal001-d8t",
      handle: "@sujal001-d8t",
      description:
        "Gameplay tests, crash physics, HUD demos, and install guides across GTA V, GTA San Andreas, and Minecraft.",
      highlights: [
        {
          title: "GTA VI HUD & 3D Minimap Showcase",
          topic: "GTA V",
          url: "https://www.youtube.com/@sujal001-d8t"
        },
        {
          title: "Dismemberment Revanced & NPC Reactions",
          topic: "GTA V",
          url: "https://www.youtube.com/@sujal001-d8t"
        },
        {
          title: "Woofix & Petryk Skin Previews",
          topic: "Minecraft",
          url: "https://www.youtube.com/@sujal001-d8t"
        }
      ]
    }
  },

  gamePacks: [
    {
      game: "gta5",
      badge: "NEXUS & GTA5-MODS",
      title: "GTA V",
      subtitle: "SCRIPTS, HUD & PHYSICS",
      description: "GTA VI HUD, Dismemberment Revanced, NPC Reactions, ImmediatelyFast, Seatbelt V, and Cinematic Crash.",
      thumb: "./assets/mod-gta6-hud.jpg",
      thumbAlt: "GTA 6 HUD mod showcase thumbnail"
    },
    {
      game: "gtasa",
      badge: "LIBERTYCITY & GTAINSIDE",
      title: "GTA SA",
      subtitle: "HANDLING & CLASSIC FILES",
      description: "Crazy Speed acceleration and chaotic handling mods plus classic San Andreas releases.",
      thumb: "./assets/mod-crazy-speed.jpg",
      thumbAlt: "GTA San Andreas Crazy Speed mod badge"
    },
    {
      game: "minecraft",
      badge: "CURSEFORGE",
      title: "MINECRAFT",
      subtitle: "NEOFORGE & QOL MODS",
      description: "Woofix tamed-dog companion teleportation and Petryk Skin animated hare mod.",
      thumb: "./assets/mod-woofix.jpg",
      thumbAlt: "Woofix Minecraft mod badge"
    }
  ],

  mods: [
    {
      id: "nexus-2823",
      title: "GTA VI HUD (HUD and 3D Minimap)",
      game: "gta5",
      gameLabel: "GTA 5",
      platform: "Nexus Mods",
      popular: true,
      thumbnail: "./assets/mod-gta6-hud.jpg",
      thumbnailAlt: "GTA 6 HUD comparison showing old GTA 5 HUD next to new 3D minimap and status rings",
      thumbFit: "cover",
      thumbBg: "#12151C",
      description:
        "Brings a GTA VI-style UI, status bars, weapon wheel, and 3D building minimap into GTA V Story Mode.",
      url: "https://www.nexusmods.com/gta5/mods/2823",
      ctaLabel: "Get on Nexus Mods"
    },
    {
      id: "nexus-2760",
      title: "Dismemberment Revanced (GORE)",
      game: "gta5",
      gameLabel: "GTA 5",
      platform: "Nexus Mods",
      popular: true,
      thumbnail: "./assets/mod-dismemberment.jpg",
      thumbnailAlt: "Dismemberment Revanced GTA V gore mod gameplay screenshot",
      thumbFit: "cover",
      thumbBg: "#141416",
      description:
        "Revamped dismemberment and realistic gore combat mechanics mod for GTA V.",
      url: "https://www.nexusmods.com/gta5/mods/2760",
      ctaLabel: "Get on Nexus Mods"
    },
    {
      id: "nexus-2620",
      title: "NPC Weapon Reactions",
      game: "gta5",
      gameLabel: "GTA 5",
      platform: "Nexus Mods",
      popular: true,
      thumbnail: "./assets/mod-npc-reactions.jpg",
      thumbnailAlt: "NPC Weapon Reactions thumbnail showing civilians fleeing and police reacting",
      thumbFit: "cover",
      thumbBg: "#16181E",
      description:
        "Changes how NPCs and police react when you draw a weapon: panic, flee, call police, or fight back.",
      url: "https://www.nexusmods.com/gta5/mods/2620",
      ctaLabel: "Get on Nexus Mods"
    },
    {
      id: "nexus-2804",
      title: "ImmediatelyFast",
      game: "gta5",
      gameLabel: "GTA 5",
      platform: "Nexus Mods",
      popular: false,
      thumbnail: "./assets/mod-immediatelyfast.jpg",
      thumbnailAlt: "ImmediatelyFast FPS boost mod thumbnail showing FPS increase from 45 to 120+",
      thumbFit: "cover",
      thumbBg: "#181512",
      description:
        "Performance script that monitors FPS and temporarily scales back background traffic, peds, and distant LOD during drops.",
      url: "https://www.nexusmods.com/gta5/mods/2804",
      ctaLabel: "Get on Nexus Mods"
    },
    {
      id: "nexus-2729",
      title: "Realistic Seatbelt V",
      game: "gta5",
      gameLabel: "GTA 5",
      platform: "Nexus Mods",
      popular: false,
      thumbnail: "./assets/mod-seatbelt-v.jpg",
      thumbnailAlt: "Realistic Seatbelt V GTA 5 mod banner with seatbelt buckle emblem and skyline",
      thumbFit: "contain",
      thumbBg: "#10141A",
      description:
        "Adds functional seatbelt controls, audio chime warnings, HUD indicators, and ejection physics in high-speed collisions.",
      url: "https://www.nexusmods.com/gta5/mods/2729",
      ctaLabel: "Get on Nexus Mods"
    },
    {
      id: "nexus-2774",
      title: "Cinematic Crash",
      game: "gta5",
      gameLabel: "GTA 5",
      platform: "Nexus Mods",
      popular: false,
      thumbnail: "./assets/mod-cinematic-crash.jpg",
      thumbnailAlt: "Cinematic Crash GTA V mod thumbnail with airborne collision and flying streetlamp",
      thumbFit: "cover",
      thumbBg: "#14161A",
      description:
        "Triggers a slow-motion movie camera angle with letterbox bars during high-speed crashes and wall scrapes.",
      url: "https://www.nexusmods.com/gta5/mods/2774",
      ctaLabel: "Get on Nexus Mods"
    },
    {
      id: "lc-gtasa",
      title: "Crazy Speed",
      game: "gtasa",
      gameLabel: "GTA SA",
      platform: "LibertyCity",
      popular: true,
      thumbnail: "./assets/mod-crazy-speed.jpg",
      thumbnailAlt: "GTA San Andreas Crazy Speed mod emblem by Sujal",
      thumbFit: "contain",
      thumbBg: "#050507",
      description:
        "Faster cars, boosted acceleration, higher top speeds, and chaotic high-speed collisions for GTA San Andreas.",
      url: "https://libertycity.net/user/Sujalx7/",
      ctaLabel: "View on LibertyCity"
    },
    {
      id: "gtainside-gtasa",
      title: "GTA San Andreas & Classic GTA Archive",
      game: "gtasa",
      gameLabel: "GTA SA",
      platform: "GTAinside",
      popular: false,
      thumbnail: "./assets/thumb-gtasa-gtainside.svg",
      thumbnailAlt: "Warm sunset desert highway with canyon mesas and silhouette palms",
      thumbFit: "cover",
      thumbBg: "#1E1633",
      description:
        "Browse published GTA San Andreas and Grand Theft Auto files on the GTAinside creator profile.",
      url: "https://www.gtainside.com/profile/Sujalx7",
      ctaLabel: "View on GTAinside"
    },
    {
      id: "cf-woofix",
      title: "Woofix",
      game: "minecraft",
      gameLabel: "Minecraft",
      platform: "CurseForge",
      popular: true,
      thumbnail: "./assets/mod-woofix.jpg",
      thumbnailAlt: "Woofix Minecraft mod badge showing voxel dog and cabin",
      thumbFit: "contain",
      thumbBg: "#04060A",
      description:
        "Utility mod for tamed dogs letting you call them, teleport them directly to you, or send them home safely.",
      url: "https://www.curseforge.com/minecraft/mc-mods/woofix",
      ctaLabel: "Get on CurseForge"
    },
    {
      id: "cf-petryk-skin",
      title: "Petryk Skin",
      game: "minecraft",
      gameLabel: "Minecraft",
      platform: "CurseForge",
      popular: false,
      thumbnail: "./assets/mod-petryk-skin.jpg",
      thumbnailAlt: "Petryk Skin Minecraft mod hare portrait",
      thumbFit: "contain",
      thumbBg: "#1C2A3B",
      description:
        "NeoForge 1.21.1 mod that transforms rabbits fed carrots or dandelions into the animated Petryk hare meme with 3D audio.",
      url: "https://www.curseforge.com/minecraft/mc-mods/petryk-skin",
      ctaLabel: "Get on CurseForge"
    }
  ],

  platforms: [
    {
      num: "01",
      id: "nexusmods",
      name: "Nexus Mods",
      handle: "SUJALx7",
      games: "GTA V scripts, HUD overhauls & gore packs",
      thumb: "./assets/mod-gta6-hud.jpg",
      url: "https://www.nexusmods.com/profile/SUJALx7"
    },
    {
      num: "02",
      id: "gta5mods",
      name: "GTA5-Mods",
      handle: "Sujal7x",
      games: "GTA V gameplay & vehicle physics scripts",
      thumb: "./assets/mod-npc-reactions.jpg",
      url: "https://www.gta5-mods.com/users/Sujal7x"
    },
    {
      num: "03",
      id: "libertycity",
      name: "LibertyCity",
      handle: "Sujalx7",
      games: "GTA San Andreas Crazy Speed & GTA V releases",
      thumb: "./assets/mod-crazy-speed.jpg",
      thumbFit: "contain",
      thumbBg: "#050507",
      url: "https://libertycity.net/user/Sujalx7/"
    },
    {
      num: "04",
      id: "gtainside",
      name: "GTAinside",
      handle: "Sujalx7",
      games: "GTA San Andreas & classic Grand Theft Auto files",
      thumb: "./assets/thumb-gtasa-gtainside.svg",
      url: "https://www.gtainside.com/profile/Sujalx7"
    },
    {
      num: "05",
      id: "curseforge",
      name: "CurseForge",
      handle: "sujalx7",
      games: "Minecraft mods including Woofix & Petryk Skin",
      thumb: "./assets/mod-woofix.jpg",
      thumbFit: "contain",
      thumbBg: "#04060A",
      url: "https://www.curseforge.com/members/sujalx7/projects"
    }
  ],

  marqueeTop: [
    {
      accent: false,
      stat: "GTA 5",
      label: "NEXUS MODS · #2823",
      quote: "GTA VI HUD brings modern status bars, weapon wheel, and 3D building minimap into GTA V.",
      footer: "GTA VI HUD",
      sub: "Popular Release",
      url: "https://www.nexusmods.com/gta5/mods/2823"
    },
    {
      accent: true,
      stat: "GORE",
      label: "NEXUS MODS · #2760",
      quote: "Dismemberment Revanced overhauls GTA V combat feedback with detailed dismemberment effects.",
      footer: "Dismemberment Revanced",
      sub: "Popular Release",
      url: "https://www.nexusmods.com/gta5/mods/2760"
    },
    {
      accent: false,
      stat: "AI",
      label: "NEXUS MODS · #2620",
      quote: "NPC Weapon Reactions makes pedestrians flee, film, call police, or fight back dynamically.",
      footer: "NPC Weapon Reactions",
      sub: "Popular Release",
      url: "https://www.nexusmods.com/gta5/mods/2620"
    },
    {
      accent: false,
      stat: "FPS+",
      label: "NEXUS MODS · #2804",
      quote: "ImmediatelyFast scales background density and distant LOD during FPS drops and restores smoothly.",
      footer: "ImmediatelyFast",
      sub: "Performance Mod",
      url: "https://www.nexusmods.com/gta5/mods/2804"
    }
  ],

  marqueeBottom: [
    {
      accent: true,
      stat: "GTA SA",
      label: "LIBERTYCITY · SUJALX7",
      quote: "Crazy Speed boosts acceleration, top speed, and chaotic high-speed collisions in San Andreas.",
      footer: "Crazy Speed",
      sub: "GTA San Andreas",
      url: "https://libertycity.net/user/Sujalx7/"
    },
    {
      accent: false,
      stat: "MC",
      label: "CURSEFORGE · WOOFIX",
      quote: "Call your tamed dogs, teleport them right to your side, or send them home safely.",
      footer: "Woofix",
      sub: "Minecraft Mod",
      url: "https://www.curseforge.com/minecraft/mc-mods/woofix"
    },
    {
      accent: true,
      stat: "MC",
      label: "CURSEFORGE · NEOFORGE",
      quote: "Feed rabbits carrots or dandelions to trigger the animated Petryk hare cutout with 3D audio.",
      footer: "Petryk Skin",
      sub: "Minecraft 1.21.1",
      url: "https://www.curseforge.com/minecraft/mc-mods/petryk-skin"
    },
    {
      accent: false,
      stat: "YT",
      label: "YOUTUBE · @SUJAL001-D8T",
      quote: "Watch mod showcases, crash physics clips, and step-by-step installation previews.",
      footer: "Sujal YouTube",
      sub: "@sujal001-d8t",
      url: "https://www.youtube.com/@sujal001-d8t"
    }
  ],

  socials: [
    {
      id: "discord-server",
      name: "Discord Server",
      detail: "Community & mod support",
      actionLabel: "Join Discord",
      url: "https://discord.gg/JWfjAPhA3",
      copyValue: "https://discord.gg/JWfjAPhA3",
      copyLabel: "Copy invite"
    },
    {
      id: "discord-profile",
      name: "Discord Profile",
      detail: "ID: 1570033960355106908",
      actionLabel: "Open Profile",
      url: "https://discord.com/users/1570033960355106908",
      copyValue: "1570033960355106908",
      copyLabel: "Copy ID"
    },
    {
      id: "instagram",
      name: "Instagram",
      detail: "@sujal.xm7",
      actionLabel: "Open Instagram",
      url: "https://www.instagram.com/sujal.xm7?fqnt=MTMxb2VudHQ0cWpycg==",
      copyValue: "@sujal.xm7",
      copyLabel: "Copy handle"
    },
    {
      id: "github",
      name: "GitHub",
      detail: "github.com/Sujalx77",
      actionLabel: "Open GitHub",
      url: "https://github.com/Sujalx77",
      copyValue: "https://github.com/Sujalx77",
      copyLabel: "Copy URL"
    }
  ]
};
