/* ==========================================================================
   ByteBuddy - Achievement Badges & Trophy Showcase Engine
   ========================================================================== */

export const ACHIEVEMENT_CATALOG = [
    {
        id: 'first_step',
        title: 'First Flame',
        desc: 'Adopt your first mythological coding companion.',
        icon: 'fa-dragon',
        color: '#f97316',
        bg: '#fff7ed',
        reward: 15,
        check: (user, pet) => Boolean(pet && pet.adopted)
    },
    {
        id: 'academy_rookie',
        title: 'Academy Initiate',
        desc: 'Complete your first interactive lesson in Academy.',
        icon: 'fa-graduation-cap',
        color: '#8b5cf6',
        bg: '#faf5ff',
        reward: 15,
        check: (user) => (user.completedLessons || []).length >= 1
    },
    {
        id: 'polyglot_scholar',
        title: 'Polyglot Scholar',
        desc: 'Complete 5 or more Academy lessons.',
        icon: 'fa-book-open',
        color: '#6366f1',
        bg: '#eef2ff',
        reward: 30,
        check: (user) => (user.completedLessons || []).length >= 5
    },
    {
        id: 'flashcard_whiz',
        title: 'Flashcard Whiz',
        desc: 'Finish a Flashcard Quick Code Drill deck.',
        icon: 'fa-bolt',
        color: '#eab308',
        bg: '#fefce8',
        reward: 20,
        check: (user) => (user.flashcardDrills || 0) >= 1
    },
    {
        id: 'quest_slayer',
        title: 'Quest Explorer',
        desc: 'Clear a coding quest in the Workspace.',
        icon: 'fa-code',
        color: '#10b981',
        bg: '#ecfdf5',
        reward: 20,
        check: (user) => (user.completedChallenges || []).length >= 1
    },
    {
        id: 'bug_doctor',
        title: 'Bug Clinic Hero',
        desc: 'Cure a Bug Clinic patient or win an Arena duel.',
        icon: 'fa-shield-halved',
        color: '#0ea5e9',
        bg: '#f0f9ff',
        reward: 25,
        check: (user) => (user.arenaWins || 0) >= 1 || (user.bugsCured || 0) >= 1
    },
    {
        id: 'trusted_ally',
        title: 'Kindred Spirit',
        desc: 'Reach Friendship Bond Level 2 (Trusted Ally).',
        icon: 'fa-heart',
        color: '#f43f5e',
        bg: '#fff1f2',
        reward: 25,
        check: (user, pet) => (pet.bond || 0) >= 100
    },
    {
        id: 'arcade_champion',
        title: 'Sanctuary Gamer',
        desc: 'Play & win a Sanctuary Mini-Game with your pet.',
        icon: 'fa-puzzle-piece',
        color: '#ec4899',
        bg: '#fdf2f8',
        reward: 20,
        check: (user) => (user.miniGamesWon || 0) >= 1
    },
    {
        id: 'stage_two',
        title: 'Mythic Awakening',
        desc: 'Evolve your companion to Stage 2 (Level 3).',
        icon: 'fa-wand-sparkles',
        color: '#f59e0b',
        bg: '#fffbeb',
        reward: 35,
        check: (user, pet) => (pet.stage || 1) >= 2
    },
    {
        id: 'sovereign_ascension',
        title: 'Celestial Sovereign',
        desc: 'Ascend your companion to final Stage 3 (Level 7).',
        icon: 'fa-crown',
        color: '#d97706',
        bg: '#fef3c7',
        reward: 60,
        check: (user, pet) => (pet.stage || 1) >= 3
    },
    {
        id: 'project_architect',
        title: 'Project Architect',
        desc: 'Save or scaffold your own build inside Project Studio.',
        icon: 'fa-cubes',
        color: '#2563eb',
        bg: '#eff6ff',
        reward: 25,
        check: (user) => (user.savedProjects || []).length >= 1
    },
    {
        id: 'recall_ninja',
        title: 'Memory Master',
        desc: 'Solve 1+ Active Recall fill-in-the-blank warmups in Academy.',
        icon: 'fa-brain',
        color: '#7c3aed',
        bg: '#f5f3ff',
        reward: 20,
        check: (user) => (user.recallCleared || []).length >= 1
    },
    {
        id: 'daily_devotee',
        title: 'Daily Collector',
        desc: 'Claim a reward chest from the 7-Day Streak Vault.',
        icon: 'fa-gift',
        color: '#d97706',
        bg: '#fef3c7',
        reward: 25,
        check: (user) => Boolean(user.lastDailyClaimDate)
    },
    {
        id: 'clan_champion',
        title: 'Clan Pioneer',
        desc: 'Create or switch into a custom coding Clan with allies.',
        icon: 'fa-people-group',
        color: '#059669',
        bg: '#ecfdf5',
        reward: 25,
        check: (user) => Boolean(user.activeClanId)
    }
];

export class AchievementEngine {
    /**
     * Evaluate unlocked achievements, grant one-time rewards, and notify user.
     * @returns {Array<string>} Newly unlocked badge IDs
     */
    static evaluate(stateManager) {
        if (!stateManager || !stateManager.state) return [];
        const { user, pet } = stateManager.state;
        if (!Array.isArray(user.achievements)) user.achievements = [];

        const newlyUnlocked = [];
        let bonusPoints = 0;

        for (const badge of ACHIEVEMENT_CATALOG) {
            if (user.achievements.includes(badge.id)) continue;
            if (badge.check(user, pet)) {
                user.achievements.push(badge.id);
                newlyUnlocked.push(badge);
                bonusPoints += badge.reward;
            }
        }

        if (newlyUnlocked.length > 0) {
            user.points = (user.points || 0) + bonusPoints;
            newlyUnlocked.forEach((badge) => {
                if (typeof stateManager.showToast === 'function') {
                    stateManager.showToast(
                        `🏆 Trophy Unlocked: ${badge.title}! (+${badge.reward} Care Pts)`,
                        'success'
                    );
                }
            });
        }

        return newlyUnlocked.map(b => b.id);
    }

    static getSummary(user) {
        const unlockedIds = Array.isArray(user && user.achievements) ? user.achievements : [];
        return {
            unlockedCount: unlockedIds.length,
            totalCount: ACHIEVEMENT_CATALOG.length,
            unlockedIds
        };
    }
}
