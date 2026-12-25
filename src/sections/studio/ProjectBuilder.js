/* ==========================================================================
   ByteBuddy - Enhanced Project Studio Component
   Clean Tabbed HTML/CSS/JS Editor, Live Device Preview, Console & Saved Builds
   ========================================================================== */

import { getPetSVG, getPetMetadata, getPetStageName } from '../companion/PetSVG.js';
import { EmotionEngine, EMOTION_STATES } from '../companion/EmotionEngine.js';
import { AchievementEngine } from '../../core/Achievements.js';
import { getPetAbility } from '../companion/PetAbilities.js';
import {
    DIFFICULTY_LEVELS,
    PROJECT_TOPICS,
    PROJECT_TEMPLATES,
    ACADEMY_IDEA_CATEGORIES,
    enrichProjectAnatomy,
    getAcademyProjectRecommendations,
    generateCustomProjectBlueprint,
    analyzeProjectHelper
} from './ProjectCatalog.js';
import { escapeHtml } from '../../main.js';

export function renderProjects(container, stateManager) {
    const { user, pet } = stateManager.state;
    if (!Array.isArray(user.savedProjects)) user.savedProjects = [];

    const petMeta = getPetMetadata(pet.type);
    const stageName = getPetStageName(pet.type, pet.stage);
    const petAbility = getPetAbility(pet.type);

    const diffColors = {
        Simple: { bg: '#dcfce7', text: '#166534' },
        Intermediate: { bg: '#dbeafe', text: '#1d4ed8' },
        Hard: { bg: '#fef3c7', text: '#b45309' },
        'Very Hard': { bg: '#fee2e2', text: '#b91c1c' }
    };

    const templates = PROJECT_TEMPLATES;

    const snippets = [
        { label: '+ Button', tab: 'html', code: '\n<button class="btn" onclick="console.log(\'Clicked!\')">Click Me</button>' },
        { label: '+ Card Box', tab: 'html', code: '\n<div class="box">\n  <h3>New Section</h3>\n  <p>Edit this card text.</p>\n</div>' },
        { label: '+ Gradient BG', tab: 'css', code: '\nbody {\n  background: linear-gradient(135deg, #ecfdf5, #ede9fe);\n}' },
        { label: '+ Click Log', tab: 'js', code: '\nconsole.log("Hello from Project Studio!");' }
    ];

    // Studio Local State
    let selectedDiff = 'All';
    let selectedTopic = 'All';
    let activeTemplateId = templates[0].id;
    let activeGuide = templates[0];
    let projectTitle = templates[0].title;
    let codeFiles = {
        html: templates[0].html,
        css: templates[0].css,
        js: templates[0].js
    };
    let activeTab = 'html'; // 'html', 'css', 'js'
    let autoRun = true;
    let previewDevice = 'desktop'; // 'desktop', 'mobile'
    let showBuildGuide = true;
    let blueprintTab = 'anatomy'; // 'steps', 'anatomy', 'future', 'ideas'
    let ideaFilterCat = 'all';
    let showCustomWizard = false;
    let helperReport = null;
    let completedSteps = new Set();
    let consoleLogs = [];
    let debounceTimer = null;

    // Clean window message listener across re-renders
    if (window._projectConsoleListener) {
        window.removeEventListener('message', window._projectConsoleListener);
    }
    window._projectConsoleListener = (e) => {
        if (!e || !e.data || e.data.source !== 'bytebuddy-sandbox') return;
        consoleLogs.push({ level: e.data.level || 'log', text: e.data.text || '' });
        if (consoleLogs.length > 30) consoleLogs.shift();
        renderConsoleList();
    };
    window.addEventListener('message', window._projectConsoleListener);

    function buildCombinedDocument(includeConsoleHook = true) {
        const hookScript = includeConsoleHook
            ? `(function(){
  const send = (lvl, args) => {
    try {
      const txt = Array.from(args).map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
      parent.postMessage({ source: 'bytebuddy-sandbox', level: lvl, text: txt }, '*');
    } catch (_) {}
  };
  const oLog = console.log, oWarn = console.warn, oErr = console.error;
  console.log = function(){ send('log', arguments); oLog.apply(console, arguments); };
  console.warn = function(){ send('warn', arguments); oWarn.apply(console, arguments); };
  console.error = function(){ send('error', arguments); oErr.apply(console, arguments); };
  window.addEventListener('error', function(ev){ send('error', [ev.message]); });
})();\n`
            : '';

        return [
            '<!DOCTYPE html>',
            '<html lang="en">',
            '<head>',
            '<meta charset="UTF-8" />',
            '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
            `<title>${escapeHtml(projectTitle || 'ByteBuddy Project')}</title>`,
            '<style>',
            codeFiles.css,
            '</style>',
            '</head>',
            '<body>',
            codeFiles.html,
            '<script>',
            hookScript + codeFiles.js,
            '<\/script>',
            '</body>',
            '</html>'
        ].join('\n');
    }

    function compileSandboxCode() {
        const iframe = document.getElementById('sandbox-preview-iframe');
        if (!iframe) return;
        consoleLogs = [];
        renderConsoleList();
        const docHtml = buildCombinedDocument(true);
        if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
            const blob = new Blob([docHtml], { type: 'text/html' });
            iframe.src = URL.createObjectURL(blob);
        } else {
            iframe.srcdoc = docHtml;
        }
    }

    function renderConsoleList() {
        const listEl = document.getElementById('sandbox-console-list');
        if (!listEl) return;
        if (consoleLogs.length === 0) {
            listEl.innerHTML = `<span class="console-empty">Console ready — use <code>console.log(...)</code> to inspect output.</span>`;
            return;
        }
        listEl.innerHTML = consoleLogs.map(item => `
            <div class="console-line console-${item.level}">
                <span class="console-tag">${item.level.toUpperCase()}</span>
                <span>${escapeHtml(item.text)}</span>
            </div>
        `).join('');
    }

    function downloadFile(filename, content) {
        if (typeof Blob === 'undefined' || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
            stateManager.showToast('Download is unavailable in this preview environment.', 'warning');
            return;
        }
        const blob = new Blob([content], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function saveCurrentProject() {
        const cleanTitle = (projectTitle || 'Untitled Build').trim().slice(0, 32);
        const existingIdx = user.savedProjects.findIndex(p => p.title.toLowerCase() === cleanTitle.toLowerCase());
        const isFirstEver = user.savedProjects.length === 0;

        const record = {
            id: existingIdx >= 0 ? user.savedProjects[existingIdx].id : `proj_${Date.now()}`,
            title: cleanTitle,
            html: codeFiles.html,
            css: codeFiles.css,
            js: codeFiles.js,
            updatedAt: new Date().toLocaleDateString()
        };

        if (existingIdx >= 0) {
            user.savedProjects[existingIdx] = record;
            stateManager.showToast(`Updated saved project "${cleanTitle}"! 💾`, 'success');
        } else {
            user.savedProjects.unshift(record);
            if (isFirstEver) {
                stateManager.addXP(20);
                user.points = (user.points || 0) + 15;
                EmotionEngine.addBond(stateManager, 10);
                stateManager.showToast(`First project "${cleanTitle}" saved! +20 XP, +15 Care Pts & +10 Bond! 🎉`, 'success');
            } else {
                stateManager.addXP(10);
                stateManager.showToast(`Saved "${cleanTitle}" to your Project Shelf! (+10 XP) 💾`, 'success');
            }
        }
        stateManager.saveState();
        render();
    }

    function exportShowcasePortfolio() {
        const trophySummary = AchievementEngine.getSummary(user);
        const projectsToInclude = user.savedProjects.length > 0
            ? user.savedProjects
            : [{ title: projectTitle, html: codeFiles.html, css: codeFiles.css, js: codeFiles.js, updatedAt: 'Today' }];

        const projectCards = projectsToInclude.map(p => `
            <div class="proj-card">
                <h3>${escapeHtml(p.title)}</h3>
                <p class="meta">Updated: ${escapeHtml(p.updatedAt || 'Recently')}</p>
                <pre><code>${escapeHtml(p.html.slice(0, 260))}${p.html.length > 260 ? '...' : ''}</code></pre>
            </div>
        `).join('');

        const portfolioHtml = [
            '<!DOCTYPE html>',
            '<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
            `<title>${escapeHtml(user.username || 'Coder')} — ByteBuddy Showcase</title>`,
            `<style>
                body{margin:0;font-family:'Segoe UI',sans-serif;background:#f8fafc;color:#0f172a;padding:40px 20px;}
                .wrap{max-width:860px;margin:0 auto;}
                .banner{background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:28px;margin-bottom:24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;}
                .pill{background:#ecfdf5;color:#059669;padding:4px 12px;border-radius:999px;font-weight:800;font-size:13px;}
                .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;}
                .proj-card{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:18px;}
                .meta{font-size:12px;color:#64748b;}
                pre{background:#f1f5f9;padding:12px;border-radius:10px;overflow-x:auto;font-size:12px;}
            </style></head><body>`,
            `<div class="wrap">
                <div class="banner">
                    <div>
                        <span class="pill">${escapeHtml(user.tier || 'Beginner')} Developer</span>
                        <h1 style="margin:8px 0 4px;">ByteBuddy Coding Portfolio</h1>
                        <p style="margin:0;color:#475569;">Companion: <strong>${escapeHtml(pet.name)}</strong> (${escapeHtml(stageName)}, Lv. ${pet.level}) • Trophies: ${trophySummary.unlockedCount}/${trophySummary.totalCount}</p>
                    </div>
                    <div style="font-weight:800;color:#8b5cf6;">Lv. ${user.level || 1} • ${user.points || 0} Pts</div>
                </div>
                <h2>Featured Builds (${projectsToInclude.length})</h2>
                <div class="grid">${projectCards}</div>
            </div></body></html>`
        ].join('\n');

        downloadFile('ByteBuddy_Portfolio.html', portfolioHtml);
        stateManager.showToast('Exported standalone ByteBuddy_Portfolio.html! 🚀', 'success');
    }

    function render() {
        container.innerHTML = '';

        const layout = document.createElement('div');
        layout.className = 'projects-layout';

        // 1. STUDIO HEADER BAR + PET BUDDY + ABILITY BADGE
        const headerCard = document.createElement('div');
        headerCard.className = 'projects-studio-header glass-panel';
        headerCard.innerHTML = `
            <div class="studio-header-left">
                <div class="studio-pet-badge">
                    ${getPetSVG(pet.type, pet.stage, EMOTION_STATES.CURIOUS, 'idle')}
                </div>
                <div>
                    <span class="studio-eyebrow"><i class="fa-solid fa-cubes"></i> Creative Multi-Language Lab • ${escapeHtml(petMeta.mythology)}</span>
                    <h2>Project Studio</h2>
                    <p>${escapeHtml(pet.name)} (${petAbility.icon} ${escapeHtml(petAbility.shortTitle)}) guides your build from Simple to Very Hard!</p>
                </div>
            </div>
            <div class="studio-header-actions">
                <input type="text" id="project-title-input" class="studio-title-input" value="${escapeHtml(projectTitle)}" maxlength="36" placeholder="Project Name..." />
                <button class="btn-secondary" id="open-custom-wizard-btn"><i class="fa-solid fa-wand-magic-sparkles"></i> Build Your Own</button>
                <button class="btn-secondary" id="save-project-btn"><i class="fa-solid fa-bookmark"></i> Save Build</button>
                <button class="btn-secondary" id="download-html-btn"><i class="fa-solid fa-download"></i> Export .HTML</button>
                <button class="btn-primary" id="export-portfolio-btn"><i class="fa-solid fa-briefcase"></i> Showcase Portfolio</button>
            </div>
        `;
        layout.appendChild(headerCard);

        const titleInput = headerCard.querySelector('#project-title-input');
        titleInput.addEventListener('input', (e) => { projectTitle = e.target.value; });
        headerCard.querySelector('#open-custom-wizard-btn').addEventListener('click', () => {
            showCustomWizard = true;
            render();
        });
        headerCard.querySelector('#save-project-btn').addEventListener('click', saveCurrentProject);
        headerCard.querySelector('#download-html-btn').addEventListener('click', () => {
            const safeName = (projectTitle || 'bytebuddy-project').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.html';
            downloadFile(safeName, buildCombinedDocument(false));
            stateManager.showToast(`Downloaded ${safeName}!`, 'success');
        });
        headerCard.querySelector('#export-portfolio-btn').addEventListener('click', exportShowcasePortfolio);

        // 2. MULTI-DIFFICULTY & TOPIC CATALOG + SAVED BUILDS
        const filteredTemplates = templates.filter(t =>
            (selectedDiff === 'All' || t.difficulty === selectedDiff) &&
            (selectedTopic === 'All' || t.topic === selectedTopic)
        );

        const tempSection = document.createElement('div');
        tempSection.className = 'templates-section glass-panel';
        tempSection.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:0.75rem;">
                <h3 class="section-header-title" style="margin-bottom:0;">
                    <i class="fa-solid fa-layer-group" style="color:var(--accent-purple);"></i> Project Library (${filteredTemplates.length} / ${templates.length})
                </h3>
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <button class="btn-secondary" id="toggle-build-guide-btn" style="padding:5px 11px; font-size:0.78rem;">
                        <i class="fa-solid fa-compass-drafting"></i> ${showBuildGuide ? 'Hide' : 'Show'} From-Scratch Guide
                    </button>
                    <button class="btn-secondary" id="get-project-help-btn" style="padding:5px 11px; font-size:0.78rem;">
                        <i class="fa-solid fa-life-ring"></i> Get Build Help
                    </button>
                </div>
            </div>
            <div class="project-filter-bars">
                <div class="project-difficulty-bar">
                    ${DIFFICULTY_LEVELS.map(d => `
                        <button class="diff-pill ${selectedDiff === d.id ? 'active' : ''}" data-diff="${d.id}">
                            ${d.label}
                        </button>
                    `).join('')}
                </div>
                <div class="project-topic-bar">
                    ${PROJECT_TOPICS.map(tp => `
                        <button class="topic-pill ${selectedTopic === tp.id ? 'active' : ''}" data-topic="${tp.id}">
                            ${tp.label}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;

        tempSection.querySelectorAll('.diff-pill').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedDiff = btn.getAttribute('data-diff');
                render();
            });
        });
        tempSection.querySelectorAll('.topic-pill').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedTopic = btn.getAttribute('data-topic');
                render();
            });
        });
        tempSection.querySelector('#toggle-build-guide-btn').addEventListener('click', () => {
            showBuildGuide = !showBuildGuide;
            render();
        });
        tempSection.querySelector('#get-project-help-btn').addEventListener('click', () => {
            helperReport = analyzeProjectHelper({
                codeFiles,
                activeTab,
                projectTitle,
                petName: pet.name,
                petAbility
            });
            stateManager.showToast(`${pet.name} inspected your project! 💡`, 'info');
            render();
        });

        const grid = document.createElement('div');
        grid.className = 'templates-grid';

        if (filteredTemplates.length === 0) {
            grid.innerHTML = `<div class="project-empty-filter">No templates match both filters — try selecting "All Topics".</div>`;
        } else {
            filteredTemplates.forEach((t) => {
                const dc = diffColors[t.difficulty] || { bg: '#f1f5f9', text: '#334155' };
                const card = document.createElement('div');
                card.className = `template-card ${t.id === activeTemplateId ? 'active' : ''}`;
                card.innerHTML = `
                    <div class="template-card-top">
                        <span class="template-icon-emoji">${t.icon}</span>
                        <span class="template-diff-badge" style="background:${dc.bg}; color:${dc.text};">${t.difficulty}</span>
                    </div>
                    <h4>${escapeHtml(t.title)}</h4>
                    <p>${escapeHtml(t.desc)}</p>
                    <div class="template-meta-foot">
                        <span><i class="fa-solid fa-code"></i> ${escapeHtml(t.language)}</span>
                        <span><i class="fa-regular fa-clock"></i> ~${t.estimatedMins}m</span>
                    </div>
                `;
                card.addEventListener('click', () => {
                    activeTemplateId = t.id;
                    activeGuide = t;
                    projectTitle = t.title;
                    codeFiles = { html: t.html, css: t.css, js: t.js };
                    completedSteps = new Set();
                    helperReport = null;
                    render();
                });
                grid.appendChild(card);
            });
        }
        tempSection.appendChild(grid);

        // Saved Projects Shelf (if any exist)
        if (user.savedProjects.length > 0) {
            const savedShelf = document.createElement('div');
            savedShelf.className = 'saved-projects-shelf';
            savedShelf.innerHTML = `
                <div class="saved-shelf-label"><i class="fa-solid fa-folder-open" style="color:var(--accent-green);"></i> My Saved Builds (${user.savedProjects.length})</div>
                <div class="saved-chips-row">
                    ${user.savedProjects.map((p, idx) => `
                        <div class="saved-project-chip">
                            <button class="saved-load-btn" data-load-idx="${idx}">
                                <i class="fa-solid fa-file-code"></i> ${escapeHtml(p.title)}
                            </button>
                            <button class="saved-del-btn" data-del-idx="${idx}" title="Delete build">
                                <i class="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                    `).join('')}
                </div>
            `;
            tempSection.appendChild(savedShelf);

            savedShelf.querySelectorAll('[data-load-idx]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const p = user.savedProjects[parseInt(btn.getAttribute('data-load-idx'), 10)];
                    if (!p) return;
                    activeTemplateId = null;
                    projectTitle = p.title;
                    codeFiles = { html: p.html, css: p.css, js: p.js };
                    stateManager.showToast(`Loaded "${p.title}"!`, 'info');
                    render();
                });
            });

            savedShelf.querySelectorAll('[data-del-idx]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const idx = parseInt(btn.getAttribute('data-del-idx'), 10);
                    const removed = user.savedProjects.splice(idx, 1)[0];
                    stateManager.saveState();
                    if (removed) stateManager.showToast(`Removed "${removed.title}".`, 'info');
                    render();
                });
            });
        }

        layout.appendChild(tempSection);

        // 2B. REALISTIC PROJECT BLUEPRINT, ANATOMY, FUTURE REUSE & ACADEMY IDEA LAB
        if (showBuildGuide && activeGuide) {
            const guideData = enrichProjectAnatomy(activeGuide);
            const guidePanel = document.createElement('div');
            guidePanel.className = 'project-blueprint-panel glass-panel';
            guidePanel.id = 'project-blueprint-panel';
            const dc = diffColors[guideData.difficulty] || { bg: '#f1f5f9', text: '#334155' };
            const stepsDoneCount = guideData.steps.filter((_, idx) => completedSteps.has(idx)).length;
            const completedAcademy = Array.isArray(user.completedLessons) ? user.completedLessons : [];
            const academyIdeas = getAcademyProjectRecommendations(completedAcademy, ideaFilterCat);

            let tabBodyHtml = '';
            if (blueprintTab === 'steps') {
                tabBodyHtml = `
                    ${guideData.referenceCode ? `<pre class="blueprint-ref-code"><code>${escapeHtml(guideData.referenceCode)}</code></pre>` : ''}
                    <div class="blueprint-steps-grid">
                        ${guideData.steps.map((st, idx) => `
                            <div class="blueprint-step-card ${completedSteps.has(idx) ? 'is-done' : ''}">
                                <div class="step-card-top">
                                    <label class="step-check-lbl">
                                        <input type="checkbox" class="step-done-chk" data-step-idx="${idx}" ${completedSteps.has(idx) ? 'checked' : ''} />
                                        <strong>${escapeHtml(st.title)}</strong>
                                    </label>
                                    <span class="step-file-badge">${st.fileTab.toUpperCase()}</span>
                                </div>
                                <p class="step-exp">${escapeHtml(st.explanation)}</p>
                                <div class="step-tip"><i class="fa-solid fa-lightbulb"></i> ${escapeHtml(st.tip)}</div>
                                <div class="step-foot">
                                    <code class="step-mini-preview">${escapeHtml(st.snippet.split('\n')[0].slice(0, 48))}...</code>
                                    <button class="btn-secondary step-insert-btn" data-insert-step="${idx}">+ Insert into ${st.fileTab.toUpperCase()}</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `;
            } else if (blueprintTab === 'anatomy') {
                tabBodyHtml = `
                    <div class="project-anatomy-grid" id="project-anatomy-view">
                        <div class="anatomy-card">
                            <h4><i class="fa-solid fa-toolbox" style="color:var(--accent-blue);"></i> What Is Used (Tech &amp; APIs)</h4>
                            <div class="anatomy-pills">
                                ${(guideData.stackUsed || []).map(item => `<span class="anatomy-stack-pill">${escapeHtml(item)}</span>`).join('')}
                            </div>
                            <h4 style="margin-top:12px;"><i class="fa-solid fa-gears" style="color:var(--accent-purple);"></i> Core Logic Behind This Build</h4>
                            <p class="anatomy-logic-text">${escapeHtml(guideData.logicBehind)}</p>
                            <div class="anatomy-concepts-row">
                                <span>Academy Links:</span>
                                ${(guideData.academyConcepts || []).map(c => `<span class="academy-link-badge">${escapeHtml(c)}</span>`).join('')}
                            </div>
                        </div>
                        <div class="anatomy-card">
                            <h4><i class="fa-solid fa-folder-tree" style="color:var(--accent-green);"></i> Real Project Folder &amp; File Structure</h4>
                            <pre class="anatomy-tree-pre"><code>${escapeHtml(guideData.structureTree)}</code></pre>
                            <p class="anatomy-arch-note"><strong>Flow:</strong> ${escapeHtml(guideData.architecture)}</p>
                        </div>
                    </div>
                `;
            } else if (blueprintTab === 'future') {
                tabBodyHtml = `
                    <div class="future-reuse-panel" id="project-future-view">
                        <div class="future-reuse-list">
                            <h4><i class="fa-solid fa-rocket" style="color:var(--accent-purple);"></i> How You Can Reuse This Architecture in Future Projects</h4>
                            <ul>
                                ${(guideData.futureUses || []).map(u => `<li>${escapeHtml(u)}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="future-cta-box">
                            <strong>Turn This Pattern Into Your Own Project</strong>
                            <p>Clone these concepts into a fresh topic—keep the clean State ➔ Logic ➔ Render architecture and customize the features.</p>
                            <button type="button" class="btn-primary" id="future-open-wizard-btn">
                                <i class="fa-solid fa-wand-magic-sparkles"></i> Customize a New Project
                            </button>
                        </div>
                    </div>
                `;
            } else {
                tabBodyHtml = `
                    <div class="academy-ideas-panel" id="project-academy-ideas-view">
                        <div class="ideas-filter-row">
                            <div class="ideas-status-banner">
                                <i class="fa-solid fa-graduation-cap" style="color:var(--accent-green);"></i>
                                <span>Matched against your <strong>${completedAcademy.length}</strong> completed Academy lessons — pick any idea to scaffold &amp; build!</span>
                            </div>
                            <div class="ideas-cat-pills">
                                ${ACADEMY_IDEA_CATEGORIES.map(c => `
                                    <button type="button" class="topic-pill ${ideaFilterCat === c.id ? 'active' : ''}" data-idea-cat="${c.id}">${escapeHtml(c.label)}</button>
                                `).join('')}
                            </div>
                        </div>
                        <div class="academy-ideas-grid">
                            ${academyIdeas.map(idea => `
                                <div class="academy-idea-card ${idea.isUnlockedByAcademy ? 'unlocked-idea' : ''}">
                                    <div class="idea-card-head">
                                        <span class="idea-skill-tag">${escapeHtml(idea.academySkill)}</span>
                                        ${idea.isUnlockedByAcademy ? `<span class="idea-ready-badge">✓ Ready from Academy</span>` : `<span class="idea-diff-tag">${escapeHtml(idea.difficulty)}</span>`}
                                    </div>
                                    <h4>${escapeHtml(idea.title)}</h4>
                                    <p class="idea-logic"><strong>Logic:</strong> ${escapeHtml(idea.logicSummary)}</p>
                                    <p class="idea-future"><strong>Future Value:</strong> ${escapeHtml(idea.futureValue)}</p>
                                    <button type="button" class="btn-primary scaffold-idea-btn" data-scaffold-idea="${escapeHtml(idea.id)}" style="margin-top:auto; padding:7px 12px; font-size:0.78rem;">
                                        <i class="fa-solid fa-hammer"></i> Build This Idea Now
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }

            guidePanel.innerHTML = `
                <div class="blueprint-head">
                    <div>
                        <span class="blueprint-pill" style="background:${dc.bg}; color:${dc.text};">${guideData.difficulty} • ${escapeHtml(guideData.language)}</span>
                        <h3>${guideData.icon} Engineering Blueprint: "${escapeHtml(guideData.title)}"</h3>
                    </div>
                    <div class="blueprint-actions">
                        <span class="blueprint-progress">${stepsDoneCount} / ${guideData.steps.length} Steps</span>
                        <button class="btn-secondary" id="blank-canvas-btn" title="Clear HTML/CSS/JS to code step-by-step from zero" style="padding:6px 12px; font-size:0.78rem;">
                            <i class="fa-regular fa-file"></i> Start Blank Canvas
                        </button>
                    </div>
                </div>
                <div class="blueprint-tabs-bar" id="blueprint-tab-bar">
                    <button type="button" class="bp-tab-btn ${blueprintTab === 'anatomy' ? 'active' : ''}" data-bp-tab="anatomy"><i class="fa-solid fa-microscope"></i> Logic, Stack &amp; Structure</button>
                    <button type="button" class="bp-tab-btn ${blueprintTab === 'steps' ? 'active' : ''}" data-bp-tab="steps"><i class="fa-solid fa-list-check"></i> Build Steps (${stepsDoneCount}/${guideData.steps.length})</button>
                    <button type="button" class="bp-tab-btn ${blueprintTab === 'future' ? 'active' : ''}" data-bp-tab="future"><i class="fa-solid fa-rocket"></i> Future Project Reuse</button>
                    <button type="button" class="bp-tab-btn ${blueprintTab === 'ideas' ? 'active' : ''}" data-bp-tab="ideas"><i class="fa-solid fa-lightbulb"></i> Academy ➔ Build Ideas (${academyIdeas.length})</button>
                </div>
                ${tabBodyHtml}
            `;

            guidePanel.querySelectorAll('[data-bp-tab]').forEach(btn => {
                btn.addEventListener('click', () => {
                    blueprintTab = btn.getAttribute('data-bp-tab');
                    render();
                });
            });

            guidePanel.querySelector('#blank-canvas-btn').addEventListener('click', () => {
                codeFiles = { html: '<!-- Step 1: Build HTML structure here -->\n', css: '/* Step 2: Style your components here */\n', js: '// Step 3: Add interactivity here\n' };
                completedSteps = new Set();
                blueprintTab = 'steps';
                activeTab = 'html';
                stateManager.showToast('Cleared to blank canvas — build step-by-step using the Blueprint!', 'info');
                render();
            });

            guidePanel.querySelectorAll('.step-done-chk').forEach(chk => {
                chk.addEventListener('change', (e) => {
                    const idx = parseInt(chk.getAttribute('data-step-idx'), 10);
                    if (e.target.checked) completedSteps.add(idx);
                    else completedSteps.delete(idx);
                    render();
                });
            });

            guidePanel.querySelectorAll('[data-insert-step]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const idx = parseInt(btn.getAttribute('data-insert-step'), 10);
                    const st = guideData.steps[idx];
                    if (!st) return;
                    activeTab = st.fileTab;
                    codeFiles[st.fileTab] = (codeFiles[st.fileTab] ? codeFiles[st.fileTab].trimEnd() + '\n\n' : '') + st.snippet;
                    completedSteps.add(idx);
                    stateManager.showToast(`Inserted Step ${idx + 1} into ${st.fileTab.toUpperCase()}!`, 'success');
                    render();
                });
            });

            const futureWizBtn = guidePanel.querySelector('#future-open-wizard-btn');
            if (futureWizBtn) {
                futureWizBtn.addEventListener('click', () => { showCustomWizard = true; render(); });
            }

            guidePanel.querySelectorAll('[data-idea-cat]').forEach(btn => {
                btn.addEventListener('click', () => {
                    ideaFilterCat = btn.getAttribute('data-idea-cat');
                    render();
                });
            });

            guidePanel.querySelectorAll('[data-scaffold-idea]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const idea = academyIdeas.find(x => x.id === btn.getAttribute('data-scaffold-idea'));
                    if (!idea) return;
                    const generated = generateCustomProjectBlueprint({
                        title: idea.title,
                        topic: idea.topic,
                        difficulty: idea.difficulty,
                        languageFocus: idea.languageFocus
                    });
                    generated.logicBehind = idea.logicSummary;
                    generated.futureUses = [idea.futureValue, ...generated.steps.map(s => s.tip).slice(0, 1)];
                    generated.academyConcepts = [idea.academySkill];
                    activeTemplateId = null;
                    activeGuide = generated;
                    projectTitle = generated.title;
                    codeFiles = { html: generated.html, css: generated.css, js: generated.js };
                    completedSteps = new Set();
                    blueprintTab = 'anatomy';
                    stateManager.addXP(10);
                    stateManager.saveState();
                    stateManager.showToast(`Scaffolded "${idea.title}" from your Academy skills! +10 XP 🛠️`, 'success');
                    render();
                });
            });

            layout.appendChild(guidePanel);
        }

        // 2C. LIVE COMPANION & BUILD HELPER DIAGNOSTICS
        if (helperReport) {
            const helpBox = document.createElement('div');
            helpBox.className = 'project-helper-box glass-panel';
            helpBox.id = 'project-helper-box';
            helpBox.innerHTML = `
                <div class="helper-box-head">
                    <strong><i class="fa-solid fa-robot" style="color:var(--accent-blue);"></i> Live Build Helper Feedback</strong>
                    <button class="btn-secondary" id="close-helper-btn" style="padding:3px 9px; font-size:0.75rem;">Dismiss</button>
                </div>
                <p class="helper-companion-line">${escapeHtml(helperReport.companionNote)}</p>
                <ul class="helper-tips-list">
                    ${helperReport.tips.map(tip => `<li>${escapeHtml(tip)}</li>`).join('')}
                </ul>
            `;
            helpBox.querySelector('#close-helper-btn').addEventListener('click', () => {
                helperReport = null;
                render();
            });
            layout.appendChild(helpBox);
        }

        // 2D. CUSTOM PROJECT WIZARD MODAL (BUILD YOUR OWN PROJECT)
        if (showCustomWizard) {
            const wizModal = document.createElement('div');
            wizModal.className = 'custom-wizard-overlay';
            wizModal.id = 'custom-project-modal';
            wizModal.innerHTML = `
                <div class="custom-wizard-card glass-panel">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                        <h3 style="margin:0;"><i class="fa-solid fa-wand-magic-sparkles" style="color:var(--accent-purple);"></i> Build Your Own Project Wizard</h3>
                        <button class="btn-secondary" id="close-wizard-btn" style="padding:4px 10px;">✕</button>
                    </div>
                    <p style="font-size:0.86rem; color:var(--text-secondary); margin:0 0 14px;">
                        Describe what you want to create and we'll generate a tailored 4-step Build-From-Scratch roadmap + clean starter scaffold!
                    </p>
                    <div class="wizard-form-grid">
                        <label>Project Name
                            <input type="text" id="wiz-title" placeholder="e.g. Expense Tracker or Maze Solver" value="My Custom Builder App" />
                        </label>
                        <label>Topic Category
                            <select id="wiz-topic">
                                <option value="Web & UI">Web & UI</option>
                                <option value="Games">Games</option>
                                <option value="Data & SQL">Data & SQL</option>
                                <option value="Systems & AI">Systems & AI</option>
                            </select>
                        </label>
                        <label>Difficulty Tier
                            <select id="wiz-diff">
                                <option value="Simple">Simple</option>
                                <option value="Intermediate" selected>Intermediate</option>
                                <option value="Hard">Hard</option>
                                <option value="Very Hard">Very Hard</option>
                            </select>
                        </label>
                        <label>Language Focus
                            <select id="wiz-lang">
                                <option value="HTML / CSS / JS">HTML / CSS / JS</option>
                                <option value="Python Logic + Web UI">Python Logic + Web UI</option>
                                <option value="SQL + JS Engine">SQL + JS Engine</option>
                                <option value="C++ Physics + Canvas">C++ Physics + Canvas</option>
                                <option value="Go Concurrency + JS">Go Concurrency + JS</option>
                            </select>
                        </label>
                    </div>
                    <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
                        <button class="btn-secondary" id="cancel-wizard-btn">Cancel</button>
                        <button class="btn-primary" id="generate-custom-btn"><i class="fa-solid fa-rocket"></i> Generate Scaffold & Blueprint</button>
                    </div>
                </div>
            `;

            const closeWiz = () => { showCustomWizard = false; render(); };
            wizModal.querySelector('#close-wizard-btn').addEventListener('click', closeWiz);
            wizModal.querySelector('#cancel-wizard-btn').addEventListener('click', closeWiz);
            wizModal.querySelector('#generate-custom-btn').addEventListener('click', () => {
                const customBlueprint = generateCustomProjectBlueprint({
                    title: wizModal.querySelector('#wiz-title').value,
                    topic: wizModal.querySelector('#wiz-topic').value,
                    difficulty: wizModal.querySelector('#wiz-diff').value,
                    languageFocus: wizModal.querySelector('#wiz-lang').value
                });
                activeTemplateId = null;
                activeGuide = customBlueprint;
                projectTitle = customBlueprint.title;
                codeFiles = { html: customBlueprint.html, css: customBlueprint.css, js: customBlueprint.js };
                completedSteps = new Set();
                showBuildGuide = true;
                showCustomWizard = false;
                helperReport = analyzeProjectHelper({
                    codeFiles,
                    activeTab,
                    projectTitle,
                    petName: pet.name,
                    petAbility
                });
                stateManager.showToast(`Created custom scaffold for "${customBlueprint.title}"! 🛠️`, 'success');
                render();
            });
            layout.appendChild(wizModal);
        }

        // 3. SPLIT WORKSPACE: TABBED EDITOR + LIVE DEVICE PREVIEW
        const sandbox = document.createElement('div');
        sandbox.className = 'sandbox-workspace';

        // Left: Editor Panel
        const editorPanel = document.createElement('div');
        editorPanel.className = 'sandbox-editor-panel glass-panel';

        const editorHeader = document.createElement('div');
        editorHeader.className = 'sandbox-editor-header';
        editorHeader.innerHTML = `
            <div class="sandbox-file-tabs">
                <button class="sandbox-tab-btn ${activeTab === 'html' ? 'active' : ''}" data-tab="html"><i class="fa-brands fa-html5" style="color:#f97316;"></i> index.html</button>
                <button class="sandbox-tab-btn ${activeTab === 'css' ? 'active' : ''}" data-tab="css"><i class="fa-brands fa-css3-alt" style="color:#0ea5e9;"></i> style.css</button>
                <button class="sandbox-tab-btn ${activeTab === 'js' ? 'active' : ''}" data-tab="js"><i class="fa-brands fa-js" style="color:#eab308;"></i> app.js</button>
            </div>
            <label class="autorun-toggle" title="Automatically refresh preview while typing">
                <input type="checkbox" id="autorun-chk" ${autoRun ? 'checked' : ''} />
                <span>Live Auto-Run</span>
            </label>
        `;
        editorPanel.appendChild(editorHeader);

        // Quick Snippet Bar
        const snippetBar = document.createElement('div');
        snippetBar.className = 'sandbox-snippet-bar';
        snippetBar.innerHTML = `<span class="snippet-prefix">Snippets:</span>`;
        snippets.forEach(sn => {
            const btn = document.createElement('button');
            btn.className = 'snippet-chip-btn';
            btn.textContent = sn.label;
            btn.addEventListener('click', () => {
                activeTab = sn.tab;
                codeFiles[sn.tab] += sn.code;
                render();
            });
            snippetBar.appendChild(btn);
        });
        editorPanel.appendChild(snippetBar);

        const textarea = document.createElement('textarea');
        textarea.className = 'sandbox-editor-textarea';
        textarea.spellcheck = false;
        textarea.placeholder = `Write ${activeTab.toUpperCase()} code here...`;
        textarea.value = codeFiles[activeTab];

        textarea.addEventListener('input', (e) => {
            codeFiles[activeTab] = e.target.value;
            if (autoRun) {
                if (debounceTimer) clearTimeout(debounceTimer);
                debounceTimer = setTimeout(compileSandboxCode, 380);
            }
        });

        textarea.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                const start = textarea.selectionStart;
                const end = textarea.selectionEnd;
                textarea.value = textarea.value.substring(0, start) + '  ' + textarea.value.substring(end);
                textarea.selectionStart = textarea.selectionEnd = start + 2;
                codeFiles[activeTab] = textarea.value;
            } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                compileSandboxCode();
                stateManager.showToast('Preview updated! ✨', 'success');
            }
        });
        editorPanel.appendChild(textarea);

        editorHeader.querySelectorAll('.sandbox-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                activeTab = btn.getAttribute('data-tab');
                render();
            });
        });

        editorHeader.querySelector('#autorun-chk').addEventListener('change', (e) => {
            autoRun = e.target.checked;
        });

        // Editor Footer Bar
        const actionsBar = document.createElement('div');
        actionsBar.className = 'sandbox-actions-bar';
        actionsBar.innerHTML = `<span style="font-size:0.78rem; color:var(--text-muted); font-weight:700;">Shortcut: Ctrl + Enter to Run</span>`;

        const compileBtn = document.createElement('button');
        compileBtn.className = 'btn-primary';
        compileBtn.style.cssText = 'padding: 7px 16px; font-size: 0.85rem;';
        compileBtn.innerHTML = `<i class="fa-solid fa-play"></i> Run Preview`;
        compileBtn.addEventListener('click', () => {
            compileSandboxCode();
            stateManager.showToast(`Compiled "${projectTitle}" cleanly! ✨`, 'success');
            pet.mood = Math.min((pet.mood || 80) + 3, 100);
            stateManager.saveState();
        });
        actionsBar.appendChild(compileBtn);
        editorPanel.appendChild(actionsBar);
        sandbox.appendChild(editorPanel);

        // Right: Preview + Console Panel
        const previewPanel = document.createElement('div');
        previewPanel.className = 'sandbox-preview-panel glass-panel';

        const previewHeader = document.createElement('div');
        previewHeader.className = 'sandbox-preview-header';
        previewHeader.innerHTML = `
            <div style="display:flex; align-items:center; gap:8px;">
                <span class="preview-live-dot"></span>
                <strong>Live Preview</strong>
            </div>
            <div class="preview-device-toggle">
                <button class="device-btn ${previewDevice === 'desktop' ? 'active' : ''}" data-device="desktop" title="Desktop View">
                    <i class="fa-solid fa-desktop"></i>
                </button>
                <button class="device-btn ${previewDevice === 'mobile' ? 'active' : ''}" data-device="mobile" title="Mobile View (375px)">
                    <i class="fa-solid fa-mobile-screen"></i>
                </button>
                <button class="device-btn" id="open-newtab-btn" title="Open Preview in New Tab">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </button>
            </div>
        `;
        previewPanel.appendChild(previewHeader);

        const frameShell = document.createElement('div');
        frameShell.className = `sandbox-frame-shell ${previewDevice === 'mobile' ? 'is-mobile' : ''}`;

        const iframe = document.createElement('iframe');
        iframe.className = 'sandbox-iframe-frame';
        iframe.id = 'sandbox-preview-iframe';
        iframe.setAttribute('sandbox', 'allow-scripts allow-modals');
        frameShell.appendChild(iframe);
        previewPanel.appendChild(frameShell);

        // Embedded Mini Console Output Strip
        const consoleBox = document.createElement('div');
        consoleBox.className = 'sandbox-console-box';
        consoleBox.innerHTML = `
            <div class="sandbox-console-head">
                <span><i class="fa-solid fa-terminal"></i> Console Output</span>
                <button class="console-clear-btn" id="clear-console-btn">Clear</button>
            </div>
            <div class="sandbox-console-list" id="sandbox-console-list"></div>
        `;
        previewPanel.appendChild(consoleBox);

        previewHeader.querySelectorAll('[data-device]').forEach(btn => {
            btn.addEventListener('click', () => {
                previewDevice = btn.getAttribute('data-device');
                frameShell.classList.toggle('is-mobile', previewDevice === 'mobile');
                previewHeader.querySelectorAll('[data-device]').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        previewHeader.querySelector('#open-newtab-btn').addEventListener('click', () => {
            if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
                const blob = new Blob([buildCombinedDocument(false)], { type: 'text/html' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
            }
        });

        consoleBox.querySelector('#clear-console-btn').addEventListener('click', () => {
            consoleLogs = [];
            renderConsoleList();
        });

        sandbox.appendChild(previewPanel);
        layout.appendChild(sandbox);
        container.appendChild(layout);

        compileSandboxCode();
    }

    render();
}
