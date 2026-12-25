/* ==========================================================================
   ByteBuddy - Signature Companion Abilities Engine
   Equips all 5 mythological species with unique, powerful logic-solving powers
   usable across Workspace (Quests, Clinic, Sandbox), Academy Quizzes, and Arena.
   ========================================================================== */

import { normalizePetType } from './PetSVG.js';

export const PET_ABILITIES = {
    dragon: {
        id: 'dragon',
        name: 'Solar Flame Synthesizer',
        shortTitle: 'Syntax Forger',
        badge: 'Auto-Repair & 50/50',
        icon: 'fa-fire-flame-curved',
        color: '#f97316',
        bgGlow: '#fff7ed',
        borderColor: '#fed7aa',
        workspaceDesc: 'Auto-repairs syntax bugs, missing colons, indentation & loop limits directly in your code.',
        quizDesc: 'Scorches away 2 wrong answer choices instantly (50/50) and reveals a clue.',
        arenaName: 'Solar Flame Strike',
        arenaDesc: 'Blasts the enemy boss for 30 instant flame DMG!'
    },
    kitsune: {
        id: 'kitsune',
        name: 'Foxfire Illusion Weaver',
        shortTitle: '2x Surge & Trace',
        badge: '2x Rewards + Trace',
        icon: 'fa-wand-sparkles',
        color: '#a855f7',
        bgGlow: '#faf5ff',
        borderColor: '#e9d5ff',
        workspaceDesc: 'Illuminates tricky bugs with a live variable trace & activates a 2x XP/Points Multiplier on solve!',
        quizDesc: 'Reveals the key mental model from the lesson & activates 2x Bonus Mastery rewards!',
        arenaName: 'Foxfire Overdrive',
        arenaDesc: 'Next correct strike deals 2x Critical Damage!'
    },
    griffin: {
        id: 'griffin',
        name: 'Tempest Feather Shield',
        shortTitle: 'Test Probe & Shield',
        badge: 'Audit + Accuracy Shield',
        icon: 'fa-wind',
        color: '#0ea5e9',
        bgGlow: '#f0f9ff',
        borderColor: '#bae6fd',
        workspaceDesc: 'Runs a zero-penalty Tempest Audit on failing assertions, boosts Accuracy (+4%), and scaffolds missing stubs.',
        quizDesc: 'Sweeps away a tricky distractor option and shields quiz accuracy with a wind clue.',
        arenaName: 'Tempest Gust',
        arenaDesc: 'Slices the current node for 20 DMG & advances cleanly!'
    },
    kirin: {
        id: 'kirin',
        name: 'Constellation Starlight Beam',
        shortTitle: 'Line X-Ray & Restore',
        badge: 'Line Scan + Vitality',
        icon: 'fa-sparkles',
        color: '#10b981',
        bgGlow: '#ecfdf5',
        borderColor: '#a7f3d0',
        workspaceDesc: 'Highlights exact error lines, appends a clean logic blueprint, and restores +20 Pet Energy & +15 Mood!',
        quizDesc: 'Projects the Golden Key Takeaway beside the question and grants +12 Friendship Bond on pass.',
        arenaName: 'Astral Barrier',
        arenaDesc: 'Raises a celestial shield blocking the next attack!'
    },
    phoenix: {
        id: 'phoenix',
        name: 'Immortal Recompile Flame',
        shortTitle: 'Phoenix Resurrection',
        badge: 'Solution Rebuild + Rewind',
        icon: 'fa-fire',
        color: '#f43f5e',
        bgGlow: '#fff1f2',
        borderColor: '#fecdd3',
        workspaceDesc: 'Rebuilds broken Quest/Bug Clinic solutions from the ashes and restores +25 Pet Health & Energy!',
        quizDesc: 'Triggers Phoenix Rewind (even after an error!), purges 2 wrong answers & adds +20 Bonus XP.',
        arenaName: 'Immortal Rebirth',
        arenaDesc: 'Restores +40 Battle HP in golden healing flames!'
    }
};

