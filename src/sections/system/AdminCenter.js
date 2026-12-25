/* ==========================================================================
   ByteBuddy - System Administration & Control Center Component
   ========================================================================== */

import { ApiService } from '../../core/api.js';

export function renderAdminCenter(container, stateManager) {
    let db = ApiService.getDb();
    let editingUser = null; // username of user currently being edited

    function render() {
        container.innerHTML = '';
        db = ApiService.getDb(); // reload fresh database copy

        const wrapper = document.createElement('div');
        wrapper.style.display = 'flex';
        wrapper.style.flexDirection = 'column';
        wrapper.style.gap = '1.5rem';

        // Admin Header
        const header = document.createElement('div');
        header.className = 'glass-panel';
        header.style.padding = '1.5rem';
        header.style.display = 'flex';
        header.style.justifyContent = 'space-between';
        header.style.alignItems = 'center';
        
        header.innerHTML = `
            <div>
                <h2 style="font-family:var(--font-header); font-size:1.5rem; color:var(--accent-pink);"><i class="fa-solid fa-gears animate-spin" style="animation-duration:8s;"></i> System Control Panel</h2>
                <p style="color:var(--text-muted); font-size:0.8rem; margin-top:4px;">Manage accounts, edit trainer levels, alter pet statistics, and handle core storage overrides.</p>
            </div>
            <button class="btn-primary" id="db-reset-btn" style="background:linear-gradient(135deg, var(--color-danger), #ff5555); box-shadow:0 0 10px rgba(255,51,51,0.25);">
                <i class="fa-solid fa-trash-can"></i> WIPE CLOUD DB
            </button>
        `;
        wrapper.appendChild(header);

        // Account Roster list
        const rosterBox = document.createElement('div');
        rosterBox.className = 'glass-panel';
        rosterBox.style.padding = '1.5rem';
        rosterBox.innerHTML = `<h3 class="section-header-title" style="margin-bottom:1.2rem;"><i class="fa-solid fa-address-card"></i> Registered Trainer Profiles</h3>`;

        if (db.length === 0) {
            rosterBox.innerHTML += `<p style="color:var(--text-muted); font-size:0.85rem; text-align:center; padding:20px;">No registered user accounts found in the cloud database.</p>`;
        } else {
            const list = document.createElement('div');
            list.style.display = 'flex';
            list.style.flexDirection = 'column';
            list.style.gap = '16px';

            db.forEach(u => {
                const uCard = document.createElement('div');
                uCard.style.background = 'rgba(255,255,255,0.02)';
                uCard.style.border = '1px solid var(--border-color)';
                uCard.style.borderRadius = 'var(--radius-md)';
                uCard.style.padding = '16px';

                const isCurrentlyActive = stateManager.currentUser && stateManager.currentUser.toLowerCase() === u.username.toLowerCase();
                const safeUsername = window.escapeHtml(u.username);
                const safePetName = window.escapeHtml(u.state.pet.name || 'None');

                uCard.innerHTML = `
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; border-bottom:1px solid var(--border-color); padding-bottom:10px; margin-bottom:12px;">
                        <div>
                            <h4 style="font-size:1.05rem; font-weight:700; color:white;">
                                ${safeUsername} ${isCurrentlyActive ? '<span style="font-size:0.7rem; color:var(--accent-cyan); margin-left:8px; border:1px solid var(--accent-cyan); padding:2px 6px; border-radius:10px;">ACTIVE SESSION</span>' : ''}
                            </h4>
                            <p style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">Goal: ${u.state.user.goal || 'None'} • Tier: ${u.state.user.tier}</p>
                        </div>
                        <div style="display:flex; gap:8px;">
                            <button class="editor-btn-small" id="edit-user-${u.username}" style="background:var(--accent-purple); border:none; color:white; font-weight:600;">Edit Stats</button>
                            <button class="editor-btn-small" id="delete-user-${u.username}" style="background:rgba(255,51,51,0.08); border:1px solid rgba(255,51,51,0.2); color:var(--color-danger); font-weight:600;">Delete</button>
                        </div>
                    </div>
                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap:12px; font-size:0.8rem;">
                        <div>
                            <strong style="color:var(--text-muted);">Trainer Stats:</strong><br>
                            Level: ${u.state.user.level}<br>
                            Streak: ${u.state.user.streak} Days<br>
                            Points Balance: ${u.state.user.points} pts<br>
                            Completed Tasks: ${u.state.user.completedChallenges.length}
                        </div>
                        <div>
                            <strong style="color:var(--text-muted);">Companion Pet:</strong><br>
                            Name: ${safePetName}<br>
                            Class: ${u.state.pet.type || 'None'}<br>
                            Pet Level: ${u.state.pet.level}<br>
                            Evolution Stage: Stage ${u.state.pet.stage}
                        </div>
                        <div>
                            <strong style="color:var(--text-muted);">Pet Vitality:</strong><br>
                            Health: ${u.state.pet.health}%<br>
                            Energy: ${u.state.pet.energy}%<br>
                            Mood: ${u.state.pet.mood}%<br>
                            XP: ${u.state.pet.xp} / ${u.state.pet.xpNeeded}
                        </div>
                    </div>
                `;

                // Add stats editor subform if editing this user
                if (editingUser === u.username) {
                    const editForm = document.createElement('div');
                    editForm.style.marginTop = '15px';
                    editForm.style.borderTop = '1px dashed var(--border-color)';
                    editForm.style.paddingTop = '15px';
                    editForm.innerHTML = `
                        <h4 style="font-size:0.85rem; color:var(--accent-pink); margin-bottom:10px;"><i class="fa-solid fa-pen-to-square"></i> Modify Account Parameters: ${safeUsername}</h4>
                        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap:10px; margin-bottom:12px;">
                            <div>
                                <label style="font-size:0.7rem; color:var(--text-muted);">Trainer Level</label>
                                <input type="number" id="edit-level" class="bytegpt-input" style="width:100%; padding:6px;" value="${u.state.user.level}">
                            </div>
                            <div>
                                <label style="font-size:0.7rem; color:var(--text-muted);">Streak Days</label>
                                <input type="number" id="edit-streak" class="bytegpt-input" style="width:100%; padding:6px;" value="${u.state.user.streak}">
                            </div>
                            <div>
                                <label style="font-size:0.7rem; color:var(--text-muted);">Points Balance</label>
                                <input type="number" id="edit-points" class="bytegpt-input" style="width:100%; padding:6px;" value="${u.state.user.points}">
                            </div>
                            <div>
                                <label style="font-size:0.7rem; color:var(--text-muted);">Companion Name</label>
                                <input type="text" id="edit-petname" class="bytegpt-input" style="width:100%; padding:6px;" value="${safePetName}">
                            </div>
                            <div>
                                <label style="font-size:0.7rem; color:var(--text-muted);">Pet Level</label>
                                <input type="number" id="edit-petlevel" class="bytegpt-input" style="width:100%; padding:6px;" value="${u.state.pet.level}">
                            </div>
                            <div>
                                <label style="font-size:0.7rem; color:var(--text-muted);">Evolution Stage</label>
                                <select id="edit-petstage" class="bytegpt-input" style="width:100%; padding:6px; background:#07070e; color:white;">
                                    <option value="1" ${u.state.pet.stage === 1 ? 'selected' : ''}>Stage 1: Baby</option>
                                    <option value="2" ${u.state.pet.stage === 2 ? 'selected' : ''}>Stage 2: Teen</option>
                                    <option value="3" ${u.state.pet.stage === 3 ? 'selected' : ''}>Stage 3: Cyber God</option>
                                </select>
                            </div>
                        </div>
                        <div style="display:flex; gap:10px;">
                            <button class="editor-btn-small" id="save-edit-btn" style="background:var(--color-success); color:black; font-weight:700;">Save System Variables</button>
                            <button class="editor-btn-small" id="cancel-edit-btn">Cancel</button>
                        </div>
                    `;
                    uCard.appendChild(editForm);
                }

                list.appendChild(uCard);
            });
            rosterBox.appendChild(list);
        }
        wrapper.appendChild(rosterBox);
        container.appendChild(wrapper);

        // Bind Reset Button
        document.getElementById('db-reset-btn').addEventListener('click', () => {
            if (confirm("Are you sure you want to WIPE all user profiles and server data? This cannot be undone.")) {
                localStorage.removeItem('bytebuddy_cloud_db');
                localStorage.removeItem('bytebuddy_users');
                stateManager.logout();
            }
        });

        // Bind Card actions
        if (db.length > 0) {
            db.forEach(u => {
                document.getElementById(`edit-user-${u.username}`).addEventListener('click', () => {
                    editingUser = u.username;
                    render();
                });

                document.getElementById(`delete-user-${u.username}`).addEventListener('click', () => {
                    if (confirm(`Are you sure you want to delete profile '${u.username}' from the database?`)) {
                        deleteProfile(u.username);
                    }
                });
            });
        }

        // Bind Subform Save/Cancel
        if (editingUser) {
            document.getElementById('cancel-edit-btn').addEventListener('click', () => {
                editingUser = null;
                render();
            });

            document.getElementById('save-edit-btn').addEventListener('click', () => {
                saveProfileChanges(editingUser);
            });
        }
    }

    function saveProfileChanges(username) {
        const listDb = ApiService.getDb();
        const userProfile = listDb.find(u => u.username.toLowerCase() === username.toLowerCase());

        if (userProfile) {
            // Read updated values
            const levelVal = parseInt(document.getElementById('edit-level').value) || 1;
            const streakVal = parseInt(document.getElementById('edit-streak').value) || 0;
            const pointsVal = parseInt(document.getElementById('edit-points').value) || 0;
            const petNameVal = document.getElementById('edit-petname').value.trim() || 'Gearsy';
            const petLevelVal = parseInt(document.getElementById('edit-petlevel').value) || 1;
            const petStageVal = parseInt(document.getElementById('edit-petstage').value) || 1;

            // Update profile
            userProfile.state.user.level = levelVal;
            userProfile.state.user.streak = streakVal;
            userProfile.state.user.points = pointsVal;
            userProfile.state.pet.name = petNameVal;
            userProfile.state.pet.level = petLevelVal;
            userProfile.state.pet.stage = petStageVal;

            ApiService.saveDb(listDb);

            // If updating currently logged in user, refresh global state
            if (stateManager.currentUser && stateManager.currentUser.toLowerCase() === username.toLowerCase()) {
                stateManager.state = userProfile.state;
                stateManager.saveState();
            }

            stateManager.showToast(`Trainer profile '${username}' updated successfully!`, 'success');
            editingUser = null;
            render();
        }
    }

    function deleteProfile(username) {
        let listDb = ApiService.getDb();
        listDb = listDb.filter(u => u.username.toLowerCase() !== username.toLowerCase());
        ApiService.saveDb(listDb);

        // If active session user deleted themselves, trigger logout
        if (stateManager.currentUser && stateManager.currentUser.toLowerCase() === username.toLowerCase()) {
            stateManager.logout();
        } else {
            stateManager.showToast(`Trainer profile '${username}' deleted.`, 'info');
            render();
        }
    }

    render();
}
