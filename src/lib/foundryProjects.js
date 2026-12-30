export const CREATORS = {
    autodave: {
        name: "AutoDave",
        url: "https://davesdelightful.dev",
        enableSupport: false, // flip to true when links are ready
        supportDefaults: {
            tip: {
                provider: "stripe",
                links: {
                    3: "https://buy.stripe.com/YOUR_3_DOLLAR_LINK",
                    5: "https://buy.stripe.com/YOUR_5_DOLLAR_LINK",
                    10: "https://buy.stripe.com/YOUR_10_DOLLAR_LINK",
                },
            },
            pwyw: {
                provider: "stripe",
                url: "https://buy.stripe.com/YOUR_PWYW_LINK",
            },
        },
    },
    wonsnot: {
        name: "Wonsnot",
        url: "https://www.patreon.com/cw/wonsnot",
        enableSupport: false, // flip to true when links are ready
        supportDefaults: {
            tip: {
                provider: "stripe",
                links: {
                    3: "https://buy.stripe.com/WONSNOT_3_DOLLAR_LINK",
                    5: "https://buy.stripe.com/WONSNOT_5_DOLLAR_LINK",
                    10: "https://buy.stripe.com/WONSNOT_10_DOLLAR_LINK",
                },
            },
            pwyw: {
                provider: "patreon",
                url: "https://www.patreon.com/cw/wonsnot",
            },
        },
    },
};

export const FOUNDRY_PROJECTS = [
    {
        slug: "daves-little-details",
        title: "Dave's Little Details",
        badge: "Macro Pack",
        category: "Macro Pack",
        status: "Live",
        iconKey: "terminal",
        ctaLabel: "Browse Macros",
        creator: CREATORS.autodave,
        description:
            "A growing collection of ready-to-use Foundry VTT macros synced straight from GitHub. Browse by pack, search the code, and copy scripts directly into your hotbar.",
        longDescription:
            "Ready-to-use Foundry VTT macros synced straight from GitHub. Find what you need, hit copy, and drop it right into your game.",
        repoOwner: "AutoDave91",
        repoName: "Daves-Little-Details",
        repoBranch: "main",
        macrosFolder: "macros",
        repoUrl: "https://github.com/AutoDave91/Daves-Little-Details/tree/main",
        manifestUrl:
            "https://github.com/AutoDave91/Daves-Little-Details/releases/latest/download/module.json",
        // mode: "tip" | "pwyw" | null
        // Links & provider pull automatically from CREATORS.autodave
        support: {
            mode: "tip",
        },
    },
    {
        slug: "pf2e-live-broadcast-bridge",
        title: "PF2e Live Broadcast Bridge",
        badge: "Module",
        category: "Module",
        status: "Planned",
        iconKey: "radio",
        ctaLabel: "View Module",
        creator: CREATORS.autodave,
        description:
            "A Foundry VTT companion module that pairs with a custom Discord audio bot to drive reactive OBS speaking overlays and a live party status dashboard. Automatically swaps rosters across rotating campaigns and links companions with their main characters.",
        footerNote: "In planning & architecture — release details coming soon.",
        repoUrl: null,
        manifestUrl: null,
        support: {
            mode: "pwyw",
        },
        features: [
            "Pairs with a custom Discord audio bot for reactive OBS speaking overlays",
            "Live party status dashboard synced from Foundry",
            "Automatically swaps rosters across rotating campaigns",
            "Links companions with their main characters",
        ],
    },
    {
        slug: "no-washout-tokens",
        title: "No Washout Tokens",
        badge: "Module",
        category: "Module",
        status: "Releasing Soon",
        iconKey: "sun",
        ctaLabel: "View Module",
        creator: CREATORS.autodave,
        description:
            "A lightweight, opt-in Foundry VTT module (v13 & v14) that caps peak colored lighting, luminosity, and light stacking directly on the GPU—keeping tokens and scenes from blowing out to white while preserving Dynamic Token Rings, overhead roofs, and fog of war. Disabled by default with zero overhead for players who leave it off.",
        footerNote: "Final testing in progress — releasing soon.",
        repoUrl: "https://github.com/AutoDave91/No-Washout-Tokens/tree/main",
        manifestUrl: "https://github.com/AutoDave91/No-Washout-Tokens/releases/latest/download/module.json",
        support: {
            mode: "tip",
        },
        features: [
            "Opt-in per client with zero overhead when disabled",
            "Keeps token artwork crisp above bright or colored lights",
            "Preserves neutral dimming in dim light and darkness",
        ],
    },
    {
        slug: "crypt-and-keg",
        title: "Crypt & Keg",
        badge: "Desktop App",
        category: "Module", // keeps the non-macro-browser template on /foundry/[slug]
        status: "Coming Soon",
        iconKey: "dices",
        ctaLabel: "View App",
        creator: CREATORS.wonsnot,
        description:
            "A standalone Windows desktop generator for procedural PF2e-compatible dungeons and multi-level taverns—complete with encounters, traps, treasure, and high-res 2D battlemaps. Exports ready-to-import Universal VTT (.dd2vtt) and Foundry VTT v14 ZIP packages.",
        longDescription:
            "Download and run locally on Windows to generate procedural dungeons and multi-level taverns with encounters, traps, treasure, and crisp 100px–280px/square battlemaps. Compatible with Pathfinder 2e and exports ready-to-import Universal VTT (.dd2vtt) and Foundry VTT v14 ZIP bundles—no GM import macro required.",
        footerNote: "Windows (.exe) release coming soon.",
        repoUrl: null,
        manifestUrl: null,
        downloadUrl: null, // swap in his release/itch.io/Patreon download link when ready
        downloadLabel: "Download (.exe)",
        support: {
            mode: "pwyw",
        },
        features: [
            "Standalone Windows executable (.exe)—runs completely locally with no browser hosting or extra setup",
            "Procedural dungeons across 5 biome themes, 6 topologies, and configurable party level (1–20), size, and encounter/treasure scaling",
            "Multi-level Tavern Mode with inns, taprooms, upper lodging, cellars, innkeeper/staff DCs, menus, named patrons, rumors, and notice board bounties",
            "High-resolution HTML5 Canvas 2D battlemap renderer (100px, 140px, 200px, or 280px per square) with separate GM and clean Player exports",
            "One-click Foundry VTT v14 ZIP export with Universal VTT (.dd2vtt) walls/doors/lights, linked JournalEntry room keys, Scene JSON, and DialogV2 Map Note placer",
            "Custom PNG asset library to upload, replace stock props/floors/doors, or save and share portable asset packs",
            "Extensible PF2e JSON datasets for bestiary creatures, magic items/runes/consumables, and traps/hazards",
        ],
    },
];

// Merges the creator's default payment links into the project's support object
export function resolveProjectSupport(project) {
    if (!project?.creator?.enableSupport || !project?.support?.mode) {
        return null;
    }

    const mode = project.support.mode; // "tip" | "pwyw"
    const modeDefaults = project.creator?.supportDefaults?.[mode] || {};

    return {
        mode,
        provider: project.support.provider || modeDefaults.provider || "stripe",
        links: project.support.links || modeDefaults.links,
        url: project.support.url || modeDefaults.url,
    };
}

export function getProjectBySlug(slug) {
    const project = FOUNDRY_PROJECTS.find((p) => p.slug === slug);
    if (!project) return null;

    return {
        ...project,
        support: resolveProjectSupport(project),
    };
}