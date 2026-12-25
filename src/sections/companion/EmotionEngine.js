/* ==========================================================================
   ByteBuddy - Advanced Dynamic Emotion Engine & Companion AI
   Powers deep emotional states, personality quotes, bond levels & reactions
   ========================================================================== */

import { normalizePetType, getPetStageName } from './PetSVG.js';

// Available Nuanced Emotional States
export const EMOTION_STATES = {
    HAPPY: 'happy',
    ECSTATIC: 'ecstatic',       // On streak, leveling up, challenge solved
    PROUD: 'proud',             // After clearing daily missions or milestones
    CURIOUS: 'curious',         // While writing code, investigating algorithms
    PLAYFUL: 'playful',         // High energy & mood, ready to romp and chase
    AFFECTIONATE: 'affectionate', // When stroked, fed favorite snacks, high bond
    SLEEPY: 'sleepy',           // Low energy or night time
    SAD: 'sad',                 // Low health or neglected days
    GLITCHED: 'glitched',       // Persistent compiler errors, dizzy/needing care
    DETERMINED: 'determined'    // Training mode, gearing up for duels
};

// Personality Data & Live Emotional Dialogue Quotes for All 5 Mythological Pets
const PET_PERSONALITY_VOICES = {
    dragon: {
        name: 'Pyra',
        title: 'Solar Drake',
        element: 'Solar Flame & Python',
        quotes: {
            happy: [
                "My scales are warm and my flame is steady! Ready to code whenever you are!",
                "Look at that code shine! Every function feeds my solar fire!",
                "Chirp! I'm basking in the sunny meadow thinking about our next algorithm!"
            ],
            ecstatic: [
                "🔥 ROAAAR OF JOY! That code compiled flawlessly! We're unstoppable!",
                "✨ Incredible work, coder! My wings are blazing with celestial energy!",
                "🌟 ALL TESTS PASSED! Look at me do a celebratory mid-air loop-de-loop!"
            ],
            proud: [
                "That was a masterclass in clean logic! Even elder dragons would applaud!",
                "Look at our streak! We're building legendary programming wisdom together!",
                "Crowned in golden fire! I'm so proud to be your companion!"
            ],
            curious: [
                "Ooh, what function are we drafting? Let me inspect that indentation!",
                "Is that a recursive loop? My whiskers are tingling with curiosity!",
                "Tilt! Show me how this variable connects to the output!"
            ],
            playful: [
                "Catch me if you can! My wings are super zoomy today!",
                "Drop a star treat in the meadow! Watch how fast I can dart over!",
                "Wiggle-wiggle! Coding is so much fun with you!"
            ],
            affectionate: [
                "Purrrr... *warm flame purrs* Your pats feel like warm sunshine!",
                "♥ My heart glows golden whenever you spend time with me!",
                "Nuzzle! You're my favorite human coder in the whole universe!"
            ],
            sleepy: [
                "Yaaawn... my little flame is flickering gently. Cloud bed nap time?",
                "Zzz... dreaming of floating star berries and error-free code...",
                "My wings feel cozy and heavy. Let's rest up for tomorrow's quests!"
            ],
            sad: [
                "Aww... my flame feels a little dim today. Let's fix that together?",
                "Sniff... my health is low. Could you nurse me with a quick rest or snack?",
                "I miss our coding streaks... let's write just one little function!"
            ],
            glitched: [
                "Whoa, dizzy spirals! That compiler bug knocked my horns askew!",
                "Glitched! A syntax error bit my tail! Let's hunt it down together!",
                "Eep! Red error messages make me shiver. Check the quotes on line 2!"
            ],
            determined: [
                "Time to train our mental muscles! No algorithm is too complex for us!",
                "Sparks flying! We're going to master this data structure challenge!",
                "Focus mode activated! Deep breath, let's execute the logic!"
            ]
        }
    },
    kitsune: {
        name: 'Kitsu',
        title: 'Celestial Kitsune',
        element: 'Mystic Spirit & JavaScript',
        quotes: {
            happy: [
                "My nine tails are swishing in harmony! JavaScript magic is in the air!",
                "Foxfire glowing bright! The DOM is ours to command!",
                "Teehee! A lovely day to weave frontend spells and craft cute layouts!"
            ],
            ecstatic: [
                "🌸 CELESTIAL ILLUSION! That solution was pure genius! Look at my tails dance!",
                "✨ Yaaay! Golden sparkles and confetti! You aced that challenge with style!",
                "🌟 Kyubi blessings upon your code! That was extraordinarily clever!"
            ],
            proud: [
                "Our code is as elegant as a moonlit shrine garden. Simply magnificent!",
                "Behold our streak! A true code sorcerer never misses a day!",
                "My spirit bells chime with pride! You've grown so much as a developer!"
            ],
            curious: [
                "Hmm, are we using arrow functions or promises? My ears are twitching!",
                "Curiouser and curiouser! What does this event listener trigger?",
                "Tilt! Let me peek behind that async await curtain!"
            ],
            playful: [
                "Watch me vanish into a puff of sakura blossom and pop right back!",
                "Toss a treat over there! I bet I can pounce on it in a flash!",
                "Bleeeep! *playful wink* Let's make something mischievous and fun!"
            ],
            affectionate: [
                "Purrrrr... *soft spirit fox purr* Wrapping my fluffy tails around you!",
                "♥ You give the best chin scritches! My foxfire turns pink with love!",
                "Nuzzle! Having a caring coder like you is my greatest treasure!"
            ],
            sleepy: [
                "Yaaawn... my tails make the fluffiest blanket. Time for sweet dreams...",
                "Zzz... counting enchanted spirit orbs as they drift by...",
                "Eyelids feeling silky and heavy... tuck me into the cloud cushion please..."
            ],
            sad: [
                "My foxfire is trembling softly... could you comfort me with a pat?",
                "Low energy makes my tails droop... let's take a restorative pause.",
                "I feel lonely when we don't code... come say hello!"
            ],
            glitched: [
                "Undefined is not a function?! Aaaah, my spirit orbs are spinning!",
                "Glitched out! A rogue typo tangled my tails! Help me untangle it!",
                "Whoa, null pointer alert! Check the variable declaration please!"
            ],
            determined: [
                "Channeling the ancient wisdom of nine tails! Let's conquer this quest!",
                "Spirit focus! We will debug every single glitch with finesse!",
                "Ready for battle! My foxfire shields will guard our code accuracy!"
            ]
        }
    },
    griffin: {
        name: 'Zephyr',
        title: 'Storm Gryphon',
        element: 'Tempest Wind & Algorithms',
        quotes: {
            happy: [
                "Chirp chirp! The mountain winds are fresh and our loops are fast!",
                "Wings stretched and claws sharp! Ready to dive into computational logic!",
                "Lightning crackles in my feathers with joyful energy! Let's fly!"
            ],
            ecstatic: [
                "⚡ THUNDER STRIKE! That algorithm was lightning fast! High five!",
                "✨ SQUAWK OF TRIUMPH! Look at that execution speed! 100% tests passed!",
                "🌟 We soared straight to the top of the mountain! Unstoppable duo!"
            ],
            proud: [
                "Stand tall, coder! Our algorithmic precision is soaring above the clouds!",
                "Look at that golden trophy! You solved that like a true sky sentinel!",
                "Puffed chest and regal feathers! We conquered that difficulty spike!"
            ],
            curious: [
                "Chirp? Is that an O(N) or O(log N) approach? Let me study it!",
                "My eagle eyes spot something interesting in your conditional check!",
                "Head tilt! Show me how the data structures nest together!"
            ],
            playful: [
                "Watch me do a barrel roll in the breeze! Wheeeee!",
                "Toss a star snack high in the air! I'll catch it mid-flight!",
                "Chirp-chirp! Chase me across the meadow, slowpoke!"
            ],
            affectionate: [
                "Chirp-purrrr... *soft feathery nuzzle* You're the best wingman ever!",
                "♥ Preening my wings with joy! I love flying side-by-side with you!",
                "Gentle head butt! Your encouragement gives me wings to fly higher!"
            ],
            sleepy: [
                "Yaaawn... folding my wings over my beak for a mountain snooze...",
                "Zzz... dreaming of soaring through endless cloud currents...",
                "Night winds are gentle... time to rest our wings in the sanctuary..."
            ],
            sad: [
                "Chirp... my feathers feel ruffled and heavy today. Need some love...",
                "Low health ground my flight... could you care for me at the clinic?",
                "I miss feeling the wind in our sails... let's solve a bite-sized quest!"
            ],
            glitched: [
                "Static shock! A syntax bug zapped my navigation compass!",
                "Glitched! Infinite loop turbulence caught my wings! Terminate it quick!",
                "Screeech! Array index out of bounds! Check the loop limit!"
            ],
            determined: [
                "Storm winds rising! We'll power through this challenge like a falcon!",
                "Claws ready, eyes locked on the target! Let's clear the test suite!",
                "No bug can withstand the tempest of clean computational logic!"
            ]
        }
    },
    kirin: {
        name: 'Lumina',
        title: 'Astral Kirin',
        element: 'Starlight & Data Architecture',
        quotes: {
            happy: [
                "The constellations hum a peaceful melody around our workspace!",
                "Starlight sparkles on my horn! Ready for harmonious programming!",
                "Prancing through the celestial glade! Every clean function brings peace!"
            ],
            ecstatic: [
                "🌟 COSMIC HARMONY! The stars align in perfect beauty! Brilliant code!",
                "✨ Stardust showers upon us! You resolved that challenge with supreme grace!",
                "💫 Magnificent! Our companion bond shines brighter than the North Star!"
            ],
            proud: [
                "Such calm, beautiful architecture. Your code reflects a mindful master!",
                "Our streak shines like a radiant nebula across the cosmos!",
                "Crystalline light crowns our journey! You should be so proud of yourself!"
            ],
            curious: [
                "Starlight glimmer... how does this data schema organize the objects?",
                "A gentle inquiry: what if we modularized this into a reusable function?",
                "Inquisitive gaze... the constellations are eager to see your next line!"
            ],
            playful: [
                "Prancing lightly across the star path! Come dance with me!",
                "Drop a crystal star treat! Watch my cloud hooves glide over effortlessly!",
                "Sparkle-twinkle! Playing in the astral meadow is pure bliss!"
            ],
            affectionate: [
                "Soft celestial purr... *crystal horn glows warm pink* You bring me peace.",
                "♥ Your kindness radiates through the stars! I treasure our friendship deeply.",
                "Gentle nuzzle with cloud cheek! Thank you for caring for me so well!"
            ],
            sleepy: [
                "Yaaawn... the moon is high and the starlight is soothing. Rest now...",
                "Zzz... drifting on a soft nebula cloud... peaceful and safe...",
                "My hooves are light and weary. Let us rest our minds in the sanctuary..."
            ],
            sad: [
                "My crystal horn has grown dim... could you spare a moment to pat me?",
                "Low vitality clouds my inner peace. A warm cookie would help so much...",
                "I miss our quiet coding hours together... I'm always waiting for you."
            ],
            glitched: [
                "Starlight distortion! A variable type mismatch disrupted the balance!",
                "Glitched! Cosmic resonance fractured! Check the return value type!",
                "Dizzy swirls in my vision... let us calmly trace the stack error."
            ],
            determined: [
                "Aligning the cosmic ley-lines! We will solve this with serene focus.",
                "Pure mind, clear architecture. Let us construct the perfect algorithm.",
                "The light of a thousand stars will guide our logic to victory!"
            ]
        }
    },
    phoenix: {
        name: 'Solara',
        title: 'Sun Phoenix',
        element: 'Immortal Solar & Debugging',
        quotes: {
            happy: [
                "Chirp of sunlight! My solar plumes are burning with golden energy!",
                "Rise and shine, coder! Today is a glorious day to build something new!",
                "Warm embers and sweet songs! Let's conquer our learning pathway!"
            ],
            ecstatic: [
                "🔥 PHOENIX REBIRTH! That was an awe-inspiring solution! Hear me roar with joy!",
                "✨ Solar supernova! You overcame every obstacle! That's the phoenix spirit!",
                "🌟 Radiant triumph! Our code burns away every shadow of doubt!"
            ],
            proud: [
                "You never gave up! That resilience is the true mark of a master programmer!",
                "A flaming streak of consistency! You are an inspiration to all learners!",
                "My sun crown burns bright in your honor! What an incredible milestone!"
            ],
            curious: [
                "Chirp? How does this condition branch evaluate? Let me shine light on it!",
                "Curious ember! Could we optimize this loop with a brighter approach?",
                "Head cocked! Let's explore this new programming module together!"
            ],
            playful: [
                "Sparks flying! Watch me do a playful flutter-hop through the meadow!",
                "Toss a hot cinnamon star treat! My beak is ready to snap it up!",
                "Peep-peep! *winks with flame eye* Time for playful energy bursts!"
            ],
            affectionate: [
                "Coo-purrrr... *warm sunbeam cuddles* You warm my immortal heart!",
                "♥ Even an eternal firebird needs tender love! Your pats are wonderful!",
                "Snuggle! Rising from the ashes is easy when I have a friend like you!"
            ],
            sleepy: [
                "Yaaawn... my embers are resting under gentle ash for the night...",
                "Zzz... dreaming of soaring straight through the center of the sun...",
                "My little wings are folding tight. Goodnight, dear coder friend..."
            ],
            sad: [
                "My flames are down to faint embers... please feed or rest me soon...",
                "Low health chills my feathers... could you nurse me back to health?",
                "I believe in you, even when you feel stuck... please come code with me."
            ],
            glitched: [
                "Compiler meltdown! Smoke coming from my crest feathers!",
                "Glitched out! A syntax exception threw an unhandled error!",
                "Cough! That bug choked my solar engine! Let's recompile and rise again!"
            ],
            determined: [
                "Failure is just the prelude to a glorious rebirth! Recompile and try again!",
                "No bug can survive the radiant light of determination! Let's conquer it!",
                "Immortal resolve! We will crack this coding challenge no matter what!"
            ]
        }
    }
};

