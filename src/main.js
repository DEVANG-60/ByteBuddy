/* ==========================================================================
   ByteBuddy - Core State Engine & Routing Controller
   ========================================================================== */

import { renderOnboarding } from './sections/onboarding/Onboarding.js';
import { renderDashboard } from './sections/dashboard/Dashboard.js';
import { renderWorkspace } from './sections/workspace/ChallengeWorkspace.js';
import { renderArena } from './sections/arena/Arena.js';
import { renderSocial } from './sections/clan/SocialFeed.js';
import { renderProjects } from './sections/studio/ProjectBuilder.js';
import { renderPetRoom } from './sections/companion/PetRoom.js';
import { renderAdminCenter } from './sections/system/AdminCenter.js';
import { renderUpdates } from './sections/system/UpdatesCenter.js';
import { renderAcademy } from './sections/academy/Academy.js';
import { ApiService } from './core/api.js';
import { AchievementEngine } from './core/Achievements.js';

// Lightweight Zero-Dependency Web Audio Chime Engine
const ByteSound = {
    play(kind = 'chime', enabled = true) {
        if (!enabled) return;
        try {
            const Ctx = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
            if (!Ctx) return;
            if (!this._ctx) this._ctx = new Ctx();
            const ctx = this._ctx;
            if (ctx.state === 'suspended') ctx.resume();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            const now = ctx.currentTime;
            osc.type = kind === 'levelup' ? 'triangle' : 'sine';
            const f1 = kind === 'levelup' ? 523.25 : (kind === 'success' ? 587.33 : 440);
            const f2 = kind === 'levelup' ? 783.99 : (kind === 'success' ? 783.99 : 523.25);
            osc.frequency.setValueAtTime(f1, now);
            osc.frequency.exponentialRampToValueAtTime(f2, now + 0.12);
            gain.gain.setValueAtTime(0.05, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
            osc.start(now);
            osc.stop(now + 0.19);
        } catch (_) {}
    }
};
window.ByteSound = ByteSound;

// Global HTML escaping helper to prevent XSS
export function escapeHtml(str) {
    if (typeof str !== 'string') return str;
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
window.escapeHtml = escapeHtml;

// One-time reset to delete all previous user data and start fresh
if (!localStorage.getItem('bytebuddy_v4_reset_done')) {
    localStorage.removeItem('bytebuddy_cloud_db');
    localStorage.removeItem('bytebuddy_active_user');
    localStorage.setItem('bytebuddy_v4_reset_done', 'true');
    console.log("Database cleared: starting fresh for ByteBuddy v4.");
}

// Default State Objects
const DEFAULT_STATE = {
    user: {
        username: 'Guest',
        goal: null, // career, hobby, learning
        tier: 'Beginner', // Beginner, Intermediate, Advanced (Determined by Quiz)
        level: 1,
        xp: 0,
        xpNeeded: 100,
        streak: 1,
        accuracy: 90, // %
        points: 100,
        completedChallenges: [], // challenge ids
        completedLessons: [], // Academy lesson path completions
        achievements: [], // Unlocked trophy IDs
        arenaWins: 0,
        bugsCured: 0,
        miniGamesWon: 0,
        flashcardDrills: 0,
        savedProjects: [], // Saved Project Studio builds
        socialPosts: null, // Persistent Clan & Feed posts
        clanChats: null,   // Persistent Clan Lounge & DM threads
        clanQuestContrib: 0,
        purchasedItems: [], // store purchased decor items
        activeRoomBackground: 'meadow',
        missions: [
            { id: 1, text: 'Feed your coding companion', reward: 20, done: false },
            { id: 2, text: 'Resolve a Syntax Bug', reward: 30, done: false },
            { id: 3, text: 'Complete a DSA node challenge', reward: 50, done: false }
        ]
    },
    pet: {
        adopted: false,
        type: 'dragon', // dragon, kitsune, griffin, kirin, phoenix
        name: 'Pyra',
        level: 1,
        health: 100,
        energy: 100,
        mood: 100,
        xp: 0,
        xpNeeded: 100,
        stage: 1 // 1: Baby, 2: Youth, 3: Celestial Sovereign
    },
    ui: {
        currentScreen: 'dashboard'
    }
};

class StateManager {
    constructor() {
        this.initDOM();
        this.loadSession();
        this.bindEvents();
        this.registerPWA();
        this.startRoute();
    }

    loadSession() {
        this.currentUser = 'LocalUser'; // Always default to local user profile, bypassing login gateway

        const db = ApiService.getDb();
        let found = db.find(u => u.username.toLowerCase() === this.currentUser.toLowerCase());
        if (!found) {
            // Auto-signup the default LocalUser
            const stateCopy = JSON.parse(JSON.stringify(DEFAULT_STATE));
            stateCopy.user.username = this.currentUser;
            db.push({
                username: this.currentUser,
                password: 'default_no_auth',
                state: stateCopy,
                createdAt: new Date().toISOString()
            });
            ApiService.saveDb(db);
            found = db.find(u => u.username.toLowerCase() === this.currentUser.toLowerCase());
        }

        this.state = found.state;
        if (!this.state.user.completedLessons) this.state.user.completedLessons = [];
        if (!Array.isArray(this.state.user.achievements)) this.state.user.achievements = [];
        if (!Array.isArray(this.state.user.savedProjects)) this.state.user.savedProjects = [];
        if (typeof this.state.user.arenaWins !== 'number') this.state.user.arenaWins = 0;
        if (typeof this.state.user.bugsCured !== 'number') this.state.user.bugsCured = 0;
        if (typeof this.state.user.miniGamesWon !== 'number') this.state.user.miniGamesWon = 0;
        if (typeof this.state.user.flashcardDrills !== 'number') this.state.user.flashcardDrills = 0;
        if (typeof this.state.user.clanQuestContrib !== 'number') this.state.user.clanQuestContrib = 0;
    }

    async saveState() {
        if (this.currentUser) {
            if (!this._evaluatingAchievements) {
                this._evaluatingAchievements = true;
                try {
                    AchievementEngine.evaluate(this);
                } finally {
                    this._evaluatingAchievements = false;
                }
            }

            // Update local state copy
            this.state.user.username = this.currentUser;
            this.updateHeaderWidgets();
            
            // Sync to the API server asynchronously
            try {
                await ApiService.syncProfile(this.currentUser, this.state);
                console.log("Cloud sync completed: Profile saved successfully.");
                // micro-blink username green for sync indicator
                if (this.headerUsername) {
                    this.headerUsername.style.color = 'var(--color-success)';
                    setTimeout(() => {
                        this.headerUsername.style.color = 'var(--text-muted)';
                    }, 500);
                }
            } catch (e) {
                console.error("Cloud profile sync failed: ", e);
            }
        }
    }

    initDOM() {
        this.rootApp = document.getElementById('root-app');
        this.onboardingRoot = document.getElementById('onboarding-root');
        this.appView = document.getElementById('app-view');
        this.updateAdminNav();
        
        // Header widgets
        this.tierBadge = document.getElementById('user-tier-badge');
        this.streakCount = document.getElementById('streak-count');
        this.levelBadge = document.getElementById('user-level-badge');
        this.pointsCount = document.getElementById('header-points-count');
        this.cmdPaletteBtn = document.getElementById('open-cmd-palette-btn');
        this.soundToggleBtn = document.getElementById('sound-toggle-btn');
        this.headerUsername = document.getElementById('header-username');
        this.logoutBtn = document.getElementById('header-logout-btn');
        this.pwaInstallBtn = document.getElementById('pwa-install-btn');

        // Auth Modal DOM elements
        this.authModal = document.getElementById('auth-modal');
        this.authUsernameInput = document.getElementById('auth-username');
        this.authPasswordInput = document.getElementById('auth-password');
        this.authLoginBtn = document.getElementById('auth-login-btn');
        this.authSignupBtn = document.getElementById('auth-signup-btn');
    }

    updateAdminNav() {
        const existingAdmin = document.querySelectorAll('[data-screen="admin"]');
        existingAdmin.forEach(el => el.remove());

        if (this.currentUser && this.currentUser.toLowerCase() === 'admin') {
            const desktopNav = document.querySelector('.app-nav');
            if (desktopNav) {
                const btn = document.createElement('button');
                btn.className = 'nav-btn';
                btn.setAttribute('data-screen', 'admin');
                btn.innerHTML = `<i class="fa-solid fa-gears"></i> Admin`;
                desktopNav.appendChild(btn);
            }
            const mobileNav = document.querySelector('.mobile-bottom-nav');
            if (mobileNav) {
                const btn = document.createElement('button');
                btn.className = 'mobile-nav-btn';
                btn.setAttribute('data-screen', 'admin');
                btn.innerHTML = `<i class="fa-solid fa-gears"></i> <span>Admin</span>`;
                mobileNav.appendChild(btn);
            }
        }
    }

    bindEvents() {
        // Nav navigation (Event delegation handles dynamic admin buttons)
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('.nav-btn, .mobile-nav-btn');
            if (btn) {
                const screen = btn.getAttribute('data-screen');
                if (screen) {
                    this.navigate(screen);
                }
            }
        });

        // Header Logout Click
        if (this.logoutBtn) {
            this.logoutBtn.addEventListener('click', () => {
                this.logout();
            });
        }

        if (this.cmdPaletteBtn) {
            this.cmdPaletteBtn.addEventListener('click', () => this.openCommandPalette());
        }

        if (this.soundToggleBtn) {
            this.soundToggleBtn.addEventListener('click', () => {
                this.state.user.soundEnabled = this.state.user.soundEnabled === false;
                this.saveState();
                this.showToast(this.state.user.soundEnabled ? '🔊 Sound FX Enabled!' : '🔇 Sound FX Muted', 'info');
            });
        }

        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                this.openCommandPalette();
            }
        });

        // Auth Modal Click Events
        if (this.authLoginBtn) {
            this.authLoginBtn.addEventListener('click', () => this.handleLogin());
        }
        if (this.authSignupBtn) {
            this.authSignupBtn.addEventListener('click', () => this.handleSignup());
        }

        const handleEnterKey = (e) => {
            if (e.key === 'Enter') {
                this.handleLogin();
            }
        };
        if (this.authUsernameInput) {
            this.authUsernameInput.addEventListener('keydown', handleEnterKey);
        }
        if (this.authPasswordInput) {
            this.authPasswordInput.addEventListener('keydown', handleEnterKey);
        }

        // Listen for internal state change triggers
        window.addEventListener('update-state', (e) => {
            const { path, value } = e.detail;
            this.setPathValue(this.state, path, value);
            this.saveState();
        });

        // Listen for global toasts
        window.addEventListener('show-toast', (e) => {
            this.showToast(e.detail.message, e.detail.type || 'info');
        });

        // PWA Install Triggers
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            this.deferredInstallPrompt = e;
            if (this.pwaInstallBtn) {
                this.pwaInstallBtn.classList.remove('hidden');
            }
        });

        if (this.pwaInstallBtn) {
            this.pwaInstallBtn.addEventListener('click', () => {
                if (this.deferredInstallPrompt) {
                    this.deferredInstallPrompt.prompt();
                    this.deferredInstallPrompt.userChoice.then((choiceResult) => {
                        if (choiceResult.outcome === 'accepted') {
                            this.showToast('Thank you for installing ByteBuddy Desktop!', 'success');
                        }
                        this.deferredInstallPrompt = null;
                        this.pwaInstallBtn.classList.add('hidden');
                    });
                }
            });
        }
    }

    setPathValue(obj, path, value) {
        const parts = path.split('.');
        let current = obj;
        for (let i = 0; i < parts.length - 1; i++) {
            if (!current[parts[i]]) current[parts[i]] = {};
            current = current[parts[i]];
        }
        current[parts[parts.length - 1]] = value;
    }

    startRoute() {
        if (this.authModal) {
            this.authModal.classList.add('hidden');
        }
        if (!this.currentUser) {
            if (this.authModal) this.authModal.classList.remove('hidden');
            this.rootApp.classList.add('hidden');
            this.onboardingRoot.classList.add('hidden');
        } else if (!this.state.pet.adopted) {
            this.rootApp.classList.add('hidden');
            this.onboardingRoot.classList.remove('hidden');
            renderOnboarding(this.onboardingRoot, this);
        } else {
            this.onboardingRoot.classList.add('hidden');
            this.rootApp.classList.remove('hidden');
            this.updateHeaderWidgets();
            this.navigate(this.state.ui.currentScreen || 'dashboard');
        }
    }

    async handleLogin() {
        const username = this.authUsernameInput.value.trim();
        const password = this.authPasswordInput.value.trim();

        if (!username || !password) {
            this.showToast("Username and Password are required!", "warning");
            return;
        }

        // Add loading spinner state
        this.authLoginBtn.disabled = true;
        this.authLoginBtn.textContent = "Validating Gateway...";

        try {
            const data = await ApiService.login(username, password);
            this.currentUser = data.username;
            localStorage.setItem('bytebuddy_active_user', this.currentUser);
            this.state = data.state;
            this.updateAdminNav();
            
            this.showToast(`Logged in successfully! Welcome back, ${this.currentUser}!`, 'success');
            this.startRoute();
        } catch (error) {
            this.showToast(error.message, "danger");
        } finally {
            this.authLoginBtn.disabled = false;
            this.authLoginBtn.textContent = "Log In";
        }
    }

    async handleSignup() {
        const username = this.authUsernameInput.value.trim();
        const password = this.authPasswordInput.value.trim();

        if (!username || !password) {
            this.showToast("Username and Password are required to register!", "warning");
            return;
        }

        const usernameRegex = /^[a-zA-Z0-9_]{3,15}$/;
        if (!usernameRegex.test(username)) {
            this.showToast("Username must be 3-15 characters, containing only letters, numbers, and underscores.", "warning");
            return;
        }

        if (username.toLowerCase() === 'admin') {
            this.showToast("Registration of administrative names is restricted.", "danger");
            return;
        }

        if (password.length < 6) {
            this.showToast("Password must be at least 6 characters long.", "warning");
            return;
        }

        this.authSignupBtn.disabled = true;
        this.authSignupBtn.textContent = "Configuring Cloud...";

        try {
            const data = await ApiService.signup(username, password, DEFAULT_STATE);
            this.currentUser = data.username;
            localStorage.setItem('bytebuddy_active_user', this.currentUser);
            this.state = data.state;
            this.updateAdminNav();

            this.showToast(`Account registered! Welcome to the squad, ${this.currentUser}!`, 'success');
            this.startRoute();
        } catch (error) {
            this.showToast(error.message, "danger");
        } finally {
            this.authSignupBtn.disabled = false;
            this.authSignupBtn.textContent = "Sign Up";
        }
    }

    logout() {
        if (confirm("Are you sure you want to reset all your learning progress and companion pet details? This action cannot be undone.")) {
            localStorage.removeItem('bytebuddy_cloud_db');
            localStorage.removeItem('bytebuddy_active_user');
            localStorage.removeItem('bytebuddy_v4_reset_done');
            this.showToast("Progress reset successfully.", "info");
            location.reload();
        }
    }

    updateHeaderWidgets() {
        const displayName = (this.state.user?.name || (this.currentUser && this.currentUser !== 'LocalUser' ? this.currentUser : 'Coder'));
        if (this.headerUsername) this.headerUsername.textContent = displayName;
        if (this.tierBadge) this.tierBadge.textContent = this.state.user.tier;
        if (this.streakCount) this.streakCount.textContent = this.state.user.streak;
        if (this.pointsCount) this.pointsCount.textContent = this.state.user.points || 0;
        if (this.levelBadge) this.levelBadge.textContent = `Lv. ${this.state.user.level}`;
        if (this.soundToggleBtn) {
            const on = this.state.user.soundEnabled !== false;
            this.soundToggleBtn.innerHTML = `<i class="fa-solid ${on ? 'fa-volume-high' : 'fa-volume-xmark'}"></i>`;
        }
    }

    openCommandPalette() {
        const existing = document.body.querySelector('#bytebuddy-cmd-palette');
        if (existing) { existing.remove(); return; }
        const safeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

        const commands = [
            { label: 'Command Dashboard & Daily Vault', desc: 'Check-In, Spin Wheel & Brain Byte', icon: 'fa-chart-line', action: () => this.navigate('dashboard') },
            { label: 'Coding Academy (120 Modules)', desc: 'Visual, Line-by-Line, Active Recall & Feynman', icon: 'fa-graduation-cap', action: () => this.navigate('academy') },
            { label: 'Living Pet Sanctuary & Games', desc: '4 Sceneries, Play Areas & 4 Arcade Games', icon: 'fa-paw', action: () => this.navigate('room') },
            { label: 'Coding Workspace & ByteGPT', desc: '8 Quests, 4 Bug Clinic & Python Runner', icon: 'fa-code', action: () => this.navigate('workspace') },
            { label: 'Mythic Battle Zone Arena', desc: '4 Battle Modes, 5 Bosses & Ultimate Strikes', icon: 'fa-bolt', action: () => this.navigate('arena') },
            { label: 'Multi-User Clan Hub & Games', desc: 'Create Clans, DM Real Users & Host Tournaments', icon: 'fa-people-group', action: () => this.navigate('social') },
            { label: 'Project Studio & Idea Lab', desc: '12 Multi-Language Projects & From-Scratch Guides', icon: 'fa-cubes', action: () => this.navigate('projects') },
            { label: 'Updates & Backup Manager', desc: 'Export Save Backup (.json) & Release Highlights', icon: 'fa-cloud-arrow-down', action: () => this.navigate('updates') }
        ];

        const overlay = document.createElement('div');
        overlay.className = 'custom-wizard-overlay';
        overlay.id = 'bytebuddy-cmd-palette';
        overlay.innerHTML = `
            <div class="custom-wizard-card glass-panel" style="max-width:480px; padding:18px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <strong style="font-size:0.95rem;"><i class="fa-solid fa-terminal" style="color:var(--accent-purple);"></i> ByteBuddy Quick Switcher (Ctrl+K)</strong>
                    <button type="button" class="btn-secondary" id="close-cmd-palette" style="padding:3px 9px;">✕</button>
                </div>
                <input type="text" id="cmd-filter-input" placeholder="Search screen or feature..." style="width:100%; box-sizing:border-box; padding:9px 12px; border-radius:10px; border:1.5px solid var(--border-color); margin-bottom:10px;" />
                <div id="cmd-results-list" class="cmd-results-list"></div>
            </div>
        `;

        const listEl = overlay.querySelector('#cmd-results-list');
        const filterIn = overlay.querySelector('#cmd-filter-input');
        const renderList = (query = '') => {
            const q = query.trim().toLowerCase();
            const hits = commands.filter(c => !q || c.label.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q));
            listEl.innerHTML = hits.map((c, idx) => `
                <button type="button" class="cmd-result-row" data-cmd-idx="${idx}">
                    <i class="fa-solid ${c.icon}"></i>
                    <div><strong>${safeHtml(c.label)}</strong><small>${safeHtml(c.desc)}</small></div>
                </button>
            `).join('') || `<div style="text-align:center; padding:12px; color:var(--text-muted);">No matching commands.</div>`;
            listEl.querySelectorAll('[data-cmd-idx]').forEach((b, i) => {
                b.addEventListener('click', () => {
                    overlay.remove();
                    hits[i].action();
                });
            });
        };
        renderList();
        filterIn.addEventListener('input', (e) => renderList(e.target.value));
        overlay.querySelector('#close-cmd-palette').addEventListener('click', () => overlay.remove());
        document.body.appendChild(overlay);
    }

    navigate(screen) {
        // Security Gate: Redirect non-admin users if they try to access 'admin'
        if (screen === 'admin' && (!this.currentUser || this.currentUser.toLowerCase() !== 'admin')) {
            this.showToast("Access Denied: Administrative Clearance Required.", "danger");
            screen = 'dashboard';
        }

        this.state.ui.currentScreen = screen;
        this.saveState();

        // Update Nav UI
        const allNavBtns = document.querySelectorAll('.nav-btn, .mobile-nav-btn');
        allNavBtns.forEach(btn => {
            if (btn.getAttribute('data-screen') === screen) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Clear and render views
        this.appView.innerHTML = '';
        
        switch (screen) {
            case 'dashboard':
                renderDashboard(this.appView, this);
                break;
            case 'academy':
                renderAcademy(this.appView, this);
                break;
            case 'room':
                renderPetRoom(this.appView, this);
                break;
            case 'workspace':
                renderWorkspace(this.appView, this);
                break;
            case 'arena':
                renderArena(this.appView, this);
                break;
            case 'social':
                renderSocial(this.appView, this);
                break;
            case 'projects':
                renderProjects(this.appView, this);
                break;
            case 'admin':
                renderAdminCenter(this.appView, this);
                break;
            case 'updates':
                renderUpdates(this.appView, this);
                break;
            default:
                renderDashboard(this.appView, this);
        }
    }

    addXP(amount) {
        this.state.user.xp += amount;
        this.state.pet.xp += amount;

        let levelUpUser = false;
        let levelUpPet = false;

        // User leveling
        if (this.state.user.xp >= this.state.user.xpNeeded) {
            this.state.user.xp -= this.state.user.xpNeeded;
            this.state.user.level += 1;
            this.state.user.xpNeeded = Math.floor(this.state.user.xpNeeded * 1.5);
            levelUpUser = true;
        }

        // Pet leveling
        if (this.state.pet.xp >= this.state.pet.xpNeeded) {
            this.state.pet.xp -= this.state.pet.xpNeeded;
            this.state.pet.level += 1;
            this.state.pet.xpNeeded = Math.floor(this.state.pet.xpNeeded * 1.4);
            levelUpPet = true;
            
            // Check pet evolution stage
            if (this.state.pet.level === 3) {
                this.state.pet.stage = 2; // Youth / Teen
                this.state.pet.pendingEvolution = true;
                this.showToast(`${this.state.pet.name} has evolved into their Stage 2 Mythological form! ✨`, 'success');
            } else if (this.state.pet.level === 7) {
                this.state.pet.stage = 3; // Celestial Sovereign
                this.state.pet.pendingEvolution = true;
                this.showToast(`🔥 INCREDIBLE! ${this.state.pet.name} has ascended into a Celestial Sovereign! 🔥`, 'success');
            }
        }

        this.saveState();

        if (levelUpUser) {
            ByteSound.play('levelup', this.state.user.soundEnabled !== false);
            this.showToast(`🎉 Level Up! You reached Coder Level ${this.state.user.level}!`, 'success');
        } else {
            ByteSound.play('success', this.state.user.soundEnabled !== false);
        }
        if (levelUpPet && this.state.pet.level !== 3 && this.state.pet.level !== 7) {
            this.showToast(`🐾 ${this.state.pet.name} reached Level ${this.state.pet.level}!`, 'success');
        }
    }

    registerPWA() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('./sw.js')
                .then(() => console.log("ByteBuddy PWA Service Worker Registered!"))
                .catch(e => console.error("SW Registration failed: ", e));
        }
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let iconClass = 'fa-info-circle';
        if (type === 'success') iconClass = 'fa-circle-check';
        if (type === 'warning') iconClass = 'fa-triangle-exclamation';
        if (type === 'danger') iconClass = 'fa-circle-xmark';

        toast.innerHTML = `
            <i class="fa-solid ${iconClass}"></i>
            <span>${message}</span>
        `;
        container.appendChild(toast);

        // Slide out and remove
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            toast.style.transition = 'all 0.5s ease';
            setTimeout(() => toast.remove(), 500);
        }, 3500);
    }
}

// Instantiate state globally on window load
window.addEventListener('DOMContentLoaded', () => {
    window.appState = new StateManager();
});
