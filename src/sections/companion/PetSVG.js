/* ==========================================================================
   ByteBuddy - Advanced Mythological Cute Pets SVG Engine
   Featuring 5 Legendary Mythological Companions with 3 Full Evolution Stages,
   10+ Nuanced Dynamic Emotions, Natural Eye-Blinking & Fluid Locomotion
   ========================================================================== */

// Helper to normalize pet type aliases
export function normalizePetType(type) {
    if (!type) return 'dragon';
    const t = type.toLowerCase();
    if (t === 'dragon' || t === 'pyra') return 'dragon';
    if (t === 'kitsune' || t === 'creative' || t === 'kitsu' || t === 'fox') return 'kitsune';
    if (t === 'griffin' || t === 'logical' || t === 'zephyr' || t === 'gryphon') return 'griffin';
    if (t === 'kirin' || t === 'unicorn' || t === 'lumina' || t === 'ai') return 'kirin';
    if (t === 'phoenix' || t === 'solara' || t === 'cyber' || t === 'bot') return 'phoenix';
    return 'dragon';
}

export function getPetStageName(type, stage = 1) {
    const key = normalizePetType(type);
    const stages = {
        dragon: ['Emberling Hatchling', 'Ignis Flame Drake', 'Celestial Pyros Sovereign'],
        kitsune: ['Spirit Fox Kit', 'Rune Vulpix', 'Divine Kyubi Nine-Tails'],
        griffin: ['Chirp Gryphlet', 'Skyclaw Gryphon', 'Thunder Sovereign Griffin'],
        kirin: ['Stardust Kirin Foal', 'Moonlit Alicorn', 'Cosmic Astral Kirin'],
        phoenix: ['Spark Pip Firebird', 'Solar Falcon', 'Immortal Sun Empress']
    };
    const list = stages[key] || stages.dragon;
    return list[Math.min(Math.max(stage - 1, 0), 2)];
}

export function getPetMetadata(type) {
    const key = normalizePetType(type);
    const meta = {
        dragon: {
            id: 'dragon',
            name: 'Pyra',
            title: 'Solar Drake',
            mythology: 'Celestial Dragon',
            element: 'Solar Flame & Python',
            themeColor: '#f97316',
            accentColor: '#fbbf24',
            bgGlow: '#fff7ed',
            badge: 'Fire Master',
            auraColor: 'rgba(249, 115, 22, 0.25)',
            desc: 'A brave dragon hatchling with warm golden horns that breathes sparks of pure computational logic.'
        },
        kitsune: {
            id: 'kitsune',
            name: 'Kitsu',
            title: 'Celestial Kitsune',
            mythology: 'Sacred Nine-Tailed Spirit Fox',
            element: 'Mystic Spirit & JavaScript',
            themeColor: '#a855f7',
            accentColor: '#f472b6',
            bgGlow: '#faf5ff',
            badge: 'Foxfire Mage',
            auraColor: 'rgba(168, 85, 247, 0.25)',
            desc: 'A divine spirit fox with floating mystical orbs, legendary nine-tail wisdom, and creative frontend magic.'
        },
        griffin: {
            id: 'griffin',
            name: 'Zephyr',
            title: 'Storm Gryphon',
            mythology: 'Mythic Sky Griffin',
            element: 'Tempest Wind & Algorithms',
            themeColor: '#0ea5e9',
            accentColor: '#38bdf8',
            bgGlow: '#f0f9ff',
            badge: 'Sky Sentinel',
            auraColor: 'rgba(14, 165, 233, 0.25)',
            desc: 'A fluffy eagle-lion hybrid cub crowned with lightning crystals that zips through complex algorithms at lightning speed.'
        },
        kirin: {
            id: 'kirin',
            name: 'Lumina',
            title: 'Astral Kirin',
            mythology: 'Celestial Unicorn / Kirin',
            element: 'Starlight & Data Architecture',
            themeColor: '#10b981',
            accentColor: '#34d399',
            bgGlow: '#ecfdf5',
            badge: 'Starlight Oracle',
            auraColor: 'rgba(16, 185, 129, 0.25)',
            desc: 'A gentle starry kirin with a glowing crystal horn and cloud hooves that brings balance and elegance to clean architecture.'
        },
        phoenix: {
            id: 'phoenix',
            name: 'Solara',
            title: 'Sun Phoenix',
            mythology: 'Immortal Solar Firebird',
            element: 'Eternal Solar & Debugging',
            themeColor: '#f43f5e',
            accentColor: '#fb923c',
            bgGlow: '#fff1f2',
            badge: 'Recompile Phoenix',
            auraColor: 'rgba(244, 63, 94, 0.25)',
            desc: 'An adorable flaming firebird chick that never gives up on errors, rising from compiler stack traces stronger than before.'
        }
    };
    return meta[key] || meta.dragon;
}

/**
 * Main SVG Generator
 * @param {string} rawType - dragon, kitsune, griffin, kirin, phoenix
 * @param {number} stage - 1 (Baby), 2 (Youth), 3 (Sovereign)
 * @param {string} mood - happy, ecstatic, proud, curious, playful, affectionate, sleepy, sad, glitched, determined
 * @param {string} action - idle, walk, glide, feeding, sleeping, training, hurt, purr, spin
 * @param {object} options - { direction: 'left'|'right', motion: 'idle'|'walk'|'glide'|'purr' }
 */
export function getPetSVG(rawType, stage = 1, mood = 'happy', action = 'idle', options = {}) {
    const type = normalizePetType(rawType);
    const validStage = Math.min(Math.max(parseInt(stage) || 1, 1), 3);
    const meta = getPetMetadata(type);
    const direction = options.direction || 'right';
    const motion = options.motion || (action === 'walk' ? 'walk' : (action === 'glide' ? 'glide' : 'idle'));

    // Motion animation class selector
    let motionClass = 'anim-pet-idle';
    if (motion === 'walk' || action === 'walk') motionClass = 'anim-pet-walk';
    else if (motion === 'glide' || action === 'glide') motionClass = 'anim-pet-glide';
    else if (motion === 'purr' || action === 'purr') motionClass = 'anim-pet-purr';
    else if (action === 'sleeping') motionClass = 'anim-pet-sleep';
    else if (mood === 'glitched') motionClass = 'anim-pet-glitch';
    else if (mood === 'curious') motionClass = 'anim-pet-curious';
    else if (mood === 'ecstatic') motionClass = 'anim-pet-ecstatic';

    // Global SVG defs with rich mythological gradients, filters, and natural motion keyframes
    const defs = `
        <defs>
            <!-- 3D Depth Drop Shadow -->
            <filter id="soft-depth" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="4" stdDeviation="3.5" flood-color="#0f172a" flood-opacity="0.12" />
            </filter>
            
            <!-- Soft Celestial Aura Glow -->
            <filter id="celestial-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            <!-- Rosy Cheek Blush Gradient -->
            <radialGradient id="blush-grad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#ff4b72" stop-opacity="0.65"/>
                <stop offset="100%" stop-color="#ff4b72" stop-opacity="0"/>
            </radialGradient>

            <!-- Deep Anime Eye Gradient -->
            <linearGradient id="eye-pupil" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#0f172a"/>
                <stop offset="45%" stop-color="#1e1b4b"/>
                <stop offset="100%" stop-color="${meta.themeColor}"/>
            </linearGradient>

            <!-- Golden Twinkle Gradient for Ecstatic Stars -->
            <linearGradient id="gold-twinkle" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fef08a"/>
                <stop offset="50%" stop-color="#fbbf24"/>
                <stop offset="100%" stop-color="#f59e0b"/>
            </linearGradient>

            <!-- Elemental Aura Gradient -->
            <radialGradient id="pet-aura-ring" cx="50%" cy="50%" r="50%">
                <stop offset="60%" stop-color="${meta.auraColor}" stop-opacity="0.4"/>
                <stop offset="100%" stop-color="${meta.auraColor}" stop-opacity="0"/>
            </radialGradient>

            <!-- Dynamic Motion & Eye Keyframes -->
            <style>
                /* Natural Organic Eye Blinking (Blinks every 3.8s) */
                @keyframes natural-blink {
                    0%, 92%, 100% { transform: scaleY(1); }
                    95% { transform: scaleY(0.08); }
                    97% { transform: scaleY(1); }
                }
                .pet-eyelids-blink {
                    animation: natural-blink 3.8s infinite ease-in-out;
                    transform-origin: 75px 68px;
                }

                /* Fluid Idle Breathing & Weight Shift */
                @keyframes pet-idle-float {
                    0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
                    33% { transform: translateY(-3.5px) rotate(-0.5deg) scale(1.008, 0.992); }
                    66% { transform: translateY(-1.5px) rotate(0.5deg) scale(0.995, 1.005); }
                }

                /* Bouncy Walking & Trotting Motion */
                @keyframes pet-walk-cycle {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    25% { transform: translateY(-7px) rotate(-3deg); }
                    50% { transform: translateY(0px) rotate(0deg); }
                    75% { transform: translateY(-7px) rotate(3deg); }
                }

                /* Graceful Gliding & Levitation */
                @keyframes pet-glide-cycle {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-9px) rotate(1.5deg); }
                }

                /* Ecstatic Joyful Celebration Dance */
                @keyframes pet-ecstatic-dance {
                    0%, 100% { transform: translateY(0) scale(1); }
                    30% { transform: translateY(-12px) scale(1.08, 0.94); }
                    60% { transform: translateY(-4px) rotate(-3deg); }
                    80% { transform: translateY(-10px) rotate(3deg); }
                }

                /* Curious Inquisitive Head-Tilt */
                @keyframes pet-curious-cycle {
                    0%, 100% { transform: translateY(0) rotate(0deg); }
                    50% { transform: translateY(-2px) rotate(4.5deg); }
                }

                /* Purring Cuddle Wiggle */
                @keyframes pet-purr-wiggle {
                    0%, 100% { transform: scale(1) translate(0, 0); }
                    25% { transform: scale(1.04) translate(-1.5px, 0.5px); }
                    75% { transform: scale(1.04) translate(1.5px, -0.5px); }
                }

                /* Gentle Sleep Breathing */
                @keyframes pet-sleep-heave {
                    0%, 100% { transform: scale(1, 1); }
                    50% { transform: scale(1.02, 0.96) translateY(2px); }
                }

                /* Glitch Shiver when error occurs */
                @keyframes pet-glitch-shiver {
                    0%, 100% { transform: translate(0, 0); }
                    20% { transform: translate(-2px, 1px); }
                    40% { transform: translate(2px, -1px); }
                    60% { transform: translate(-1.5px, -1px); }
                    80% { transform: translate(1.5px, 1px); }
                }

                /* Fluid Wings & Tails */
                @keyframes pet-wing-flap-l {
                    0%, 100% { transform: rotate(0deg); }
                    50% { transform: rotate(-9deg) translateY(-2px); }
                }
                @keyframes pet-wing-flap-r {
                    0%, 100% { transform: rotate(0deg); }
                    50% { transform: rotate(9deg) translateY(-2px); }
                }
                @keyframes pet-tail-swish {
                    0%, 100% { transform: rotate(-5deg); }
                    50% { transform: rotate(7deg); }
                }

                /* Floating Ambient Particles */
                @keyframes float-mote {
                    0%, 100% { transform: translateY(0) scale(0.9); opacity: 0.6; }
                    50% { transform: translateY(-7px) scale(1.2); opacity: 1; }
                }
                @keyframes heart-rise {
                    0% { transform: translateY(0) scale(0.6); opacity: 0; }
                    40% { opacity: 0.95; }
                    100% { transform: translateY(-24px) scale(1.1); opacity: 0; }
                }
                @keyframes sleep-z-drift {
                    0% { transform: translate(0, 0) scale(0.6); opacity: 0; }
                    50% { opacity: 0.95; }
                    100% { transform: translate(-12px, -24px) scale(1.15); opacity: 0; }
                }

                /* Animation Class Bindings */
                .anim-pet-idle { animation: pet-idle-float 3.4s ease-in-out infinite; transform-origin: 75px 125px; }
                .anim-pet-walk { animation: pet-walk-cycle 0.8s ease-in-out infinite; transform-origin: 75px 125px; }
                .anim-pet-glide { animation: pet-glide-cycle 2s ease-in-out infinite; transform-origin: 75px 125px; }
                .anim-pet-ecstatic { animation: pet-ecstatic-dance 1.4s ease-in-out infinite; transform-origin: 75px 125px; }
                .anim-pet-curious { animation: pet-curious-cycle 2.4s ease-in-out infinite; transform-origin: 75px 125px; }
                .anim-pet-purr { animation: pet-purr-wiggle 0.25s ease-in-out infinite; transform-origin: 75px 125px; }
                .anim-pet-sleep { animation: pet-sleep-heave 3.6s ease-in-out infinite; transform-origin: 75px 125px; }
                .anim-pet-glitch { animation: pet-glitch-shiver 0.3s ease-in-out infinite; transform-origin: 75px 125px; }

                .anim-wing-l { animation: pet-wing-flap-l 1.8s ease-in-out infinite; transform-origin: 45px 75px; }
                .anim-wing-r { animation: pet-wing-flap-r 1.8s ease-in-out infinite; transform-origin: 105px 75px; }
                .anim-tail { animation: pet-tail-swish 2.4s ease-in-out infinite alternate; transform-origin: 75px 110px; }
                .anim-sparkle { animation: float-mote 2.2s ease-in-out infinite; }
            </style>
        </defs>
    `;

    // Render Face Components with Nuanced Expression
    const face = renderFace(mood, action);

    // Render Floating Particle & Emotional Accessory Overlays
    const emotionDeco = renderEmotionDeco(mood, action, meta);

    // Call the specific pet artist generator
    let bodySvg = '';
    switch (type) {
        case 'dragon':
            bodySvg = renderDragon(validStage, face);
            break;
        case 'kitsune':
            bodySvg = renderKitsune(validStage, face);
            break;
        case 'griffin':
            bodySvg = renderGriffin(validStage, face);
            break;
        case 'kirin':
            bodySvg = renderKirin(validStage, face);
            break;
        case 'phoenix':
            bodySvg = renderPhoenix(validStage, face);
            break;
        default:
            bodySvg = renderDragon(validStage, face);
    }

    // Flip container direction smoothly if moving left
    const flipStyle = direction === 'left' ? 'transform: scaleX(-1); transform-origin: 75px 75px;' : '';

    return `
    <svg viewBox="0 0 150 150" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" class="bytebuddy-pet-svg" style="overflow: visible;">
        ${defs}
        <g style="${flipStyle}">
            <g class="${motionClass}">
                ${bodySvg}
                ${emotionDeco}
            </g>
        </g>
    </svg>`;
}