export class EmotionEngine {
    /**
     * Compute nuanced emotion based on comprehensive pet stats & learning journey
     */
    static computeEmotion(pet, user = {}, context = {}) {
        if (!pet) return EMOTION_STATES.HAPPY;

        // Explicit action overrides
        if (pet.action === 'sleeping') return EMOTION_STATES.SLEEPY;
        if (pet.action === 'feeding') return EMOTION_STATES.HAPPY;
        if (pet.action === 'training') return EMOTION_STATES.DETERMINED;
        if (pet.action === 'snuggling' || pet.action === 'petted') return EMOTION_STATES.AFFECTIONATE;
        if (pet.action === 'celebrating') return EMOTION_STATES.ECSTATIC;
        if (pet.action === 'chasing' || pet.action === 'playing') return EMOTION_STATES.PLAYFUL;

        // Health / Damage checks
        if (pet.health <= 35) return EMOTION_STATES.SAD;
        if (context.hasError || pet.action === 'hurt') return EMOTION_STATES.GLITCHED;

        // Energy checks
        if (pet.energy <= 30) return EMOTION_STATES.SLEEPY;

        // Contextual events
        if (context.justCompletedChallenge || context.justLeveledUp) return EMOTION_STATES.ECSTATIC;
        if (context.justCompletedMission || (user.streak && user.streak >= 4 && pet.mood >= 80)) return EMOTION_STATES.PROUD;
        if (context.isCoding || context.isWorkspace) return EMOTION_STATES.CURIOUS;

        // High mood & bond triggers playful or affectionate
        if (pet.mood >= 90 && pet.energy >= 70) {
            return (pet.bond && pet.bond >= 300 && Math.random() > 0.5) 
                ? EMOTION_STATES.AFFECTIONATE 
                : EMOTION_STATES.PLAYFUL;
        }

        if (pet.mood < 45) return EMOTION_STATES.SAD;

        return EMOTION_STATES.HAPPY;
    }

