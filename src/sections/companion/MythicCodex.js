/* ==========================================================================
   ByteBuddy - Mythic Bestiary & Evolution Codex Modal
   Explore all 5 mythological companions, Stage 1-3 evolutions, & expressions
   ========================================================================== */

import { getPetSVG, getPetStageName, getPetMetadata, normalizePetType } from './PetSVG.js';
import { getPetAbility } from './PetAbilities.js';
import { EmotionEngine, EMOTION_STATES } from './EmotionEngine.js';

const CODEX_SPECIES = [
    {
        id: 'dragon',
        ability: 'Solar Flame Synthesizer',
        lore: 'Born from molten starlight inside ancient computational volcanoes, Pyra ignites logic sparks whenever variables align.'
    },
    {
        id: 'kitsune',
        ability: 'Foxfire Illusion Weaver',
        lore: 'Guardian of lantern shrines and dynamic web scrolls, Kitsu weaves playful spirit flames to illuminate tricky async bugs.'
    },
    {
        id: 'griffin',
        ability: 'Tempest Feather Shield',
        lore: 'Perched atop algorithmic cloud peaks, Zephyr spots inefficient loops from miles away and rides swift lightning currents.'
    },
    {
        id: 'kirin',
        ability: 'Constellation Starlight Beam',
        lore: 'A serene celestial hoofed spirit whose crystal horn harmonizes linked structures, trees, and balanced data architectures.'
    },
    {
        id: 'phoenix',
        ability: 'Immortal Recompile Flame',
        lore: 'Even when stack traces burn bright red, Solara rises cheerfully from every syntax ash stronger and wiser than before.'
    }
];

const CODEX_MOODS = [
    { id: EMOTION_STATES.HAPPY, label: 'Happy', icon: 'fa-smile' },
    { id: EMOTION_STATES.ECSTATIC, label: 'Ecstatic', icon: 'fa-sparkles' },
    { id: EMOTION_STATES.AFFECTIONATE, label: 'Affectionate', icon: 'fa-heart' },
    { id: EMOTION_STATES.CURIOUS, label: 'Curious', icon: 'fa-magnifying-glass' },
    { id: EMOTION_STATES.PLAYFUL, label: 'Playful', icon: 'fa-gamepad' },
    { id: EMOTION_STATES.SLEEPY, label: 'Sleepy', icon: 'fa-moon' }
];