/* ==========================================================================
   ADVANCED EMOTIONAL FACIAL EXPRESSION ENGINE
   ========================================================================== */
function renderFace(mood = 'happy', action = 'idle', eyeX1 = 56, eyeX2 = 94, eyeY = 68, mouthY = 82) {
    // 1. SLEEPY / SLEEPING
    if (mood === 'sleepy' || action === 'sleeping') {
        return `
            <!-- Sleeping Soft Closed Eyes with peaceful curve -->
            <path d="M ${eyeX1 - 9},${eyeY} Q ${eyeX1},${eyeY + 7} ${eyeX1 + 9},${eyeY}" stroke="#1e293b" stroke-width="2.8" fill="none" stroke-linecap="round"/>
            <path d="M ${eyeX2 - 9},${eyeY} Q ${eyeX2},${eyeY + 7} ${eyeX2 + 9},${eyeY}" stroke="#1e293b" stroke-width="2.8" fill="none" stroke-linecap="round"/>
            <!-- Sleepy Rosy Blush -->
            <ellipse cx="${eyeX1}" cy="${eyeY + 8}" rx="6.5" ry="4" fill="url(#blush-grad)"/>
            <ellipse cx="${eyeX2}" cy="${eyeY + 8}" rx="6.5" ry="4" fill="url(#blush-grad)"/>
            <!-- Cute peaceful mouth -->
            <path d="M 72,${mouthY} Q 75,${mouthY + 2.5} 78,${mouthY}" stroke="#1e293b" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        `;
    }

    // 2. ECSTATIC (Victory, Level Up, Streak Mastery)
    if (mood === 'ecstatic' || action === 'celebrating') {
        return `
            <!-- Starry Shining Anime Eyes -->
            <g class="pet-eyelids-blink">
                <!-- Left Golden Twinkle Star Eye -->
                <ellipse cx="${eyeX1}" cy="${eyeY}" rx="8" ry="9.5" fill="url(#eye-pupil)"/>
                <polygon points="${eyeX1},${eyeY-6} ${eyeX1+2},${eyeY-1.5} ${eyeX1+6},${eyeY} ${eyeX1+2},${eyeY+1.5} ${eyeX1},${eyeY+6} ${eyeX1-2},${eyeY+1.5} ${eyeX1-6},${eyeY} ${eyeX1-2},${eyeY-1.5}" fill="url(#gold-twinkle)"/>
                <circle cx="${eyeX1+3}" cy="${eyeY+4}" r="1.5" fill="#ffffff"/>
                <!-- Right Golden Twinkle Star Eye -->
                <ellipse cx="${eyeX2}" cy="${eyeY}" rx="8" ry="9.5" fill="url(#eye-pupil)"/>
                <polygon points="${eyeX2},${eyeY-6} ${eyeX2+2},${eyeY-1.5} ${eyeX2+6},${eyeY} ${eyeX2+2},${eyeY+1.5} ${eyeX2},${eyeY+6} ${eyeX2-2},${eyeY+1.5} ${eyeX2-6},${eyeY} ${eyeX2-2},${eyeY-1.5}" fill="url(#gold-twinkle)"/>
                <circle cx="${eyeX2+3}" cy="${eyeY+4}" r="1.5" fill="#ffffff"/>
            </g>
            <!-- Radiantly Happy Blushing Cheeks -->
            <ellipse cx="${eyeX1 - 2}" cy="${eyeY + 8}" rx="7.5" ry="4.5" fill="#ff4b72" opacity="0.75"/>
            <circle cx="${eyeX1 - 4}" cy="${eyeY + 7}" r="1.2" fill="#ffffff"/>
            <ellipse cx="${eyeX2 + 2}" cy="${eyeY + 8}" rx="7.5" ry="4.5" fill="#ff4b72" opacity="0.75"/>
            <circle cx="${eyeX2 + 4}" cy="${eyeY + 7}" r="1.2" fill="#ffffff"/>
            <!-- Big Joyful Open Laughing Smile -->
            <path d="M 69,${mouthY - 1} Q 75,${mouthY + 8} 81,${mouthY - 1} Z" fill="#e11d48"/>
            <path d="M 71,${mouthY + 3} Q 75,${mouthY + 7} 79,${mouthY + 3} Z" fill="#fda4af"/>
        `;
    }

    // 3. AFFECTIONATE / SNUGGLY (Heart Eyes, Loving Purr)
    if (mood === 'affectionate' || action === 'purr') {
        return `
            <!-- Loving Pink Heart Eyes -->
            <g class="pet-eyelids-blink">
                <!-- Left Heart Pupil -->
                <ellipse cx="${eyeX1}" cy="${eyeY}" rx="7.5" ry="9" fill="url(#eye-pupil)"/>
                <path d="M ${eyeX1},${eyeY+3} A 2.6,2.6 0 0,0 ${eyeX1-4},${eyeY-2} A 2.6,2.6 0 0,0 ${eyeX1},${eyeY-4.8} A 2.6,2.6 0 0,0 ${eyeX1+4},${eyeY-2} Z" fill="#f43f5e" transform="scale(0.8) translate(${eyeX1*0.25}, ${eyeY*0.25})"/>
                <circle cx="${eyeX1-2}" cy="${eyeY-2}" r="1.5" fill="#ffffff"/>
                <!-- Right Heart Pupil -->
                <ellipse cx="${eyeX2}" cy="${eyeY}" rx="7.5" ry="9" fill="url(#eye-pupil)"/>
                <path d="M ${eyeX2},${eyeY+3} A 2.6,2.6 0 0,0 ${eyeX2-4},${eyeY-2} A 2.6,2.6 0 0,0 ${eyeX2},${eyeY-4.8} A 2.6,2.6 0 0,0 ${eyeX2+4},${eyeY-2} Z" fill="#f43f5e" transform="scale(0.8) translate(${eyeX2*0.25}, ${eyeY*0.25})"/>
                <circle cx="${eyeX2-2}" cy="${eyeY-2}" r="1.5" fill="#ffffff"/>
            </g>
            <!-- High Sweet Blush -->
            <ellipse cx="${eyeX1 - 2}" cy="${eyeY + 8}" rx="8" ry="5" fill="#ff70a6" opacity="0.8"/>
            <ellipse cx="${eyeX2 + 2}" cy="${eyeY + 8}" rx="8" ry="5" fill="#ff70a6" opacity="0.8"/>
            <!-- Tender Happy Smile -->
            <path d="M 70,${mouthY} Q 75,${mouthY + 5.5} 80,${mouthY}" stroke="#1e293b" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        `;
    }

    // 4. CURIOUS / INQUISITIVE (Tilted Eyebrows, Wondering Gaze)
    if (mood === 'curious') {
        return `
            <!-- Inquisitive Tilted Eyebrows -->
            <path d="M ${eyeX1 - 8},${eyeY - 9} Q ${eyeX1},${eyeY - 12} ${eyeX1 + 6},${eyeY - 6}" stroke="#0f172a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <path d="M ${eyeX2 - 6},${eyeY - 6} Q ${eyeX2},${eyeY - 9} ${eyeX2 + 8},${eyeY - 9}" stroke="#0f172a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <!-- Looking Up and Right Eyes with Shimmer -->
            <g class="pet-eyelids-blink">
                <ellipse cx="${eyeX1}" cy="${eyeY}" rx="7.5" ry="8.8" fill="url(#eye-pupil)"/>
                <circle cx="${eyeX1 + 1.5}" cy="${eyeY - 3}" r="3" fill="#ffffff"/>
                <circle cx="${eyeX1 - 2}" cy="${eyeY + 3.5}" r="1.4" fill="#ffffff"/>
                <ellipse cx="${eyeX2}" cy="${eyeY}" rx="7.5" ry="8.8" fill="url(#eye-pupil)"/>
                <circle cx="${eyeX2 + 1.5}" cy="${eyeY - 3}" r="3" fill="#ffffff"/>
                <circle cx="${eyeX2 - 2}" cy="${eyeY + 3.5}" r="1.4" fill="#ffffff"/>
            </g>
            <!-- Subtle Rosy Cheeks -->
            <ellipse cx="${eyeX1}" cy="${eyeY + 8}" rx="6" ry="3.5" fill="url(#blush-grad)"/>
            <ellipse cx="${eyeX2}" cy="${eyeY + 8}" rx="6" ry="3.5" fill="url(#blush-grad)"/>
            <!-- Cute Tilted "O" Mouth -->
            <ellipse cx="76" cy="${mouthY + 1}" rx="3.5" ry="4" fill="#e11d48"/>
        `;
    }

    // 5. PLAYFUL / MISCHIEVOUS (Winking Eye & Tongue Blep)
    if (mood === 'playful') {
        return `
            <!-- Left Winking Eye -->
            <path d="M ${eyeX1 - 8},${eyeY} Q ${eyeX1},${eyeY - 7} ${eyeX1 + 8},${eyeY}" stroke="#1e293b" stroke-width="3.2" fill="none" stroke-linecap="round"/>
            <!-- Right Big Sparkling Open Eye -->
            <g class="pet-eyelids-blink">
                <ellipse cx="${eyeX2}" cy="${eyeY}" rx="7.8" ry="9.2" fill="url(#eye-pupil)"/>
                <circle cx="${eyeX2 - 2.5}" cy="${eyeY - 3}" r="3" fill="#ffffff"/>
                <circle cx="${eyeX2 + 2.5}" cy="${eyeY + 3.5}" r="1.5" fill="#ffffff"/>
            </g>
            <!-- Blushing Cheeks -->
            <ellipse cx="${eyeX1 - 2}" cy="${eyeY + 8}" rx="6.5" ry="4" fill="#ff70a6" opacity="0.65"/>
            <ellipse cx="${eyeX2 + 2}" cy="${eyeY + 8}" rx="6.5" ry="4" fill="#ff70a6" opacity="0.65"/>
            <!-- Cheeky Smile with Tongue Out (Blep) -->
            <path d="M 69,${mouthY} Q 75,${mouthY + 5} 81,${mouthY}" stroke="#1e293b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <path d="M 74,${mouthY + 2} Q 76,${mouthY + 7} 78,${mouthY + 2} Z" fill="#ff4b72"/>
        `;
    }

    // 6. PROUD (Confident Head Held High)
    if (mood === 'proud') {
        return `
            <!-- Confident Eyebrows -->
            <path d="M ${eyeX1 - 7},${eyeY - 8} L ${eyeX1 + 6},${eyeY - 6}" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M ${eyeX2 - 6},${eyeY - 6} L ${eyeX2 + 7},${eyeY - 8}" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
            <!-- Radiant Confident Eyes -->
            <g class="pet-eyelids-blink">
                <ellipse cx="${eyeX1}" cy="${eyeY}" rx="7.4" ry="8.8" fill="url(#eye-pupil)"/>
                <circle cx="${eyeX1 - 2}" cy="${eyeY - 2.8}" r="2.8" fill="#ffffff"/>
                <circle cx="${eyeX1 + 2.5}" cy="${eyeY + 3.2}" r="1.3" fill="#ffffff"/>
                <ellipse cx="${eyeX2}" cy="${eyeY}" rx="7.4" ry="8.8" fill="url(#eye-pupil)"/>
                <circle cx="${eyeX2 - 2}" cy="${eyeY - 2.8}" r="2.8" fill="#ffffff"/>
                <circle cx="${eyeX2 + 2.5}" cy="${eyeY + 3.2}" r="1.3" fill="#ffffff"/>
            </g>
            <ellipse cx="${eyeX1 - 2}" cy="${eyeY + 8}" rx="6.5" ry="3.8" fill="url(#blush-grad)"/>
            <ellipse cx="${eyeX2 + 2}" cy="${eyeY + 8}" rx="6.5" ry="3.8" fill="url(#blush-grad)"/>
            <!-- Proud Confident Smile -->
            <path d="M 70,${mouthY} Q 75,${mouthY + 5} 80,${mouthY}" stroke="#1e293b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        `;
    }

    // 7. GLITCHED / HURT / DIZZY (Compiler Error, Bug Attack)
    if (mood === 'glitched' || action === 'hurt') {
        return `
            <!-- Dizzy Spiral Swirl Pupils @_@ -->
            <g transform="translate(${eyeX1}, ${eyeY})">
                <circle cx="0" cy="0" r="7" fill="#f8fafc" stroke="#ef4444" stroke-width="1.5"/>
                <path d="M 0,0 m -4,0 a 4,4 0 1,0 8,0 a 4,4 0 1,0 -8,0 m 2,0 a 2,2 0 1,1 4,0" stroke="#ef4444" stroke-width="1.6" fill="none"/>
            </g>
            <g transform="translate(${eyeX2}, ${eyeY})">
                <circle cx="0" cy="0" r="7" fill="#f8fafc" stroke="#ef4444" stroke-width="1.5"/>
                <path d="M 0,0 m -4,0 a 4,4 0 1,0 8,0 a 4,4 0 1,0 -8,0 m 2,0 a 2,2 0 1,1 4,0" stroke="#ef4444" stroke-width="1.6" fill="none"/>
            </g>
            <!-- Forehead Band-Aid -->
            <rect x="71" y="44" width="14" height="6" rx="2" fill="#fed7aa" stroke="#fb923c" stroke-width="0.8" transform="rotate(-15 78 47)"/>
            <!-- Wavy Dazed Mouth -->
            <path d="M 68,${mouthY + 1} Q 72,${mouthY - 2} 75,${mouthY + 1} Q 78,${mouthY + 4} 82,${mouthY + 1}" stroke="#1e293b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        `;
    }

    // 8. SAD (Low Health, Neglected Days)
    if (mood === 'sad') {
        return `
            <!-- Big Glossy Anime Teary Eyes -->
            <ellipse cx="${eyeX1}" cy="${eyeY}" rx="7.2" ry="8.6" fill="#1e1b4b"/>
            <circle cx="${eyeX1 - 2.5}" cy="${eyeY - 2.5}" r="2.8" fill="#ffffff"/>
            <circle cx="${eyeX1 + 2.5}" cy="${eyeY + 3.5}" r="1.5" fill="#38bdf8"/>
            <ellipse cx="${eyeX2}" cy="${eyeY}" rx="7.2" ry="8.6" fill="#1e1b4b"/>
            <circle cx="${eyeX2 - 2.5}" cy="${eyeY - 2.5}" r="2.8" fill="#ffffff"/>
            <circle cx="${eyeX2 + 2.5}" cy="${eyeY + 3.5}" r="1.5" fill="#38bdf8"/>
            <!-- Teardrop glistening -->
            <path d="M ${eyeX2 + 7},${eyeY + 4} Q ${eyeX2 + 10},${eyeY + 9} ${eyeX2 + 7},${eyeY + 12} Q ${eyeX2 + 4},${eyeY + 9} ${eyeX2 + 7},${eyeY + 4} Z" fill="#38bdf8"/>
            <!-- Quivering Sad Mouth -->
            <path d="M 71,${mouthY + 3} Q 75,${mouthY - 2} 79,${mouthY + 3}" stroke="#1e293b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        `;
    }

    // 9. DETERMINED / TRAINING (Focused Sharp Gaze)
    if (mood === 'determined' || action === 'training') {
        return `
            <!-- Sharp Fierce Eyebrows -->
            <path d="M ${eyeX1 - 8},${eyeY - 8} L ${eyeX1 + 5},${eyeY - 5}" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M ${eyeX2 + 8},${eyeY - 8} L ${eyeX2 - 5},${eyeY - 5}" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/>
            <!-- Determined Pupils -->
            <g class="pet-eyelids-blink">
                <ellipse cx="${eyeX1}" cy="${eyeY}" rx="6.8" ry="7.8" fill="url(#eye-pupil)"/>
                <circle cx="${eyeX1 + 1.5}" cy="${eyeY - 2}" r="2.2" fill="#ffffff"/>
                <ellipse cx="${eyeX2}" cy="${eyeY}" rx="6.8" ry="7.8" fill="url(#eye-pupil)"/>
                <circle cx="${eyeX2 + 1.5}" cy="${eyeY - 2}" r="2.2" fill="#ffffff"/>
            </g>
            <!-- Sweat Drop of Dedication -->
            <path d="M ${eyeX1 - 12},${eyeY - 4} Q ${eyeX1 - 10},${eyeY + 2} ${eyeX1 - 12},${eyeY + 4} Q ${eyeX1 - 14},${eyeY + 2} ${eyeX1 - 12},${eyeY - 4} Z" fill="#38bdf8" opacity="0.85"/>
            <!-- Determined Smirk -->
            <path d="M 71,${mouthY} Q 75,${mouthY + 4} 79,${mouthY}" stroke="#1e293b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        `;
    }

    // 10. FEEDING (Munching Delicious Treats)
    if (action === 'feeding') {
        return `
            <!-- Happy Munching Eyes -->
            <path d="M ${eyeX1 - 7},${eyeY + 2} Q ${eyeX1},${eyeY - 6} ${eyeX1 + 7},${eyeY + 2}" stroke="#1e293b" stroke-width="3" fill="none" stroke-linecap="round"/>
            <path d="M ${eyeX2 - 7},${eyeY + 2} Q ${eyeX2},${eyeY - 6} ${eyeX2 + 7},${eyeY + 2}" stroke="#1e293b" stroke-width="3" fill="none" stroke-linecap="round"/>
            <ellipse cx="${eyeX1 - 1}" cy="${eyeY + 8}" rx="7" ry="4" fill="#ff80ab" opacity="0.6"/>
            <ellipse cx="${eyeX2 + 1}" cy="${eyeY + 8}" rx="7" ry="4" fill="#ff80ab" opacity="0.6"/>
            <!-- Open Chomping Mouth -->
            <ellipse cx="75" cy="${mouthY + 1}" rx="5.5" ry="5" fill="#f43f5e"/>
            <path d="M 72,${mouthY + 3} Q 75,${mouthY} 78,${mouthY + 3}" fill="#fda4af"/>
        `;
    }

    // DEFAULT: JOYFUL & VIBRANT (Large Anime Sparkle Eyes with Double Highlights)
    return `
        <g class="pet-eyelids-blink">
            <!-- Left Eye with Double Highlights & Shimmer -->
            <ellipse cx="${eyeX1}" cy="${eyeY}" rx="7.4" ry="9" fill="url(#eye-pupil)"/>
            <circle cx="${eyeX1 - 2.2}" cy="${eyeY - 3}" r="3" fill="#ffffff"/>
            <circle cx="${eyeX1 + 2.5}" cy="${eyeY + 3.2}" r="1.4" fill="#ffffff"/>
            <circle cx="${eyeX1 - 1}" cy="${eyeY + 4}" r="0.8" fill="#ffffff" opacity="0.8"/>
            <!-- Right Eye with Double Highlights & Shimmer -->
            <ellipse cx="${eyeX2}" cy="${eyeY}" rx="7.4" ry="9" fill="url(#eye-pupil)"/>
            <circle cx="${eyeX2 - 2.2}" cy="${eyeY - 3}" r="3" fill="#ffffff"/>
            <circle cx="${eyeX2 + 2.5}" cy="${eyeY + 3.2}" r="1.4" fill="#ffffff"/>
            <circle cx="${eyeX2 - 1}" cy="${eyeY + 4}" r="0.8" fill="#ffffff" opacity="0.8"/>
        </g>
        <!-- Rosy Blush Cheeks -->
        <ellipse cx="${eyeX1 - 2}" cy="${eyeY + 8}" rx="6.5" ry="3.8" fill="url(#blush-grad)"/>
        <ellipse cx="${eyeX2 + 2}" cy="${eyeY + 8}" rx="6.5" ry="3.8" fill="url(#blush-grad)"/>
        <!-- Sweet Friendly Smile -->
        <path d="M 71,${mouthY} Q 75,${mouthY + 4.5} 79,${mouthY}" stroke="#1e293b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    `;
}

