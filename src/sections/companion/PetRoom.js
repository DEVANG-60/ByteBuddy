/* ==========================================================================
   ByteBuddy - Interactive Mythological Pet Sanctuary & Living Habitat
   Sceneries, Visitable Locations, Smooth rAF Locomotion, Care Tools & 4 Mini-Games
   ========================================================================== */

import { getPetSVG, getPetMetadata, getPetStageName } from './PetSVG.js';
import { EmotionEngine, EMOTION_STATES } from './EmotionEngine.js';
import { showMythicCodex } from './MythicCodex.js';
import { showSanctuaryGamesModal } from './SanctuaryGames.js';
import { escapeHtml } from '../../main.js';

// Module-level timers & animation handles cleaned across re-renders
let autonomousRoamTimer = null;
let activeRoamRaf = null;
let arrivalBounceTimer = null;
let actionResetTimer = null;
let dancePartyTimer = null;

const raf = typeof requestAnimationFrame === 'function'
    ? requestAnimationFrame
    : (fn) => setTimeout(() => fn(Date.now()), 16);

const caf = typeof cancelAnimationFrame === 'function'
    ? cancelAnimationFrame
    : clearTimeout;

function clearSanctuaryLoops() {
    if (autonomousRoamTimer) { clearInterval(autonomousRoamTimer); autonomousRoamTimer = null; }
    if (activeRoamRaf) { caf(activeRoamRaf); activeRoamRaf = null; }
    if (arrivalBounceTimer) { clearTimeout(arrivalBounceTimer); arrivalBounceTimer = null; }
    if (actionResetTimer) { clearTimeout(actionResetTimer); actionResetTimer = null; }
    if (dancePartyTimer) { clearTimeout(dancePartyTimer); dancePartyTimer = null; }
}

/**
 * Generates rich layered SVG scenery artwork for each Sanctuary theme
 */
function buildSceneryBackdropSVG(themeId) {
    if (themeId === 'starlight') {
        return `
            <svg viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                    <linearGradient id="sky-star" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#e0e7ff"/>
                        <stop offset="52%" stop-color="#f3e8ff"/>
                        <stop offset="100%" stop-color="#e9d5ff"/>
                    </linearGradient>
                    <linearGradient id="hill-star-1" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#c4b5fd"/>
                        <stop offset="100%" stop-color="#a78bfa"/>
                    </linearGradient>
                    <linearGradient id="meadow-star" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#ddd6fe"/>
                        <stop offset="100%" stop-color="#c4b5fd"/>
                    </linearGradient>
                </defs>
                <rect width="1200" height="520" fill="url(#sky-star)"/>
                <circle cx="960" cy="88" r="44" fill="#fef08a" opacity="0.9"/>
                <circle cx="978" cy="82" r="36" fill="#e0e7ff"/>
                <path d="M0,130 Q300,65 620,125 T1200,90 L1200,195 Q880,150 560,185 T0,165 Z" fill="#ffffff" opacity="0.35"/>
                <path d="M0,255 Q260,175 560,240 T1200,205 L1200,520 L0,520 Z" fill="url(#hill-star-1)" opacity="0.52"/>
                <path d="M0,295 Q360,235 720,285 T1200,260 L1200,520 L0,520 Z" fill="url(#meadow-star)"/>
                <polygon points="110,275 128,210 146,275" fill="#8b5cf6" opacity="0.28"/>
                <polygon points="140,280 154,232 168,280" fill="#a855f7" opacity="0.32"/>
                <polygon points="1040,268 1062,192 1084,268" fill="#8b5cf6" opacity="0.26"/>
                <ellipse cx="600" cy="400" rx="510" ry="95" fill="#ede9fe" opacity="0.55"/>
            </svg>
        `;
    }

    if (themeId === 'blossom') {
        return `
            <svg viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                    <linearGradient id="sky-blossom" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#fef3c7"/>
                        <stop offset="55%" stop-color="#ffedd5"/>
                        <stop offset="100%" stop-color="#fce7f3"/>
                    </linearGradient>
                    <linearGradient id="hill-blossom" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#fda4af"/>
                        <stop offset="100%" stop-color="#f472b6"/>
                    </linearGradient>
                    <linearGradient id="meadow-blossom" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#fbcfe8"/>
                        <stop offset="100%" stop-color="#f9a8d4"/>
                    </linearGradient>
                </defs>
                <rect width="1200" height="520" fill="url(#sky-blossom)"/>
                <circle cx="240" cy="96" r="46" fill="#fde047" opacity="0.75"/>
                <circle cx="240" cy="96" r="64" fill="#fef08a" opacity="0.35"/>
                <path d="M0,255 Q290,190 610,245 T1200,210 L1200,520 L0,520 Z" fill="url(#hill-blossom)" opacity="0.38"/>
                <path d="M0,295 Q380,250 780,290 T1200,265 L1200,520 L0,520 Z" fill="url(#meadow-blossom)"/>
                <circle cx="95" cy="242" r="46" fill="#fb7185" opacity="0.3"/>
                <circle cx="135" cy="252" r="36" fill="#f472b6" opacity="0.3"/>
                <circle cx="1090" cy="240" r="50" fill="#fb7185" opacity="0.28"/>
                <ellipse cx="600" cy="410" rx="520" ry="88" fill="#fdf2f8" opacity="0.5"/>
            </svg>
        `;
    }

    if (themeId === 'lagoon') {
        return `
            <svg viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                    <linearGradient id="sky-lagoon" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#bae6fd"/>
                        <stop offset="60%" stop-color="#e0f2fe"/>
                        <stop offset="100%" stop-color="#ccfbf1"/>
                    </linearGradient>
                    <linearGradient id="water-lagoon" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="#67e8f9"/>
                        <stop offset="50%" stop-color="#5eead4"/>
                        <stop offset="100%" stop-color="#38bdf8"/>
                    </linearGradient>
                    <linearGradient id="sand-lagoon" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#a7f3d0"/>
                        <stop offset="100%" stop-color="#6ee7b7"/>
                    </linearGradient>
                </defs>
                <rect width="1200" height="520" fill="url(#sky-lagoon)"/>
                <circle cx="920" cy="84" r="38" fill="#fef9c3" opacity="0.95"/>
                <ellipse cx="290" cy="78" rx="70" ry="22" fill="#ffffff" opacity="0.72"/>
                <ellipse cx="520" cy="108" rx="88" ry="24" fill="#ffffff" opacity="0.62"/>
                <path d="M0,245 Q280,190 560,240 T1200,220 L1200,315 L0,315 Z" fill="url(#water-lagoon)" opacity="0.68"/>
                <path d="M0,290 Q320,255 680,295 T1200,275 L1200,520 L0,520 Z" fill="url(#sand-lagoon)"/>
                <path d="M90,268 Q210,260 320,270" stroke="#ffffff" stroke-width="3" fill="none" opacity="0.55"/>
                <path d="M740,264 Q890,254 1030,268" stroke="#ffffff" stroke-width="3" fill="none" opacity="0.55"/>
                <ellipse cx="600" cy="405" rx="500" ry="86" fill="#d1fae5" opacity="0.52"/>
            </svg>
        `;
    }

    // Default: 'meadow' (Emerald Meadow)
    return `
        <svg viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true">
            <defs>
                <linearGradient id="sky-meadow" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#bae6fd"/>
                    <stop offset="62%" stop-color="#e0f2fe"/>
                    <stop offset="100%" stop-color="#f0fdf4"/>
                </linearGradient>
                <linearGradient id="hill-meadow-1" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#86efac"/>
                    <stop offset="100%" stop-color="#4ade80"/>
                </linearGradient>
                <linearGradient id="meadow-ground" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#bbf7d0"/>
                    <stop offset="100%" stop-color="#86efac"/>
                </linearGradient>
            </defs>
            <rect width="1200" height="520" fill="url(#sky-meadow)"/>
            <circle cx="180" cy="86" r="40" fill="#fef08a" opacity="0.92"/>
            <ellipse cx="380" cy="82" rx="74" ry="22" fill="#ffffff" opacity="0.78"/>
            <ellipse cx="820" cy="96" rx="92" ry="24" fill="#ffffff" opacity="0.7"/>
            <path d="M0,255 Q280,180 580,245 T1200,210 L1200,520 L0,520 Z" fill="url(#hill-meadow-1)" opacity="0.48"/>
            <path d="M0,295 Q360,245 740,290 T1200,262 L1200,520 L0,520 Z" fill="url(#meadow-ground)"/>
            <ellipse cx="600" cy="408" rx="520" ry="92" fill="#dcfce7" opacity="0.58"/>
            <circle cx="160" cy="360" r="5" fill="#fef08a"/>
            <circle cx="176" cy="372" r="4" fill="#fbcfe8"/>
            <circle cx="1010" cy="348" r="5" fill="#fef08a"/>
            <circle cx="990" cy="364" r="4" fill="#ffffff"/>
        </svg>
    `;
}

/**
 * Generates dedicated close-up illustrated scenes when a specific Play Area option is selected
 */