export function showMythicCodex(stateManager) {
    const { user, pet } = stateManager.state;
    const currentType = normalizePetType(pet.type);

    let selectedType = currentType;
    let selectedStage = pet.stage || 1;
    let selectedMood = EMOTION_STATES.HAPPY;

    const overlay = document.createElement('div');
    overlay.className = 'codex-modal-overlay';

    function renderModal() {
        const meta = getPetMetadata(selectedType);
        const codexInfo = CODEX_SPECIES.find(c => c.id === selectedType) || CODEX_SPECIES[0];
        const stageName = getPetStageName(selectedType, selectedStage);
        const isCurrentUserPet = selectedType === currentType;
        const sampleQuote = EmotionEngine.getVoiceQuote(selectedType, selectedMood, {
            name: user.username && user.username !== 'LocalUser' ? user.username : 'Coder',
            stage: selectedStage,
            bondLevel: EmotionEngine.getBondInfo(pet.bond || 0).level
        });

        overlay.innerHTML = `
            <div class="codex-modal-card">
                <div class="codex-modal-header">
                    <div>
                        <span class="codex-eyebrow"><i class="fa-solid fa-book-sparkles"></i> Mythic Bestiary</span>
                        <h2>Evolution & Spirit Codex</h2>
                    </div>
                    <button class="codex-close-btn" id="codex-close-btn" title="Close Codex">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <!-- Species Selector Row -->
                <div class="codex-species-tabs">
                    ${CODEX_SPECIES.map(sp => {
                        const spMeta = getPetMetadata(sp.id);
                        const active = sp.id === selectedType;
                        const owned = sp.id === currentType;
                        return `
                            <button class="codex-species-pill ${active ? 'active' : ''}" data-species="${sp.id}" style="${active ? `border-color:${spMeta.themeColor}; background:${spMeta.bgGlow};` : ''}">
                                <span class="codex-mini-avatar">${getPetSVG(sp.id, 1, 'happy')}</span>
                                <span class="codex-species-name">${spMeta.name}</span>
                                ${owned ? '<span class="codex-partner-tag">Partner</span>' : ''}
                            </button>
                        `;
                    }).join('')}
                </div>

                <!-- Main Inspector Grid -->
                <div class="codex-inspector-grid">
                    <div class="codex-preview-stage" style="background: radial-gradient(circle at center, ${meta.bgGlow} 0%, #ffffff 78%); border-color: ${meta.auraColor};">
                        <div class="codex-stage-badges">
                            <span class="codex-pill" style="color:${meta.themeColor}; background:${meta.bgGlow};">${meta.mythology}</span>
                            ${isCurrentUserPet && selectedStage <= (pet.stage || 1)
                                ? `<span class="codex-pill unlocked"><i class="fa-solid fa-check"></i> Unlocked</span>`
                                : `<span class="codex-pill locked">Stage ${selectedStage} Preview</span>`
                            }
                        </div>

                        <div class="codex-svg-frame">
                            ${getPetSVG(selectedType, selectedStage, selectedMood, selectedMood === EMOTION_STATES.SLEEPY ? 'sleeping' : 'idle')}
                        </div>

                        <div class="codex-quote-strip">
                            <i class="fa-solid fa-comment-dots" style="color: ${meta.themeColor};"></i>
                            <span>"${sampleQuote}"</span>
                        </div>
                    </div>

                    <div class="codex-details-panel">
                        <div class="codex-title-block">
                            <h3 style="color: var(--text-main);">${meta.name} — ${stageName}</h3>
                            <div style="font-size: 0.85rem; font-weight: 700; color: ${meta.themeColor};">
                                ${meta.element} • ${meta.badge}
                            </div>
                        </div>

                        <!-- Evolution Stage Toggle -->
                        <div>
                            <div class="codex-control-label">Evolution Stage</div>
                            <div class="codex-btn-group">
                                ${[1, 2, 3].map(st => `
                                    <button class="codex-option-btn ${selectedStage === st ? 'active' : ''}" data-stage="${st}">
                                        Stage ${st}
                                        <span>${st === 1 ? 'Lv. 1+' : (st === 2 ? 'Lv. 3+' : 'Lv. 7+')}</span>
                                    </button>
                                `).join('')}
                            </div>
                        </div>

                        <!-- Mood Preview Toggle -->
                        <div>
                            <div class="codex-control-label">Expression Preview</div>
                            <div class="codex-mood-grid">
                                ${CODEX_MOODS.map(m => `
                                    <button class="codex-mood-btn ${selectedMood === m.id ? 'active' : ''}" data-mood="${m.id}">
                                        <i class="fa-solid ${m.icon}"></i> ${m.label}
                                    </button>
                                `).join('')}
                            </div>
                        </div>

                        <!-- Lore & Signature Abilities -->
                        <div class="codex-lore-box">
                            <p>${codexInfo.lore}</p>
                            <div class="codex-ability-tag">
                                <i class="fa-solid ${getPetAbility(selectedType).icon}" style="color: ${getPetAbility(selectedType).color};"></i>
                                <strong>Logic Power (${getPetAbility(selectedType).name}):</strong> ${getPetAbility(selectedType).workspaceDesc}
                            </div>
                            <div class="codex-ability-tag" style="margin-top:6px;">
                                <i class="fa-solid fa-khanda" style="color: var(--accent-coral);"></i>
                                <strong>Battle Power (${getPetAbility(selectedType).arenaName}):</strong> ${getPetAbility(selectedType).arenaDesc}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        overlay.querySelector('#codex-close-btn').addEventListener('click', () => overlay.remove());

        overlay.querySelectorAll('[data-species]').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedType = btn.getAttribute('data-species');
                renderModal();
            });
        });

        overlay.querySelectorAll('[data-stage]').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedStage = parseInt(btn.getAttribute('data-stage'), 10);
                renderModal();
            });
        });

        overlay.querySelectorAll('[data-mood]').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedMood = btn.getAttribute('data-mood');
                renderModal();
            });
        });
    }

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.remove();
    });

    renderModal();
    document.body.appendChild(overlay);
}
