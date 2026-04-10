/* ============================================
   Vynth Portfolio - Main Script
   ============================================ */

// ─── Project Data ───────────────────────────
// To add a new project:  just add a new object to this array.
// To remove a project:   delete its object from the array.
// Each project needs: title, description, image, badge, link, linkText.

const projects = [
    {
        title: "🍟 Steal a Food",
        description: '<span class="font-extrabold">Steal A</span> game featuring RNG food spawning, player plot systems, and buy, sell, and steal mechanics. Includes rebirth progression, custom gear systems, a food index, polished UI animations, and integrated monetization systems, and more.',
        image: "project-images/steal-a-food.png",
        badge: "90k+ VISITS",
        link: "https://www.roblox.com/games/92509145180389/Steal-a-Food",
        linkText: "Play Experience",
    },
    {
        title: "💀 Scary Admin Abuse Tower",
        description: '<span class="font-extrabold">Troll Tower</span> game built with advanced gameplay systems, including a complex chasing worm NPC and safe zones, interactive troll mechanics, and a grab-and-throw system. Features daily and playtime rewards, group only rewards, along with randomized lucky block gear systems, and more.',
        image: "project-images/scary-admin-abuse-tower.png",
        badge: "1M+ VISITS",
        link: "https://www.roblox.com/games/77747275300959/Scary-Admin-Abuse-Tower",
        linkText: "Play Experience",
    },
    {
        title: "🚀 Escape The Tsunami on Jetpack",
        description: '<span class="font-extrabold">Incremental Simulator</span> game featuring dynamic tsunami events, a jetpack movement system, and progression through egg hatching and pet systems. Includes scalable incremental mechanics and world-based progression, and more.',
        image: "project-images/escape-tsunami.png",
        badge: "800k+ VISITS",
        link: "https://www.roblox.com/games/124101752948502/Escape-The-Tsunami-on-Jetpack",
        linkText: "Play Experience",
    },
    {
        title: "☠️ Fall To Death RNG",
        description: '<span class="font-extrabold">Incremental Simulator</span> game featuring an RNG death system, a freefall system with smooth fall stats counter UI, and an auto-fall system that lets you progress while AFK. Also includes rebirths and upgrades, daily & playtime rewards, and more.',
        image: "project-images/fall-to-death.png",
        badge: "1.5M+ VISITS",
        link: "https://www.roblox.com/games/82053147548190/Fall-To-Death-RNG",
        linkText: "Play Experience",
    },
    {
        title: "💀 Climb Scary Worm Troll Tower",
        description: '<span class="font-extrabold">Troll Tower</span> game similar to the Scary Admin Abuse Tower. Includes even more complex chasing worm NPC using pathfinding API with screen effects when you`re nearby the worm, safe zones, an obstacles spawning system, and more.',
        image: "project-images/climb-scary.png",
        badge: "15k+ VISITS",
        link: "https://www.roblox.com/games/122875728333680/Climb-Scary-Worm-Troll-Tower",
        linkText: "Play Experience",
    },
];

// ─── Render Projects ────────────────────────
function renderProjects() {
    const container = document.getElementById("projects-container");
    if (!container) return;

    container.innerHTML = projects
        .map(
            (project) => `
        <a class="apple-card rounded-apple-lg overflow-hidden group w-[320px] md:w-[380px] flex flex-col flex-shrink-0"
           href="${project.link}" target="_blank">
            <div class="relative h-64 overflow-hidden bg-surface-dark">
                <img
                    alt="${project.title}"
                    class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src="${project.image}"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div class="absolute bottom-6 left-6 flex gap-2">
                    <span class="bg-white/10 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-apple-full border border-white/10 uppercase tracking-wider">
                        ${project.badge}
                    </span>
                </div>
            </div>
            <div class="p-8 flex flex-col flex-grow">
                <div>
                    <h3 class="text-xl font-bold mb-3">${project.title}</h3>
                    <p class="text-white/50 text-sm mb-8 leading-relaxed">
                        ${project.description}
                    </p>
                </div>
                <div class="mt-auto flex items-center gap-2 text-white font-semibold text-sm group-hover:text-primary transition-colors">
                    ${project.linkText}
                    <span class="material-symbols-outlined text-lg">arrow_outward</span>
                </div>
            </div>
        </a>
    `
        )
        .join("");
}

// ─── Mobile Nav Toggle ──────────────────────
function initMobileNav() {
    const toggle = document.getElementById("mobile-nav-toggle");
    const menu = document.getElementById("mobile-nav-menu");
    if (!toggle || !menu) return;

    const openMenu = () => {
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close menu");
        menu.classList.remove("opacity-0", "max-h-0", "pointer-events-none");
        menu.classList.add("opacity-100", "max-h-96");
    };

    const closeMenu = () => {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        menu.classList.remove("opacity-100", "max-h-96");
        menu.classList.add("opacity-0", "max-h-0", "pointer-events-none");
    };

    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

    toggle.addEventListener("click", (e) => {
        e.preventDefault();
        if (isOpen()) closeMenu();
        else openMenu();
    });

    // Close after tapping a menu link
    menu.addEventListener("click", (e) => {
        const link = e.target?.closest?.("a[href^='#']");
        if (link) closeMenu();
    });

    // Close on outside click
    document.addEventListener("click", (e) => {
        if (!isOpen()) return;
        if (toggle.contains(e.target) || menu.contains(e.target)) return;
        closeMenu();
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && isOpen()) closeMenu();
    });
}

// ─── Initialise ─────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
    renderProjects();
    initMobileNav();
});