/* ==========================================================================
   DYNAMIC EMOTIONAL PARTICLES & ACCESSORY DECORATIONS
   ========================================================================== */
function renderEmotionDeco(mood = 'happy', action = 'idle', meta = {}) {
    let deco = '';

    // Affectionate: Rising Hearts
    if (mood === 'affectionate' || action === 'purr') {
        deco += `
            <g style="animation: heart-rise 2.2s infinite ease-out;">
                <path d="M 32,45 A 3,3 0 0,0 26,45 A 3,3 0 0,0 29,49 L 32,52 L 35,49 A 3,3 0 0,0 32,45 Z" fill="#f43f5e"/>
            </g>
            <g style="animation: heart-rise 2.2s 0.7s infinite ease-out;">
                <path d="M 118,40 A 3.5,3.5 0 0,0 111,40 A 3.5,3.5 0 0,0 114.5,44.5 L 118,48 L 121.5,44.5 A 3.5,3.5 0 0,0 118,40 Z" fill="#ec4899"/>
            </g>
        `;
    }

    // Ecstatic: Sparkling Confetti & Twinkles
    if (mood === 'ecstatic' || action === 'celebrating') {
        deco += `
            <g class="anim-sparkle">
                <polygon points="26,38 28,42 32,42 29,45 30,49 26,46 22,49 23,45 20,42 24,42" fill="#facc15"/>
                <polygon points="124,34 126,38 130,38 127,41 128,45 124,42 120,45 121,41 118,38 122,38" fill="#facc15"/>
                <circle cx="75" cy="18" r="3" fill="#fde047"/>
            </g>
        `;
    }

    // Curious: Thinking Lightbulb / Spark
    if (mood === 'curious') {
        deco += `
            <g class="anim-sparkle" transform="translate(108, 28)">
                <circle cx="6" cy="6" r="6" fill="#fef08a" opacity="0.8"/>
                <path d="M 6,3 L 6,9 M 3,6 L 9,6" stroke="#f59e0b" stroke-width="1.4" stroke-linecap="round"/>
            </g>
        `;
    }

    // Sleepy: Drifting Zzz
    if (mood === 'sleepy' || action === 'sleeping') {
        deco += `
            <g style="animation: sleep-z-drift 2.8s infinite ease-out;">
                <text x="108" y="44" font-family="'Nunito', sans-serif" font-weight="900" font-size="14" fill="#8b5cf6">Z</text>
                <text x="118" y="32" font-family="'Nunito', sans-serif" font-weight="900" font-size="11" fill="#a855f7">z</text>
                <text x="126" y="22" font-family="'Nunito', sans-serif" font-weight="900" font-size="8" fill="#c084fc">z</text>
            </g>
        `;
    }

    // Feeding: Star Cookie & Crumbs
    if (action === 'feeding') {
        deco += `
            <g transform="translate(68, 92)" style="animation: chew-snack 1.2s infinite ease-in-out;">
                <polygon points="7,0 9,5 14,5 10,8 12,13 7,10 2,13 4,8 0,5 5,5" fill="#f59e0b" stroke="#d97706" stroke-width="0.8"/>
                <circle cx="-4" cy="14" r="1.4" fill="#d97706" opacity="0.7"/>
                <circle cx="16" cy="12" r="1.1" fill="#d97706" opacity="0.7"/>
            </g>
        `;
    }

    // Training: Focus Aura
    if (action === 'training' || mood === 'determined') {
        deco += `
            <g class="anim-sparkle">
                <polygon points="25,55 27,60 32,60 28,63 30,68 25,65 20,68 22,63 18,60 23,60" fill="#facc15"/>
                <polygon points="126,50 128,54 132,54 129,57 130,61 126,59 122,61 123,57 120,54 124,54" fill="#facc15"/>
            </g>
        `;
    }

    return deco;
}