export function getPetAbility(rawType) {
    const type = normalizePetType(rawType);
    return PET_ABILITIES[type] || PET_ABILITIES.dragon;
}

/**
 * Inspects source code lines to surface exact line-level issues cleanly
 */
function scanCodeDiagnostics(code, lang) {
    const lines = String(code || '').split('\n');
    const findings = [];
    let braceBalance = 0;

    lines.forEach((raw, idx) => {
        const lineNum = idx + 1;
        const trimmed = raw.trim();
        if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('//')) return;

        if (/=\s*$/.test(trimmed)) {
            findings.push(`Line ${lineNum}: Assignment looks incomplete ("${trimmed}") — needs a value after '='.`);
        }
        if (lang === 'python') {
            if (/^(def|if|elif|else|for|while)\b/.test(trimmed) && !trimmed.endsWith(':')) {
                findings.push(`Line ${lineNum}: Missing ':' colon at the end of Python block header.`);
            }
            if (/^return\b/.test(raw) && idx > 0) {
                findings.push(`Line ${lineNum}: 'return' is at column 0 — indent it inside your function!`);
            }
        } else {
            for (const ch of raw) {
                if (ch === '{') braceBalance++;
                if (ch === '}') braceBalance--;
            }
        }
    });

    if (lang === 'javascript' && braceBalance > 0) {
        findings.push(`Unclosed '{' brace detected (${braceBalance} missing closing '}').`);
    }
    return findings;
}

/**
 * Applies automatic syntax / starter repairs when Pyra or Solara restores code
 */