    /**
     * Get tailored quote for pet and emotion
     */
    static getVoiceQuote(petType, emotion = EMOTION_STATES.HAPPY, context = {}) {
        const type = normalizePetType(petType);
        const data = PET_PERSONALITY_VOICES[type] || PET_PERSONALITY_VOICES.dragon;
        const quotesForEmotion = data.quotes[emotion] || data.quotes.happy;
        
        // Random pick
        const randIdx = Math.floor(Math.random() * quotesForEmotion.length);
        let quote = quotesForEmotion[randIdx];

        if (context.streak) {
            quote = quote.replace('{streak}', context.streak);
        }
        return quote;
    }

    /**
     * Get Friendship / Bond Tier info
     */
    static getBondInfo(bondPoints = 50) {
        const pts = Math.max(0, parseInt(bondPoints) || 50);
        
        if (pts < 150) {
            return {
                level: 1,
                title: 'New Companion',
                icon: 'fa-seedling',
                color: 'var(--accent-green)',
                nextNeeded: 150,
                progress: Math.floor((pts / 150) * 100),
                desc: 'Getting to know each other. Pet and feed often!'
            };
        } else if (pts < 350) {
            return {
                level: 2,
                title: 'Trusted Pal',
                icon: 'fa-heart',
                color: 'var(--accent-coral)',
                nextNeeded: 350,
                progress: Math.floor(((pts - 150) / 200) * 100),
                desc: 'Loves following you around and doing little spins!'
            };
        } else if (pts < 700) {
            return {
                level: 3,
                title: 'Code Twin',
                icon: 'fa-wand-magic-sparkles',
                color: 'var(--accent-purple)',
                nextNeeded: 700,
                progress: Math.floor(((pts - 350) / 350) * 100),
                desc: 'Unlocks eager cursor following and affectionate heart eyes!'
            };
        } else {
            return {
                level: 4,
                title: 'Soulbonded Legend',
                icon: 'fa-crown',
                color: 'var(--accent-amber)',
                nextNeeded: 1000,
                progress: Math.min(100, Math.floor(((pts - 700) / 300) * 100)),
                desc: 'Radiates celestial aura! True lifelong coding partners!'
            };
        }
    }

    /**
     * Award bonding points with celebration toasts
     */
    static addBond(stateManager, amount = 10, reason = 'Caring interaction') {
        const pet = stateManager.state.pet;
        if (typeof pet.bond !== 'number') pet.bond = 50;
        
        const oldTier = EmotionEngine.getBondInfo(pet.bond).level;
        pet.bond = Math.min(pet.bond + amount, 1000);
        pet.mood = Math.min(pet.mood + Math.floor(amount / 2), 100);
        const newTier = EmotionEngine.getBondInfo(pet.bond);

        stateManager.saveState();

        if (newTier.level > oldTier) {
            stateManager.showToast(`💖 Bond Level Up! ${pet.name} is now your "${newTier.title}"! ✨`, 'success');
        }
    }
}