/* ==========================================================================
   1. PYRA THE SOLAR DRAKE (Mythological Celestial Dragon)
   ========================================================================== */
function renderDragon(stage, face) {
    if (stage === 1) {
        // --- STAGE 1: Emberling Hatchling (Chubby Baby Dragon) ---
        return `
            <!-- Soft Under Shadow -->
            <ellipse cx="75" cy="132" rx="34" ry="7" fill="#0f172a" opacity="0.12"/>
            
            <!-- Tail with gentle flame tip -->
            <path d="M 46,114 Q 28,118 20,102 Q 18,92 26,88 Q 30,96 42,106 Z" fill="#fb923c" class="anim-tail"/>
            <!-- Baby Tail Flame -->
            <path d="M 20,92 Q 14,84 20,78 Q 28,84 22,96 Z" fill="#f59e0b" class="anim-sparkle"/>
            <circle cx="20" cy="85" r="2.5" fill="#fef08a"/>

            <!-- Tiny Dragon Wings (Left & Right) with Flame Edge -->
            <g class="anim-wing-l">
                <path d="M 44,78 Q 24,64 26,52 Q 38,62 46,72 Z" fill="#ea580c"/>
                <path d="M 42,75 Q 30,66 32,58 Q 38,66 44,72 Z" fill="#f97316"/>
            </g>
            <g class="anim-wing-r">
                <path d="M 106,78 Q 126,64 124,52 Q 112,62 104,72 Z" fill="#ea580c"/>
                <path d="M 108,75 Q 120,66 118,58 Q 112,66 106,72 Z" fill="#f97316"/>
            </g>

            <!-- Chubby Dragon Body & Feet -->
            <ellipse cx="75" cy="100" rx="36" ry="30" fill="#f97316" filter="url(#soft-depth)"/>
            <ellipse cx="52" cy="126" rx="9" ry="6" fill="#ea580c"/>
            <ellipse cx="98" cy="126" rx="9" ry="6" fill="#ea580c"/>
            <!-- Claws -->
            <circle cx="48" cy="128" r="1.5" fill="#ffffff"/>
            <circle cx="52" cy="129" r="1.5" fill="#ffffff"/>
            <circle cx="56" cy="128" r="1.5" fill="#ffffff"/>
            <circle cx="94" cy="128" r="1.5" fill="#ffffff"/>
            <circle cx="98" cy="129" r="1.5" fill="#ffffff"/>
            <circle cx="102" cy="128" r="1.5" fill="#ffffff"/>

            <!-- Soft Creamy Golden Belly Scales -->
            <ellipse cx="75" cy="104" rx="22" ry="18" fill="#fef08a"/>
            <path d="M 62,98 Q 75,103 88,98" stroke="#f59e0b" stroke-width="1.6" fill="none" stroke-linecap="round"/>
            <path d="M 64,106 Q 75,111 86,106" stroke="#f59e0b" stroke-width="1.6" fill="none" stroke-linecap="round"/>

            <!-- Baby Dragon Head -->
            <ellipse cx="75" cy="72" rx="36" ry="32" fill="#f97316"/>

            <!-- Golden Dragon Horns -->
            <path d="M 50,50 Q 42,32 52,22 Q 58,34 56,48 Z" fill="#f59e0b" stroke="#d97706" stroke-width="0.8"/>
            <path d="M 100,50 Q 108,32 98,22 Q 92,34 94,48 Z" fill="#f59e0b" stroke="#d97706" stroke-width="0.8"/>

            <!-- Forehead Solar Gem -->
            <path d="M 75,46 Q 71,52 75,56 Q 79,52 75,46 Z" fill="#facc15"/>

            <!-- Face Expressions -->
            ${face}
        `;
    }

    if (stage === 2) {
        // --- STAGE 2: Ignis Flame Drake (Youthful, Adventurous Dragon) ---
        return `
            <ellipse cx="75" cy="134" rx="38" ry="7.5" fill="#0f172a" opacity="0.14"/>
            
            <!-- Long Sweeping Dragon Tail with Dual Flames -->
            <path d="M 42,112 Q 16,120 10,95 Q 8,80 18,74 Q 24,84 38,102 Z" fill="#c2410c" class="anim-tail"/>
            <!-- Flaming Tail Tip -->
            <path d="M 12,78 Q 2,64 12,54 Q 24,66 18,80 Z" fill="#f97316" class="anim-sparkle"/>
            <path d="M 14,72 Q 8,62 14,56 Q 20,62 16,74 Z" fill="#fef08a"/>

            <!-- Flared Layered Wings -->
            <g class="anim-wing-l">
                <path d="M 45,74 Q 10,50 14,32 Q 32,46 48,66 Z" fill="#9a3412"/>
                <path d="M 45,72 Q 18,54 22,40 Q 36,52 48,68 Z" fill="#ea580c"/>
                <path d="M 45,70 Q 26,58 30,48 Q 40,58 48,68 Z" fill="#fb923c"/>
            </g>
            <g class="anim-wing-r">
                <path d="M 105,74 Q 140,50 136,32 Q 118,46 102,66 Z" fill="#9a3412"/>
                <path d="M 105,72 Q 132,54 128,40 Q 114,52 102,68 Z" fill="#ea580c"/>
                <path d="M 105,70 Q 124,58 120,48 Q 110,58 102,68 Z" fill="#fb923c"/>
            </g>

            <!-- Stronger Drake Body -->
            <ellipse cx="75" cy="98" rx="35" ry="32" fill="#ea580c" filter="url(#soft-depth)"/>
            <!-- Claws & Stance -->
            <ellipse cx="50" cy="126" rx="10" ry="6.5" fill="#c2410c"/>
            <ellipse cx="100" cy="126" rx="10" ry="6.5" fill="#c2410c"/>

            <!-- Golden Plated Belly Armor -->
            <path d="M 60,86 Q 75,82 90,86 L 86,120 Q 75,124 64,120 Z" fill="#fef08a"/>
            <line x1="62" y1="95" x2="88" y2="95" stroke="#f59e0b" stroke-width="1.8"/>
            <line x1="64" y1="104" x2="86" y2="104" stroke="#f59e0b" stroke-width="1.8"/>
            <line x1="66" y1="113" x2="84" y2="113" stroke="#f59e0b" stroke-width="1.8"/>

            <!-- Dragon Head -->
            <ellipse cx="75" cy="68" rx="36" ry="30" fill="#ea580c"/>

            <!-- Spiraling Drake Horns with Ember Highlights -->
            <path d="M 46,46 Q 30,22 44,10 Q 52,24 52,42 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
            <path d="M 104,46 Q 120,22 106,10 Q 98,24 98,42 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
            
            <!-- Ear Fins -->
            <polygon points="38,62 26,56 36,70" fill="#f97316"/>
            <polygon points="112,62 124,56 114,70" fill="#f97316"/>

            <!-- Cheek Sparkle Crystals -->
            <polygon points="44,76 46,79 44,82 42,79" fill="#fde047"/>
            <polygon points="106,76 108,79 106,82 104,79" fill="#fde047"/>

            <!-- Face Expressions -->
            ${face}
        `;
    }

    // --- STAGE 3: Celestial Pyros Sovereign (Ascended Mythic Dragon King) ---
    return `
        <!-- Floating Celestial Magic Ground Ring -->
        <ellipse cx="75" cy="136" rx="46" ry="8" fill="#f59e0b" opacity="0.25"/>
        <ellipse cx="75" cy="136" rx="38" ry="6" fill="#0f172a" opacity="0.18"/>

        <!-- Radiant Solar Halo Aura Behind Head -->
        <circle cx="75" cy="62" r="54" fill="none" stroke="#fde047" stroke-width="2.5" stroke-dasharray="8 4" opacity="0.75" class="anim-sparkle"/>
        <circle cx="75" cy="62" r="46" fill="#fff7ed" opacity="0.2"/>

        <!-- Majestic Dragon Tail with Golden Rings -->
        <path d="M 40,110 Q 8,118 4,88 Q 2,68 14,60 Q 22,74 36,98 Z" fill="#9a3412" class="anim-tail"/>
        <!-- Massive Celestial Tail Flame -->
        <path d="M 8,64 Q -4,42 8,28 Q 24,46 16,68 Z" fill="#f97316" class="anim-sparkle"/>
        <path d="M 10,58 Q 2,42 10,34 Q 18,44 14,60 Z" fill="#fef08a"/>

        <!-- Massive Regal Feather-Scaled Wings with Star Crystals -->
        <g class="anim-wing-l">
            <path d="M 44,72 Q -8,40 2,12 Q 26,30 48,60 Z" fill="#7c2d12"/>
            <path d="M 44,70 Q 2,42 12,22 Q 32,38 48,62 Z" fill="#c2410c"/>
            <path d="M 44,68 Q 12,46 22,30 Q 38,44 48,64 Z" fill="#f97316"/>
            <circle cx="2" cy="14" r="3" fill="#fef08a"/>
            <circle cx="12" cy="24" r="2.5" fill="#fef08a"/>
        </g>
        <g class="anim-wing-r">
            <path d="M 106,72 Q 158,40 148,12 Q 124,30 102,60 Z" fill="#7c2d12"/>
            <path d="M 106,70 Q 148,42 138,22 Q 118,38 102,62 Z" fill="#c2410c"/>
            <path d="M 106,68 Q 138,46 128,30 Q 112,44 102,64 Z" fill="#f97316"/>
            <circle cx="148" cy="14" r="3" fill="#fef08a"/>
            <circle cx="138" cy="24" r="2.5" fill="#fef08a"/>
        </g>

        <!-- Sovereign Dragon Body -->
        <ellipse cx="75" cy="98" rx="36" ry="33" fill="#c2410c" filter="url(#soft-depth)"/>
        <!-- Golden Armor Claws -->
        <ellipse cx="48" cy="126" rx="10" ry="7" fill="#7c2d12"/>
        <ellipse cx="102" cy="126" rx="10" ry="7" fill="#7c2d12"/>
        <circle cx="44" cy="128" r="2" fill="#fbbf24"/>
        <circle cx="48" cy="130" r="2" fill="#fbbf24"/>
        <circle cx="52" cy="128" r="2" fill="#fbbf24"/>
        <circle cx="98" cy="128" r="2" fill="#fbbf24"/>
        <circle cx="102" cy="130" r="2" fill="#fbbf24"/>
        <circle cx="106" cy="128" r="2" fill="#fbbf24"/>

        <!-- Sacred Solar Runed Breastplate -->
        <path d="M 58,82 Q 75,76 92,82 L 86,122 Q 75,127 64,122 Z" fill="#fbbf24" stroke="#d97706" stroke-width="1.5"/>
        <polygon points="75,88 81,96 75,104 69,96" fill="#f43f5e"/>
        <line x1="62" y1="108" x2="88" y2="108" stroke="#d97706" stroke-width="1.8"/>

        <!-- Sovereign Dragon Head -->
        <ellipse cx="75" cy="66" rx="37" ry="30" fill="#c2410c"/>

        <!-- Triple Arching Dragon Horns (Golden Crown) -->
        <path d="M 42,42 Q 20,12 38,0 Q 48,16 48,36 Z" fill="#f59e0b" stroke="#78350f" stroke-width="1.2"/>
        <path d="M 108,42 Q 130,12 112,0 Q 102,16 102,36 Z" fill="#f59e0b" stroke="#78350f" stroke-width="1.2"/>
        <polygon points="75,20 81,38 69,38" fill="#fde047" stroke="#b45309" stroke-width="1"/>

        <!-- Floating Solar Sparks -->
        <circle cx="36" cy="38" r="2" fill="#facc15" class="anim-sparkle"/>
        <circle cx="114" cy="38" r="2" fill="#facc15" class="anim-sparkle"/>
        <circle cx="75" cy="12" r="3" fill="#fef08a" class="anim-sparkle"/>

        <!-- Face Expressions -->
        ${face}
    `;
}