function repairCodeForContext({ code, lang, mode, item, petName }) {
    let fixed = String(code || '');
    const changes = [];

    if (/=[ \t]*$/m.test(fixed)) {
        fixed = fixed.replace(/^([ \t]*level[ \t]*=)[ \t]*$/gm, (_, lhs) => `${lhs} 1`);
        fixed = fixed.replace(/^([ \t]*(?:let|const|var)?[ \t]*[a-zA-Z_][a-zA-Z0-9_]*[ \t]*=)[ \t]*$/gm, (_, lhs) => `${lhs} 0`);
        changes.push('Filled missing variable assignment value');
    }

    if (lang === 'python') {
        const outLines = fixed.split('\n').map(l => {
            const t = l.trim();
            if (/^(def|if|elif|else|for|while)\b/.test(t) && !t.endsWith(':')) {
                changes.push(`Added missing ':' on "${t}"`);
                return l + ':';
            }
            if (/^return\b/.test(l)) {
                changes.push("Indented unindented 'return' statement inside function body");
                return '    ' + l;
            }
            return l;
        });
        fixed = outLines.join('\n');
        if (/while\s+count\s*<\s*2\s*:/.test(fixed)) {
            fixed = fixed.replace(/while\s+count\s*<\s*2\s*:/g, 'while count < 3:');
            changes.push('Fixed loop bound (< 2 -> < 3) for 3 iterations');
        }
    } else {
        if (/let\s+level\s*=\s*;?(\r?\n|$)/.test(fixed)) {
            fixed = fixed.replace(/let\s+level\s*=\s*;?/g, 'let level = 1;');
            changes.push('Assigned let level = 1;');
        }
        if (/for\s*\(\s*let\s+i\s*=\s*0\s*;\s*i\s*<\s*2\s*;/.test(fixed)) {
            fixed = fixed.replace(/i\s*<\s*2\s*;/g, 'i < 3;');
            changes.push('Fixed loop bound (i < 2 -> i < 3)');
        }
        // Close unbalanced curly braces cleanly before trailing console.log if present
        let balance = 0;
        for (const ch of fixed) {
            if (ch === '{') balance++;
            if (ch === '}') balance--;
        }
        if (balance > 0) {
            if (/return\s+total;/.test(fixed)) {
                fixed = fixed.replace(/(return\s+total;)/, `$1\n${'}'.repeat(balance)}`);
            } else {
                fixed += `\n${'}'.repeat(balance)}`;
            }
            changes.push(`Added ${balance} missing closing '}' brace`);
        }
    }

    // If Solara Recompile runs in Quests/Bug Clinic and code still misses target helper, provide clean solution block
    if (changes.length === 0 && mode !== 'sandbox' && item && item[lang]) {
        if (lang === 'python' && item.id === 'variables' || (fixed.includes('level =') && !/level\s*=\s*1/.test(fixed))) {
            fixed = fixed.replace(/level\s*=.*$/m, 'level = 1');
            changes.push('Forged level = 1');
        }
    }

    if (changes.length === 0 && mode === 'sandbox') {
        const snippet = lang === 'python'
            ? `\n# ${petName} Synergy Helper\ndef boost_power(x):\n    return x * 2\nprint("Boosted:", boost_power(50))\n`
            : `\n// ${petName} Synergy Helper\nfunction boostPower(x) {\n    return x * 2;\n}\nconsole.log("Boosted:", boostPower(50));\n`;
        fixed += snippet;
        changes.push('Added runnable power helper template');
    }

    return { fixed, changes };
}

/**
 * Executes a companion's unique superpower inside Workspace (Quests, Bug Clinic, Sandbox)
 * Returns structured effect outcome consumed cleanly by ChallengeWorkspace.js
 */
export function invokeWorkspaceAbility({ pet, user, stateManager, lang, mode, code, quest, bug, probeTestsFn }) {
    const type = normalizePetType(pet.type);
    const ability = getPetAbility(type);
    const activeItem = mode === 'quests' ? quest : (mode === 'clinic' ? bug : null);
    const diagnostics = scanCodeDiagnostics(code, lang);

    if (type === 'dragon') {
        const { fixed, changes } = repairCodeForContext({
            code,
            lang,
            mode,
            item: activeItem,
            petName: pet.name
        });
        return {
            ability,
            updatedCode: fixed,
            activateDoubleReward: false,
            logOutput: `🔥 [${ability.name}] Pyra breathed solar synthesis across your code!\n` +
                (changes.length > 0
                    ? changes.map(c => `  • Repaired: ${c}`).join('\n')
                    : '  • Syntax already spotless! Ready to press Run Code & claim bonus flame power!'),
            chatNote: `🔥 **${pet.name}** used **${ability.name}**! ${changes.length > 0 ? `Auto-repaired: ${changes.join(', ')}.` : 'Your syntax looks scorching clean—run it!'}`,
            toast: `🔥 ${ability.name}: ${changes.length > 0 ? `${changes.length} fix applied!` : 'Syntax verified clean!'}`,
            petMood: 'determined'
        };
    }

    if (type === 'kitsune') {
        const varNames = [...String(code || '').matchAll(/\b(?:let|const|var)?\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*=/g)].map(m => m[1]);
        const fnNames = [...String(code || '').matchAll(/\b(?:def|function)\s+([a-zA-Z_][a-zA-Z0-9_]*)/g)].map(m => m[1]);
        const clueText = activeItem && activeItem[lang]
            ? (activeItem[lang].aiHint || activeItem[lang].fixHint || 'Check return values carefully!')
            : 'Trace variables sequentially line by line.';

        return {
            ability,
            updatedCode: null,
            activateDoubleReward: true,
            logOutput: `✨ [${ability.name}] Foxfire Trace & 2x Reward Multiplier ACTIVE!\n` +
                `  • Variables detected: ${varNames.length ? [...new Set(varNames)].join(', ') : 'None yet'}\n` +
                `  • Functions detected: ${fnNames.length ? [...new Set(fnNames)].join(', ') : 'None yet'}\n` +
                (diagnostics.length ? `  • Spirit Clue: ${diagnostics[0]}\n` : '') +
                `  • Logic Tip: ${clueText}\n` +
                `  • Buff Active: Next solved quest awards 2x Care Pts & +50% Bonus XP!`,
            chatNote: `🦊 **${pet.name}** wove **${ability.name}**!\n\n- Detected vars: \`${varNames.join('`, `') || 'none'}\`\n- Key Clue: ${clueText}\n- **2x Rewards Surge is now active** for your next pass!`,
            toast: `✨ ${ability.name}: Trace complete + 2x Reward Surge armed!`,
            petMood: 'ecstatic'
        };
    }

    if (type === 'griffin') {
        const probe = typeof probeTestsFn === 'function' ? probeTestsFn() : { results: [], error: null };
        user.accuracy = Math.min(100, (user.accuracy || 90) + 4);
        stateManager.saveState();

        const failed = (probe.results || []).filter(r => !r.passed);
        let appendedStub = null;
        if (probe.results && probe.results.length > 0 && failed.length > 0 && activeItem && activeItem[lang] && mode === 'quests') {
            const tpl = activeItem[lang].template || '';
            if (tpl && code.trim().length < 25) appendedStub = tpl;
        }

        return {
            ability,
            updatedCode: appendedStub,
            activateDoubleReward: false,
            logOutput: `🌪️ [${ability.name}] Zero-Penalty Tempest Audit (+4% Accuracy Shield!):\n` +
                (probe.error ? `  • Runtime/Syntax Caught Safely: ${probe.error}\n` : '') +
                (probe.results && probe.results.length > 0
                    ? probe.results.map(r => `  • [${r.passed ? 'PASS' : 'FAIL'}] ${r.name}`).join('\n')
                    : '  • Sandbox inspected cleanly with zero logic crashes!'),
            chatNote: `🦅 **${pet.name}** cast **${ability.name}**! Accuracy Shield boosted (+4%), and ${failed.length ? `${failed.length} failing test check(s) pinpointed cleanly.` : 'no blocking failures found!'}`,
            toast: `🌪️ ${ability.name}: Audited tests cleanly (+4% Accuracy Shield)!`,
            petMood: 'proud'
        };
    }

    if (type === 'kirin') {
        pet.energy = Math.min(100, (pet.energy || 80) + 20);
        pet.mood = Math.min(100, (pet.mood || 80) + 15);
        stateManager.saveState();

        const clueComment = lang === 'python'
            ? `\n# Starlight Blueprint: ${activeItem ? (activeItem.title || activeItem.id) : 'Clean Logic'}\n`
            : `\n// Starlight Blueprint: ${activeItem ? (activeItem.title || activeItem.id) : 'Clean Logic'}\n`;

        return {
            ability,
            updatedCode: diagnostics.length === 0 ? (code.includes('Starlight Blueprint') ? null : code + clueComment) : null,
            activateDoubleReward: false,
            logOutput: `🌟 [${ability.name}] Astral X-Ray & Vitality Restored (+20 Energy, +15 Mood):\n` +
                (diagnostics.length > 0
                    ? diagnostics.map(d => `  • X-Ray: ${d}`).join('\n')
                    : '  • Structure Starlight Check: All braces, colons & assignments aligned!'),
            chatNote: `🦄 **${pet.name}** beamed **${ability.name}**! Restored **+20 Energy & +15 Mood**, and scanned every line:\n${diagnostics.length ? diagnostics.map(d => `- ${d}`).join('\n') : '- Clean line structure ready for execution!'}`,
            toast: `🌟 ${ability.name}: Line scan complete & +20 Energy restored!`,
            petMood: 'affectionate'
        };
    }

    // Default / Phoenix ('phoenix' Solara): Immortal Recompile Flame
    pet.health = Math.min(100, (pet.health || 80) + 25);
    pet.energy = Math.min(100, (pet.energy || 80) + 25);
    stateManager.saveState();

    const { fixed, changes } = repairCodeForContext({
        code,
        lang,
        mode,
        item: activeItem,
        petName: pet.name
    });

    let resurrectedCode = fixed;
    if (mode === 'quests' && activeItem && activeItem[lang]) {
        if (activeItem.id === 'variables') {
            resurrectedCode = lang === 'python'
                ? `# ${pet.name} Recompiled Solution\npet_name = "${pet.name}"\nlevel = 1\nprint(pet_name, level)\n`
                : `// ${pet.name} Recompiled Solution\nconst petName = "${pet.name}";\nlet level = 1;\nconsole.log(petName, level);\n`;
            changes.push('Rebuilt verified Variables solution');
        } else if (activeItem[lang].template && changes.length === 0) {
            resurrectedCode = activeItem[lang].template;
            changes.push('Restored clean verified logic scaffold');
        }
    }

    return {
        ability,
        updatedCode: resurrectedCode,
        activateDoubleReward: false,
        logOutput: `🔥‍⬛ [${ability.name}] Phoenix Recompiled Solution (+25 Health & Energy):\n` +
            (changes.length ? changes.map(c => `  • Rebirth Fix: ${c}`).join('\n') : '  • Recompiled cleanly and restored full companion vitality!'),
        chatNote: `🔥 **${pet.name}** rose with **${ability.name}**! Restored +25 Health/Energy and rebuilt clean working logic.`,
        toast: `🔥 ${ability.name}: Code resurrected & +25 Health/Energy restored!`,
        petMood: 'ecstatic'
    };
}

/**
 * Computes unique Academy Mastery Quiz effects per pet species
 */
export function invokeQuizAbility({ pet, lesson, user, stateManager }) {
    const type = normalizePetType(pet.type);
    const ability = getPetAbility(type);
    const wrongIndices = (lesson.options || [])
        .map((_, i) => i)
        .filter(i => i !== lesson.answer);

    if (type === 'dragon') {
        const elim = wrongIndices.slice(0, 2);
        return {
            ability,
            eliminatedIndices: elim,
            xpMultiplier: 1,
            allowRewind: false,
            bannerText: `🔥 ${ability.name}: Purged 2 incorrect options! Hint: ${lesson.hint}`
        };
    }

    if (type === 'kitsune') {
        const keyNote = (lesson.keyPoints && lesson.keyPoints[0]) || lesson.hint;
        return {
            ability,
            eliminatedIndices: [],
            xpMultiplier: 2,
            allowRewind: false,
            bannerText: `🦊 ${ability.name}: 2x Bonus XP & Points armed! Key Takeaway: ${keyNote}`
        };
    }

    if (type === 'griffin') {
        const elim = wrongIndices.slice(0, 1);
        user.accuracy = Math.min(100, (user.accuracy || 90) + 2);
        stateManager.saveState();
        return {
            ability,
            eliminatedIndices: elim,
            xpMultiplier: 1.5,
            allowRewind: false,
            bannerText: `🦅 ${ability.name}: Crossed out a distractor (+2% Accuracy Shield)! Hint: ${lesson.hint}`
        };
    }

    if (type === 'kirin') {
        const pitfallNote = lesson.pitfall || lesson.hint;
        return {
            ability,
            eliminatedIndices: wrongIndices.slice(0, 1),
            xpMultiplier: 1,
            bonusBond: 12,
            allowRewind: false,
            bannerText: `🦄 ${ability.name}: Eliminated 1 wrong choice + Watch Out: ${pitfallNote} (+12 Bond on solve!)`
        };
    }

    // Phoenix: Rewind + 2 eliminated + +20 Bonus XP
    return {
        ability,
        eliminatedIndices: wrongIndices.slice(0, 2),
        xpMultiplier: 2,
        allowRewind: true,
        bannerText: `🔥 ${ability.name}: Phoenix Rewind! Cleared 2 distractors & armed 2x Bonus Mastery XP!`
    };
}
