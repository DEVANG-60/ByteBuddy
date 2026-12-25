/* ==========================================================================
   ByteBuddy - Enhanced Multi-User Clan Network, Custom Clans & Live Real Chat
   Features: Prominent Clan Creator & Leader Studio, Real-User Multi-Device Chat,
   Custom DM Launcher, Cross-Tab BroadcastChannel + Server + Cloud Sync, & Games
   ========================================================================== */

import { getPetSVG, getPetStageName } from '../companion/PetSVG.js';
import { EmotionEngine, EMOTION_STATES } from '../companion/EmotionEngine.js';
import { ClanNetwork, CLAN_GAME_QUESTIONS, CODE_SPRINT_PROMPTS } from './ClanNetwork.js';
import { CloudAdapter } from '../../core/CloudAdapter.js';
import { escapeHtml } from '../../main.js';

export function renderSocial(container, stateManager) {
    const { user, pet } = stateManager.state;
    const getMyName = () => ClanNetwork.getDisplayName(user);
    let myName = getMyName();

    let hub = ClanNetwork.getHub(user, pet);
    let activeClanId = user.activeClanId || hub.clans[0].id;
    let activeSubTab = stateManager.state.ui.socialActiveTab || 'feed'; // 'feed', 'chat', 'games', 'directory'
    let activeChannelId = stateManager.state.ui.socialActiveChannel || `${activeClanId}:general`;
    let feedFilter = 'All';
    let selectedPostTag = 'Update';
    let openCommentsMap = {};
    let typingLabel = '';
    let hasRewardedChat = false;
    let practiceBotEnabled = Boolean(user.clanPracticeBotEnabled);
    let transportMode = CloudAdapter.getTransportMode();
    let draftChatText = '';

    let showCreateClanModal = false;
    let showManageClanModal = false;
    let showJoinCodeModal = false;
    let showHostGameModal = false;
    let showLiveChatSetupModal = false;
    let activeGamePlayId = null;

    // Auto-join if opened via shared invite link (?join=BB-XXXX)
    try {
        if (typeof window !== 'undefined' && window.location && window.location.search) {
            const params = new URLSearchParams(window.location.search);
            const joinCode = params.get('join');
            if (joinCode) {
                try {
                    const joined = ClanNetwork.joinClanByCode(hub, joinCode, myName);
                    activeClanId = joined.id;
                    user.activeClanId = joined.id;
                    activeChannelId = `${joined.id}:general`;
                    stateManager.saveState();
                    stateManager.showToast(`Joined ${joined.name} via invite link! 🎉`, 'success');
                } catch (_) {}
            }
        }
    } catch (_) {}

    // Clear previous live listeners/timers cleanly on screen re-entry
    if (window._clanStorageListener) window.removeEventListener('storage', window._clanStorageListener);
    if (window._clanPollTimer) { clearInterval(window._clanPollTimer); window._clanPollTimer = null; }
    if (window._clanBroadcastHandler && ClanNetwork.getBroadcastChannel()) {
        ClanNetwork.getBroadcastChannel().removeEventListener('message', window._clanBroadcastHandler);
    }

    const preserveInputAndRender = () => {
        const curInput = container.querySelector('#clan-chat-input');
        const wasFocused = typeof document !== 'undefined' && document.activeElement === curInput;
        if (curInput) draftChatText = curInput.value;
        render();
        if (wasFocused) {
            const nextInput = container.querySelector('#clan-chat-input');
            if (nextInput && typeof nextInput.focus === 'function') {
                nextInput.focus();
                if (typeof nextInput.setSelectionRange === 'function') {
                    const len = nextInput.value.length;
                    nextInput.setSelectionRange(len, len);
                }
            }
        }
    };

    window._clanStorageListener = (e) => {
        if (e && (e.key === 'bytebuddy_clan_hub_v1' || e.key === 'bytebuddy_cloud_db' || e.key === 'bytebuddy_remote_players_v1')) {
            if (container && container.isConnected !== false) {
                hub = ClanNetwork.getHub(user, pet);
                preserveInputAndRender();
            }
        }
    };
    window.addEventListener('storage', window._clanStorageListener);

    const bc = ClanNetwork.getBroadcastChannel();
    if (bc) {
        window._clanBroadcastHandler = () => {
            if (container && container.isConnected !== false && !showCreateClanModal && !showHostGameModal && !showManageClanModal) {
                hub = ClanNetwork.getHub(user, pet);
                preserveInputAndRender();
            }
        };
        bc.addEventListener('message', window._clanBroadcastHandler);
    }

    async function performLiveSync(silent = true) {
        if (!container || container.isConnected === false) return;
        if (showCreateClanModal || showHostGameModal || showManageClanModal || showLiveChatSetupModal || activeGamePlayId) return;
        const prevSig = JSON.stringify({
            c: hub.clans?.length,
            m: Object.keys(hub.channels || {}).map(k => (hub.channels[k] || []).length),
            p: hub.posts?.length,
            g: hub.games?.length
        });
        const prevMode = transportMode;
        const res = await ClanNetwork.syncFromCloud(user, pet);
        hub = res.hub;
        transportMode = res.mode || CloudAdapter.getTransportMode();
        const nextSig = JSON.stringify({
            c: hub.clans?.length,
            m: Object.keys(hub.channels || {}).map(k => (hub.channels[k] || []).length),
            p: hub.posts?.length,
            g: hub.games?.length
        });
        if (!silent || prevSig !== nextSig || prevMode !== transportMode) {
            preserveInputAndRender();
        }
    }

    // Detect server / cloud immediately & keep real-time chat synced every 2.5s
    performLiveSync(true);
    window._clanPollTimer = setInterval(() => {
        if (!container || container.isConnected === false) {
            clearInterval(window._clanPollTimer);
            window._clanPollTimer = null;
            return;
        }
        performLiveSync(true);
    }, 2500);

    function formatRichText(raw) {
        const safe = escapeHtml(raw);
        return safe
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/`([^`]+)`/g, '<code class="chat-inline-code">$1</code>');
    }

    function getActiveClan() {
        myName = getMyName();
        hub = ClanNetwork.getHub(user, pet);
        let clan = hub.clans.find(c => c.id === activeClanId) || hub.clans[0];
        activeClanId = clan.id;
        user.activeClanId = clan.id;
        ClanNetwork.ensureClanMembership(hub, clan.id, myName);
        return clan;
    }

    function getMemberList() {
        return ClanNetwork.getAllMembers(user, pet, { includeBots: true });
    }

    function buildChatChannels(clan, membersList) {
        const otherMembers = membersList.filter(m => !m.isSelf);
        const realOthers = otherMembers.filter(m => m.isReal);
        const botOthers = otherMembers.filter(m => !m.isReal);
        return [
            { id: `${clan.id}:general`, label: '# general-clan', icon: 'fa-hashtag', type: 'channel', desc: `${clan.name} • Real-time clan room` },
            { id: `${clan.id}:study`, label: '# study-help', icon: 'fa-book-open', type: 'channel', desc: 'Live coding doubts & snippet sharing' },
            ...realOthers.map(m => ({
                id: ClanNetwork.getDmKey(myName, m.name),
                label: m.name,
                icon: 'fa-circle-user',
                type: 'dm',
                member: m,
                desc: `${m.isOnlineNow ? 'Online Now' : 'Real Player DM'} • ${m.petName} (Lv. ${m.level})`
            })),
            ...botOthers.map(m => ({
                id: ClanNetwork.getDmKey(myName, m.name),
                label: m.name,
                icon: 'fa-robot',
                type: 'dm',
                member: m,
                desc: `Practice Bot DM • ${m.petName} (Lv. ${m.level})`
            }))
        ];
    }

    function generateSmartNpcReply(channelObj, messageText, membersList) {
        const lower = messageText.toLowerCase();
        const npcs = membersList.filter(m => m.isBot);
        let responder = npcs[0]?.name || 'Alice_Coder';

        if (channelObj.type === 'dm' && channelObj.member) {
            responder = channelObj.member.name;
        } else if (channelObj.id.endsWith(':study')) {
            responder = 'NeuralDev';
        } else if (npcs.length > 0) {
            responder = npcs[Math.floor(Math.random() * npcs.length)].name;
        }

        let replyText = `Awesome energy, ${myName}! Keep building with ${pet.name}—you're crushing it! ✨`;
        if (lower.includes('python') || lower.includes('def') || lower.includes('list')) {
            replyText = 'Python tip: keep indentation at 4 spaces and use `sum()` or list comprehensions for clean loops! 🐍';
        } else if (lower.includes('js') || lower.includes('javascript') || lower.includes('const')) {
            replyText = 'JavaScript tip: `const` + `.filter()` / `.map()` keeps array logic clean and bug-free! ⚡';
        } else if (lower.includes('bug') || lower.includes('error') || lower.includes('help') || lower.includes('stuck')) {
            replyText = 'Need a hand? Try the Bug Clinic or invite teammates into a Bug Hunter Blitz game! 🛠️';
        } else if (lower.includes('game') || lower.includes('quiz') || lower.includes('play')) {
            replyText = 'Let\'s play! Head to the Clan Games tab to join my latest challenge or host your own! 🎮';
        } else if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) {
            replyText = `Hey ${myName}! Give ${pet.name} a high-five from me! 👋`;
        }
        return { responder, replyText };
    }

    function sendChatMessage(rawText, clan, channels) {
        const text = (rawText || '').trim();
        if (!text) return;
        draftChatText = '';

        const targetChannel = channels.find(c => c.id === activeChannelId) || channels[0];
        activeChannelId = targetChannel.id;

        ClanNetwork.sendMessage(hub, activeChannelId, myName, text, { petName: pet.name, isBot: false });

        if (!hasRewardedChat) {
            hasRewardedChat = true;
            EmotionEngine.addBond(stateManager, 5);
            user.points = (user.points || 0) + 5;
        }
        stateManager.saveState();

        // Direct DM to a Practice Bot OR explicit @bot mention OR Practice Bot toggle ON:
        const isBotDm = targetChannel.type === 'dm' && targetChannel.member && targetChannel.member.isBot;
        const shouldBotReply = isBotDm || (targetChannel.type === 'channel' && (practiceBotEnabled || text.toLowerCase().includes('@bot')));

        if (!shouldBotReply) {
            if (targetChannel.type === 'dm' && targetChannel.member && targetChannel.member.isReal) {
                stateManager.showToast(`Sent DM to ${targetChannel.member.name}! ✉️`, 'success');
            }
            preserveInputAndRender();
            return;
        }

        const channelAtSend = activeChannelId;
        const { responder, replyText } = generateSmartNpcReply(targetChannel, text, getMemberList());
        typingLabel = `${responder} (Bot) is typing...`;
        preserveInputAndRender();

        setTimeout(() => {
            typingLabel = '';
            ClanNetwork.sendMessage(hub, channelAtSend, responder, replyText, { isBot: true });
            if (activeSubTab === 'chat') {
                preserveInputAndRender();
            }
        }, 600);
    }

    function submitPost(text, tag = 'Update') {
        const clan = getActiveClan();
        ClanNetwork.addFeedPost(hub, { clanId: clan.id, author: myName, tag, content: text });
        EmotionEngine.addBond(stateManager, 5);
        stateManager.saveState();
        stateManager.showToast(`Shared to ${clan.name} Feed! (+5 Bond) 📣`, 'success');
        render();
    }

    function getTransportBadgeHtml() {
        const mode = CloudAdapter.isEnabled() ? 'cloud' : transportMode;
        if (mode === 'cloud') {
            return `<span class="chat-transport-pill is-cloud"><i class="fa-solid fa-globe"></i> Global Cloud LIVE</span>`;
        }
        if (mode === 'server') {
            return `<span class="chat-transport-pill is-server"><i class="fa-solid fa-tower-broadcast"></i> Multi-Device Server LIVE</span>`;
        }
        return `<span class="chat-transport-pill is-local"><i class="fa-solid fa-laptop"></i> Local Tab Sync</span>`;
    }

    function render() {
        stateManager.state.ui.socialActiveTab = activeSubTab;
        stateManager.state.ui.socialActiveChannel = activeChannelId;
        container.innerHTML = '';

        const activeClan = getActiveClan();
        const membersList = getMemberList();
        const channels = buildChatChannels(activeClan, membersList);
        if (!channels.some(c => c.id === activeChannelId)) {
            activeChannelId = `${activeClan.id}:general`;
        }

        const layout = document.createElement('div');
        layout.className = 'social-layout';

        const questProgress = Math.min(activeClan.questProgress || 0, 1000);
        const questPct = Math.round((questProgress / 1000) * 100);
        const myClans = hub.clans.filter(c => c.members.includes(myName));
        const clanGamesCount = hub.games.filter(g => g.clanId === activeClan.id && g.status === 'live').length;
        const isFounder = activeClan.founder === myName;

        const guildCard = document.createElement('div');
        guildCard.className = 'guild-card glass-panel';
        guildCard.innerHTML = `
            <div class="clan-switcher-top">
                <label class="clan-switch-lbl">Active Clan (${myClans.length} Joined)</label>
                <select id="active-clan-select" class="clan-switch-select">
                    ${myClans.map(c => `<option value="${escapeHtml(c.id)}" ${c.id === activeClan.id ? 'selected' : ''}>${escapeHtml(c.emblem)} ${escapeHtml(c.name)}</option>`).join('')}
                </select>
                <button type="button" class="btn-primary clan-create-hero-btn" id="open-create-clan-btn">
                    <i class="fa-solid fa-plus"></i> Create Your Own Clan
                </button>
                <div class="clan-action-pair">
                    <button type="button" class="btn-secondary clan-mini-btn" id="open-join-code-btn">
                        <i class="fa-solid fa-key"></i> Join Code
                    </button>
                    ${isFounder
                        ? `<button type="button" class="btn-secondary clan-mini-btn" id="manage-clan-btn"><i class="fa-solid fa-sliders"></i> Manage</button>`
                        : `<button type="button" class="btn-secondary clan-mini-btn" id="copy-invite-link-btn"><i class="fa-solid fa-share-nodes"></i> Share Link</button>`}
                </div>
            </div>

            <div class="guild-emblem">${escapeHtml(activeClan.emblem)}</div>
            <h3>${escapeHtml(activeClan.name)}</h3>
            <div style="display:flex; gap:6px; justify-content:center; flex-wrap:wrap; margin:4px 0 6px;">
                <span class="clan-meta-badge">${escapeHtml(activeClan.focusTopic || 'All Languages')}</span>
                <span class="clan-meta-badge">${activeClan.privacy === 'invite' ? '🔒 Invite-Only' : '🌐 Public'}</span>
            </div>
            <p class="guild-subtitle">${escapeHtml(activeClan.motto)}</p>
            <div class="clan-code-banner">
                <span>Code: <strong id="active-clan-code">${escapeHtml(activeClan.inviteCode)}</strong></span>
                <button type="button" class="clan-copy-code-btn" id="copy-clan-code-btn" title="Copy invite code & link"><i class="fa-regular fa-copy"></i> Copy Invite</button>
            </div>

            <div class="guild-my-badge">
                <div class="guild-my-pet">${getPetSVG(pet.type, pet.stage, EMOTION_STATES.HAPPY, 'idle')}</div>
                <div>
                    <strong>${escapeHtml(myName)} & ${escapeHtml(pet.name)}</strong>
                    <span>${isFounder ? '👑 Clan Leader' : '⚔️ Member'} • Lv. ${pet.level}</span>
                </div>
            </div>

            <div class="guild-details-stats">
                <div class="guild-detail-row">
                    <span>Members</span>
                    <strong>${activeClan.members.length} Coders</strong>
                </div>
                <div class="guild-detail-row">
                    <span>Total Clan XP</span>
                    <strong>${Number(activeClan.clanXp || 0).toLocaleString()} XP</strong>
                </div>
                <div class="guild-detail-row">
                    <span>Live Games</span>
                    <strong>${clanGamesCount} Active</strong>
                </div>
            </div>

            <div class="guild-quest-box">
                <div class="guild-quest-head">
                    <span>Clan Quest: ${escapeHtml(activeClan.questTitle || 'Optimize Loops')}</span>
                    <span>${questPct}%</span>
                </div>
                <div class="bar-outer">
                    <div class="bar-inner bar-xp" style="width: ${questPct}%"></div>
                </div>
                <div class="guild-quest-foot">${questProgress} / 1000 loops</div>
                <button class="btn-secondary guild-contrib-btn" id="clan-contrib-btn">
                    <i class="fa-solid fa-bolt"></i> Contribute (+10 XP)
                </button>
            </div>

            <div class="guild-online-box">
                <div class="guild-online-title">Players (Tap to Real DM)</div>
                <div class="guild-online-list">
                    ${membersList.filter(m => !m.isSelf).map(m => `
                        <button class="guild-member-btn" data-dm-user="${escapeHtml(m.name)}">
                            <span class="online-dot" style="background:${m.isReal ? (m.isOnlineNow ? '#16a34a' : '#2563eb') : '#94a3b8'};"></span>
                            <span class="member-name">${escapeHtml(m.name)}</span>
                            <span class="member-status ${m.isReal ? 'is-real-tag' : ''}">${m.isBot ? 'BOT' : (m.isOnlineNow ? 'ONLINE' : 'REAL')}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
        layout.appendChild(guildCard);

        guildCard.querySelector('#active-clan-select').addEventListener('change', (e) => {
            activeClanId = e.target.value;
            user.activeClanId = activeClanId;
            activeChannelId = `${activeClanId}:general`;
            stateManager.saveState();
            render();
        });
        guildCard.querySelector('#open-create-clan-btn').addEventListener('click', () => {
            showCreateClanModal = true;
            render();
        });
        guildCard.querySelector('#open-join-code-btn').addEventListener('click', () => {
            showJoinCodeModal = true;
            render();
        });
        const manageBtn = guildCard.querySelector('#manage-clan-btn');
        if (manageBtn) {
            manageBtn.addEventListener('click', () => {
                showManageClanModal = true;
                render();
            });
        }
        const shareBtn = guildCard.querySelector('#copy-invite-link-btn');
        const copyInvite = () => {
            const urlBase = typeof window !== 'undefined' && window.location && window.location.origin && window.location.origin !== 'null'
                ? `${window.location.origin}${window.location.pathname}?join=${activeClan.inviteCode}`
                : activeClan.inviteCode;
            if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(urlBase).catch(() => {});
            }
            stateManager.showToast(`Copied invite (${activeClan.inviteCode})! Share with real friends! 🔗`, 'success');
        };
        if (shareBtn) shareBtn.addEventListener('click', copyInvite);
        guildCard.querySelector('#copy-clan-code-btn').addEventListener('click', copyInvite);

        guildCard.querySelector('#clan-contrib-btn').addEventListener('click', () => {
            user.clanQuestContrib = (user.clanQuestContrib || 0) + 1;
            ClanNetwork.contributeToClan(hub, activeClan.id, myName);
            stateManager.addXP(10);
            user.points = (user.points || 0) + 10;
            stateManager.saveState();
            stateManager.showToast(`Contributed +50 loops to ${activeClan.name}! (+10 XP, +10 Pts)`, 'success');
            render();
        });
        guildCard.querySelectorAll('[data-dm-user]').forEach(btn => {
            btn.addEventListener('click', () => {
                activeSubTab = 'chat';
                activeChannelId = ClanNetwork.getDmKey(myName, btn.getAttribute('data-dm-user'));
                render();
            });
        });

        // 2. RIGHT MAIN AREA: 4-Tab Hub + Create Clan + Live Sync Controls
        const rightPanel = document.createElement('div');
        rightPanel.className = 'social-main-panel';

        const tabHeader = document.createElement('div');
        tabHeader.className = 'social-tab-bar glass-panel';
        tabHeader.innerHTML = `
            <div class="social-tabs-group">
                <button class="social-tab-btn ${activeSubTab === 'feed' ? 'active' : ''}" id="feed-tab-btn">
                    <i class="fa-solid fa-newspaper"></i> Community Feed
                </button>
                <button class="social-tab-btn ${activeSubTab === 'chat' ? 'active' : ''}" id="chat-tab-btn">
                    <i class="fa-solid fa-comments"></i> Live Chat
                    <span class="chat-live-pill">REAL</span>
                </button>
                <button class="social-tab-btn ${activeSubTab === 'games' ? 'active' : ''}" id="games-tab-btn">
                    <i class="fa-solid fa-gamepad"></i> Clan Games
                    ${clanGamesCount > 0 ? `<span class="chat-live-pill">${clanGamesCount}</span>` : ''}
                </button>
                <button class="social-tab-btn ${activeSubTab === 'directory' ? 'active' : ''}" id="dir-tab-btn">
                    <i class="fa-solid fa-users"></i> Players & Clans
                </button>
            </div>
            <div class="social-header-utils">
                ${getTransportBadgeHtml()}
                <button type="button" class="btn-secondary" id="live-chat-setup-btn" style="padding:5px 10px; font-size:0.76rem;">
                    <i class="fa-solid fa-tower-broadcast"></i> Connect Real Users
                </button>
            </div>
        `;
        rightPanel.appendChild(tabHeader);

        const subViewContainer = document.createElement('div');
        rightPanel.appendChild(subViewContainer);
        layout.appendChild(rightPanel);
        container.appendChild(layout);

        tabHeader.querySelector('#feed-tab-btn').addEventListener('click', () => { activeSubTab = 'feed'; render(); });
        tabHeader.querySelector('#chat-tab-btn').addEventListener('click', () => { activeSubTab = 'chat'; performLiveSync(true); render(); });
        tabHeader.querySelector('#games-tab-btn').addEventListener('click', () => { activeSubTab = 'games'; render(); });
        tabHeader.querySelector('#dir-tab-btn').addEventListener('click', () => { activeSubTab = 'directory'; performLiveSync(true); render(); });
        tabHeader.querySelector('#live-chat-setup-btn').addEventListener('click', () => {
            showLiveChatSetupModal = true;
            render();
        });

        if (activeSubTab === 'feed') renderFeedView(subViewContainer, activeClan);
        else if (activeSubTab === 'chat') renderChatView(subViewContainer, activeClan, channels, membersList);
        else if (activeSubTab === 'games') renderGamesView(subViewContainer, activeClan);
        else renderDirectoryView(subViewContainer, membersList);

        if (showCreateClanModal) renderCreateClanModal(layout);
        if (showManageClanModal) renderManageClanModal(layout, activeClan);
        if (showJoinCodeModal) renderJoinCodeModal(layout);
        if (showHostGameModal) renderHostGameModal(layout, activeClan);
        if (showLiveChatSetupModal) renderLiveChatSetupModal(layout);
        if (activeGamePlayId) renderPlayGameModal(layout);
    }

    // TAB 1: COMMUNITY FEED
    function renderFeedView(subContainer, activeClan) {
        const feedContainer = document.createElement('div');
        feedContainer.className = 'feed-stream-container';

        const composeCard = document.createElement('div');
        composeCard.className = 'feed-compose-card glass-panel';
        composeCard.innerHTML = `
            <div class="feed-compose-input-wrapper">
                <div class="feed-avatar me">${escapeHtml(myName.charAt(0).toUpperCase())}</div>
                <input type="text" id="feed-compose-input" class="feed-compose-input" placeholder="Share a win, tip, or challenge in ${escapeHtml(activeClan.name)}..." />
            </div>
            <div class="feed-compose-actions">
                <div class="feed-tag-selector">
                    ${['Update', 'Tips', 'Achievement', 'Question'].map(t => `
                        <button class="tag-pill-btn ${selectedPostTag === t ? 'active' : ''}" data-post-tag="${t}">${t}</button>
                    `).join('')}
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button class="btn-secondary" id="share-milestone-btn" style="padding:7px 14px; font-size:0.82rem;">
                        <i class="fa-solid fa-sparkles"></i> Share Pet Stats
                    </button>
                    <button class="btn-primary" id="submit-post-btn" style="padding:7px 18px; font-size:0.85rem;">
                        <i class="fa-solid fa-paper-plane"></i> Post
                    </button>
                </div>
            </div>
        `;
        feedContainer.appendChild(composeCard);

        const postInput = composeCard.querySelector('#feed-compose-input');
        composeCard.querySelectorAll('[data-post-tag]').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedPostTag = btn.getAttribute('data-post-tag');
                composeCard.querySelectorAll('[data-post-tag]').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        const doPost = () => {
            const val = postInput.value.trim();
            if (!val) return;
            submitPost(val, selectedPostTag);
        };
        postInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') doPost(); });
        composeCard.querySelector('#submit-post-btn').addEventListener('click', doPost);
        composeCard.querySelector('#share-milestone-btn').addEventListener('click', () => {
            submitPost(
                `**${pet.name}** (${getPetStageName(pet.type, pet.stage)}) reached Level **${pet.level}** with **${user.streak}-day** streak and **${user.points} Care Points**! 🎉`,
                'Achievement'
            );
        });

        const filterRow = document.createElement('div');
        filterRow.className = 'feed-filter-row';
        filterRow.innerHTML = ['All', 'Achievement', 'Tips', 'Update', 'Question'].map(f => `
            <button class="filter-chip-btn ${feedFilter === f ? 'active' : ''}" data-filter="${f}">${f}</button>
        `).join('');
        filterRow.querySelectorAll('[data-filter]').forEach(btn => {
            btn.addEventListener('click', () => {
                feedFilter = btn.getAttribute('data-filter');
                render();
            });
        });
        feedContainer.appendChild(filterRow);

        const clanPosts = hub.posts.filter(p => !p.clanId || p.clanId === activeClan.id);
        const visiblePosts = feedFilter === 'All' ? clanPosts : clanPosts.filter(p => p.tag === feedFilter);

        visiblePosts.forEach(p => {
            const postCard = document.createElement('div');
            postCard.className = 'feed-post-card glass-panel';

            const isMe = p.author === myName || p.author === 'You';
            const likedByMe = Array.isArray(p.likedBy) && p.likedBy.includes(myName);
            const avatarChar = p.author.charAt(0).toUpperCase();
            const isCommentsOpen = Boolean(openCommentsMap[p.id]);

            postCard.innerHTML = `
                <div class="post-header">
                    <div class="post-user-info">
                        <div class="feed-avatar ${isMe ? 'me' : ''}">${escapeHtml(avatarChar)}</div>
                        <div class="post-username">
                            <h4>${isMe ? `${escapeHtml(myName)} (${escapeHtml(pet.name)}'s trainer)` : escapeHtml(p.author)}</h4>
                            <span>${escapeHtml(p.time)}</span>
                        </div>
                    </div>
                    <span class="post-tag">${escapeHtml(p.tag)}</span>
                </div>
                <div class="post-content">${formatRichText(p.content)}</div>
                <div class="post-actions-row">
                    <button class="post-action-btn ${likedByMe ? 'liked' : ''}" id="like-btn-${p.id}">
                        <i class="fa-solid fa-heart"></i> ${p.likes} Likes
                    </button>
                    <button class="post-action-btn" id="comm-btn-${p.id}">
                        <i class="fa-solid fa-comment"></i> ${p.comments.length} Comments
                    </button>
                </div>
                <div class="comments-box ${isCommentsOpen ? '' : 'hidden'}" id="comm-box-${p.id}">
                    <div class="comments-list">
                        ${p.comments.map(c => `
                            <div class="comment-bubble">
                                <strong>${escapeHtml(c.author)}:</strong> ${escapeHtml(c.text)}
                            </div>
                        `).join('')}
                    </div>
                    <div class="comment-add-row">
                        <input type="text" class="comment-input" id="comm-input-${p.id}" placeholder="Write a friendly reply..." />
                        <button class="btn-primary comment-send-btn" id="comm-send-${p.id}"><i class="fa-solid fa-paper-plane"></i></button>
                    </div>
                </div>
            `;

            postCard.querySelector(`#like-btn-${p.id}`).addEventListener('click', () => {
                ClanNetwork.toggleLikePost(hub, p.id, myName);
                render();
            });

            postCard.querySelector(`#comm-btn-${p.id}`).addEventListener('click', () => {
                openCommentsMap[p.id] = !openCommentsMap[p.id];
                const box = postCard.querySelector(`#comm-box-${p.id}`);
                if (box) box.classList.toggle('hidden');
            });

            const cInput = postCard.querySelector(`#comm-input-${p.id}`);
            const addComment = () => {
                const txt = cInput.value.trim();
                if (!txt) return;
                ClanNetwork.addPostComment(hub, p.id, myName, txt);
                openCommentsMap[p.id] = true;
                render();
            };
            cInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') addComment(); });
            postCard.querySelector(`#comm-send-${p.id}`).addEventListener('click', addComment);

            feedContainer.appendChild(postCard);
        });

        subContainer.appendChild(feedContainer);
    }

    // TAB 2: REAL MULTI-USER CLAN CHAT & PRIVATE DIRECT MESSAGES
    function renderChatView(subContainer, activeClan, channels, membersList) {
        const currentChannel = channels.find(c => c.id === activeChannelId) || channels[0];
        const messages = Array.isArray(hub.channels[currentChannel.id]) ? hub.channels[currentChannel.id] : [];
        const realDms = channels.filter(c => c.type === 'dm' && c.member?.isReal);
        const botDms = channels.filter(c => c.type === 'dm' && c.member?.isBot);

        const chatShell = document.createElement('div');
        chatShell.className = 'clan-chat-shell glass-panel';

        const channelSidebar = document.createElement('div');
        channelSidebar.className = 'chat-channels-sidebar';
        channelSidebar.innerHTML = `
            <div class="chat-sidebar-group-title">${escapeHtml(activeClan.name)}</div>
            ${channels.filter(c => c.type === 'channel').map(ch => `
                <button class="chat-channel-btn ${ch.id === currentChannel.id ? 'active' : ''}" data-channel="${escapeHtml(ch.id)}">
                    <i class="fa-solid ${ch.icon}"></i>
                    <span>${escapeHtml(ch.label)}</span>
                </button>
            `).join('')}

            <div class="chat-sidebar-dm-head">
                <div class="chat-sidebar-group-title" style="margin:0;">Real Users (${realDms.length})</div>
                <button type="button" class="clan-copy-code-btn" id="new-dm-btn" title="DM any friend by username">+ DM</button>
            </div>
            ${realDms.length === 0 ? `<div style="font-size:0.74rem; color:var(--text-muted); padding:4px 8px;">No other real players yet—click <strong>+ DM</strong> or open in another tab/phone!</div>` : ''}
            ${realDms.map(ch => `
                <button class="chat-channel-btn ${ch.id === currentChannel.id ? 'active' : ''}" data-channel="${escapeHtml(ch.id)}">
                    <span class="online-dot" style="background:${ch.member?.isOnlineNow ? '#16a34a' : '#2563eb'};"></span>
                    <span>${escapeHtml(ch.label)}</span>
                </button>
            `).join('')}

            <div class="chat-sidebar-group-title" style="margin-top:12px;">Practice Bots</div>
            ${botDms.map(ch => `
                <button class="chat-channel-btn ${ch.id === currentChannel.id ? 'active' : ''}" data-channel="${escapeHtml(ch.id)}">
                    <i class="fa-solid fa-robot" style="font-size:0.78rem;"></i>
                    <span>${escapeHtml(ch.label)}</span>
                </button>
            `).join('')}
        `;
        chatShell.appendChild(channelSidebar);

        channelSidebar.querySelectorAll('[data-channel]').forEach(btn => {
            btn.addEventListener('click', () => {
                activeChannelId = btn.getAttribute('data-channel');
                typingLabel = '';
                draftChatText = '';
                render();
            });
        });

        channelSidebar.querySelector('#new-dm-btn').addEventListener('click', () => {
            const target = typeof prompt === 'function' ? prompt('Enter your friend\'s exact ByteBuddy username to start a real 1-on-1 DM:') : null;
            if (!target || !target.trim()) return;
            const cleanTarget = target.trim();
            if (!Array.isArray(user.customDmFriends)) user.customDmFriends = [];
            if (!user.customDmFriends.includes(cleanTarget)) {
                user.customDmFriends.push(cleanTarget);
                stateManager.saveState();
            }
            activeChannelId = ClanNetwork.getDmKey(myName, cleanTarget);
            render();
        });

        const chatMain = document.createElement('div');
        chatMain.className = 'chat-conversation-pane';
        chatMain.innerHTML = `
            <div class="chat-conv-header">
                <div>
                    <h4>${escapeHtml(currentChannel.label)}</h4>
                    <span>${escapeHtml(currentChannel.desc)}</span>
                </div>
                <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                    <button type="button" class="btn-secondary" id="toggle-bot-reply-btn" style="padding:4px 10px; font-size:0.74rem;" title="Toggle AI practice bot replies inside clan rooms">
                        🤖 Bot Replies: ${practiceBotEnabled ? 'ON' : 'OFF'}
                    </button>
                    <button type="button" class="btn-secondary" id="manual-sync-chat-btn" style="padding:4px 10px; font-size:0.74rem;">
                        <i class="fa-solid fa-arrows-rotate"></i> Sync
                    </button>
                    <span class="chat-companion-chip">
                        <i class="fa-solid fa-paw" style="color:var(--accent-green);"></i> ${escapeHtml(myName)}
                    </span>
                </div>
            </div>
            ${CloudAdapter.getTransportMode() === 'local' && !CloudAdapter.isEnabled() ? `
            <div class="chat-local-notice">
                <span>💡 Running in <strong>Local Tab Mode</strong> (syncs tabs in this browser). Want <strong>cross-device real-life chat</strong> across Chrome, Edge, phones & friends globally?</span>
                <button type="button" id="banner-connect-live-btn">Connect Live Chat</button>
            </div>` : ''}
            <div class="chat-messages-scroll" id="chat-messages-scroll">
                ${messages.length === 0 ? `<div class="chat-empty-note">Say hello in ${escapeHtml(currentChannel.label)}! Real messages sync live across all connected players.</div>` : ''}
                ${messages.map(m => {
                    const isMine = m.sender === myName || m.sender === 'You';
                    const senderObj = membersList.find(o => o.name === m.sender);
                    const badgeColor = isMine ? 'var(--accent-green)' : (senderObj ? senderObj.color : '#2563eb');
                    const petTag = m.petName ? ` (${escapeHtml(m.petName)})` : '';
                    return `
                        <div class="chat-msg-row ${isMine ? 'mine' : 'theirs'}">
                            ${!isMine ? `<div class="chat-msg-avatar" style="background:${badgeColor};">${escapeHtml(m.sender.charAt(0).toUpperCase())}</div>` : ''}
                            <div class="chat-msg-bubble ${isMine ? 'mine' : 'theirs'}">
                                <div class="chat-msg-meta">
                                    <strong>${isMine ? escapeHtml(myName) : escapeHtml(m.sender)}${petTag}${m.isBot ? ' <span class="chat-bot-tag">BOT</span>' : ''}</strong>
                                    <span>${escapeHtml(m.time)}</span>
                                </div>
                                <div class="chat-msg-text">${formatRichText(m.text)}</div>
                            </div>
                        </div>
                    `;
                }).join('')}
                ${typingLabel ? `<div class="chat-typing-indicator"><i class="fa-solid fa-ellipsis"></i> ${escapeHtml(typingLabel)}</div>` : ''}
            </div>
            <div class="chat-quick-bar">
                ${['👋 Hey!', '🔥 Nice code!', '🎮 Host a game?', '💡 Stuck on bug', '⚔️ Arena duel?'].map(chip => `
                    <button class="chat-quick-chip" data-quick="${chip}">${chip}</button>
                `).join('')}
            </div>
            <div class="chat-composer-row">
                <input type="text" id="clan-chat-input" class="chat-composer-input" value="${escapeHtml(draftChatText)}" placeholder="Message ${escapeHtml(currentChannel.label)}... (type @bot to ask practice bot)" />
                <button class="btn-primary" id="clan-chat-send" style="padding:9px 18px;">
                    <i class="fa-solid fa-paper-plane"></i> Send
                </button>
            </div>
        `;
        chatShell.appendChild(chatMain);
        subContainer.appendChild(chatShell);

        const scrollBox = chatMain.querySelector('#chat-messages-scroll');
        if (scrollBox) scrollBox.scrollTop = scrollBox.scrollHeight;

        const bannerBtn = chatMain.querySelector('#banner-connect-live-btn');
        if (bannerBtn) {
            bannerBtn.addEventListener('click', () => {
                showLiveChatSetupModal = true;
                render();
            });
        }
        chatMain.querySelector('#toggle-bot-reply-btn').addEventListener('click', () => {
            practiceBotEnabled = !practiceBotEnabled;
            user.clanPracticeBotEnabled = practiceBotEnabled;
            stateManager.saveState();
            render();
        });
        chatMain.querySelector('#manual-sync-chat-btn').addEventListener('click', async () => {
            await performLiveSync(false);
            stateManager.showToast('Synced latest real-user messages! 🔄', 'info');
        });

        const chatInput = chatMain.querySelector('#clan-chat-input');
        chatInput.addEventListener('input', (e) => { draftChatText = e.target.value; });
        chatMain.querySelector('#clan-chat-send').addEventListener('click', () => sendChatMessage(chatInput.value, activeClan, channels));
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') sendChatMessage(chatInput.value, activeClan, channels);
        });
        chatMain.querySelectorAll('[data-quick]').forEach(btn => {
            btn.addEventListener('click', () => sendChatMessage(btn.getAttribute('data-quick'), activeClan, channels));
        });
    }

    // TAB 3: HOST & PLAY CLAN GAMES
    function renderGamesView(subContainer, activeClan) {
        const gamesWrap = document.createElement('div');
        gamesWrap.className = 'clan-games-wrap';

        const topBanner = document.createElement('div');
        topBanner.className = 'clan-games-banner glass-panel';
        topBanner.innerHTML = `
            <div>
                <h3 style="margin:0 0 4px;"><i class="fa-solid fa-trophy" style="color:#f59e0b;"></i> ${escapeHtml(activeClan.name)} — Clan Games Lobby</h3>
                <p style="margin:0; font-size:0.86rem; color:var(--text-secondary);">Host a custom Speed Coding Quiz, Bug Hunter Blitz, or Code Sprint Duel for everyone in your clan!</p>
            </div>
            <button class="btn-primary" id="open-host-game-btn">
                <i class="fa-solid fa-plus"></i> Host Clan Game
            </button>
        `;
        topBanner.querySelector('#open-host-game-btn').addEventListener('click', () => {
            showHostGameModal = true;
            render();
        });
        gamesWrap.appendChild(topBanner);

        const clanGames = hub.games.filter(g => g.clanId === activeClan.id);
        const grid = document.createElement('div');
        grid.className = 'clan-games-grid';

        if (clanGames.length === 0) {
            grid.innerHTML = `<div class="clan-games-empty glass-panel">No games hosted in ${escapeHtml(activeClan.name)} yet — click <strong>Host Clan Game</strong> above to launch the first event!</div>`;
        } else {
            clanGames.forEach(g => {
                const modeTitle = g.gameType === 'sprint' ? 'Code Sprint WPM' : (g.gameType === 'bugs' ? 'Bug Hunter Blitz' : 'Speed Coding Quiz');
                const modeIcon = g.gameType === 'sprint' ? '⌨️' : (g.gameType === 'bugs' ? '🐛' : '⚡');
                const canEnd = g.status === 'live' && (g.host === myName || activeClan.founder === myName);

                const card = document.createElement('div');
                card.className = 'clan-game-card glass-panel';
                card.innerHTML = `
                    <div class="clan-game-head">
                        <span class="game-mode-tag">${modeIcon} ${modeTitle}</span>
                        <span class="game-status-pill ${g.status}">${g.status === 'live' ? '● LIVE' : '🏁 ENDED'}</span>
                    </div>
                    <h4>${escapeHtml(g.title)}</h4>
                    <div class="game-host-line">Hosted by <strong>${escapeHtml(g.host)}</strong> • Topic: ${escapeHtml(g.topic.toUpperCase())} • ${g.durationSec}s</div>
                    <div class="game-leaderboard-box">
                        <div class="glb-title">Live Leaderboard (${g.leaderboard.length} Played)</div>
                        ${g.leaderboard.length === 0
                            ? `<div class="glb-empty">No scores yet — be the first challenger!</div>`
                            : g.leaderboard.slice(0, 4).map((row, idx) => `
                                <div class="glb-row">
                                    <span>#${idx + 1} <strong>${escapeHtml(row.player)}</strong> <small>(${escapeHtml(row.petName)})</small></span>
                                    <strong>${row.score} pts • ${row.accuracy}%</strong>
                                </div>
                            `).join('')}
                    </div>
                    <div class="clan-game-actions">
                        ${g.status === 'live' ? `<button class="btn-primary play-hosted-btn" data-play-game="${escapeHtml(g.id)}"><i class="fa-solid fa-play"></i> Play Game</button>` : ''}
                        ${canEnd ? `<button class="btn-secondary end-hosted-btn" data-end-game="${escapeHtml(g.id)}"><i class="fa-solid fa-flag-checkered"></i> End & Crown Winner</button>` : ''}
                    </div>
                `;
                grid.appendChild(card);
            });
        }

        gamesWrap.appendChild(grid);
        subContainer.appendChild(gamesWrap);

        grid.querySelectorAll('[data-play-game]').forEach(btn => {
            btn.addEventListener('click', () => {
                activeGamePlayId = btn.getAttribute('data-play-game');
                render();
            });
        });
        grid.querySelectorAll('[data-end-game]').forEach(btn => {
            btn.addEventListener('click', () => {
                ClanNetwork.endHostedGame(hub, btn.getAttribute('data-end-game'), myName);
                stateManager.showToast('Clan Game ended & winner announced! 🏆', 'success');
                render();
            });
        });
    }

    // TAB 4: REAL PLAYERS & PUBLIC CLANS DIRECTORY
    function renderDirectoryView(subContainer, membersList) {
        const dirWrap = document.createElement('div');
        dirWrap.className = 'clan-directory-wrap';

        const playersTitle = document.createElement('h3');
        playersTitle.className = 'section-header-title';
        playersTitle.innerHTML = `<i class="fa-solid fa-user-group" style="color:var(--accent-blue);"></i> Real Players & Clanmates (${membersList.length})`;
        dirWrap.appendChild(playersTitle);

        const grid = document.createElement('div');
        grid.className = 'owners-hub-grid';

        membersList.forEach(member => {
            const card = document.createElement('div');
            card.className = 'owner-profile-card glass-panel';
            card.innerHTML = `
                <div class="owner-pet-avatar">
                    ${getPetSVG(member.type, member.stage, EMOTION_STATES.HAPPY, 'idle')}
                </div>
                <div class="owner-info-details">
                    <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                        <h4>${escapeHtml(member.name)}</h4>
                        <span class="owner-status-pill ${member.isReal ? 'is-real' : ''}">${member.isBot ? '🤖 Practice Bot' : (member.isOnlineNow ? '🟢 Online Now' : '★ Real User')}</span>
                    </div>
                    <p>Companion: <strong>${escapeHtml(member.petName)}</strong> (Lv. ${member.level})</p>
                    <div class="owner-stats-line">
                        <span>Accuracy: ${member.accuracy}%</span>
                        <span>•</span>
                        <span>${member.points} pts</span>
                    </div>
                </div>
                ${!member.isSelf ? `
                <div class="owner-card-actions">
                    <button class="btn-secondary owner-msg-btn" data-msg-owner="${escapeHtml(member.name)}">
                        <i class="fa-solid fa-comment-dots"></i> Chat
                    </button>
                    <button class="btn-primary owner-clash-btn" data-clash-owner="${escapeHtml(member.name)}">
                        <i class="fa-solid fa-bolt"></i> Clash
                    </button>
                </div>` : `<div class="owner-self-tag">Your Live Profile</div>`}
            `;
            const msgBtn = card.querySelector('[data-msg-owner]');
            if (msgBtn) {
                msgBtn.addEventListener('click', () => {
                    activeSubTab = 'chat';
                    activeChannelId = ClanNetwork.getDmKey(myName, member.name);
                    render();
                });
            }
            const clashBtn = card.querySelector('[data-clash-owner]');
            if (clashBtn) {
                clashBtn.addEventListener('click', () => {
                    stateManager.showToast(`Entering Arena to duel ${member.name}! ⚡`, 'success');
                    stateManager.navigate('arena');
                });
            }
            grid.appendChild(card);
        });
        dirWrap.appendChild(grid);

        const clansBar = document.createElement('div');
        clansBar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:1.2rem;';
        clansBar.innerHTML = `
            <h3 class="section-header-title" style="margin:0;"><i class="fa-solid fa-shield-halved" style="color:var(--accent-purple);"></i> All Clans (${hub.clans.length})</h3>
            <button type="button" class="btn-primary" id="dir-create-clan-btn" style="padding:7px 14px; font-size:0.82rem;">
                <i class="fa-solid fa-plus"></i> Create Your Own Clan
            </button>
        `;
        clansBar.querySelector('#dir-create-clan-btn').addEventListener('click', () => {
            showCreateClanModal = true;
            render();
        });
        dirWrap.appendChild(clansBar);

        const clansGrid = document.createElement('div');
        clansGrid.className = 'public-clans-grid';
        hub.clans.forEach(c => {
            const joined = c.members.includes(myName);
            const isPrivate = c.privacy === 'invite' && !joined;
            const card = document.createElement('div');
            card.className = 'public-clan-card glass-panel';
            card.innerHTML = `
                <div class="public-clan-top">
                    <span class="public-clan-emblem">${escapeHtml(c.emblem)}</span>
                    <div>
                        <h4>${escapeHtml(c.name)}</h4>
                        <small>Leader: ${escapeHtml(c.founder)} • ${escapeHtml(c.focusTopic || 'All Languages')} • ${c.privacy === 'invite' ? '🔒 Invite-Only' : `Code: <code>${escapeHtml(c.inviteCode)}</code>`}</small>
                    </div>
                </div>
                <p>${escapeHtml(c.motto)}</p>
                <div class="public-clan-foot">
                    <span>${c.members.length} members • ${c.clanXp} XP</span>
                    <button class="${joined ? 'btn-secondary' : 'btn-primary'}" data-join-clan="${escapeHtml(c.id)}" style="padding:6px 12px; font-size:0.78rem;">
                        ${joined ? (c.id === activeClanId ? 'Active ✓' : 'Switch') : (isPrivate ? 'Enter Code' : 'Join Clan')}
                    </button>
                </div>
            `;
            card.querySelector('[data-join-clan]').addEventListener('click', () => {
                if (isPrivate) {
                    showJoinCodeModal = true;
                    render();
                    return;
                }
                ClanNetwork.ensureClanMembership(hub, c.id, myName);
                activeClanId = c.id;
                user.activeClanId = c.id;
                activeChannelId = `${c.id}:general`;
                stateManager.saveState();
                stateManager.showToast(`Switched to ${c.name}! 🛡️`, 'success');
                render();
            });
            clansGrid.appendChild(card);
        });
        dirWrap.appendChild(clansGrid);

        subContainer.appendChild(dirWrap);
    }

    // MODAL 1: CREATE YOUR OWN CLAN STUDIO
    function renderCreateClanModal(parentEl) {
        const modal = document.createElement('div');
        modal.className = 'custom-wizard-overlay';
        modal.id = 'create-clan-modal';
        modal.innerHTML = `
            <div class="custom-wizard-card glass-panel">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <h3 style="margin:0;">🏰 Create Your Own Clan</h3>
                    <button class="btn-secondary" id="close-create-clan-btn" style="padding:4px 10px;">✕</button>
                </div>
                <p style="font-size:0.84rem; color:var(--text-secondary); margin:0 0 12px;">Found a real coding clan with its own live chat rooms, invite link, focus track, and Clan Games!</p>
                <div class="wizard-form-grid">
                    <label>Your Trainer Name
                        <input type="text" id="new-clan-creator" placeholder="Your nickname" maxlength="24" value="${escapeHtml(myName === 'You' ? '' : myName)}" />
                    </label>
                    <label>Clan Name
                        <input type="text" id="new-clan-name" placeholder="e.g. Python Ninjas" maxlength="32" value="" />
                    </label>
                    <label>Clan Emblem
                        <select id="new-clan-emblem">
                            <option value="🔥">🔥 Phoenix Flame</option>
                            <option value="🐉">🐉 Dragon Guild</option>
                            <option value="⚡">⚡ Volt Coders</option>
                            <option value="🛡️">🛡️ Byte Guardians</option>
                            <option value="🚀">🚀 Ship Squad</option>
                            <option value="🦊">🦊 Kitsune Lab</option>
                            <option value="💻">💻 Fullstack Force</option>
                        </select>
                    </label>
                    <label>Focus Track
                        <select id="new-clan-focus">
                            <option value="All Languages">All Languages</option>
                            <option value="Python">Python & AI</option>
                            <option value="JavaScript">JavaScript & Web</option>
                            <option value="DSA & Algorithms">DSA & Algorithms</option>
                            <option value="C++ & Systems">C++ & Systems</option>
                        </select>
                    </label>
                    <label>Clan Privacy
                        <select id="new-clan-privacy">
                            <option value="public">🌐 Public (Visible & Open)</option>
                            <option value="invite">🔒 Private (Invite Code Only)</option>
                        </select>
                    </label>
                    <label>First Clan Quest Goal
                        <input type="text" id="new-clan-quest" value="Build 1000 Code Loops" maxlength="40" />
                    </label>
                </div>
                <label style="display:flex; flex-direction:column; gap:5px; font-size:0.78rem; font-weight:700; color:var(--text-secondary); margin-top:10px;">
                    Clan Motto
                    <input type="text" id="new-clan-motto" placeholder="e.g. Ship clean code & win Clan Games!" value="Ship clean code & win Clan Games!" style="padding:8px 10px; border-radius:10px; border:1px solid var(--border-color);" />
                </label>
                <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
                    <button class="btn-secondary" id="cancel-create-clan-btn">Cancel</button>
                    <button class="btn-primary" id="submit-create-clan-btn"><i class="fa-solid fa-crown"></i> Create Clan (+20 XP)</button>
                </div>
            </div>
        `;
        const close = () => { showCreateClanModal = false; render(); };
        modal.querySelector('#close-create-clan-btn').addEventListener('click', close);
        modal.querySelector('#cancel-create-clan-btn').addEventListener('click', close);
        modal.querySelector('#submit-create-clan-btn').addEventListener('click', () => {
            try {
                const chosenCreator = modal.querySelector('#new-clan-creator').value.trim();
                if (chosenCreator && (user.username === 'LocalUser' || !user.username)) {
                    user.name = chosenCreator;
                    myName = chosenCreator;
                }
                const created = ClanNetwork.createClan(hub, {
                    name: modal.querySelector('#new-clan-name').value,
                    emblem: modal.querySelector('#new-clan-emblem').value,
                    motto: modal.querySelector('#new-clan-motto').value,
                    focusTopic: modal.querySelector('#new-clan-focus').value,
                    privacy: modal.querySelector('#new-clan-privacy').value,
                    questTitle: modal.querySelector('#new-clan-quest').value,
                    creatorName: chosenCreator || myName
                });
                activeClanId = created.id;
                user.activeClanId = created.id;
                activeChannelId = `${created.id}:general`;
                activeSubTab = 'chat';
                showCreateClanModal = false;
                stateManager.addXP(20);
                stateManager.saveState();
                stateManager.showToast(`Founded "${created.name}" (${created.inviteCode})! +20 XP 🏰`, 'success');
                render();
            } catch (err) {
                stateManager.showToast(err.message, 'warning');
            }
        });
        parentEl.appendChild(modal);
    }

    // MODAL 1B: LEADER MANAGE CLAN SETTINGS
    function renderManageClanModal(parentEl, activeClan) {
        const modal = document.createElement('div');
        modal.className = 'custom-wizard-overlay';
        modal.id = 'manage-clan-modal';
        modal.innerHTML = `
            <div class="custom-wizard-card glass-panel" style="max-width:460px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <h3 style="margin:0;">👑 Manage ${escapeHtml(activeClan.name)}</h3>
                    <button class="btn-secondary" id="close-manage-clan-btn" style="padding:4px 10px;">✕</button>
                </div>
                <div class="wizard-form-grid">
                    <label>Focus Track
                        <select id="edit-clan-focus">
                            ${['All Languages', 'Python', 'JavaScript', 'DSA & Algorithms', 'C++ & Systems'].map(f =>
                                `<option value="${f}" ${activeClan.focusTopic === f ? 'selected' : ''}>${f}</option>`
                            ).join('')}
                        </select>
                    </label>
                    <label>Privacy
                        <select id="edit-clan-privacy">
                            <option value="public" ${activeClan.privacy !== 'invite' ? 'selected' : ''}>🌐 Public</option>
                            <option value="invite" ${activeClan.privacy === 'invite' ? 'selected' : ''}>🔒 Invite-Only</option>
                        </select>
                    </label>
                </div>
                <label style="display:flex; flex-direction:column; gap:5px; font-size:0.78rem; font-weight:700; color:var(--text-secondary); margin-top:10px;">
                    Clan Quest Goal
                    <input type="text" id="edit-clan-quest" value="${escapeHtml(activeClan.questTitle || 'Optimize Loops')}" style="padding:8px 10px; border-radius:10px; border:1px solid var(--border-color);" />
                </label>
                <label style="display:flex; flex-direction:column; gap:5px; font-size:0.78rem; font-weight:700; color:var(--text-secondary); margin-top:10px;">
                    Clan Motto
                    <input type="text" id="edit-clan-motto" value="${escapeHtml(activeClan.motto)}" style="padding:8px 10px; border-radius:10px; border:1px solid var(--border-color);" />
                </label>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:16px; flex-wrap:wrap;">
                    <button class="btn-secondary" id="regen-code-btn"><i class="fa-solid fa-rotate"></i> New Invite Code</button>
                    <div style="display:flex; gap:8px;">
                        <button class="btn-secondary" id="cancel-manage-clan-btn">Cancel</button>
                        <button class="btn-primary" id="save-manage-clan-btn">Save Changes</button>
                    </div>
                </div>
            </div>
        `;
        const close = () => { showManageClanModal = false; render(); };
        modal.querySelector('#close-manage-clan-btn').addEventListener('click', close);
        modal.querySelector('#cancel-manage-clan-btn').addEventListener('click', close);
        modal.querySelector('#regen-code-btn').addEventListener('click', () => {
            const newCode = ClanNetwork.regenerateInviteCode(hub, activeClan.id, myName);
            if (newCode) stateManager.showToast(`New invite code generated: ${newCode}`, 'success');
            render();
        });
        modal.querySelector('#save-manage-clan-btn').addEventListener('click', () => {
            try {
                ClanNetwork.updateClanSettings(hub, activeClan.id, myName, {
                    focusTopic: modal.querySelector('#edit-clan-focus').value,
                    privacy: modal.querySelector('#edit-clan-privacy').value,
                    questTitle: modal.querySelector('#edit-clan-quest').value,
                    motto: modal.querySelector('#edit-clan-motto').value
                });
                showManageClanModal = false;
                stateManager.showToast('Clan settings updated! 👑', 'success');
                render();
            } catch (err) {
                stateManager.showToast(err.message, 'warning');
            }
        });
        parentEl.appendChild(modal);
    }

    // MODAL 2: JOIN CLAN BY INVITE CODE
    function renderJoinCodeModal(parentEl) {
        const modal = document.createElement('div');
        modal.className = 'custom-wizard-overlay';
        modal.id = 'join-code-modal';
        modal.innerHTML = `
            <div class="custom-wizard-card glass-panel" style="max-width:400px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <h3 style="margin:0;">🔑 Join Clan by Code</h3>
                    <button class="btn-secondary" id="close-join-code-btn" style="padding:4px 10px;">✕</button>
                </div>
                <p style="font-size:0.84rem; color:var(--text-secondary); margin:0 0 12px;">Enter a friend's invite code (e.g. <code>BB-MAIN</code>):</p>
                <input type="text" id="join-code-input" placeholder="e.g. BB-X49Q" style="width:100%; box-sizing:border-box; padding:10px 12px; border-radius:10px; border:1px solid var(--border-color); font-weight:700; text-transform:uppercase;" />
                <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:16px;">
                    <button class="btn-secondary" id="cancel-join-code-btn">Cancel</button>
                    <button class="btn-primary" id="submit-join-code-btn">Join Clan</button>
                </div>
            </div>
        `;
        const close = () => { showJoinCodeModal = false; render(); };
        modal.querySelector('#close-join-code-btn').addEventListener('click', close);
        modal.querySelector('#cancel-join-code-btn').addEventListener('click', close);
        modal.querySelector('#submit-join-code-btn').addEventListener('click', () => {
            try {
                const clan = ClanNetwork.joinClanByCode(hub, modal.querySelector('#join-code-input').value, myName);
                activeClanId = clan.id;
                user.activeClanId = clan.id;
                activeChannelId = `${clan.id}:general`;
                showJoinCodeModal = false;
                stateManager.saveState();
                stateManager.showToast(`Joined ${clan.name}! 🎉`, 'success');
                render();
            } catch (err) {
                stateManager.showToast(err.message, 'warning');
            }
        });
        parentEl.appendChild(modal);
    }

    // MODAL 2B: LIVE REAL-USER CHAT CONNECTION SETUP
    function renderLiveChatSetupModal(parentEl) {
        const cfg = CloudAdapter.getConfig() || { url: '', anonKey: '' };
        const modal = document.createElement('div');
        modal.className = 'custom-wizard-overlay';
        modal.id = 'live-chat-setup-modal';
        modal.innerHTML = `
            <div class="custom-wizard-card glass-panel" style="max-width:520px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <h3 style="margin:0;">🌐 Real-User Live Chat Setup</h3>
                    <button class="btn-secondary" id="close-live-setup-btn" style="padding:4px 10px;">✕</button>
                </div>
                <p style="font-size:0.84rem; color:var(--text-secondary); margin:0 0 10px;">
                    Current Transport: <strong>${CloudAdapter.isEnabled() ? 'Global Cloud (Supabase)' : (transportMode === 'server' ? 'Multi-Device Relay Server (Active!)' : 'Local Browser Tabs Only')}</strong>
                </p>
                <div style="background:#f8fafc; border:1px solid var(--border-color); border-radius:10px; padding:10px 12px; font-size:0.8rem; margin-bottom:12px; line-height:1.5;">
                    <strong>Option 1 — Instant Multi-Device Chat (Phones + Browsers on same WiFi):</strong><br>
                    Start ByteBuddy with <code>LaunchByteBuddy.bat</code> (runs <code>python tools/server.py</code>) and open the printed <strong>Phone/LAN URL</strong> on any device—no cloud signup needed!
                </div>
                <div style="font-size:0.8rem; font-weight:700; color:var(--text-main); margin-bottom:6px;">
                    Option 2 — Worldwide Internet Chat (Connect Supabase):
                </div>
                <div class="wizard-form-grid">
                    <label>Supabase Project URL
                        <input type="text" id="live-sb-url" placeholder="https://xyz.supabase.co" value="${escapeHtml(cfg.url)}" />
                    </label>
                    <label>Supabase Anon Public Key
                        <input type="password" id="live-sb-key" placeholder="eyJ..." value="${escapeHtml(cfg.anonKey)}" />
                    </label>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:16px; flex-wrap:wrap;">
                    <button class="btn-secondary" id="clear-live-cloud-btn">Use Local/Server Mode</button>
                    <div style="display:flex; gap:8px;">
                        <button class="btn-secondary" id="cancel-live-setup-btn">Close</button>
                        <button class="btn-primary" id="save-live-cloud-btn"><i class="fa-solid fa-plug"></i> Connect Global Cloud</button>
                    </div>
                </div>
            </div>
        `;
        const close = () => { showLiveChatSetupModal = false; render(); };
        modal.querySelector('#close-live-setup-btn').addEventListener('click', close);
        modal.querySelector('#cancel-live-setup-btn').addEventListener('click', close);
        modal.querySelector('#clear-live-cloud-btn').addEventListener('click', async () => {
            CloudAdapter.clearConfig();
            transportMode = await CloudAdapter.detectServerTransport(true);
            showLiveChatSetupModal = false;
            stateManager.showToast('Switched to Local/Multi-Device Server mode.', 'info');
            render();
        });
        modal.querySelector('#save-live-cloud-btn').addEventListener('click', async () => {
            const url = modal.querySelector('#live-sb-url').value.trim();
            const anonKey = modal.querySelector('#live-sb-key').value.trim();
            if (!url || !anonKey) {
                stateManager.showToast('Enter both your Supabase URL and Anon Key.', 'warning');
                return;
            }
            CloudAdapter.setConfig({ url, anonKey });
            showLiveChatSetupModal = false;
            await performLiveSync(false);
            stateManager.showToast('Connected Global Cloud Live Chat! 🌐', 'success');
        });
        parentEl.appendChild(modal);
    }

    // MODAL 3: HOST YOUR OWN CLAN GAME
    function renderHostGameModal(parentEl, activeClan) {
        const modal = document.createElement('div');
        modal.className = 'custom-wizard-overlay';
        modal.id = 'host-game-modal';
        modal.innerHTML = `
            <div class="custom-wizard-card glass-panel">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <h3 style="margin:0;">🎮 Host a Game in ${escapeHtml(activeClan.name)}</h3>
                    <button class="btn-secondary" id="close-host-game-btn" style="padding:4px 10px;">✕</button>
                </div>
                <div class="wizard-form-grid">
                    <label>Game Title
                        <input type="text" id="host-game-title" placeholder="e.g. Friday JS Sprint" value="Clan Coding Showdown" />
                    </label>
                    <label>Game Mode
                        <select id="host-game-type">
                            <option value="quiz">⚡ Speed Coding Quiz</option>
                            <option value="bugs">🐛 Bug Hunter Blitz</option>
                            <option value="sprint">⌨️ Code Sprint WPM Duel</option>
                        </select>
                    </label>
                    <label>Question Topic
                        <select id="host-game-topic">
                            <option value="python">Python</option>
                            <option value="javascript">JavaScript</option>
                            <option value="bugs">Debugging</option>
                        </select>
                    </label>
                    <label>Round Timer (sec)
                        <select id="host-game-duration">
                            <option value="30">30 seconds</option>
                            <option value="45" selected>45 seconds</option>
                            <option value="60">60 seconds</option>
                        </select>
                    </label>
                </div>
                <div class="host-custom-q-box">
                    <strong style="font-size:0.78rem; color:var(--text-dark);">Optional: Add Your Own Custom Challenge Question</strong>
                    <input type="text" id="host-custom-q" placeholder="Optional custom question prompt (or leave blank for curated pack)" />
                    <div class="host-custom-opts">
                        <input type="text" id="host-custom-a" placeholder="Choice A (Correct answer)" />
                        <input type="text" id="host-custom-b" placeholder="Choice B (Decoy option)" />
                    </div>
                </div>
                <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:14px;">
                    <button class="btn-secondary" id="cancel-host-game-btn">Cancel</button>
                    <button class="btn-primary" id="submit-host-game-btn"><i class="fa-solid fa-rocket"></i> Launch Clan Game</button>
                </div>
            </div>
        `;
        const close = () => { showHostGameModal = false; render(); };
        modal.querySelector('#close-host-game-btn').addEventListener('click', close);
        modal.querySelector('#cancel-host-game-btn').addEventListener('click', close);
        modal.querySelector('#submit-host-game-btn').addEventListener('click', () => {
            const cq = modal.querySelector('#host-custom-q').value.trim();
            const ca = modal.querySelector('#host-custom-a').value.trim();
            const cb = modal.querySelector('#host-custom-b').value.trim();
            const customQuestions = cq && ca && cb ? [{ q: cq, opts: [ca, cb], ans: 0 }] : [];

            const hosted = ClanNetwork.hostClanGame(hub, {
                clanId: activeClan.id,
                hostName: myName,
                title: modal.querySelector('#host-game-title').value,
                gameType: modal.querySelector('#host-game-type').value,
                topic: modal.querySelector('#host-game-topic').value,
                durationSec: modal.querySelector('#host-game-duration').value,
                customQuestions
            });
            showHostGameModal = false;
            activeSubTab = 'games';
            stateManager.addXP(15);
            stateManager.saveState();
            stateManager.showToast(`Hosted "${hosted.title}"! Players can join now! 🎮`, 'success');
            render();
        });
        parentEl.appendChild(modal);
    }

    // MODAL 4: PLAY HOSTED CLAN GAME (QUIZ / BUG BLITZ / WPM CODE SPRINT)
    function renderPlayGameModal(parentEl) {
        const game = hub.games.find(g => g.id === activeGamePlayId);
        if (!game) { activeGamePlayId = null; return; }

        const modal = document.createElement('div');
        modal.className = 'custom-wizard-overlay';
        modal.id = 'clan-game-player-modal';

        const startMs = Date.now();
        let timerId = null;
        let timeLeft = game.durationSec || 45;

        const finishGame = (finalScore, accuracy) => {
            if (timerId) { clearInterval(timerId); timerId = null; }
            const elapsedSec = Math.max(1, Math.round((Date.now() - startMs) / 1000));
            ClanNetwork.submitGameScore(hub, game.id, {
                player: myName,
                petName: pet.name,
                petType: pet.type,
                petStage: pet.stage,
                score: finalScore,
                accuracy,
                elapsedSec,
                isReal: true
            });
            stateManager.addXP(20);
            user.points = (user.points || 0) + 15;
            EmotionEngine.addBond(stateManager, 10);
            stateManager.saveState();
            activeGamePlayId = null;
            stateManager.showToast(`Scored ${finalScore} pts in ${game.title}! Leaderboard updated! 🏆`, 'success');
            render();
        };

        const closeAborted = () => {
            if (timerId) { clearInterval(timerId); timerId = null; }
            activeGamePlayId = null;
            render();
        };

        if (game.gameType === 'sprint') {
            const promptText = CODE_SPRINT_PROMPTS[Math.floor(Math.random() * CODE_SPRINT_PROMPTS.length)];
            modal.innerHTML = `
                <div class="custom-wizard-card glass-panel">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                        <h3 style="margin:0;">⌨️ ${escapeHtml(game.title)}</h3>
                        <span id="game-timer-lbl" class="game-status-pill live">${timeLeft}s</span>
                    </div>
                    <p style="font-size:0.84rem; color:var(--text-secondary); margin:0 0 8px;">Type the code line below as accurately & fast as you can:</p>
                    <pre class="blueprint-ref-code" id="sprint-target"><code>${escapeHtml(promptText)}</code></pre>
                    <input type="text" id="sprint-type-input" placeholder="Start typing code exactly..." style="width:100%; box-sizing:border-box; padding:10px; border-radius:10px; border:2px solid var(--border-color); font-family:monospace;" />
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px;">
                        <span id="sprint-acc-lbl" style="font-weight:700; font-size:0.84rem;">Accuracy: 100%</span>
                        <div style="display:flex; gap:8px;">
                            <button class="btn-secondary" id="quit-clan-game-btn">Quit</button>
                            <button class="btn-primary" id="finish-sprint-btn">Submit Sprint</button>
                        </div>
                    </div>
                </div>
            `;
            const inp = modal.querySelector('#sprint-type-input');
            const submitSprint = () => {
                const typed = inp.value;
                let matches = 0;
                for (let i = 0; i < Math.min(typed.length, promptText.length); i++) {
                    if (typed[i] === promptText[i]) matches++;
                }
                const acc = Math.round((matches / promptText.length) * 100);
                const speedBonus = Math.max(0, timeLeft * 6);
                const score = acc * 4 + speedBonus;
                finishGame(score, acc);
            };
            inp.addEventListener('input', () => {
                if (inp.value === promptText) submitSprint();
            });
            modal.querySelector('#finish-sprint-btn').addEventListener('click', submitSprint);
            modal.querySelector('#quit-clan-game-btn').addEventListener('click', closeAborted);
        } else {
            const basePool = game.gameType === 'bugs'
                ? CLAN_GAME_QUESTIONS.bugs
                : (CLAN_GAME_QUESTIONS[game.topic] || CLAN_GAME_QUESTIONS.python);
            const questions = [...(game.customQuestions || []), ...basePool].slice(0, 5);
            let qIdx = 0;
            let hits = 0;

            const renderQ = () => {
                if (qIdx >= questions.length) {
                    const acc = Math.round((hits / questions.length) * 100);
                    const score = hits * 100 + timeLeft * 4;
                    finishGame(score, acc);
                    return;
                }
                const item = questions[qIdx];
                modal.innerHTML = `
                    <div class="custom-wizard-card glass-panel">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                            <h3 style="margin:0;">${game.gameType === 'bugs' ? '🐛' : '⚡'} ${escapeHtml(game.title)}</h3>
                            <span id="game-timer-lbl" class="game-status-pill live">${timeLeft}s</span>
                        </div>
                        <div style="font-size:0.78rem; font-weight:800; color:var(--accent-blue); margin-bottom:6px;">
                            Question ${qIdx + 1} / ${questions.length} • Score: ${hits * 100}
                        </div>
                        <h4 style="margin:0 0 12px; color:var(--text-dark);">${escapeHtml(item.q)}</h4>
                        <div class="clan-quiz-opts">
                            ${item.opts.map((opt, idx) => `
                                <button type="button" class="quiz-option-card clan-q-opt" data-q-opt="${idx}">${escapeHtml(opt)}</button>
                            `).join('')}
                        </div>
                        <div style="display:flex; justify-content:flex-end; margin-top:12px;">
                            <button class="btn-secondary" id="quit-clan-game-btn">Leave Game</button>
                        </div>
                    </div>
                `;
                modal.querySelectorAll('[data-q-opt]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const chosen = parseInt(btn.getAttribute('data-q-opt'), 10);
                        if (chosen === item.ans) hits++;
                        qIdx++;
                        renderQ();
                    });
                });
                modal.querySelector('#quit-clan-game-btn').addEventListener('click', closeAborted);
            };
            renderQ();
        }

        timerId = setInterval(() => {
            timeLeft--;
            const lbl = modal.querySelector('#game-timer-lbl');
            if (lbl) lbl.textContent = `${Math.max(0, timeLeft)}s`;
            if (timeLeft <= 0) {
                finishGame(100, 60);
            }
        }, 1000);

        parentEl.appendChild(modal);
    }

    render();
}