/* ==========================================================================
   2. KITSU THE CELESTIAL KITSUNE (Mythological Nine-Tailed Spirit Fox)
   ========================================================================== */
function renderKitsune(stage, face) {
    if (stage === 1) {
        // --- STAGE 1: Spirit Fox Kit (Ultra Cute Fox Pup with Cloud Tail) ---
        return `
            <ellipse cx="75" cy="132" rx="32" ry="7" fill="#0f172a" opacity="0.12"/>

            <!-- Enormous Fluffy Violet Cloud Tail -->
            <g class="anim-tail">
                <path d="M 98,110 Q 138,102 134,70 Q 128,48 106,62 Q 92,72 88,96 Z" fill="#c084fc"/>
                <path d="M 112,68 Q 134,60 128,48 Q 112,56 106,64 Z" fill="#f3e8ff"/>
                <!-- Floating Spirit Foxfire Orb -->
                <circle cx="128" cy="42" r="6.5" fill="#a855f7" opacity="0.75" class="anim-sparkle"/>
                <circle cx="128" cy="42" r="3.5" fill="#ffffff" class="anim-sparkle"/>
            </g>

            <!-- Cute Fox Body -->
            <ellipse cx="75" cy="102" rx="33" ry="28" fill="#e9d5ff" filter="url(#soft-depth)"/>
            <ellipse cx="54" cy="126" rx="8" ry="5.5" fill="#a855f7"/>
            <ellipse cx="96" cy="126" rx="8" ry="5.5" fill="#a855f7"/>

            <!-- Fluffy White Chest Fluff -->
            <path d="M 60,94 Q 75,116 90,94 Q 84,106 75,112 Q 66,106 60,94 Z" fill="#ffffff"/>

            <!-- Fox Head -->
            <ellipse cx="75" cy="72" rx="35" ry="30" fill="#d8b4fe"/>

            <!-- Giant Oversized Kitsune Ears (Left & Right) -->
            <polygon points="46,55 30,16 64,36" fill="#a855f7" stroke="#7e22ce" stroke-width="0.8"/>
            <polygon points="45,50 36,25 58,38" fill="#f472b6"/>
            <polygon points="104,55 120,16 86,36" fill="#a855f7" stroke="#7e22ce" stroke-width="0.8"/>
            <polygon points="105,50 114,25 92,38" fill="#f472b6"/>

            <!-- Forehead Spirit Crescent Mark -->
            <path d="M 72,46 Q 75,42 78,46 Q 75,45 72,46 Z" fill="#ec4899" stroke="#db2777" stroke-width="0.8"/>

            <!-- Tiny Button Nose -->
            <polygon points="75,76 73,74 77,74" fill="#581c87"/>

            <!-- Face Expressions -->
            ${face}
        `;
    }

    if (stage === 2) {
        // --- STAGE 2: Rune Vulpix (Three Fluffy Tails with Sacred Beads) ---
        return `
            <ellipse cx="75" cy="134" rx="36" ry="7.5" fill="#0f172a" opacity="0.14"/>

            <!-- 3 Majestic Fluffy Tails Fan -->
            <g class="anim-tail">
                <!-- Tail 1 (Left) -->
                <path d="M 55,104 Q 18,88 20,54 Q 34,44 46,70 Z" fill="#a855f7"/>
                <path d="M 22,58 Q 24,46 34,46 Q 36,58 26,62 Z" fill="#faf5ff"/>
                <!-- Tail 2 (Center Right) -->
                <path d="M 95,104 Q 136,86 132,50 Q 118,40 106,68 Z" fill="#a855f7"/>
                <path d="M 128,54 Q 126,42 118,42 Q 116,54 124,58 Z" fill="#faf5ff"/>
                <!-- Tail 3 (Center High) -->
                <path d="M 75,100 Q 95,68 84,36 Q 72,36 70,64 Z" fill="#9333ea"/>
                <path d="M 83,42 Q 80,36 74,36 Q 73,44 79,46 Z" fill="#faf5ff"/>

                <!-- Twin Foxfire Orbs -->
                <circle cx="16" cy="42" r="7" fill="#c084fc" opacity="0.8" class="anim-sparkle"/>
                <circle cx="16" cy="42" r="3" fill="#ffffff" class="anim-sparkle"/>
                <circle cx="136" cy="38" r="7" fill="#c084fc" opacity="0.8" class="anim-sparkle"/>
                <circle cx="136" cy="38" r="3" fill="#ffffff" class="anim-sparkle"/>
            </g>

            <!-- Graceful Kitsune Body -->
            <ellipse cx="75" cy="100" rx="34" ry="30" fill="#d8b4fe" filter="url(#soft-depth)"/>
            <ellipse cx="52" cy="126" rx="9" ry="6" fill="#9333ea"/>
            <ellipse cx="98" cy="126" rx="9" ry="6" fill="#9333ea"/>

            <!-- Sacred Red Ribbon & Golden Bell Collar -->
            <path d="M 54,88 Q 75,98 96,88" stroke="#ef4444" stroke-width="4.5" fill="none" stroke-linecap="round"/>
            <circle cx="75" cy="95" r="5" fill="#facc15" stroke="#b45309" stroke-width="1"/>
            <circle cx="75" cy="96" r="1.5" fill="#78350f"/>

            <!-- Pristine White Chest Mane -->
            <path d="M 64,98 Q 75,116 86,98 Z" fill="#ffffff"/>

            <!-- Fox Head -->
            <ellipse cx="75" cy="68" rx="36" ry="28" fill="#c084fc"/>

            <!-- Tall Kitsune Ears with Sacred Ribbon -->
            <polygon points="46,50 26,10 64,30" fill="#9333ea"/>
            <polygon points="44,45 32,18 58,32" fill="#f472b6"/>
            <polygon points="104,50 124,10 86,30" fill="#9333ea"/>
            <polygon points="106,45 118,18 92,32" fill="#f472b6"/>

            <!-- Mystical Forehead Rune (Sacred Magatama) -->
            <path d="M 75,44 Q 80,48 76,52 Q 72,50 75,44 Z" fill="#ec4899"/>
            <!-- Cheek Whiskers (Crimson Marks) -->
            <path d="M 44,72 L 36,70" stroke="#f43f5e" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M 44,76 L 35,77" stroke="#f43f5e" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M 106,72 L 114,70" stroke="#f43f5e" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M 106,76 L 115,77" stroke="#f43f5e" stroke-width="1.8" stroke-linecap="round"/>

            <!-- Black Fox Nose -->
            <polygon points="75,74 73,72 77,72" fill="#3b0764"/>

            <!-- Face Expressions -->
            ${face}
        `;
    }

    // --- STAGE 3: Divine Kyubi Nine-Tails (Supreme Mythic Kitsune) ---
    return `
        <!-- Floating Celestial Lotus Base -->
        <ellipse cx="75" cy="136" rx="48" ry="8" fill="#d946ef" opacity="0.2"/>
        <ellipse cx="75" cy="136" rx="36" ry="6" fill="#0f172a" opacity="0.16"/>

        <!-- Sacred Golden Magatama Sun Halo -->
        <circle cx="75" cy="62" r="56" fill="none" stroke="#facc15" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.8" class="anim-sparkle"/>

        <!-- ALL NINE MAGNIFICENT FLUFFY TAILS FANNING IN A MAJESTIC ARC -->
        <g class="anim-tail">
            <!-- Tail 1 (-80 deg) -->
            <path d="M 60,105 Q 0,100 4,60 Q 14,48 30,76 Z" fill="#7e22ce"/>
            <path d="M 6,64 Q 10,50 20,52 Q 22,64 12,68 Z" fill="#ffffff"/>
            <!-- Tail 2 (-60 deg) -->
            <path d="M 64,102 Q 10,72 20,38 Q 34,34 44,64 Z" fill="#9333ea"/>
            <path d="M 20,44 Q 26,34 34,36 Q 34,48 26,50 Z" fill="#ffffff"/>
            <!-- Tail 3 (-40 deg) -->
            <path d="M 68,100 Q 24,46 40,18 Q 54,20 58,54 Z" fill="#a855f7"/>
            <path d="M 40,24 Q 46,18 52,22 Q 50,32 44,32 Z" fill="#ffffff"/>
            <!-- Tail 4 (-20 deg) -->
            <path d="M 71,98 Q 44,32 58,8 Q 72,12 70,48 Z" fill="#c084fc"/>
            <!-- Tail 5 (Center 0 deg) -->
            <path d="M 75,96 Q 75,30 75,2 Q 85,18 78,54 Z" fill="#d8b4fe"/>
            <!-- Tail 6 (+20 deg) -->
            <path d="M 79,98 Q 106,32 92,8 Q 78,12 80,48 Z" fill="#c084fc"/>
            <!-- Tail 7 (+40 deg) -->
            <path d="M 82,100 Q 126,46 110,18 Q 96,20 92,54 Z" fill="#a855f7"/>
            <path d="M 110,24 Q 104,18 98,22 Q 100,32 106,32 Z" fill="#ffffff"/>
            <!-- Tail 8 (+60 deg) -->
            <path d="M 86,102 Q 140,72 130,38 Q 116,34 106,64 Z" fill="#9333ea"/>
            <path d="M 130,44 Q 124,34 116,36 Q 116,48 124,50 Z" fill="#ffffff"/>
            <!-- Tail 9 (+80 deg) -->
            <path d="M 90,105 Q 150,100 146,60 Q 136,48 120,76 Z" fill="#7e22ce"/>
            <path d="M 144,64 Q 140,50 130,52 Q 128,64 138,68 Z" fill="#ffffff"/>

            <!-- Floating Triple Spiritual Flame Spheres -->
            <circle cx="8" cy="48" r="8" fill="#f43f5e" opacity="0.85" class="anim-sparkle"/>
            <circle cx="8" cy="48" r="4" fill="#fef08a" class="anim-sparkle"/>
            <circle cx="75" cy="-2" r="9" fill="#f43f5e" opacity="0.85" class="anim-sparkle"/>
            <circle cx="75" cy="-2" r="4.5" fill="#fef08a" class="anim-sparkle"/>
            <circle cx="142" cy="48" r="8" fill="#f43f5e" opacity="0.85" class="anim-sparkle"/>
            <circle cx="142" cy="48" r="4" fill="#fef08a" class="anim-sparkle"/>
        </g>

        <!-- Divine Kitsune Body -->
        <ellipse cx="75" cy="100" rx="35" ry="32" fill="#faf5ff" filter="url(#soft-depth)"/>
        <ellipse cx="50" cy="126" rx="9" ry="6" fill="#6b21a8"/>
        <ellipse cx="100" cy="126" rx="9" ry="6" fill="#6b21a8"/>

        <!-- Sacred Shrine Robe Stole (White & Gold) -->
        <path d="M 52,86 Q 75,98 98,86 L 94,116 Q 75,124 56,116 Z" fill="#7e22ce" stroke="#facc15" stroke-width="1.8"/>
        <circle cx="75" cy="98" r="6" fill="#facc15" stroke="#b45309" stroke-width="1.2"/>

        <!-- Fox Head -->
        <ellipse cx="75" cy="66" rx="36" ry="28" fill="#faf5ff"/>

        <!-- Majestic Tall Ears with Golden Bells -->
        <polygon points="46,48 24,6 64,28" fill="#6b21a8"/>
        <polygon points="44,42 30,14 58,30" fill="#f472b6"/>
        <polygon points="104,48 126,6 86,28" fill="#6b21a8"/>
        <polygon points="106,42 120,14 92,30" fill="#f472b6"/>
        <!-- Golden Ear Bell Charms -->
        <circle cx="28" cy="22" r="3.5" fill="#facc15"/>
        <circle cx="122" cy="22" r="3.5" fill="#facc15"/>

        <!-- Supreme Divine Forehead Sun Mark -->
        <circle cx="75" cy="46" r="5" fill="#f43f5e"/>
        <polygon points="75,37 77,43 83,43 78,47 80,53 75,49 70,53 72,47 67,43 73,43" fill="#facc15"/>

        <!-- Whiskers of Divinity -->
        <path d="M 42,70 L 32,68" stroke="#e11d48" stroke-width="2" stroke-linecap="round"/>
        <path d="M 42,75 L 31,76" stroke="#e11d48" stroke-width="2" stroke-linecap="round"/>
        <path d="M 108,70 L 118,68" stroke="#e11d48" stroke-width="2" stroke-linecap="round"/>
        <path d="M 108,75 L 119,76" stroke="#e11d48" stroke-width="2" stroke-linecap="round"/>

        <!-- Face Expressions -->
        ${face}
    `;
}