function buildPlayAreaSceneSVG(locId) {
    if (locId === 'swing') {
        // Cozy Gazebo Scene: Sunlit pergola archway, hanging floral bench swing & fairy lanterns
        return `
            <svg viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                    <linearGradient id="gz-sky" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#dbeafe"/>
                        <stop offset="55%" stop-color="#ecfdf5"/>
                        <stop offset="100%" stop-color="#dcfce7"/>
                    </linearGradient>
                    <linearGradient id="gz-lawn" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#86efac"/>
                        <stop offset="100%" stop-color="#4ade80"/>
                    </linearGradient>
                </defs>
                <rect width="1200" height="520" fill="url(#gz-sky)"/>
                <circle cx="980" cy="84" r="46" fill="#fef08a" opacity="0.88"/>
                <path d="M0,305 Q320,255 640,295 T1200,275 L1200,520 L0,520 Z" fill="url(#gz-lawn)"/>
                <ellipse cx="600" cy="395" rx="340" ry="62" fill="#fef3c7" opacity="0.72"/>
                <!-- Timber & Floral Gazebo Frame -->
                <rect x="290" y="130" width="22" height="235" rx="6" fill="#b45309"/>
                <rect x="888" y="130" width="22" height="235" rx="6" fill="#b45309"/>
                <polygon points="245,142 600,52 955,142" fill="#059669" opacity="0.9"/>
                <polygon points="268,142 600,72 932,142" fill="#34d399" opacity="0.65"/>
                <rect x="275" y="136" width="650" height="18" rx="8" fill="#d97706"/>
                <!-- Ivy Vines & Blossoms -->
                <path d="M312,154 Q455,192 600,156 Q745,192 888,154" stroke="#10b981" stroke-width="8" fill="none" stroke-linecap="round"/>
                <circle cx="400" cy="172" r="9" fill="#f472b6"/>
                <circle cx="515" cy="176" r="8" fill="#fb7185"/>
                <circle cx="685" cy="176" r="8" fill="#fb7185"/>
                <circle cx="800" cy="172" r="9" fill="#f472b6"/>
                <!-- Hanging Swing Bench Centerpiece -->
                <line x1="510" y1="154" x2="500" y2="295" stroke="#92400e" stroke-width="4"/>
                <line x1="690" y1="154" x2="700" y2="295" stroke="#92400e" stroke-width="4"/>
                <rect x="478" y="290" width="244" height="20" rx="9" fill="#d97706"/>
                <rect x="492" y="276" width="216" height="16" rx="8" fill="#fda4af"/>
                <!-- Fairy Lanterns -->
                <circle cx="370" cy="202" r="14" fill="#fde047" opacity="0.92"/>
                <circle cx="830" cy="202" r="14" fill="#fde047" opacity="0.92"/>
            </svg>
        `;
    }

    if (locId === 'pond') {
        // Crystal Pond Scene: Lotus water cove, wooden pier, jumping koi & cascade mist
        return `
            <svg viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                    <linearGradient id="pd-sky" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#bae6fd"/>
                        <stop offset="55%" stop-color="#e0f2fe"/>
                        <stop offset="100%" stop-color="#ccfbf1"/>
                    </linearGradient>
                    <linearGradient id="pd-water" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stop-color="#38bdf8"/>
                        <stop offset="50%" stop-color="#2dd4bf"/>
                        <stop offset="100%" stop-color="#0ea5e9"/>
                    </linearGradient>
                </defs>
                <rect width="1200" height="520" fill="url(#pd-sky)"/>
                <path d="M0,255 Q300,195 620,248 T1200,220 L1200,520 L0,520 Z" fill="#86efac"/>
                <!-- Crystal Pond Cove -->
                <ellipse cx="600" cy="368" rx="465" ry="118" fill="#a7f3d0" opacity="0.72"/>
                <ellipse cx="600" cy="368" rx="430" ry="102" fill="url(#pd-water)" opacity="0.88"/>
                <ellipse cx="520" cy="355" rx="145" ry="26" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.48"/>
                <ellipse cx="725" cy="384" rx="110" ry="20" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.45"/>
                <!-- Wooden Pier / Stepping Dock -->
                <rect x="490" y="252" width="220" height="56" rx="10" fill="#d97706"/>
                <line x1="535" y1="252" x2="535" y2="308" stroke="#92400e" stroke-width="3"/>
                <line x1="600" y1="252" x2="600" y2="308" stroke="#92400e" stroke-width="3"/>
                <line x1="665" y1="252" x2="665" y2="308" stroke="#92400e" stroke-width="3"/>
                <!-- Lily Pads & Lotus Flowers -->
                <ellipse cx="345" cy="378" rx="34" ry="13" fill="#22c55e"/>
                <circle cx="345" cy="368" r="11" fill="#f472b6"/>
                <ellipse cx="835" cy="352" rx="36" ry="14" fill="#16a34a"/>
                <circle cx="835" cy="342" r="11" fill="#fbcfe8"/>
                <!-- Koi Fish Silhouettes -->
                <ellipse cx="445" cy="398" rx="22" ry="9" fill="#fb923c" transform="rotate(-12 445 398)"/>
                <ellipse cx="735" cy="392" rx="20" ry="8" fill="#f97316" transform="rotate(14 735 392)"/>
            </svg>
        `;
    }

    if (locId === 'camp') {
        // Picnic Camp Scene: Sunlit meadow clearing, gingham picnic blanket, hamper basket & bunting
        return `
            <svg viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                    <linearGradient id="cp-sky" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#fef3c7"/>
                        <stop offset="55%" stop-color="#ffedd5"/>
                        <stop offset="100%" stop-color="#dcfce7"/>
                    </linearGradient>
                    <linearGradient id="cp-grass" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#bbf7d0"/>
                        <stop offset="100%" stop-color="#86efac"/>
                    </linearGradient>
                </defs>
                <rect width="1200" height="520" fill="url(#cp-sky)"/>
                <circle cx="210" cy="86" r="44" fill="#fde047" opacity="0.88"/>
                <path d="M0,265 Q340,210 680,255 T1200,235 L1200,520 L0,520 Z" fill="url(#cp-grass)"/>
                <!-- Cozy Canopy Tent Left -->
                <polygon points="145,275 245,140 345,275" fill="#fb923c" opacity="0.9"/>
                <polygon points="205,275 245,140 285,275" fill="#fef3c7"/>
                <!-- Checkered Picnic Blanket Centerpiece -->
                <polygon points="365,335 835,335 905,442 295,442" fill="#fff1f2" stroke="#f43f5e" stroke-width="4"/>
                <polygon points="440,335 555,335 568,442 420,442" fill="#fda4af" opacity="0.55"/>
                <polygon points="650,335 765,335 805,442 665,442" fill="#fda4af" opacity="0.55"/>
                <rect x="330" y="372" width="540" height="28" fill="#fb7185" opacity="0.32"/>
                <!-- Picnic Hamper Basket & Treat Plate -->
                <rect x="705" y="325" width="76" height="48" rx="8" fill="#d97706"/>
                <rect x="700" y="317" width="86" height="14" rx="6" fill="#b45309"/>
                <circle cx="458" cy="368" r="22" fill="#ffffff" stroke="#fde68a" stroke-width="3"/>
                <circle cx="452" cy="365" r="7" fill="#f43f5e"/>
                <circle cx="466" cy="371" r="7" fill="#f59e0b"/>
                <!-- Festive Bunting -->
                <path d="M180,95 Q600,155 1020,95" stroke="#f59e0b" stroke-width="3" fill="none"/>
                <polygon points="330,115 352,118 340,142" fill="#f43f5e"/>
                <polygon points="490,126 512,128 500,152" fill="#10b981"/>
                <polygon points="665,126 688,124 676,150" fill="#0ea5e9"/>
                <polygon points="835,116 858,113 845,140" fill="#8b5cf6"/>
            </svg>
        `;
    }

    // Default: 'shrine' (Starlight Shrine Scene)
    return `
        <svg viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true">
            <defs>
                <linearGradient id="sh-sky" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#e0e7ff"/>
                    <stop offset="50%" stop-color="#ede9fe"/>
                    <stop offset="100%" stop-color="#f3e8ff"/>
                </linearGradient>
                <linearGradient id="sh-terrace" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#ddd6fe"/>
                    <stop offset="100%" stop-color="#c4b5fd"/>
                </linearGradient>
            </defs>
            <rect width="1200" height="520" fill="url(#sh-sky)"/>
            <circle cx="600" cy="115" r="54" fill="#fef08a" opacity="0.68"/>
            <path d="M0,275 Q360,220 600,255 Q840,220 1200,275 L1200,520 L0,520 Z" fill="url(#sh-terrace)"/>
            <!-- Glowing Concentric Rune Circle on Terrace -->
            <ellipse cx="600" cy="378" rx="285" ry="68" fill="#ffffff" opacity="0.38"/>
            <ellipse cx="600" cy="378" rx="240" ry="52" fill="none" stroke="#8b5cf6" stroke-width="3" stroke-dasharray="12 8" opacity="0.72"/>
            <ellipse cx="600" cy="378" rx="165" ry="34" fill="none" stroke="#f59e0b" stroke-width="2.5" opacity="0.65"/>
            <!-- Ancient Shrine Archway -->
            <rect x="425" y="130" width="26" height="178" rx="6" fill="#7c3aed"/>
            <rect x="749" y="130" width="26" height="178" rx="6" fill="#7c3aed"/>
            <rect x="382" y="114" width="436" height="22" rx="10" fill="#6d28d9"/>
            <rect x="408" y="152" width="384" height="14" rx="6" fill="#a855f7"/>
            <!-- Floating Astral Crystal Orbs -->
            <circle cx="315" cy="198" r="16" fill="#c084fc" opacity="0.82"/>
            <circle cx="885" cy="198" r="16" fill="#38bdf8" opacity="0.82"/>
            <polygon points="600,72 612,96 600,110 588,96" fill="#fbbf24"/>
        </svg>
    `;
}

