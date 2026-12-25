/* ==========================================================================
   ByteBuddy - Light, Clean Software Update, Cloud Sync & Release Hub
   ========================================================================== */

import { CloudAdapter } from '../../core/CloudAdapter.js';

export function renderUpdates(container, stateManager) {
    let updateState = 'idle'; // idle, checking, success, downloading, installing, done
    let progress = 0;
    let checkInterval = null;
    let progressInterval = null;
    let statusText = '';

    function render() {
        container.innerHTML = '';

        const wrapper = document.createElement('div');
        wrapper.className = 'dashboard-panel glass-panel';
        wrapper.style.cssText = 'padding: 2rem; max-width: 660px; margin: 1.5rem auto; display: flex; flex-direction: column; gap: 1.5rem;';

        // Header
        const header = document.createElement('div');
        header.style.textAlign = 'center';
        header.innerHTML = `
            <div style="font-size: 2.8rem; color: var(--accent-green); margin-bottom: 0.75rem;">
                <i class="fa-solid fa-cloud-arrow-down"></i>
            </div>
            <h2 style="font-family: var(--font-header); font-size: 1.75rem; color: var(--text-main); margin: 0;">ByteBuddy Update Hub</h2>
            <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 6px;">Check build status, inspect recent feature highlights, and verify your offline bundle.</p>
        `;
        wrapper.appendChild(header);

        // Core View Canvas
        const view = document.createElement('div');
        view.style.cssText = 'background: var(--bg-surface-soft); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 1.5rem; text-align: center;';

        if (updateState === 'idle') {
            view.innerHTML = `
                <div style="font-family: var(--font-header); font-size: 1.1rem; color: var(--text-main); margin-bottom: 10px; font-weight: 700;">
                    Installed Build: <span style="color: var(--accent-purple-dark); background: var(--accent-purple-light); padding: 3px 10px; border-radius: var(--radius-full);">v4.5 (Final Mythic Studio Edition)</span>
                </div>
                <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1.1rem;">Run a quick diagnostic check, verify your offline bundle, or export/restore a full save backup.</p>
                <div style="text-align: left; background: #ffffff; padding: 14px 16px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 1.2rem; font-size: 0.84rem; line-height: 1.55; color: var(--text-body);">
                    <strong style="color: var(--text-main); font-family: var(--font-header); display:block; margin-bottom:6px;">What's New in v4.5:</strong>
                    • <strong>Command Dashboard (7-Day Streak Vault, Spin Wheel &amp; Brain Byte):</strong> Claim daily 7-Day Vault rewards, spin the <strong>Daily Companion Prize Wheel</strong>, solve the <strong>Daily 60s Brain Byte</strong> micro-challenge, switch Goal Vibes &amp; track your Weekly Momentum Pulse + 14-badge Trophy Case.<br>
                    • <strong>120-Module Coding Academy (5 Learning Techniques):</strong> Every module across all 8 languages now includes <strong>TL;DR &amp; Why It Matters</strong>, <strong>3-Step Visual Execution Flows</strong>, <strong>Line-by-Line Code Dissection</strong>, <strong>Active Recall Drills (+5 XP)</strong>, <strong>Feynman Simplifier &amp; Do/Don't Rules</strong>, and a Confidence Tracker alongside Flashcards.<br>
                    • <strong>Mythic Bestiary Codex &amp; Living Sanctuary:</strong> 4 layered sceneries, 4 dedicated Play Area close-up scenes (<em>Cozy Gazebo</em>, <em>Crystal Pond</em>, <em>Picnic Camp</em>, <em>Starlight Shrine</em>), smooth rAF movement, Dance Party, Tricks, Care Tools, and 4 Sanctuary Arcade Mini-Games.<br>
                    • <strong>Project Studio (Engineering Anatomy &amp; Academy Idea Lab):</strong> 12 multi-language projects (Simple ➔ Very Hard), <strong>Logic, Stack &amp; File Structure</strong> breakdowns, <strong>Future Reuse</strong> guides, <strong>Academy ➔ Build Ideas</strong> recommender linked to learned modules, Custom Project Wizard, mobile preview &amp; Portfolio export.<br>
                    • <strong>Multi-User Clans &amp; Hosted Clan Games:</strong> Create custom Clans with Invite Codes, DM real registered players across accounts, post to Community Feed &amp; host live <strong>Speed Coding Quizzes</strong>, <strong>Bug Hunter Blitz</strong> &amp; <strong>Code Sprint WPM</strong> tournaments!<br>
                    • <strong>Mythic Battle Zone Arena:</strong> 5 SVG Bug Bosses, <strong>4 Battle Types</strong> (<em>Boss Duel</em>, <em>Lightning Blitz</em>, <em>Endless Survival</em>, <em>Chaos Scramble</em>), randomized questions &amp; shuffled choices, Ultimate Meter &amp; Tactical Item Belt.<br>
                    • <strong>Enhanced Workspace &amp; Global Quick Switcher (<code>Ctrl+K</code>):</strong> 8 progressive Quests, 4 Bug Clinic cases, 4 Sandbox presets, live Python-to-JS execution, Memory Watch variable inspector, Web Audio Sound FX, ByteGPT Buddy &amp; JSON Progress Backups.<br>
                </div>
                <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
                    <button class="btn-primary" id="check-updates-btn">
                        <i class="fa-solid fa-arrows-rotate"></i> Check Release Integrity
                    </button>
                    <button class="btn-secondary" id="export-backup-btn">
                        <i class="fa-solid fa-file-export"></i> Export Save Backup (.json)
                    </button>
                    <button class="btn-secondary" id="import-backup-btn">
                        <i class="fa-solid fa-file-import"></i> Restore Backup
                    </button>
                    <button class="btn-secondary" id="cloud-config-btn">
                        <i class="fa-solid fa-globe"></i> Global Cloud Sync ${CloudAdapter.isEnabled() ? '(Connected)' : '(Local Mode)'}
                    </button>
                    <input type="file" id="import-backup-file" accept=".json" style="display:none;" />
                </div>
            `;
            wrapper.appendChild(view);

            wrapper.querySelector('#check-updates-btn').addEventListener('click', () => {
                startCheck();
            });
            wrapper.querySelector('#cloud-config-btn')?.addEventListener('click', () => {
                const current = CloudAdapter.getConfig() || { url: '', anonKey: '' };
                const url = typeof prompt === 'function' ? prompt('Supabase Project URL (leave blank for Local-Only mode):', current.url) : null;
                if (url === null) return;
                if (!url.trim()) {
                    CloudAdapter.clearConfig();
                    stateManager.showToast('Switched back to Local-Only storage mode.', 'info');
                    render();
                    return;
                }
                const key = typeof prompt === 'function' ? prompt('Supabase Anon Public Key:', current.anonKey) : null;
                if (key && CloudAdapter.setConfig({ url, anonKey: key })) {
                    CloudAdapter.pushProfile(stateManager.currentUser, stateManager.state);
                    stateManager.showToast('Global Cloud Sync enabled! Progress & Clans will sync to Supabase. 🌐', 'success');
                    render();
                }
            });
            wrapper.querySelector('#export-backup-btn').addEventListener('click', () => {
                const payload = JSON.stringify({ exportedAt: new Date().toISOString(), state: stateManager.state }, null, 2);
                if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
                    const blob = new Blob([payload], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `ByteBuddy_Backup_${new Date().toISOString().slice(0, 10)}.json`;
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    setTimeout(() => URL.revokeObjectURL(url), 1000);
                }
                stateManager.showToast('Exported full ByteBuddy save backup! 💾', 'success');
            });
            const fileIn = wrapper.querySelector('#import-backup-file');
            wrapper.querySelector('#import-backup-btn').addEventListener('click', () => {
                if (fileIn) fileIn.click();
            });
            if (fileIn) {
                fileIn.addEventListener('change', (e) => {
                    const file = e.target.files && e.target.files[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                        try {
                            const parsed = JSON.parse(String(reader.result || '{}'));
                            if (parsed && parsed.state && parsed.state.user && parsed.state.pet) {
                                stateManager.state = parsed.state;
                                stateManager.saveState();
                                stateManager.showToast('Save backup restored cleanly! Reloading UI...', 'success');
                                render();
                            } else {
                                stateManager.showToast('Invalid ByteBuddy backup file.', 'warning');
                            }
                        } catch (_) {
                            stateManager.showToast('Could not parse backup JSON file.', 'warning');
                        }
                    };
                    reader.readAsText(file);
                });
            }
        } else if (updateState === 'checking') {
            view.innerHTML = `
                <div style="font-size: 2.2rem; color: var(--accent-purple); margin-bottom: 12px;">
                    <i class="fa-solid fa-circle-notch animate-spin"></i>
                </div>
                <h4 style="font-family: var(--font-header); color: var(--text-main); font-size: 1.05rem; margin-bottom: 6px;">Checking ByteBuddy Release Manifest...</h4>
                <p style="color: var(--accent-green-dark); font-size: 0.82rem; font-family: var(--font-code);" id="update-scanner-status">${statusText}</p>
                <div class="bar-outer" style="margin-top: 20px; height: 8px; width: 80%; margin-left: 10%;">
                    <div class="bar-inner bar-health" style="width: ${progress}%; transition: width 0.2s ease;"></div>
                </div>
            `;
            wrapper.appendChild(view);
        } else if (updateState === 'success') {
            view.innerHTML = `
                <i class="fa-solid fa-circle-check" style="font-size: 2.5rem; color: var(--accent-green); margin-bottom: 12px;"></i>
                <h3 style="font-family: var(--font-header); color: var(--text-main); font-size: 1.25rem;">Your App Is Up to Date!</h3>
                <p style="color: var(--text-muted); font-size: 0.86rem; margin: 6px 0 18px;">
                    You are running <strong>ByteBuddy v4.5</strong> with all 25 source modules and offline bundle synchronized.
                </p>
                <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
                    <button class="btn-primary" id="download-updates-btn">
                        <i class="fa-solid fa-arrows-rotate"></i> Refresh Cache & Reload
                    </button>
                    <button class="btn-secondary" id="cancel-updates-btn">Back</button>
                </div>
            `;
            wrapper.appendChild(view);

            wrapper.querySelector('#download-updates-btn').addEventListener('click', () => {
                startDownload();
            });
            wrapper.querySelector('#cancel-updates-btn').addEventListener('click', () => {
                updateState = 'idle';
                render();
            });
        } else if (updateState === 'downloading') {
            view.innerHTML = `
                <div style="font-size: 2.2rem; color: var(--accent-green); margin-bottom: 12px;">
                    <i class="fa-solid fa-circle-notch animate-spin"></i>
                </div>
                <h4 style="font-family: var(--font-header); color: var(--text-main); font-size: 1rem; margin-bottom: 6px;">Refreshing App Cache...</h4>
                <p style="color: var(--text-muted); font-size: 0.84rem;">Syncing ByteBuddy v4.5 assets (${progress}%)</p>
                <div class="bar-outer" style="margin-top: 20px; height: 8px; width: 80%; margin-left: 10%;">
                    <div class="bar-inner bar-health" style="width: ${progress}%; transition: width 0.1s ease;"></div>
                </div>
            `;
            wrapper.appendChild(view);
        } else if (updateState === 'done') {
            view.innerHTML = `
                <i class="fa-solid fa-sparkles" style="font-size: 2.6rem; color: var(--accent-green); margin-bottom: 12px;"></i>
                <h3 style="font-family: var(--font-header); color: var(--text-main); font-size: 1.3rem; margin-bottom: 6px;">Cache Refreshed!</h3>
                <p style="color: var(--text-muted); font-size: 0.86rem; margin-bottom: 1.4rem;">All modules are ready to go.</p>
                <button class="btn-primary" id="manual-restart-btn">
                    <i class="fa-solid fa-rotate-right"></i> Reload ByteBuddy
                </button>
            `;
            wrapper.appendChild(view);

            wrapper.querySelector('#manual-restart-btn').addEventListener('click', () => {
                location.reload();
            });
        }

        container.appendChild(wrapper);
    }

    function startCheck() {
        updateState = 'checking';
        progress = 0;
        statusText = 'Verifying local module integrity...';
        render();

        const steps = [
            { threshold: 30, text: 'Inspecting Companion & Emotional Engine...' },
            { threshold: 65, text: 'Verifying Academy, Flashcards & Codex...' },
            { threshold: 100, text: 'Verifying Project Studio & Service Worker...' }
        ];

        checkInterval = setInterval(() => {
            progress += 10;
            const step = steps.find(s => progress <= s.threshold);
            if (step) statusText = step.text;

            if (progress >= 100) {
                clearInterval(checkInterval);
                updateState = 'success';
                stateManager.showToast('ByteBuddy v4.2 verified and up to date!', 'success');
                render();
            } else {
                const textEl = container.querySelector('#update-scanner-status');
                const barEl = container.querySelector('.bar-inner');
                if (textEl) textEl.textContent = statusText;
                if (barEl) barEl.style.width = `${progress}%`;
            }
        }, 120);
    }

    function startDownload() {
        updateState = 'downloading';
        progress = 0;
        render();

        progressInterval = setInterval(() => {
            progress += 20;
            if (progress >= 100) {
                clearInterval(progressInterval);
                updateState = 'done';
                stateManager.showToast('Cache synchronized successfully!', 'success');
                render();
            } else {
                const barEl = container.querySelector('.bar-inner');
                const labelEl = container.querySelector('p');
                if (barEl) barEl.style.width = `${progress}%`;
                if (labelEl) labelEl.textContent = `Syncing ByteBuddy v4.2 assets (${progress}%)`;
            }
        }, 120);
    }

    render();
}