/* ==========================================================================
   3. ZEPHYR THE STORM GRYPHLET (Mythological Sky Griffin)
   ========================================================================== */
function renderGriffin(stage, face) {
    if (stage === 1) {
        // --- STAGE 1: Chirp Gryphlet (Round Fluffy Baby Eagle-Cub) ---
        return `
            <ellipse cx="75" cy="132" rx="33" ry="7" fill="#0f172a" opacity="0.12"/>

            <!-- Fluffy Lion Cub Tail with Tuft -->
            <path d="M 46,112 Q 22,118 18,100 Q 16,92 24,88 Q 28,96 42,106 Z" fill="#0284c7" class="anim-tail"/>
            <circle cx="18" cy="90" r="6" fill="#38bdf8"/>

            <!-- Downy Fluffy Wings -->
            <g class="anim-wing-l">
                <path d="M 44,78 Q 22,66 26,52 Q 38,62 46,74 Z" fill="#0284c7"/>
                <path d="M 42,75 Q 28,66 32,58 Q 38,66 44,72 Z" fill="#38bdf8"/>
            </g>
            <g class="anim-wing-r">
                <path d="M 106,78 Q 128,66 124,52 Q 112,62 104,74 Z" fill="#0284c7"/>
                <path d="M 108,75 Q 122,66 118,58 Q 112,66 106,72 Z" fill="#38bdf8"/>
            </g>

            <!-- Griffin Cub Body (Eagle Chest + Lion Back) -->
            <ellipse cx="75" cy="100" rx="35" ry="30" fill="#0284c7" filter="url(#soft-depth)"/>
            <ellipse cx="52" cy="126" rx="9" ry="6" fill="#0369a1"/>
            <ellipse cx="98" cy="126" rx="9" ry="6" fill="#0369a1"/>

            <!-- Fluffy Cream Feathered Chest -->
            <path d="M 60,88 Q 75,114 90,88 Q 82,106 75,110 Q 68,106 60,88 Z" fill="#f0f9ff"/>

            <!-- Head -->
            <ellipse cx="75" cy="70" rx="36" ry="31" fill="#38bdf8"/>

            <!-- Feathered Ear Tufts -->
            <polygon points="46,48 30,22 56,36" fill="#0284c7"/>
            <polygon points="104,48 120,22 94,36" fill="#0284c7"/>
            <circle cx="75" cy="38" r="4" fill="#fef08a"/>

            <!-- Cute Curved Baby Beak -->
            <path d="M 70,75 Q 75,72 80,75 L 75,85 Z" fill="#f59e0b" stroke="#d97706" stroke-width="0.8"/>

            <!-- Face Expressions -->
            ${face}
        `;
    }

    if (stage === 2) {
        // --- STAGE 2: Skyclaw Gryphon (Agile Winged Predator of Logic) ---
        return `
            <ellipse cx="75" cy="134" rx="38" ry="7.5" fill="#0f172a" opacity="0.14"/>

            <!-- Sleek Lion Tail with Lightning Tip -->
            <path d="M 42,112 Q 14,122 10,96 Q 8,82 18,74 Q 24,84 38,102 Z" fill="#0369a1" class="anim-tail"/>
            <polygon points="12,74 6,60 16,62 10,48 24,62 16,66 22,76" fill="#facc15" class="anim-sparkle"/>

            <!-- Sleek Layered Storm Flight Wings -->
            <g class="anim-wing-l">
                <path d="M 44,74 Q 8,46 12,28 Q 30,44 48,66 Z" fill="#0c4a6e"/>
                <path d="M 44,72 Q 16,52 20,36 Q 34,48 48,68 Z" fill="#0284c7"/>
                <path d="M 44,70 Q 24,56 28,44 Q 38,54 48,68 Z" fill="#38bdf8"/>
            </g>
            <g class="anim-wing-r">
                <path d="M 106,74 Q 142,46 138,28 Q 120,44 102,66 Z" fill="#0c4a6e"/>
                <path d="M 106,72 Q 134,52 130,36 Q 116,48 102,68 Z" fill="#0284c7"/>
                <path d="M 106,70 Q 126,56 122,44 Q 112,54 102,68 Z" fill="#38bdf8"/>
            </g>

            <!-- Griffin Stature -->
            <ellipse cx="75" cy="98" rx="35" ry="32" fill="#0284c7" filter="url(#soft-depth)"/>
            <ellipse cx="50" cy="126" rx="10" ry="6.5" fill="#0369a1"/>
            <ellipse cx="100" cy="126" rx="10" ry="6.5" fill="#0369a1"/>

            <!-- Feathered Golden Harness -->
            <path d="M 58,84 Q 75,94 92,84 L 88,118 Q 75,124 62,118 Z" fill="#f0f9ff"/>
            <polygon points="75,94 80,102 75,110 70,102" fill="#facc15"/>

            <!-- Griffin Head -->
            <ellipse cx="75" cy="66" rx="36" ry="30" fill="#38bdf8"/>

            <!-- Triple Storm Feather Crest -->
            <polygon points="75,22 80,38 70,38" fill="#facc15"/>
            <polygon points="62,28 69,40 57,42" fill="#38bdf8"/>
            <polygon points="88,28 81,40 93,42" fill="#38bdf8"/>

            <!-- Sharp Majestic Golden Beak -->
            <path d="M 68,74 Q 75,70 82,74 L 75,88 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>

            <!-- Electric Spark Sparks -->
            <circle cx="28" cy="38" r="2" fill="#facc15" class="anim-sparkle"/>
            <circle cx="122" cy="38" r="2" fill="#facc15" class="anim-sparkle"/>

            <!-- Face Expressions -->
            ${face}
        `;
    }

    // --- STAGE 3: Thunder Sovereign Griffin (Divine Sky Emperor) ---
    return `
        <!-- Floating Lightning Cloud Ring -->
        <ellipse cx="75" cy="136" rx="46" ry="8" fill="#38bdf8" opacity="0.3"/>
        <ellipse cx="75" cy="136" rx="36" ry="6" fill="#0f172a" opacity="0.16"/>

        <!-- Radiant Electric Halo -->
        <circle cx="75" cy="62" r="54" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="8 6" opacity="0.8" class="anim-sparkle"/>

        <!-- Tail with Giant Golden Lightning Bolt -->
        <path d="M 40,110 Q 10,118 6,90 Q 4,74 16,66 Q 22,78 36,100 Z" fill="#082f49" class="anim-tail"/>
        <polygon points="12,66 2,46 16,50 8,30 26,48 16,52 24,68" fill="#facc15" class="anim-sparkle"/>

        <!-- Broad Thunder Wings with Golden Tips -->
        <g class="anim-wing-l">
            <path d="M 44,72 Q -6,38 4,10 Q 28,28 48,58 Z" fill="#082f49"/>
            <path d="M 44,70 Q 4,40 14,20 Q 34,36 48,60 Z" fill="#0369a1"/>
            <path d="M 44,68 Q 14,44 24,28 Q 40,42 48,62 Z" fill="#38bdf8"/>
            <polygon points="4,10 8,18 2,16" fill="#facc15"/>
            <polygon points="14,20 18,28 12,26" fill="#facc15"/>
        </g>
        <g class="anim-wing-r">
            <path d="M 106,72 Q 156,38 146,10 Q 122,28 102,58 Z" fill="#082f49"/>
            <path d="M 106,70 Q 146,40 136,20 Q 116,36 102,60 Z" fill="#0369a1"/>
            <path d="M 106,68 Q 136,44 126,28 Q 110,42 102,62 Z" fill="#38bdf8"/>
            <polygon points="146,10 142,18 148,16" fill="#facc15"/>
            <polygon points="136,20 132,28 138,26" fill="#facc15"/>
        </g>

        <!-- Sovereign Griffin Body -->
        <ellipse cx="75" cy="98" rx="36" ry="32" fill="#0369a1" filter="url(#soft-depth)"/>
        <!-- Golden Lion Paws -->
        <ellipse cx="48" cy="126" rx="10" ry="7" fill="#082f49"/>
        <ellipse cx="102" cy="126" rx="10" ry="7" fill="#082f49"/>
        <circle cx="44" cy="128" r="2" fill="#facc15"/>
        <circle cx="48" cy="130" r="2" fill="#facc15"/>
        <circle cx="52" cy="128" r="2" fill="#facc15"/>
        <circle cx="98" cy="128" r="2" fill="#facc15"/>
        <circle cx="102" cy="130" r="2" fill="#facc15"/>
        <circle cx="106" cy="128" r="2" fill="#facc15"/>

        <!-- Thunder Crest Plate -->
        <path d="M 58,82 Q 75,76 92,82 L 86,122 Q 75,126 64,122 Z" fill="#f0f9ff" stroke="#38bdf8" stroke-width="1.8"/>
        <polygon points="75,88 82,96 75,106 68,96" fill="#facc15"/>

        <!-- Head -->
        <ellipse cx="75" cy="64" rx="37" ry="29" fill="#0284c7"/>

        <!-- Regal Golden Thunder Crown -->
        <polygon points="75,10 82,32 68,32" fill="#facc15" stroke="#b45309" stroke-width="1"/>
        <polygon points="56,18 66,34 52,36" fill="#facc15"/>
        <polygon points="94,18 84,34 98,36" fill="#facc15"/>

        <!-- Sovereign Beak with Golden Ridge -->
        <path d="M 68,72 Q 75,68 82,72 L 75,88 Z" fill="#f59e0b" stroke="#78350f" stroke-width="1.2"/>

        <!-- Face Expressions -->
        ${face}
    `;
}