export function renderPetRoom(container, stateManager) {
    const { user, pet } = stateManager.state;
    const petMeta = getPetMetadata(pet.type);

    if (!user.purchasedItems) user.purchasedItems = [];
    if (!user.activeRoomBackground) user.activeRoomBackground = 'meadow';
    if (pet.bond === undefined) pet.bond = 0;

    clearSanctuaryLoops();

    const shopItems = [
        { id: 'cloud_bed', name: 'Nimbus Cloud Cushion', cost: 40, icon: 'fa-cloud', desc: 'A dreamy cloud bed where companions snooze peacefully.' },
        { id: 'star_lantern', name: 'Starlight Crystal Lantern', cost: 80, icon: 'fa-star', desc: 'Emits gentle floating sparkles and warm ambient light.' },
        { id: 'bonsai', name: 'Mythic Sakura Bonsai', cost: 120, icon: 'fa-tree', desc: 'Blooming miniature tree dropping magical blossom petals.' },
        { id: 'fountain', name: 'Mana Spring Fountain', cost: 180, icon: 'fa-water', desc: 'Bubbling crystal water that restores companion vitality.' },
        { id: 'bell_collar', name: 'Golden Sun Chime', cost: 250, icon: 'fa-bell', desc: 'Blessed golden chime radiating celestial joy & bond.' }
    ];

    const themes = [
        {
            id: 'meadow',
            name: 'Emerald Meadow',
            particleIcon: 'fa-sparkles',
            style: 'background: linear-gradient(180deg, #bae6fd 0%, #e0f2fe 45%, #bbf7d0 46%, #86efac 100%);'
        },
        {
            id: 'starlight',
            name: 'Celestial Glade',
            particleIcon: 'fa-star',
            style: 'background: linear-gradient(180deg, #e0e7ff 0%, #f3e8ff 50%, #c4b5fd 100%);'
        },
        {
            id: 'blossom',
            name: 'Sunny Blossom',
            particleIcon: 'fa-fan',
            style: 'background: linear-gradient(180deg, #fef3c7 0%, #ffedd5 45%, #fbcfe8 46%, #f9a8d4 100%);'
        },
        {
            id: 'lagoon',
            name: 'Crystal Lagoon',
            particleIcon: 'fa-droplet',
            style: 'background: linear-gradient(180deg, #bae6fd 0%, #ccfbf1 48%, #a7f3d0 50%, #6ee7b7 100%);'
        }
    ];

    // Interactive Play Area Scenes companions can visit & interact inside
    const sanctuaryLocations = [
        {
            id: 'swing',
            name: 'Cozy Gazebo',
            sceneSubtitle: 'Shaded ivy archway with a gentle garden swing',
            sceneActionLabel: 'Sway in Breeze',
            sceneActionIcon: 'fa-wind',
            icon: 'fa-archway',
            color: '#10b981',
            bg: '#ecfdf5',
            border: '#a7f3d0',
            x: 17,
            y: 58,
            sceneX: 50,
            sceneY: 62,
            thought: 'Resting beneath the breezy floral gazebo feels peaceful! 🌿',
            toast: '🌿 Entered Cozy Gazebo! +12 Energy, +8 Mood & +6 Bond!',
            emotion: EMOTION_STATES.AFFECTIONATE,
            particleIcon: 'fa-heart',
            apply: () => {
                pet.energy = Math.min(pet.energy + 12, 100);
                pet.mood = Math.min(pet.mood + 8, 100);
                EmotionEngine.addBond(stateManager, 6);
            },
            performSceneAction: () => {
                pet.energy = Math.min(pet.energy + 8, 100);
                pet.mood = Math.min(pet.mood + 10, 100);
                EmotionEngine.addBond(stateManager, 6);
                return {
                    thought: `Swaying softly on the gazebo swing while warm petals drift! 🌿✨`,
                    toast: `🌿 Gazebo swing breeze! +8 Energy, +10 Mood & +6 Bond!`,
                    emotion: EMOTION_STATES.AFFECTIONATE,
                    effectClass: 'actor-dance',
                    motion: 'purr',
                    particleIcon: 'fa-fan'
                };
            }
        },
        {
            id: 'pond',
            name: 'Crystal Pond',
            sceneSubtitle: 'Sparkling lotus pond & friendly golden koi',
            sceneActionLabel: 'Splash & Feed Koi',
            sceneActionIcon: 'fa-fish',
            icon: 'fa-water',
            color: '#0ea5e9',
            bg: '#f0f9ff',
            border: '#bae6fd',
            x: 37,
            y: 74,
            sceneX: 50,
            sceneY: 60,
            thought: 'Splish-splash! Looking at shiny koi fish in the pond! 💧',
            toast: '💧 Entered Crystal Pond! +12 Health, +10 Mood & +6 Bond!',
            emotion: EMOTION_STATES.PLAYFUL,
            particleIcon: 'fa-droplet',
            apply: () => {
                pet.health = Math.min(pet.health + 12, 100);
                pet.mood = Math.min(pet.mood + 10, 100);
                EmotionEngine.addBond(stateManager, 6);
            },
            performSceneAction: () => {
                pet.health = Math.min(pet.health + 8, 100);
                pet.mood = Math.min(pet.mood + 10, 100);
                EmotionEngine.addBond(stateManager, 7);
                return {
                    thought: `Look!! A golden koi leaped right past the lotus lily!! 🐟💧`,
                    toast: `💧 Splashed & fed koi! +8 Health, +10 Mood & +7 Bond!`,
                    emotion: EMOTION_STATES.PLAYFUL,
                    effectClass: 'actor-hop',
                    motion: 'glide',
                    particleIcon: 'fa-droplet'
                };
            }
        },
        {
            id: 'camp',
            name: 'Picnic Camp',
            sceneSubtitle: 'Sunlit picnic blanket with berry tarts & tea',
            sceneActionLabel: 'Share Picnic Treat',
            sceneActionIcon: 'fa-apple-whole',
            icon: 'fa-basket-shopping',
            color: '#f59e0b',
            bg: '#fffbeb',
            border: '#fde68a',
            x: 65,
            y: 72,
            sceneX: 50,
            sceneY: 64,
            thought: 'Ooh, sunny picnic snacks and berry baskets!! 🍓',
            toast: '🧺 Entered Picnic Camp! +10 Health, +12 Energy & +8 Bond!',
            emotion: EMOTION_STATES.ECSTATIC,
            particleIcon: 'fa-sparkles',
            apply: () => {
                pet.health = Math.min(pet.health + 10, 100);
                pet.energy = Math.min(pet.energy + 12, 100);
                EmotionEngine.addBond(stateManager, 8);
            },
            performSceneAction: () => {
                pet.health = Math.min(pet.health + 10, 100);
                pet.energy = Math.min(pet.energy + 10, 100);
                EmotionEngine.addBond(stateManager, 8);
                return {
                    thought: `*Nom nom!* Sharing honey scones & berries with you! 🍓🍪`,
                    toast: `🧺 Picnic feast shared! +10 Health, +10 Energy & +8 Bond!`,
                    emotion: EMOTION_STATES.ECSTATIC,
                    effectClass: 'actor-hop',
                    motion: 'purr',
                    particleIcon: 'fa-cookie-bite'
                };
            }
        },
        {
            id: 'shrine',
            name: 'Starlight Shrine',
            sceneSubtitle: 'Glowing rune terrace beneath celestial orbs',
            sceneActionLabel: 'Make a Rune Wish',
            sceneActionIcon: 'fa-star',
            icon: 'fa-monument',
            color: '#8b5cf6',
            bg: '#faf5ff',
            border: '#ddd6fe',
            x: 83,
            y: 57,
            sceneX: 50,
            sceneY: 61,
            thought: 'Ancient rune light fills my spirit with wonder! ✨',
            toast: '🔮 Entered Starlight Shrine! +10 Mood, +10 Bond & +4 Care Pts!',
            emotion: EMOTION_STATES.PROUD,
            particleIcon: 'fa-star',
            apply: () => {
                pet.mood = Math.min(pet.mood + 10, 100);
                user.points = (user.points || 0) + 4;
                EmotionEngine.addBond(stateManager, 10);
            },
            performSceneAction: () => {
                pet.mood = Math.min(pet.mood + 12, 100);
                user.points = (user.points || 0) + 6;
                EmotionEngine.addBond(stateManager, 10);
                return {
                    thought: `The Starlight Shrine answered our wish with cosmic blessings!! ✨🔮`,
                    toast: `🔮 Rune Wish granted! +12 Mood, +10 Bond & +6 Care Pts!`,
                    emotion: EMOTION_STATES.ECSTATIC,
                    effectClass: 'actor-spin',
                    motion: 'glide',
                    particleIcon: 'fa-star'
                };
            }
        }
    ];

    const snacks = [
        { id: 'berry', name: 'Star Berry', icon: 'fa-apple-whole', color: '#f43f5e', statLabel: '+15 Health', apply: () => { pet.health = Math.min(pet.health + 15, 100); } },
        { id: 'biscuit', name: 'Honey Biscuit', icon: 'fa-cookie-bite', color: '#f59e0b', statLabel: '+15 Mood', apply: () => { pet.mood = Math.min(pet.mood + 15, 100); } },
        { id: 'milk', name: 'Mana Milk', icon: 'fa-mug-hot', color: '#0ea5e9', statLabel: '+20 Energy', apply: () => { pet.energy = Math.min(pet.energy + 20, 100); } }
    ];

    let isShopOpen = false;
    let isSnackTrayOpen = false;
    let activeTool = 'hand'; // 'hand', 'brush', 'sponge', 'ball', 'wand'
    let activeLocationId = null;
    let trickIndex = 0;

    // Sanctuary Roaming & Smooth Locomotion State
    let petX = 48;
    let petY = 62;
    let facingDirection = 'right';
    let isMoving = false;
    let activeMoveMotion = 'walk';
    let activeThought = '';
    let currentEmotion = EmotionEngine.computeEmotion(pet);
    let lastBrushTick = 0;
    let lastWandMoveTick = 0;
    let lastSvgSignature = '';

    function refreshQuote(emotionOverride = null) {
        const curBond = EmotionEngine.getBondInfo(pet.bond);
        activeThought = EmotionEngine.getVoiceQuote(pet.type, emotionOverride || currentEmotion, {
            name: user.username && user.username !== 'LocalUser' ? user.username : 'Friend',
            stage: pet.stage,
            bondLevel: curBond.level
        });
    }
    refreshQuote();

    function render() {
        clearSanctuaryLoops();
        lastSvgSignature = '';
        container.innerHTML = '';

        const wrapper = document.createElement('div');
        wrapper.className = `pet-room-layout ${activeLocationId ? 'in-play-scene' : ''}`;
        const activeTheme = themes.find(t => t.id === user.activeRoomBackground) || themes[0];
        wrapper.setAttribute('style', `${activeTheme.style}; position: relative; width: 100%; min-height: 640px; border-radius: var(--radius-xl); overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid var(--border-color); box-shadow: var(--shadow-lg);`);

        // Illustrated Layered Scenery Backdrop (switches to particular Play Area scene when selected)
        const sceneryBackdrop = document.createElement('div');
        sceneryBackdrop.className = 'sanctuary-scenery-backdrop';
        sceneryBackdrop.innerHTML = activeLocationId
            ? buildPlayAreaSceneSVG(activeLocationId)
            : buildSceneryBackdropSVG(activeTheme.id);
        wrapper.appendChild(sceneryBackdrop);

        // Ambient Floating Habitat Particles
        const particlesContainer = document.createElement('div');
        particlesContainer.style.cssText = 'position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 1;';
        for (let i = 0; i < 12; i++) {
            const p = document.createElement('div');
            p.style.cssText = `
                position: absolute;
                font-size: ${Math.random() * 0.75 + 0.6}rem;
                left: ${Math.random() * 94}%;
                top: ${Math.random() * 72}%;
                opacity: 0.62;
                color: ${petMeta.themeColor};
                animation: float-sparkle ${Math.random() * 2 + 2}s infinite alternate;
            `;
            p.innerHTML = `<i class="fa-solid ${activeTheme.particleIcon}"></i>`;
            particlesContainer.appendChild(p);
        }
        wrapper.appendChild(particlesContainer);

        // 1. TOP BAR: Habitats, Bond Meter, Codex, Points & Decor Shop
        const topBar = document.createElement('div');
        topBar.className = 'sanctuary-topbar';

        const themeCtrls = document.createElement('div');
        themeCtrls.className = 'sanctuary-theme-pills';
        themes.forEach(t => {
            const btn = document.createElement('button');
            btn.className = `editor-btn-small ${!activeLocationId && user.activeRoomBackground === t.id ? 'active' : ''}`;
            btn.style.cssText = `padding: 6px 11px; font-weight: 700; ${!activeLocationId && user.activeRoomBackground === t.id ? 'background: var(--accent-green); color: white; border-color: var(--accent-green-dark);' : 'background: white;'}`;
            btn.textContent = t.name;
            btn.addEventListener('click', () => {
                activeLocationId = null;
                user.activeRoomBackground = t.id;
                stateManager.saveState();
                stateManager.showToast(`Sanctuary shifted to ${t.name}! 🌸`, 'info');
                render();
            });
            themeCtrls.appendChild(btn);
        });
        topBar.appendChild(themeCtrls);

        const curBond = EmotionEngine.getBondInfo(pet.bond);
        const bondWidget = document.createElement('div');
        bondWidget.className = 'bond-meter-widget';
        bondWidget.title = `Friendship Tier: ${curBond.title} (${curBond.perk})`;
        bondWidget.innerHTML = `
            <span class="bond-icon"><i class="fa-solid ${curBond.icon}"></i></span>
            <span class="bond-title">${curBond.title}</span>
            <div class="bond-bar-bg"><div class="bond-bar-fill" style="width: ${curBond.progressPct}%;"></div></div>
            <span style="font-size: 0.75rem; font-weight: 800; color: #f43f5e;">Lv. ${curBond.level}</span>
        `;
        topBar.appendChild(bondWidget);

        const rightCtrls = document.createElement('div');
        rightCtrls.style.cssText = 'display: flex; align-items: center; gap: 8px; flex-wrap: wrap;';

        const codexBtn = document.createElement('button');
        codexBtn.className = 'editor-btn-small';
        codexBtn.style.cssText = 'padding: 6px 12px; font-weight: 700; background: white; color: var(--text-main);';
        codexBtn.innerHTML = `<i class="fa-solid fa-book-sparkles" style="color: var(--accent-purple);"></i> Codex`;
        codexBtn.addEventListener('click', () => showMythicCodex(stateManager));
        rightCtrls.appendChild(codexBtn);

        const ptsPill = document.createElement('div');
        ptsPill.id = 'sanctuary-points-pill';
        ptsPill.style.cssText = 'font-family: var(--font-header); font-weight: 800; color: var(--accent-amber-dark); font-size: 0.88rem; background: var(--accent-amber-light); padding: 6px 12px; border-radius: var(--radius-full); border: 1px solid #fde68a;';
        ptsPill.innerHTML = `<i class="fa-solid fa-coins"></i> ${user.points} pts`;
        rightCtrls.appendChild(ptsPill);

        const shopToggleBtn = document.createElement('button');
        shopToggleBtn.className = 'btn-primary';
        shopToggleBtn.style.cssText = 'padding: 7px 14px; font-size: 0.85rem;';
        shopToggleBtn.innerHTML = `<i class="fa-solid fa-store"></i> Decor Shop`;
        shopToggleBtn.addEventListener('click', () => {
            isShopOpen = !isShopOpen;
            render();
        });
        rightCtrls.appendChild(shopToggleBtn);
        topBar.appendChild(rightCtrls);
        wrapper.appendChild(topBar);

        // 2. CENTER HABITAT FIELD
        const roomCanvas = document.createElement('div');
        roomCanvas.className = `sanctuary-free-field tool-${activeTool}`;

        // Live Vitals HUD Pill (top-left of field)
        const vitalsHud = document.createElement('div');
        vitalsHud.className = 'sanctuary-vitals-hud';
        vitalsHud.id = 'sanctuary-vitals-hud';
        function refreshVitalsHud() {
            vitalsHud.innerHTML = `
                <div class="vital-chip"><i class="fa-solid fa-heart" style="color:#f43f5e;"></i> <span>${pet.health}%</span></div>
                <div class="vital-chip"><i class="fa-solid fa-bolt" style="color:#f59e0b;"></i> <span>${pet.energy}%</span></div>
                <div class="vital-chip"><i class="fa-solid fa-face-smile" style="color:#10b981;"></i> <span>${pet.mood}%</span></div>
            `;
            const ptsEl = wrapper.querySelector('#sanctuary-points-pill');
            if (ptsEl) ptsEl.innerHTML = `<i class="fa-solid fa-coins"></i> ${user.points} pts`;
        }
        refreshVitalsHud();
        roomCanvas.appendChild(vitalsHud);

        // Interactive Care Tool Dock (top-right of field)
        const toolDock = document.createElement('div');
        toolDock.className = 'sanctuary-tool-dock';
        const tools = [
            { id: 'hand', icon: 'fa-hand-sparkles', label: 'Pet / Walk', tip: 'Tap pet to cuddle, or click grass/locations to walk' },
            { id: 'brush', icon: 'fa-broom', label: 'Groom', tip: 'Brush over your companion for sparkles & mood!' },
            { id: 'sponge', icon: 'fa-soap', label: 'Bubble Bath', tip: 'Rub over your companion for a bubbly bath!' },
            { id: 'ball', icon: 'fa-basketball', label: 'Fetch Toy', tip: 'Click anywhere in the meadow to toss a toy ball!' },
            { id: 'wand', icon: 'fa-wand-magic-sparkles', label: 'Wand', tip: 'Move cursor smoothly to guide your companion!' }
        ];
        tools.forEach(tl => {
            const btn = document.createElement('button');
            btn.className = `sanctuary-tool-btn ${activeTool === tl.id ? 'active' : ''}`;
            btn.title = tl.tip;
            btn.innerHTML = `<i class="fa-solid ${tl.icon}"></i><span>${tl.label}</span>`;
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                activeTool = tl.id;
                if (tl.id === 'wand' || tl.id === 'ball') {
                    currentEmotion = EMOTION_STATES.PLAYFUL;
                } else {
                    currentEmotion = EmotionEngine.computeEmotion(pet);
                }
                stateManager.showToast(`Tool: ${tl.tip}`, 'info');
                render();
            });
            toolDock.appendChild(btn);
        });
        roomCanvas.appendChild(toolDock);

        // Play Area Scene Banner (visible when user clicks a specific Play Area option)
        const sceneBanner = document.createElement('div');
        sceneBanner.className = 'play-area-scene-banner';
        sceneBanner.id = 'play-area-scene-banner';
        roomCanvas.appendChild(sceneBanner);

        function refreshSceneBanner() {
            const loc = sanctuaryLocations.find(l => l.id === activeLocationId);
            if (!loc) {
                sceneBanner.style.display = 'none';
                sceneBanner.innerHTML = '';
                return;
            }
            sceneBanner.style.display = 'flex';
            sceneBanner.innerHTML = `
                <div class="scene-banner-info">
                    <span class="scene-banner-icon" style="background:${loc.bg}; color:${loc.color}; border-color:${loc.border};">
                        <i class="fa-solid ${loc.icon}"></i>
                    </span>
                    <div>
                        <div class="scene-banner-title">${escapeHtml(loc.name)} Scene</div>
                        <div class="scene-banner-sub">${escapeHtml(loc.sceneSubtitle)}</div>
                    </div>
                </div>
                <div class="scene-banner-actions">
                    <button type="button" class="btn-primary scene-action-btn" id="scene-special-action-btn" style="background:${loc.color}; border-color:${loc.color}; border-bottom-color:${loc.color};">
                        <i class="fa-solid ${loc.sceneActionIcon}"></i> ${escapeHtml(loc.sceneActionLabel)}
                    </button>
                    <button type="button" class="editor-btn-small" id="scene-exit-btn">
                        <i class="fa-solid fa-compass"></i> Open Field
                    </button>
                </div>
            `;

            const actBtn = sceneBanner.querySelector('#scene-special-action-btn');
            if (actBtn) {
                actBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (pet.action === 'sleeping') pet.action = 'idle';
                    const outcome = loc.performSceneAction();
                    currentEmotion = outcome.emotion;
                    activeThought = outcome.thought;
                    stateManager.saveState();
                    refreshVitalsHud();
                    spawnParticlesAtPercent(petX, petY - 8, outcome.particleIcon, loc.color, 7);
                    triggerActorEffectClass(outcome.effectClass, 950);
                    stateManager.showToast(outcome.toast, 'success');
                    updatePetActor(outcome.motion);
                });
            }
            const exitBtn = sceneBanner.querySelector('#scene-exit-btn');
            if (exitBtn) {
                exitBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    exitPlayAreaScene();
                });
            }
        }

        // Quick-Visit Play Area Bar inside field
        const locationBar = document.createElement('div');
        locationBar.className = 'sanctuary-location-bar';

        const barLabel = document.createElement('span');
        barLabel.className = 'location-bar-label';
        barLabel.innerHTML = `<i class="fa-solid fa-map-location-dot" style="color:var(--accent-green);"></i> Play Areas:`;
        locationBar.appendChild(barLabel);

        function syncLocationBarHighlight() {
            wrapper.classList.toggle('in-play-scene', Boolean(activeLocationId));
            locationBar.querySelectorAll('.location-visit-pill').forEach(pill => {
                const isOpenFieldPill = pill.dataset.locId === 'open';
                const isActive = isOpenFieldPill ? !activeLocationId : pill.dataset.locId === activeLocationId;
                pill.classList.toggle('active', isActive);
            });
            roomCanvas.querySelectorAll('.sanctuary-landmark').forEach(lm => {
                lm.classList.toggle('active', lm.dataset.locId === activeLocationId);
            });
            refreshSceneBanner();
        }

        function swapSceneBackdrop(svgMarkup) {
            sceneryBackdrop.innerHTML = svgMarkup;
            sceneryBackdrop.classList.remove('scene-transition-in');
            sceneryBackdrop.classList.add('scene-transition-in');
        }

        function exitPlayAreaScene() {
            if (!activeLocationId) return;
            activeLocationId = null;
            swapSceneBackdrop(buildSceneryBackdropSVG(activeTheme.id));
            syncLocationBarHighlight();
            currentEmotion = EmotionEngine.computeEmotion(pet);
            refreshQuote();
            updatePetActor();
            stateManager.showToast(`Returned to ${activeTheme.name} Open Field 🌿`, 'info');
        }

        const openFieldPill = document.createElement('button');
        openFieldPill.type = 'button';
        openFieldPill.className = `location-visit-pill ${!activeLocationId ? 'active' : ''}`;
        openFieldPill.dataset.locId = 'open';
        openFieldPill.innerHTML = `<i class="fa-solid fa-compass" style="color:var(--accent-green);"></i> Open Field`;
        openFieldPill.addEventListener('click', (e) => {
            e.stopPropagation();
            exitPlayAreaScene();
        });
        locationBar.appendChild(openFieldPill);

        function visitLocation(loc, clientX = null, clientY = null) {
            if (pet.action === 'sleeping') pet.action = 'idle';
            activeLocationId = loc.id;
            swapSceneBackdrop(buildPlayAreaSceneSVG(loc.id));
            syncLocationBarHighlight();
            activeThought = `Exploring the ${loc.name} scene! 🐾`;
            currentEmotion = EMOTION_STATES.CURIOUS;
            updatePetActor();

            const targetX = loc.sceneX || loc.x;
            const targetY = loc.sceneY || loc.y;

            moveToWaypoint(targetX, targetY, () => {
                loc.apply();
                currentEmotion = loc.emotion;
                activeThought = loc.thought;
                stateManager.saveState();
                refreshVitalsHud();
                if (clientX !== null && clientY !== null) {
                    spawnEffectParticles(clientX, clientY, loc.particleIcon, loc.color, 6);
                } else {
                    spawnParticlesAtPercent(targetX, targetY - 6, loc.particleIcon, loc.color, 6);
                }
                stateManager.showToast(loc.toast, 'success');
                updatePetActor('purr');
            });
        }

        sanctuaryLocations.forEach(loc => {
            // 1. Landmark directly inside habitat field (shown on Open Field)
            const landmark = document.createElement('button');
            landmark.type = 'button';
            landmark.className = `sanctuary-landmark ${activeLocationId === loc.id ? 'active' : ''}`;
            landmark.dataset.locId = loc.id;
            landmark.style.left = `${loc.x}%`;
            landmark.style.top = `${loc.y}%`;
            landmark.style.setProperty('--landmark-color', loc.color);
            landmark.style.setProperty('--landmark-bg', loc.bg);
            landmark.style.setProperty('--landmark-border', loc.border);
            landmark.title = `Open ${loc.name} Play Area Scene`;
            landmark.innerHTML = `
                <div class="landmark-icon-circle"><i class="fa-solid ${loc.icon}"></i></div>
                <span class="landmark-label">${loc.name}</span>
            `;
            landmark.addEventListener('click', (e) => {
                e.stopPropagation();
                visitLocation(loc, e.clientX, e.clientY);
            });
            roomCanvas.appendChild(landmark);

            // 2. Quick-visit Play Area bar pill
            const pill = document.createElement('button');
            pill.type = 'button';
            pill.className = `location-visit-pill ${activeLocationId === loc.id ? 'active' : ''}`;
            pill.dataset.locId = loc.id;
            pill.innerHTML = `<i class="fa-solid ${loc.icon}" style="color:${loc.color};"></i> ${loc.name}`;
            pill.addEventListener('click', (e) => {
                e.stopPropagation();
                visitLocation(loc);
            });
            locationBar.appendChild(pill);
        });
        refreshSceneBanner();
        roomCanvas.appendChild(locationBar);

        // Sanctuary Furniture Props (Decor Shop)
        if (user.purchasedItems.includes('cloud_bed')) {
            const bed = document.createElement('div');
            bed.style.cssText = 'position: absolute; bottom: 18%; left: 10%; font-size: 3rem; color: #ffffff; filter: drop-shadow(0 8px 14px rgba(0,0,0,0.14)); cursor: pointer; z-index: 6;';
            bed.innerHTML = `<i class="fa-solid fa-cloud"></i>`;
            bed.title = 'Nimbus Cloud Bed (Click to guide companion to nap)';
            bed.addEventListener('click', (e) => {
                e.stopPropagation();
                moveToWaypoint(15, 68, () => {
                    pet.action = 'sleeping';
                    pet.energy = 100;
                    currentEmotion = EMOTION_STATES.SLEEPY;
                    activeThought = `${pet.name} is dreaming among soft clouds... 💤`;
                    stateManager.saveState();
                    refreshVitalsHud();
                    stateManager.showToast(`${pet.name} snuggled into the Nimbus Cloud! Energy restored!`, 'success');
                    updatePetActor();
                });
            });
            roomCanvas.appendChild(bed);
        }

        if (user.purchasedItems.includes('star_lantern')) {
            const lantern = document.createElement('div');
            lantern.style.cssText = 'position: absolute; top: 20%; right: 10%; font-size: 2.2rem; color: #f59e0b; filter: drop-shadow(0 4px 14px rgba(245, 158, 11, 0.45)); animation: float-sparkle 2.5s infinite; cursor: pointer; z-index: 6;';
            lantern.innerHTML = `<i class="fa-solid fa-star"></i>`;
            lantern.title = 'Starlight Lantern (Click for celestial shower)';
            lantern.addEventListener('click', (e) => {
                e.stopPropagation();
                pet.mood = 100;
                currentEmotion = EMOTION_STATES.ECSTATIC;
                activeThought = `Look at all the magical starlight! ✨`;
                stateManager.saveState();
                refreshVitalsHud();
                spawnEffectParticles(e.clientX, e.clientY, 'fa-star', '#f59e0b', 6);
                stateManager.showToast('✨ Celestial sparkles shower over sanctuary! Max Mood!', 'success');
                updatePetActor();
            });
            roomCanvas.appendChild(lantern);
        }

        if (user.purchasedItems.includes('bonsai')) {
            const bonsai = document.createElement('div');
            bonsai.style.cssText = 'position: absolute; bottom: 18%; right: 10%; font-size: 2.8rem; color: #f43f5e; cursor: pointer; filter: drop-shadow(0 6px 12px rgba(0,0,0,0.12)); z-index: 6;';
            bonsai.innerHTML = `<i class="fa-solid fa-tree"></i>`;
            bonsai.title = 'Sakura Bonsai (Click to shake blossom petals)';
            bonsai.addEventListener('click', (e) => {
                e.stopPropagation();
                pet.mood = Math.min(pet.mood + 10, 100);
                currentEmotion = EMOTION_STATES.PLAYFUL;
                activeThought = `Catching falling cherry blossoms! 🌸`;
                stateManager.saveState();
                refreshVitalsHud();
                spawnEffectParticles(e.clientX, e.clientY, 'fa-fan', '#f472b6', 6);
                stateManager.showToast('🌸 Cherry blossoms shower the field!', 'info');
                updatePetActor();
            });
            roomCanvas.appendChild(bonsai);
        }

        if (user.purchasedItems.includes('fountain')) {
            const fountain = document.createElement('div');
            fountain.style.cssText = 'position: absolute; bottom: 42%; left: 7%; font-size: 2.3rem; color: #0284c7; cursor: pointer; filter: drop-shadow(0 4px 10px rgba(2, 132, 199, 0.25)); z-index: 6;';
            fountain.innerHTML = `<i class="fa-solid fa-water"></i>`;
            fountain.title = 'Mana Spring Fountain (Click to drink & restore vitality)';
            fountain.addEventListener('click', (e) => {
                e.stopPropagation();
                moveToWaypoint(13, 55, () => {
                    pet.health = 100;
                    pet.energy = 100;
                    currentEmotion = EMOTION_STATES.PROUD;
                    activeThought = `The crystal mana fountain is so refreshing! 💧`;
                    stateManager.saveState();
                    refreshVitalsHud();
                    spawnEffectParticles(e.clientX, e.clientY, 'fa-droplet', '#0ea5e9', 5);
                    stateManager.showToast('💧 Mana water restored complete health & energy!', 'success');
                    updatePetActor();
                });
            });
            roomCanvas.appendChild(fountain);
        }

        if (user.purchasedItems.includes('bell_collar')) {
            const chime = document.createElement('div');
            chime.style.cssText = 'position: absolute; top: 20%; left: 10%; font-size: 2.2rem; color: #eab308; cursor: pointer; filter: drop-shadow(0 4px 12px rgba(234, 179, 8, 0.35)); z-index: 6;';
            chime.innerHTML = `<i class="fa-solid fa-bell"></i>`;
            chime.title = 'Golden Sun Chime (Click to ring blessings)';
            chime.addEventListener('click', (e) => {
                e.stopPropagation();
                EmotionEngine.addBond(stateManager, 10);
                currentEmotion = EMOTION_STATES.AFFECTIONATE;
                activeThought = `That lovely chime warms my spirit! 💕`;
                stateManager.saveState();
                stateManager.showToast('🔔 Chime rings warmly! +10 Friendship Bond!', 'success');
                updatePetActor('purr');
            });
            roomCanvas.appendChild(chime);
        }

        // Free-Roaming Pet Actor with ground shadow
        const petActor = document.createElement('div');
        petActor.className = 'pet-free-roam-actor';
        petActor.style.left = `${petX}%`;
        petActor.style.top = `${petY}%`;

        const balloon = document.createElement('div');
        balloon.className = 'pet-speech-balloon';
        balloon.title = 'Click to hear companion thought!';
        balloon.innerHTML = `<i class="fa-solid fa-comment-dots" style="color: ${petMeta.themeColor}; margin-right: 5px;"></i>${escapeHtml(activeThought)}`;
        balloon.addEventListener('click', (e) => {
            e.stopPropagation();
            refreshQuote();
            updatePetActor();
        });
        petActor.appendChild(balloon);

        const petShadow = document.createElement('div');
        petShadow.className = 'pet-ground-shadow';
        petActor.appendChild(petShadow);

        const petVisualContainer = document.createElement('div');
        petVisualContainer.className = 'pet-svg-inner';
        petVisualContainer.style.cssText = 'width: 220px; height: 220px; position: relative;';
        petActor.appendChild(petVisualContainer);

        function updatePetActor(customMotion = null) {
            petActor.style.left = `${petX}%`;
            petActor.style.top = `${petY}%`;

            balloon.innerHTML = `<i class="fa-solid fa-comment-dots" style="color: ${petMeta.themeColor}; margin-right: 5px;"></i>${escapeHtml(activeThought)}`;

            const chosenMotion = isMoving ? activeMoveMotion : (customMotion || 'idle');
            const signature = `${pet.type}|${pet.stage}|${currentEmotion}|${pet.action || 'idle'}|${facingDirection}|${chosenMotion}`;

            if (signature !== lastSvgSignature) {
                lastSvgSignature = signature;
                petVisualContainer.innerHTML = getPetSVG(pet.type, pet.stage, currentEmotion, pet.action || 'idle', {
                    direction: facingDirection,
                    motion: chosenMotion
                });
            }
        }

        updatePetActor();

        function spawnEffectParticles(clientX, clientY, iconClass = 'fa-heart', color = '#f43f5e', count = 4) {
            const rect = roomCanvas.getBoundingClientRect();
            const relX = (rect && rect.width) ? clientX - rect.left : clientX;
            const relY = (rect && rect.height) ? clientY - rect.top : clientY;
            for (let i = 0; i < count; i++) {
                const el = document.createElement('div');
                el.className = 'floating-heart-burst';
                el.style.color = color;
                el.style.left = `${relX + (Math.random() * 48 - 24)}px`;
                el.style.top = `${relY + (Math.random() * 26 - 13)}px`;
                el.innerHTML = `<i class="fa-solid ${iconClass}"></i>`;
                roomCanvas.appendChild(el);
                setTimeout(() => el.remove(), 1400);
            }
        }

        function spawnParticlesAtPercent(pctX, pctY, iconClass = 'fa-sparkles', color = '#f59e0b', count = 5) {
            for (let i = 0; i < count; i++) {
                const el = document.createElement('div');
                el.className = 'floating-heart-burst';
                el.style.color = color;
                el.style.left = `calc(${pctX}% + ${(Math.random() * 48 - 24).toFixed(1)}px)`;
                el.style.top = `calc(${pctY}% + ${(Math.random() * 22 - 11).toFixed(1)}px)`;
                el.innerHTML = `<i class="fa-solid ${iconClass}"></i>`;
                roomCanvas.appendChild(el);
                setTimeout(() => el.remove(), 1400);
            }
        }

        function spawnWalkDust(pctX, pctY) {
            const dust = document.createElement('div');
            dust.className = 'walk-dust-puff';
            dust.style.left = `${pctX}%`;
            dust.style.top = `${Math.min(88, pctY + 11)}%`;
            dust.style.color = activeTheme.id === 'starlight' ? '#a855f7' : (activeTheme.id === 'blossom' ? '#f472b6' : '#94a3b8');
            roomCanvas.appendChild(dust);
            setTimeout(() => dust.remove(), 750);
        }

        function triggerActorEffectClass(clsName, duration = 650) {
            petActor.classList.remove('actor-hop', 'actor-spin', 'actor-dance');
            // trigger class cleanly
            petActor.classList.add(clsName);
            if (arrivalBounceTimer) clearTimeout(arrivalBounceTimer);
            arrivalBounceTimer = setTimeout(() => {
                petActor.classList.remove(clsName);
            }, duration);
        }

        function performCareInteraction(clientX, clientY, mode) {
            if (pet.action === 'sleeping') pet.action = 'idle';

            if (mode === 'brush') {
                pet.mood = Math.min(pet.mood + 8, 100);
                EmotionEngine.addBond(stateManager, 8);
                currentEmotion = EMOTION_STATES.AFFECTIONATE;
                activeThought = `*Purr...* That brushing feels heavenly! ✨`;
                spawnEffectParticles(clientX, clientY, 'fa-sparkles', '#f59e0b', 5);
                stateManager.showToast(`🪮 Groomed ${pet.name}! Coat shining (+8 Mood & +8 Bond)`, 'success');
            } else if (mode === 'sponge') {
                pet.health = Math.min(pet.health + 10, 100);
                pet.mood = Math.min(pet.mood + 10, 100);
                EmotionEngine.addBond(stateManager, 8);
                currentEmotion = EMOTION_STATES.PLAYFUL;
                activeThought = `Yay, bubbly bath sparkles! 🫧`;
                spawnEffectParticles(clientX, clientY, 'fa-circle', '#38bdf8', 6);
                stateManager.showToast(`🫧 Bubble bath complete! ${pet.name} feels fresh (+10 Health & +8 Bond)`, 'success');
            } else {
                const res = EmotionEngine.addBond(stateManager, 10);
                pet.mood = Math.min(pet.mood + 10, 100);
                currentEmotion = EMOTION_STATES.AFFECTIONATE;
                activeThought = EmotionEngine.getVoiceQuote(pet.type, EMOTION_STATES.AFFECTIONATE, {
                    name: user.username && user.username !== 'LocalUser' ? user.username : 'Friend',
                    stage: pet.stage,
                    bondLevel: res.info.level
                });
                spawnEffectParticles(clientX, clientY, 'fa-heart', '#f43f5e', 5);
                stateManager.showToast(`🐾 ${pet.name} leans into your hand with affection! (+10 Bond)`, 'success');
            }

            stateManager.saveState();
            refreshVitalsHud();
            triggerActorEffectClass('actor-hop', 520);
            updatePetActor('purr');
        }

        // Click or brush/scrub directly on Pet Actor
        petActor.addEventListener('click', (e) => {
            e.stopPropagation();
            if (activeRoamRaf) { caf(activeRoamRaf); activeRoamRaf = null; }
            isMoving = false;
            performCareInteraction(e.clientX, e.clientY, activeTool === 'brush' ? 'brush' : (activeTool === 'sponge' ? 'sponge' : 'cuddle'));
        });

        petActor.addEventListener('mousemove', (e) => {
            if (activeTool !== 'brush' && activeTool !== 'sponge') return;
            const now = Date.now();
            if (now - lastBrushTick < 420) return;
            lastBrushTick = now;
            spawnEffectParticles(
                e.clientX,
                e.clientY,
                activeTool === 'brush' ? 'fa-sparkles' : 'fa-circle',
                activeTool === 'brush' ? '#fbbf24' : '#38bdf8',
                2
            );
            currentEmotion = EMOTION_STATES.AFFECTIONATE;
            updatePetActor('purr');
        });

        roomCanvas.appendChild(petActor);

        /**
         * Smooth distance-based rAF locomotion with dust trails and arrival hop
         */
        function moveToWaypoint(targetX, targetY, onArrive = null) {
            if (activeRoamRaf) { caf(activeRoamRaf); activeRoamRaf = null; }

            const clampedX = Math.max(10, Math.min(88, targetX));
            const clampedY = Math.max(44, Math.min(80, targetY));
            const startX = petX;
            const startY = petY;
            const dx = clampedX - startX;
            const dy = clampedY - startY;
            const dist = Math.hypot(dx, dy);

            if (dist < 1.2) {
                isMoving = false;
                petX = clampedX;
                petY = clampedY;
                updatePetActor();
                if (onArrive) onArrive();
                return;
            }

            if (Math.abs(dx) > 1.2) {
                facingDirection = dx < 0 ? 'left' : 'right';
            }

            const isSkyOrWand = activeTool === 'wand' || ((pet.type === 'griffin' || pet.type === 'phoenix') && dist > 18);
            activeMoveMotion = isSkyOrWand ? 'glide' : 'walk';
            isMoving = true;
            updatePetActor(activeMoveMotion);

            const duration = Math.max(420, Math.min(1900, dist * 28));
            const startTime = Date.now();
            let lastDustTime = 0;

            function step() {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(1, elapsed / duration);
                // Cubic ease-in-out
                const eased = progress < 0.5
                    ? 4 * progress * progress * progress
                    : 1 - Math.pow(-2 * progress + 2, 3) / 2;

                petX = startX + dx * eased;
                petY = startY + dy * eased;
                petActor.style.left = `${petX}%`;
                petActor.style.top = `${petY}%`;

                const now = Date.now();
                if (now - lastDustTime > 230 && progress < 0.92) {
                    lastDustTime = now;
                    spawnWalkDust(petX, petY);
                }

                if (progress < 1) {
                    activeRoamRaf = raf(step);
                } else {
                    activeRoamRaf = null;
                    isMoving = false;
                    petX = clampedX;
                    petY = clampedY;
                    petActor.style.left = `${petX}%`;
                    petActor.style.top = `${petY}%`;
                    triggerActorEffectClass('actor-hop', 480);

                    if (onArrive) onArrive();
                    else updatePetActor();
                }
            }

            activeRoamRaf = raf(step);
        }

        function spawnWaypointMarker(x, y) {
            const marker = document.createElement('div');
            marker.className = 'habitat-waypoint-marker';
            marker.style.left = `${x}px`;
            marker.style.top = `${y}px`;
            roomCanvas.appendChild(marker);
            setTimeout(() => marker.remove(), 1400);
        }

        // Click-to-Move OR Toss Fetch Toy on Sanctuary Canvas
        roomCanvas.addEventListener('click', (e) => {
            const rect = roomCanvas.getBoundingClientRect();
            const clickX = (rect && rect.width) ? e.clientX - rect.left : 300;
            const clickY = (rect && rect.height) ? e.clientY - rect.top : 240;
            const pctX = (rect && rect.width) ? (clickX / rect.width) * 100 : 50;
            const pctY = (rect && rect.height) ? (clickY / rect.height) * 100 : 62;

            if (pet.action === 'sleeping') {
                pet.action = 'idle';
                currentEmotion = EmotionEngine.computeEmotion(pet);
            }

            if (activeTool === 'ball') {
                const ballX = Math.max(14, Math.min(84, pctX));
                const ballY = Math.max(48, Math.min(78, pctY));
                const ballEl = document.createElement('div');
                ballEl.className = 'sanctuary-fetch-ball';
                ballEl.style.left = `${ballX}%`;
                ballEl.style.top = `${ballY}%`;
                ballEl.innerHTML = `<i class="fa-solid fa-basketball"></i>`;
                roomCanvas.appendChild(ballEl);

                activeThought = `Ooh, fetch!! Watch how fast I catch it! 🎾`;
                currentEmotion = EMOTION_STATES.PLAYFUL;
                stateManager.showToast(`🎾 You tossed the toy ball! ${pet.name} dashes after it!`, 'info');

                moveToWaypoint(ballX, ballY, () => {
                    ballEl.remove();
                    pet.mood = Math.min(pet.mood + 12, 100);
                    pet.energy = Math.max(pet.energy - 5, 0);
                    user.points = (user.points || 0) + 5;
                    EmotionEngine.addBond(stateManager, 10);
                    currentEmotion = EMOTION_STATES.ECSTATIC;
                    activeThought = `Got it!! Look what I brought back! 🌟`;
                    stateManager.saveState();
                    refreshVitalsHud();
                    spawnParticlesAtPercent(ballX, ballY - 6, 'fa-star', '#f59e0b', 6);
                    stateManager.showToast(`🎾 ${pet.name} caught the toy! +10 Bond & +5 Care Pts!`, 'success');
                    triggerActorEffectClass('actor-hop', 520);
                    updatePetActor();
                });
                return;
            }

            spawnWaypointMarker(clickX, clickY);
            moveToWaypoint(pctX, pctY);
        });

        // Magic Wand Smooth Cursor Tracker
        roomCanvas.addEventListener('mousemove', (e) => {
            if (activeTool !== 'wand') return;
            const rect = roomCanvas.getBoundingClientRect();
            if (!rect || !rect.width) return;

            if (Math.random() > 0.58) {
                const star = document.createElement('div');
                star.className = 'wand-trail-star';
                star.style.left = `${e.clientX - rect.left}px`;
                star.style.top = `${e.clientY - rect.top}px`;
                star.innerHTML = `<i class="fa-solid fa-sparkles"></i>`;
                roomCanvas.appendChild(star);
                setTimeout(() => star.remove(), 800);
            }

            const now = Date.now();
            if (now - lastWandMoveTick > 480) {
                lastWandMoveTick = now;
                const pctX = ((e.clientX - rect.left) / rect.width) * 100;
                const pctY = ((e.clientY - rect.top) / rect.height) * 100;
                moveToWaypoint(pctX, pctY);
            }
        });

        // Autonomous Exploring Loop (stays gently within active scene or roams Open Field)
        autonomousRoamTimer = setInterval(() => {
            if (isMoving || pet.action === 'sleeping' || activeTool === 'wand') return;

            let targetX = Math.floor(Math.random() * 64) + 18;
            let targetY = Math.floor(Math.random() * 26) + 48;

            if (activeLocationId) {
                targetX = Math.floor(Math.random() * 40) + 30;
                targetY = Math.floor(Math.random() * 20) + 52;
            } else if (user.purchasedItems.includes('cloud_bed') && Math.random() < 0.2) {
                targetX = 18; targetY = 66;
            } else if (user.purchasedItems.includes('bonsai') && Math.random() < 0.2) {
                targetX = 78; targetY = 65;
            }

            currentEmotion = EmotionEngine.computeEmotion(pet);
            moveToWaypoint(targetX, targetY, () => {
                refreshQuote();
                updatePetActor();
            });
        }, 9000);

        wrapper.appendChild(roomCanvas);

        // Bind snack toss cleanly without destroying roomCanvas!
        const openSnackTray = () => {
            const existing = roomCanvas.querySelector('.sanctuary-snack-tray');
            if (existing) {
                existing.remove();
                isSnackTrayOpen = false;
                return;
            }
            isSnackTrayOpen = true;
            const snackBar = document.createElement('div');
            snackBar.className = 'sanctuary-snack-tray';
            snackBar.innerHTML = `<span class="snack-tray-title">Choose a treat for ${escapeHtml(pet.name)}:</span>`;
            snacks.forEach(sn => {
                const sBtn = document.createElement('button');
                sBtn.className = 'snack-item-btn';
                sBtn.innerHTML = `<i class="fa-solid ${sn.icon}" style="color:${sn.color};"></i> <strong>${sn.name}</strong> <span>${sn.statLabel}</span>`;
                sBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    isSnackTrayOpen = false;
                    snackBar.remove();

                    const treatX = Math.floor(Math.random() * 54) + 22;
                    const treatY = Math.floor(Math.random() * 24) + 50;
                    const treatEl = document.createElement('div');
                    treatEl.className = 'sanctuary-treat-item';
                    treatEl.style.left = `${treatX}%`;
                    treatEl.style.top = `${treatY}%`;
                    treatEl.style.color = sn.color;
                    treatEl.innerHTML = `<i class="fa-solid ${sn.icon}"></i>`;
                    roomCanvas.appendChild(treatEl);

                    stateManager.showToast(`🍽️ Tossed ${sn.name}! ${pet.name} scampers over!`, 'info');
                    moveToWaypoint(treatX, treatY, () => {
                        treatEl.remove();
                        pet.action = 'feeding';
                        sn.apply();
                        EmotionEngine.addBond(stateManager, 12);
                        currentEmotion = EMOTION_STATES.PLAYFUL;
                        activeThought = `*Munch munch!* ${sn.name} is delicious! 😋`;
                        stateManager.saveState();
                        refreshVitalsHud();
                        spawnParticlesAtPercent(treatX, treatY - 6, sn.icon, sn.color, 5);
                        stateManager.showToast(`${pet.name} ate ${sn.name}! (${sn.statLabel} & +12 Bond)`, 'success');
                        updatePetActor();

                        if (actionResetTimer) clearTimeout(actionResetTimer);
                        actionResetTimer = setTimeout(() => {
                            pet.action = 'idle';
                            currentEmotion = EmotionEngine.computeEmotion(pet);
                            stateManager.saveState();
                            updatePetActor();
                        }, 2200);
                    });
                });
                snackBar.appendChild(sBtn);
            });
            roomCanvas.appendChild(snackBar);
        };

        // 3. BOTTOM FOOTER BAR: Companion Status & Real-Pet Actions
        const roomFooter = document.createElement('div');
        roomFooter.className = 'sanctuary-footer-bar';
        roomFooter.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                <div style="font-size: 0.94rem; font-weight: 800; color: var(--text-main);">
                    <strong>${escapeHtml(pet.name)}</strong> • ${escapeHtml(getPetStageName(pet.type, pet.stage))} (Lv. ${pet.level})
                </div>
                <div class="emotion-badge-pill">
                    <span>Mood:</span>
                    <span style="color: ${petMeta.themeColor};">${currentEmotion.toUpperCase()}</span>
                </div>
            </div>
            <div style="display: flex; gap: 7px; flex-wrap: wrap;">
                <button class="editor-btn-small" id="toss-treat-btn"><i class="fa-solid fa-cookie-bite" style="color: var(--accent-amber);"></i> Feed Snack</button>
                <button class="editor-btn-small" id="pet-trick-btn"><i class="fa-solid fa-wand-sparkles" style="color: var(--accent-cyan);"></i> Do a Trick!</button>
                <button class="editor-btn-small" id="pet-dance-btn"><i class="fa-solid fa-music" style="color: #ec4899;"></i> Dance Party</button>
                <button class="editor-btn-small" id="pet-cuddle-btn"><i class="fa-solid fa-heart" style="color: var(--accent-coral);"></i> Cuddle</button>
                <button class="editor-btn-small" id="pet-minigame-btn"><i class="fa-solid fa-gamepad" style="color: var(--accent-green);"></i> Mini-Games (4)</button>
                <button class="editor-btn-small" id="pet-nap-btn">
                    <i class="fa-solid ${pet.action === 'sleeping' ? 'fa-sun' : 'fa-bed'}" style="color: var(--accent-purple);"></i>
                    ${pet.action === 'sleeping' ? 'Wake Up' : 'Rest'}
                </button>
            </div>
        `;

        roomFooter.querySelector('#toss-treat-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            openSnackTray();
        });

        roomFooter.querySelector('#pet-trick-btn').addEventListener('click', () => {
            if (pet.action === 'sleeping') pet.action = 'idle';
            const tricks = [
                { title: '360° Sparkle Spin', cls: 'actor-spin', quote: 'Ta-da!! Watch my dizzy mythic 360° spin!! ✨🌀' },
                { title: 'Sky-High Joy Hop', cls: 'actor-hop', quote: 'Boing!! Almost touched the floating clouds!! 🌟☁️' },
                { title: 'Twirl & Gleam Bow', cls: 'actor-spin', quote: 'A noble mythic bow for my favorite partner! 👑✨' }
            ];
            const chosen = tricks[trickIndex % tricks.length];
            trickIndex++;

            facingDirection = facingDirection === 'left' ? 'right' : 'left';
            pet.mood = Math.min(pet.mood + 8, 100);
            pet.energy = Math.max(pet.energy - 3, 0);
            EmotionEngine.addBond(stateManager, 6);
            currentEmotion = EMOTION_STATES.ECSTATIC;
            activeThought = chosen.quote;
            stateManager.saveState();
            refreshVitalsHud();
            spawnParticlesAtPercent(petX, petY - 8, 'fa-sparkles', petMeta.themeColor, 6);
            stateManager.showToast(`✨ ${pet.name} performed ${chosen.title}! (+6 Bond & +8 Mood)`, 'success');
            triggerActorEffectClass(chosen.cls, 800);
            updatePetActor();
        });

        roomFooter.querySelector('#pet-dance-btn').addEventListener('click', () => {
            if (pet.action === 'sleeping') pet.action = 'idle';
            pet.mood = Math.min(pet.mood + 10, 100);
            pet.energy = Math.max(pet.energy - 4, 0);
            EmotionEngine.addBond(stateManager, 8);
            currentEmotion = EMOTION_STATES.ECSTATIC;
            activeThought = `🎶 *Wiggle wiggle!* Sanctuary Dance Party!! 🪩✨`;
            stateManager.saveState();
            refreshVitalsHud();
            spawnParticlesAtPercent(petX, petY - 8, 'fa-music', '#ec4899', 7);
            stateManager.showToast(`🎶 ${pet.name} started a Dance Party! (+10 Mood & +8 Bond)`, 'success');
            triggerActorEffectClass('actor-dance', 2200);
            updatePetActor('purr');
            if (dancePartyTimer) clearTimeout(dancePartyTimer);
            dancePartyTimer = setTimeout(() => {
                currentEmotion = EmotionEngine.computeEmotion(pet);
                updatePetActor();
            }, 2400);
        });

        roomFooter.querySelector('#pet-cuddle-btn').addEventListener('click', () => {
            performCareInteraction(window.innerWidth / 2, window.innerHeight / 2, 'cuddle');
        });

        roomFooter.querySelector('#pet-minigame-btn').addEventListener('click', () => {
            showSanctuaryGamesModal(stateManager, () => {
                currentEmotion = EMOTION_STATES.ECSTATIC;
                activeThought = `Those Sanctuary Arcade mini-games are so much fun!! ✨🎮`;
                render();
            });
        });

        roomFooter.querySelector('#pet-nap-btn').addEventListener('click', () => {
            if (pet.action === 'sleeping') {
                pet.action = 'idle';
                currentEmotion = EmotionEngine.computeEmotion(pet);
                activeThought = `*Yawn!* Refreshed and ready to explore! ☀️`;
                stateManager.saveState();
                stateManager.showToast(`${pet.name} woke up energized! ☀️`, 'success');
            } else {
                pet.action = 'sleeping';
                pet.energy = 100;
                pet.health = 100;
                currentEmotion = EMOTION_STATES.SLEEPY;
                activeThought = `${pet.name} is napping peacefully under the warm sky... 💤`;
                stateManager.saveState();
                stateManager.showToast(`${pet.name} is taking a cozy nap... 💤`, 'info');
            }
            render();
        });

        wrapper.appendChild(roomFooter);

        if (isShopOpen) renderShopDrawer(wrapper);
        container.appendChild(wrapper);
    }

    function renderShopDrawer(roomWrapper) {
        const drawer = document.createElement('div');
        drawer.style.cssText = `
            position: absolute; top: 0; right: 0; width: 340px; max-width: 100%; height: 100%;
            background: #ffffff; border-left: 1px solid var(--border-color);
            box-shadow: -8px 0 24px rgba(15, 23, 42, 0.1); padding: 1.5rem; z-index: 35;
            display: flex; flex-direction: column; animation: slide-toast-in 0.25s ease-out;
        `;

        drawer.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 10px;">
                <h3 style="font-family: var(--font-header); font-size: 1.15rem; color: var(--text-main); margin:0;">
                    <i class="fa-solid fa-store" style="color: var(--accent-green);"></i> Sanctuary Shop
                </h3>
                <button class="editor-btn-small" id="close-shop-btn" style="padding: 4px 10px;">✕</button>
            </div>
        `;

        const list = document.createElement('div');
        list.style.cssText = 'flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 10px;';

        shopItems.forEach(item => {
            const isOwned = user.purchasedItems.includes(item.id);
            const card = document.createElement('div');
            card.style.cssText = `
                background: ${isOwned ? '#f0fdf4' : 'var(--bg-surface-soft)'};
                border: 1px solid ${isOwned ? '#bbf7d0' : 'var(--border-color)'};
                border-radius: var(--radius-md); padding: 11px; display: flex; align-items: center; gap: 10px;
            `;
            card.innerHTML = `
                <div style="width: 42px; height: 42px; border-radius: 10px; background: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 1.3rem; color: ${isOwned ? 'var(--accent-green)' : 'var(--text-muted)'}; box-shadow: var(--shadow-sm); flex-shrink:0;">
                    <i class="fa-solid ${item.icon}"></i>
                </div>
                <div style="flex: 1;">
                    <h4 style="font-size: 0.88rem; font-weight: 800; color: var(--text-main); margin:0 0 2px;">${item.name}</h4>
                    <p style="font-size: 0.74rem; color: var(--text-muted); margin:0 0 4px;">${item.desc}</p>
                    <div style="font-size: 0.78rem; font-weight: 800; color: ${isOwned ? 'var(--accent-green-dark)' : 'var(--accent-amber-dark)'};">
                        ${isOwned ? '✓ Placed in Sanctuary' : `${item.cost} Care Pts`}
                    </div>
                </div>
            `;

            if (!isOwned) {
                const buyBtn = document.createElement('button');
                buyBtn.className = 'btn-primary';
                buyBtn.style.cssText = 'padding: 6px 12px; font-size: 0.78rem;';
                buyBtn.textContent = 'Buy';
                buyBtn.addEventListener('click', () => {
                    if (user.points >= item.cost) {
                        user.points -= item.cost;
                        user.purchasedItems.push(item.id);
                        stateManager.saveState();
                        stateManager.showToast(`Purchased ${item.name}! Placed in your sanctuary. 🌸`, 'success');
                        isShopOpen = false;
                        render();
                    } else {
                        stateManager.showToast('Need more Care Points! Play mini-games or clear quests!', 'warning');
                    }
                });
                card.appendChild(buyBtn);
            }
            list.appendChild(card);
        });

        drawer.appendChild(list);
        roomWrapper.appendChild(drawer);
        drawer.querySelector('#close-shop-btn').addEventListener('click', () => {
            isShopOpen = false;
            render();
        });
    }

    render();
}