/* ==========================================================================
   4. LUMINA THE ASTRAL KIRIN (Mythological Celestial Unicorn / Kirin)
   ========================================================================== */
function renderKirin(stage, face) {
    if (stage === 1) {
        // --- STAGE 1: Stardust Foal (Doe-Eyed Baby Kirin with Crystal Horn) ---
        return `
            <ellipse cx="75" cy="132" rx="32" ry="7" fill="#0f172a" opacity="0.12"/>

            <!-- Fluffy Star Cloud Tail -->
            <g class="anim-tail">
                <path d="M 44,112 Q 22,120 18,98 Q 16,86 28,82 Q 32,94 42,106 Z" fill="#10b981"/>
                <circle cx="20" cy="86" r="6" fill="#34d399"/>
                <circle cx="16" cy="82" r="2" fill="#ffffff" class="anim-sparkle"/>
            </g>

            <!-- Baby Cloud Wings -->
            <g class="anim-wing-l">
                <path d="M 44,78 Q 24,66 28,52 Q 38,62 46,74 Z" fill="#059669"/>
                <path d="M 42,75 Q 30,66 34,58 Q 38,66 44,72 Z" fill="#6ee7b7"/>
            </g>
            <g class="anim-wing-r">
                <path d="M 106,78 Q 126,66 122,52 Q 112,62 104,74 Z" fill="#059669"/>
                <path d="M 108,75 Q 120,66 116,58 Q 112,66 106,72 Z" fill="#6ee7b7"/>
            </g>

            <!-- Baby Kirin Body & Cloud Hooves -->
            <ellipse cx="75" cy="100" rx="34" ry="29" fill="#a7f3d0" filter="url(#soft-depth)"/>
            <ellipse cx="52" cy="126" rx="8.5" ry="5.5" fill="#059669"/>
            <ellipse cx="98" cy="126" rx="8.5" ry="5.5" fill="#059669"/>

            <!-- Fluffy Pastel Mane -->
            <path d="M 62,88 Q 75,110 88,88 Z" fill="#ecfdf5"/>

            <!-- Baby Head -->
            <ellipse cx="75" cy="70" rx="35" ry="30" fill="#d1fae5"/>

            <!-- Doe Ears -->
            <ellipse cx="40" cy="52" rx="7" ry="14" transform="rotate(-25 40 52)" fill="#34d399"/>
            <ellipse cx="110" cy="52" rx="7" ry="14" transform="rotate(25 110 52)" fill="#34d399"/>

            <!-- Spiral Starlight Crystal Horn -->
            <polygon points="75,20 80,48 70,48" fill="#38bdf8" stroke="#0284c7" stroke-width="1"/>
            <line x1="72" y1="28" x2="78" y2="34" stroke="#ffffff" stroke-width="1.6"/>
            <line x1="71" y1="38" x2="79" y2="44" stroke="#ffffff" stroke-width="1.6"/>

            <!-- Sparkle Star on Forehead -->
            <circle cx="75" cy="16" r="3" fill="#fef08a" class="anim-sparkle"/>

            <!-- Face Expressions -->
            ${face}
        `;
    }

    if (stage === 2) {
        // --- STAGE 2: Moonlit Alicorn (Graceful Constellation Pegasus-Kirin) ---
        return `
            <ellipse cx="75" cy="134" rx="36" ry="7.5" fill="#0f172a" opacity="0.14"/>

            <!-- Flowing Nebula Starlight Tail -->
            <g class="anim-tail">
                <path d="M 42,112 Q 14,122 10,96 Q 8,80 20,74 Q 24,86 38,102 Z" fill="#059669"/>
                <path d="M 12,78 Q 4,64 16,56 Q 22,68 18,80 Z" fill="#6ee7b7"/>
                <circle cx="10" cy="58" r="2.5" fill="#ffffff" class="anim-sparkle"/>
            </g>

            <!-- Celestial Feather Wings -->
            <g class="anim-wing-l">
                <path d="M 44,74 Q 8,46 12,28 Q 30,44 48,66 Z" fill="#047857"/>
                <path d="M 44,72 Q 16,52 20,36 Q 34,48 48,68 Z" fill="#10b981"/>
                <path d="M 44,70 Q 24,56 28,44 Q 38,54 48,68 Z" fill="#6ee7b7"/>
            </g>
            <g class="anim-wing-r">
                <path d="M 106,74 Q 142,46 138,28 Q 120,44 102,66 Z" fill="#047857"/>
                <path d="M 106,72 Q 134,52 130,36 Q 116,48 102,68 Z" fill="#10b981"/>
                <path d="M 106,70 Q 126,56 122,44 Q 112,54 102,68 Z" fill="#6ee7b7"/>
            </g>

            <!-- Graceful Kirin Body & Golden Hooves -->
            <ellipse cx="75" cy="98" rx="35" ry="31" fill="#6ee7b7" filter="url(#soft-depth)"/>
            <ellipse cx="50" cy="126" rx="9" ry="6" fill="#f59e0b"/>
            <ellipse cx="100" cy="126" rx="9" ry="6" fill="#f59e0b"/>

            <!-- Flowing Aqua Starlight Mane -->
            <path d="M 64,84 Q 75,108 86,84 Z" fill="#ecfdf5"/>

            <!-- Kirin Head -->
            <ellipse cx="75" cy="66" rx="36" ry="29" fill="#a7f3d0"/>

            <!-- Long Silky Ears -->
            <ellipse cx="38" cy="48" rx="7" ry="16" transform="rotate(-30 38 48)" fill="#10b981"/>
            <ellipse cx="112" cy="48" rx="7" ry="16" transform="rotate(30 112 48)" fill="#10b981"/>

            <!-- Iridescent Moon Horn -->
            <polygon points="75,12 81,44 69,44" fill="#38bdf8" stroke="#0369a1" stroke-width="1.2"/>
            <line x1="71" y1="22" x2="79" y2="28" stroke="#ffffff" stroke-width="2"/>
            <line x1="70" y1="32" x2="80" y2="38" stroke="#ffffff" stroke-width="2"/>

            <!-- Floating Starlight Orbs -->
            <circle cx="75" cy="6" r="3.5" fill="#fef08a" class="anim-sparkle"/>
            <circle cx="26" cy="32" r="2" fill="#38bdf8" class="anim-sparkle"/>
            <circle cx="124" cy="32" r="2" fill="#38bdf8" class="anim-sparkle"/>

            <!-- Face Expressions -->
            ${face}
        `;
    }

    // --- STAGE 3: Cosmic Astral Kirin (Divine Sacred Kirin Sovereign) ---
    return `
        <!-- Floating Cosmic Ring -->
        <ellipse cx="75" cy="136" rx="46" ry="8" fill="#10b981" opacity="0.25"/>
        <ellipse cx="75" cy="136" rx="36" ry="6" fill="#0f172a" opacity="0.16"/>

        <!-- Sacred Constellation Halo -->
        <circle cx="75" cy="62" r="54" fill="none" stroke="#6ee7b7" stroke-width="2" stroke-dasharray="6 6" opacity="0.85" class="anim-sparkle"/>

        <!-- Glorious Cosmic Comet Tail -->
        <g class="anim-tail">
            <path d="M 40,110 Q 8,122 4,90 Q 2,72 16,64 Q 22,78 36,100 Z" fill="#065f46"/>
            <path d="M 6,70 Q -4,50 10,38 Q 20,52 14,74 Z" fill="#34d399"/>
            <circle cx="8" cy="40" r="3" fill="#fef08a" class="anim-sparkle"/>
        </g>

        <!-- Expansive Astral Prism Wings -->
        <g class="anim-wing-l">
            <path d="M 44,72 Q -6,38 4,10 Q 28,28 48,58 Z" fill="#065f46"/>
            <path d="M 44,70 Q 4,40 14,20 Q 34,36 48,60 Z" fill="#10b981"/>
            <path d="M 44,68 Q 14,44 24,28 Q 40,42 48,62 Z" fill="#a7f3d0"/>
            <circle cx="4" cy="12" r="2.5" fill="#fef08a"/>
        </g>
        <g class="anim-wing-r">
            <path d="M 106,72 Q 156,38 146,10 Q 122,28 102,58 Z" fill="#065f46"/>
            <path d="M 106,70 Q 146,40 136,20 Q 116,36 102,60 Z" fill="#10b981"/>
            <path d="M 106,68 Q 136,44 126,28 Q 110,42 102,62 Z" fill="#a7f3d0"/>
            <circle cx="146" cy="12" r="2.5" fill="#fef08a"/>
        </g>

        <!-- Cosmic Kirin Body -->
        <ellipse cx="75" cy="98" rx="36" ry="32" fill="#34d399" filter="url(#soft-depth)"/>
        <ellipse cx="48" cy="126" rx="10" ry="7" fill="#f59e0b"/>
        <ellipse cx="102" cy="126" rx="10" ry="7" fill="#f59e0b"/>

        <!-- Sacred Constellation Neck Armor -->
        <path d="M 58,82 Q 75,76 92,82 L 86,122 Q 75,126 64,122 Z" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>
        <polygon points="75,88 81,96 75,106 69,96" fill="#38bdf8"/>

        <!-- Kirin Head -->
        <ellipse cx="75" cy="64" rx="37" ry="29" fill="#a7f3d0"/>

        <!-- Dual Crystalline Antler-Horns -->
        <path d="M 68,44 Q 50,14 62,2 Q 68,16 72,40 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2"/>
        <path d="M 82,44 Q 100,14 88,2 Q 82,16 78,40 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2"/>
        <polygon points="75,8 79,24 71,24" fill="#fde047"/>

        <!-- Stellar Freckles -->
        <circle cx="48" cy="74" r="1.5" fill="#38bdf8"/>
        <circle cx="52" cy="77" r="1.2" fill="#38bdf8"/>
        <circle cx="102" cy="74" r="1.5" fill="#38bdf8"/>
        <circle cx="98" cy="77" r="1.2" fill="#38bdf8"/>

        <!-- Face Expressions -->
        ${face}
    `;
}

/* ==========================================================================
   5. SOLARA THE SUN PHOENIX (Mythological Solar Phoenix Bird)
   ========================================================================== */
function renderPhoenix(stage, face) {
    if (stage === 1) {
        // --- STAGE 1: Spark Pip (Chubby Round Baby Firebird Chick) ---
        return `
            <ellipse cx="75" cy="132" rx="32" ry="7" fill="#0f172a" opacity="0.12"/>

            <!-- Cute Tuft Tail -->
            <path d="M 44,112 Q 24,118 20,102 Q 18,92 26,88 Q 30,96 42,106 Z" fill="#f43f5e" class="anim-tail"/>
            <circle cx="20" cy="90" r="5" fill="#fbbf24"/>

            <!-- Fluffy Chicklet Wings -->
            <g class="anim-wing-l">
                <path d="M 44,78 Q 24,66 26,52 Q 38,62 46,74 Z" fill="#e11d48"/>
                <path d="M 42,75 Q 30,66 32,58 Q 38,66 44,72 Z" fill="#fb923c"/>
            </g>
            <g class="anim-wing-r">
                <path d="M 106,78 Q 126,66 124,52 Q 112,62 104,74 Z" fill="#e11d48"/>
                <path d="M 108,75 Q 120,66 118,58 Q 112,66 106,72 Z" fill="#fb923c"/>
            </g>

            <!-- Round Chubby Firebird Body -->
            <ellipse cx="75" cy="100" rx="36" ry="30" fill="#f43f5e" filter="url(#soft-depth)"/>
            <ellipse cx="54" cy="126" rx="8" ry="5.5" fill="#f59e0b"/>
            <ellipse cx="96" cy="126" rx="8.5" ry="5.5" fill="#f59e0b"/>

            <!-- Sunny Belly Plumes -->
            <ellipse cx="75" cy="104" rx="22" ry="17" fill="#fef08a"/>

            <!-- Chick Head -->
            <ellipse cx="75" cy="70" rx="36" ry="31" fill="#fb7185"/>

            <!-- Single Cute Curling Flame Feather on Head -->
            <path d="M 75,40 Q 64,18 76,8 Q 82,22 75,40 Z" fill="#f59e0b" class="anim-sparkle"/>
            <path d="M 75,34 Q 68,20 76,14 Q 80,22 75,34 Z" fill="#fef08a"/>

            <!-- Cute Golden Curved Beak -->
            <polygon points="71,76 79,76 75,85" fill="#f59e0b" stroke="#d97706" stroke-width="0.8"/>

            <!-- Face Expressions -->
            ${face}
        `;
    }

    if (stage === 2) {
        // --- STAGE 2: Solar Falcon (Proud Teenage Firebird with Streamers) ---
        return `
            <ellipse cx="75" cy="134" rx="38" ry="7.5" fill="#0f172a" opacity="0.14"/>

            <!-- Twin Trailing Flame Ribbon Tails -->
            <g class="anim-tail">
                <path d="M 44,112 Q 16,126 8,98 Q 6,80 16,74 Q 22,86 38,102 Z" fill="#be123c"/>
                <path d="M 40,116 Q 24,136 18,110 Q 14,94 26,88 Z" fill="#f97316"/>
                <circle cx="10" cy="76" r="3.5" fill="#fef08a" class="anim-sparkle"/>
            </g>

            <!-- Broad Radiant Solar Wings -->
            <g class="anim-wing-l">
                <path d="M 44,74 Q 8,46 12,28 Q 30,44 48,66 Z" fill="#9f1239"/>
                <path d="M 44,72 Q 16,52 20,36 Q 34,48 48,68 Z" fill="#e11d48"/>
                <path d="M 44,70 Q 24,56 28,44 Q 38,54 48,68 Z" fill="#fb923c"/>
            </g>
            <g class="anim-wing-r">
                <path d="M 106,74 Q 142,46 138,28 Q 120,44 102,66 Z" fill="#9f1239"/>
                <path d="M 106,72 Q 134,52 130,36 Q 116,48 102,68 Z" fill="#e11d48"/>
                <path d="M 106,70 Q 126,56 122,44 Q 112,54 102,68 Z" fill="#fb923c"/>
            </g>

            <!-- Falcon Body -->
            <ellipse cx="75" cy="98" rx="35" ry="32" fill="#e11d48" filter="url(#soft-depth)"/>
            <ellipse cx="50" cy="126" rx="10" ry="6.5" fill="#f59e0b"/>
            <ellipse cx="100" cy="126" rx="10" ry="6.5" fill="#f59e0b"/>

            <!-- Golden Plumed Chest -->
            <path d="M 60,84 Q 75,108 90,84 L 84,118 Q 75,124 66,118 Z" fill="#fef08a"/>

            <!-- Head -->
            <ellipse cx="75" cy="66" rx="36" ry="30" fill="#f43f5e"/>

            <!-- Triple Burning Feather Crest -->
            <path d="M 75,36 Q 66,12 76,0 Q 84,14 75,36 Z" fill="#f59e0b"/>
            <path d="M 62,38 Q 50,18 58,8 Q 66,20 62,38 Z" fill="#fb923c"/>
            <path d="M 88,38 Q 100,18 92,8 Q 84,20 88,38 Z" fill="#fb923c"/>

            <!-- Sharp Beak -->
            <polygon points="70,74 80,74 75,87" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>

            <!-- Face Expressions -->
            ${face}
        `;
    }

    // --- STAGE 3: Immortal Sun Empress (Magnificent Divine Solar Phoenix) ---
    return `
        <!-- Floating Sun Core Base -->
        <ellipse cx="75" cy="136" rx="46" ry="8" fill="#f43f5e" opacity="0.25"/>
        <ellipse cx="75" cy="136" rx="36" ry="6" fill="#0f172a" opacity="0.16"/>

        <!-- Blazing Sunburst Halo -->
        <circle cx="75" cy="62" r="54" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.8" class="anim-sparkle"/>

        <!-- FIVE MAJESTIC FIRE STREAMER TAILS -->
        <g class="anim-tail">
            <!-- Tail 1 -->
            <path d="M 44,110 Q 0,118 2,78 Q 8,62 18,74 Z" fill="#9f1239"/>
            <circle cx="2" cy="74" r="4" fill="#facc15" class="anim-sparkle"/>
            <!-- Tail 2 -->
            <path d="M 40,114 Q 14,136 12,102 Q 18,88 26,98 Z" fill="#e11d48"/>
            <circle cx="12" cy="100" r="3.5" fill="#facc15" class="anim-sparkle"/>
            <!-- Tail 3 (Center) -->
            <path d="M 75,116 Q 75,146 75,110 Z" fill="#f97316"/>
            <!-- Tail 4 -->
            <path d="M 110,114 Q 136,136 138,102 Q 132,88 124,98 Z" fill="#e11d48"/>
            <circle cx="138" cy="100" r="3.5" fill="#facc15" class="anim-sparkle"/>
            <!-- Tail 5 -->
            <path d="M 106,110 Q 150,118 148,78 Q 142,62 132,74 Z" fill="#9f1239"/>
            <circle cx="148" cy="74" r="4" fill="#facc15" class="anim-sparkle"/>
        </g>

        <!-- Divine Solar Wings with Blazing Feather Tips -->
        <g class="anim-wing-l">
            <path d="M 44,72 Q -8,38 2,10 Q 26,28 48,58 Z" fill="#881337"/>
            <path d="M 44,70 Q 2,40 12,20 Q 32,36 48,60 Z" fill="#be123c"/>
            <path d="M 44,68 Q 12,44 22,28 Q 38,42 48,62 Z" fill="#f97316"/>
            <polygon points="2,10 6,18 0,16" fill="#fde047"/>
            <polygon points="12,20 16,28 10,26" fill="#fde047"/>
        </g>
        <g class="anim-wing-r">
            <path d="M 106,72 Q 158,38 148,10 Q 124,28 102,58 Z" fill="#881337"/>
            <path d="M 106,70 Q 148,40 138,20 Q 118,36 102,60 Z" fill="#be123c"/>
            <path d="M 106,68 Q 138,44 128,28 Q 112,42 102,62 Z" fill="#f97316"/>
            <polygon points="148,10 144,18 150,16" fill="#fde047"/>
            <polygon points="138,20 134,28 140,26" fill="#fde047"/>
        </g>

        <!-- Empress Body -->
        <ellipse cx="75" cy="98" rx="36" ry="32" fill="#be123c" filter="url(#soft-depth)"/>
        <ellipse cx="48" cy="126" rx="10" ry="7" fill="#f59e0b"/>
        <ellipse cx="102" cy="126" rx="10" ry="7" fill="#f59e0b"/>

        <!-- Sacred Solar Breastplate -->
        <path d="M 58,82 Q 75,76 92,82 L 86,122 Q 75,126 64,122 Z" fill="#fef08a" stroke="#f59e0b" stroke-width="1.8"/>
        <circle cx="75" cy="96" r="6" fill="#f43f5e"/>

        <!-- Head -->
        <ellipse cx="75" cy="64" rx="37" ry="29" fill="#e11d48"/>

        <!-- Sun Crown (Crown of Solar Feathers) -->
        <path d="M 75,28 Q 66,4 75,-6 Q 84,4 75,28 Z" fill="#fde047" stroke="#b45309" stroke-width="1.2"/>
        <path d="M 58,34 Q 44,12 54,0 Q 64,14 58,34 Z" fill="#f59e0b"/>
        <path d="M 92,34 Q 106,12 96,0 Q 86,14 92,34 Z" fill="#f59e0b"/>

        <!-- Crown Jewels -->
        <circle cx="75" cy="10" r="3" fill="#f43f5e"/>

        <!-- Empress Golden Beak -->
        <polygon points="69,72 81,72 75,88" fill="#f59e0b" stroke="#78350f" stroke-width="1.2"/>

        <!-- Face Expressions -->
        ${face}
    `;
}
