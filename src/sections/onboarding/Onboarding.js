/* ==========================================================================
   ByteBuddy - Light, Friendly Onboarding & Mythological Pet Adoption
   ========================================================================== */

import { getPetSVG, getPetMetadata } from '../companion/PetSVG.js';

export function renderOnboarding(container, stateManager) {
    let currentStep = 1;
    let selectedGoal = null;
    let selectedTier = 'Beginner';
    
    // Quiz Answers Tracker (6 Questions)
    let quizAnswers = { q1: null, q2: null, q3: null, q4: null, q5: null, q6: null };

    // Adopted Mythological Pet Selection
    let selectedPetType = 'dragon';
    let petName = 'Pyra';

    function render() {
        container.innerHTML = '';
        
        const card = document.createElement('div');
        card.className = 'onboarding-card glass-panel';
        
        // Step Indicators
        const indicator = document.createElement('div');
        indicator.className = 'onboarding-step-indicator';
        for (let i = 1; i <= 3; i++) {
            const dot = document.createElement('div');
            dot.className = `step-dot ${i === currentStep ? 'active' : ''} ${i < currentStep ? 'completed' : ''}`;
            indicator.appendChild(dot);
        }
        card.appendChild(indicator);

        if (currentStep === 1) {
            renderStep1(card);
        } else if (currentStep === 2) {
            renderStep2(card);
        } else if (currentStep === 3) {
            renderStep3(card);
        }

        container.appendChild(card);
    }

    // STEP 1: Goal Selection
    function renderStep1(card) {
        const title = document.createElement('h2');
        title.className = 'onboarding-title';
        title.innerHTML = 'Welcome to <span class="highlight">ByteBuddy</span>';
        card.appendChild(title);

        const sub = document.createElement('p');
        sub.className = 'onboarding-subtitle';
        sub.textContent = 'Adopt a mythological coding companion, level up through bite-sized quests, and master programming!';
        card.appendChild(sub);

        const qTitle = document.createElement('h3');
        qTitle.style.cssText = 'margin: 1.2rem 0 1.5rem 0; font-size: 1.15rem; color: var(--text-main); font-weight: 700;';
        qTitle.textContent = 'What is your primary programming goal?';
        card.appendChild(qTitle);

        // Goal Grid
        const grid = document.createElement('div');
        grid.className = 'goal-grid';

        const goals = [
            { id: 'career', icon: 'fa-user-tie', title: 'Career & Software Eng', desc: 'Master real-world Python & JavaScript engineering' },
            { id: 'hobby', icon: 'fa-gamepad', title: 'Game Dev & Creative', desc: 'Build playful indie games, apps, and fun websites' },
            { id: 'school', icon: 'fa-graduation-cap', title: 'School & DSA Ace', desc: 'Ace coding exams, algorithmic logic & data structures' }
        ];

        goals.forEach(g => {
            const goalCard = document.createElement('div');
            goalCard.className = `goal-card ${selectedGoal === g.id ? 'selected' : ''}`;
            goalCard.innerHTML = `
                <i class="fa-solid ${g.icon}"></i>
                <h3>${g.title}</h3>
                <p>${g.desc}</p>
            `;
            goalCard.addEventListener('click', () => {
                selectedGoal = g.id;
                render();
            });
            grid.appendChild(goalCard);
        });
        card.appendChild(grid);

        // Controls
        const footer = document.createElement('div');
        footer.style.marginTop = '2rem';
        
        const nextBtn = document.createElement('button');
        nextBtn.className = 'btn-primary';
        nextBtn.innerHTML = 'Continue to Skill Calibration <i class="fa-solid fa-arrow-right"></i>';
        nextBtn.disabled = !selectedGoal;
        if (!selectedGoal) nextBtn.style.opacity = '0.5';

        nextBtn.addEventListener('click', () => {
            currentStep = 2;
            render();
        });
        footer.appendChild(nextBtn);
        card.appendChild(footer);
    }

    // STEP 2: 6-Question Skill Assessment
    function renderStep2(card) {
        const title = document.createElement('h2');
        title.className = 'onboarding-title';
        title.textContent = 'Skill Calibration';
        card.appendChild(title);

        const sub = document.createElement('p');
        sub.className = 'onboarding-subtitle';
        sub.textContent = 'Answer 6 quick questions so your ByteBuddy can calibrate the perfect learning pace for you.';
        card.appendChild(sub);

        const quizContainer = document.createElement('div');
        quizContainer.className = 'assessment-container';

        // Q1: Variables
        const q1 = document.createElement('div');
        q1.className = 'question-block';
        q1.innerHTML = `<h3>Q1: In programming, what is the primary purpose of a "variable"?</h3>`;
        const q1Opts = document.createElement('div');
        q1Opts.className = 'quiz-options';
        const q1Arr = ["A) Store and label data in memory", "B) Terminate the computer program"];
        q1Arr.forEach((opt, idx) => {
            const btn = document.createElement('div');
            btn.className = `quiz-opt ${quizAnswers.q1 === idx ? 'selected' : ''}`;
            btn.textContent = opt;
            btn.addEventListener('click', () => { quizAnswers.q1 = idx; render(); });
            q1Opts.appendChild(btn);
        });
        q1.appendChild(q1Opts);
        quizContainer.appendChild(q1);

        // Q2: Data Types
        if (quizAnswers.q1 !== null) {
            const q2 = document.createElement('div');
            q2.className = 'question-block';
            q2.innerHTML = `<h3>Q2: Which data type represents text wrapped in quotes (e.g., "Hello Buddy")?</h3>`;
            const q2Opts = document.createElement('div');
            q2Opts.className = 'quiz-options';
            const q2Arr = ["A) Integer (int)", "B) String (str)"];
            q2Arr.forEach((opt, idx) => {
                const btn = document.createElement('div');
                btn.className = `quiz-opt ${quizAnswers.q2 === idx ? 'selected' : ''}`;
                btn.textContent = opt;
                btn.addEventListener('click', () => { quizAnswers.q2 = idx; render(); });
                q2Opts.appendChild(btn);
            });
            q2.appendChild(q2Opts);
            quizContainer.appendChild(q2);
        }

        // Q3: Conditionals
        if (quizAnswers.q2 !== null) {
            const q3 = document.createElement('div');
            q3.className = 'question-block';
            q3.innerHTML = `<h3>Q3: What statement is used to execute code ONLY when a condition evaluates to True?</h3>`;
            const q3Opts = document.createElement('div');
            q3Opts.className = 'quiz-options';
            const q3Arr = ["A) if statement", "B) loop statement"];
            q3Arr.forEach((opt, idx) => {
                const btn = document.createElement('div');
                btn.className = `quiz-opt ${quizAnswers.q3 === idx ? 'selected' : ''}`;
                btn.textContent = opt;
                btn.addEventListener('click', () => { quizAnswers.q3 = idx; render(); });
                q3Opts.appendChild(btn);
            });
            q3.appendChild(q3Opts);
            quizContainer.appendChild(q3);
        }

        // Q4: Loops
        if (quizAnswers.q3 !== null) {
            const q4 = document.createElement('div');
            q4.className = 'question-block';
            q4.innerHTML = `<h3>Q4: Which loop construct is ideal when you know the exact number of iterations?</h3>`;
            const q4Opts = document.createElement('div');
            q4Opts.className = 'quiz-options';
            const q4Arr = ["A) while loop", "B) for loop"];
            q4Arr.forEach((opt, idx) => {
                const btn = document.createElement('div');
                btn.className = `quiz-opt ${quizAnswers.q4 === idx ? 'selected' : ''}`;
                btn.textContent = opt;
                btn.addEventListener('click', () => { quizAnswers.q4 = idx; render(); });
                q4Opts.appendChild(btn);
            });
            q4.appendChild(q4Opts);
            quizContainer.appendChild(q4);
        }

        // Q5: Condition branching
        if (quizAnswers.q4 !== null) {
            const q5 = document.createElement('div');
            q5.className = 'question-block';
            q5.innerHTML = `<h3>Q5: What keyword checks an alternative secondary condition if the initial 'if' check fails?</h3>`;
            const q5Opts = document.createElement('div');
            q5Opts.className = 'quiz-options';
            const q5Arr = ["A) elif / else if", "B) else"];
            q5Arr.forEach((opt, idx) => {
                const btn = document.createElement('div');
                btn.className = `quiz-opt ${quizAnswers.q5 === idx ? 'selected' : ''}`;
                btn.textContent = opt;
                btn.addEventListener('click', () => { quizAnswers.q5 = idx; render(); });
                q5Opts.appendChild(btn);
            });
            q5.appendChild(q5Opts);
            quizContainer.appendChild(q5);
        }

        // Q6: Functions
        if (quizAnswers.q5 !== null) {
            const q6 = document.createElement('div');
            q6.className = 'question-block';
            q6.innerHTML = `<h3>Q6: Which keyword exits a function and sends back a calculated result?</h3>`;
            const q6Opts = document.createElement('div');
            q6Opts.className = 'quiz-options';
            const q6Arr = ["A) break", "B) return"];
            q6Arr.forEach((opt, idx) => {
                const btn = document.createElement('div');
                btn.className = `quiz-opt ${quizAnswers.q6 === idx ? 'selected' : ''}`;
                btn.textContent = opt;
                btn.addEventListener('click', () => { quizAnswers.q6 = idx; render(); });
                q6Opts.appendChild(btn);
            });
            q6.appendChild(q6Opts);
            quizContainer.appendChild(q6);
        }

        card.appendChild(quizContainer);

        // Controls
        const footer = document.createElement('div');
        footer.style.marginTop = '2rem';
        
        const backBtn = document.createElement('button');
        backBtn.className = 'btn-secondary';
        backBtn.textContent = 'Back';
        backBtn.addEventListener('click', () => {
            currentStep = 1;
            render();
        });
        footer.appendChild(backBtn);

        const nextBtn = document.createElement('button');
        nextBtn.className = 'btn-primary';
        nextBtn.innerHTML = 'See Calibrated Tier & Adopt Pet <i class="fa-solid fa-arrow-right"></i>';
        nextBtn.disabled = quizAnswers.q6 === null;
        if (quizAnswers.q6 === null) nextBtn.style.opacity = '0.5';

        nextBtn.addEventListener('click', () => {
            let score = 0;
            if (quizAnswers.q1 === 0) score++;
            if (quizAnswers.q2 === 1) score++;
            if (quizAnswers.q3 === 0) score++;
            if (quizAnswers.q4 === 1) score++;
            if (quizAnswers.q5 === 0) score++;
            if (quizAnswers.q6 === 1) score++;

            if (score <= 2) selectedTier = 'Beginner';
            else if (score <= 4) selectedTier = 'Intermediate';
            else selectedTier = 'Advanced';

            currentStep = 3;
            render();
        });
        footer.appendChild(nextBtn);
        card.appendChild(footer);
    }

    // STEP 3: Adopt a Mythological Cute ByteBuddy
    function renderStep3(card) {
        const title = document.createElement('h2');
        title.className = 'onboarding-title';
        title.innerHTML = 'Adopt Your <span class="highlight">Mythological ByteBuddy</span>';
        card.appendChild(title);

        const sub = document.createElement('p');
        sub.className = 'onboarding-subtitle';
        sub.innerHTML = `Your skill tier: <strong style="color: var(--accent-green-dark);">${selectedTier}</strong>. Choose your legendary mythological companion:`;
        card.appendChild(sub);

        const grid = document.createElement('div');
        grid.className = 'pet-adoption-grid';

        // 5 Original Mythological Cute Pets
        const pets = [
            {
                id: 'dragon',
                defaultName: 'Pyra',
                title: 'Pyra the Solar Drake',
                myth: 'Celestial Dragon',
                focus: 'Python & Solar Flame Logic',
                intellect: 85,
                defense: 75,
                ability: 'Solar Flame Synthesizer',
                abilityDesc: 'Solves 1 syntax error automatically and boosts Python XP!'
            },
            {
                id: 'kitsune',
                defaultName: 'Kitsu',
                title: 'Kitsu the Celestial Kitsune',
                myth: 'Nine-Tailed Spirit Fox',
                focus: 'JavaScript & Creative Magic',
                intellect: 90,
                defense: 65,
                ability: 'Foxfire Illusion Weaver',
                abilityDesc: 'Bypasses 1 tricky bug and doubles JavaScript quest points!'
            },
            {
                id: 'griffin',
                defaultName: 'Zephyr',
                title: 'Zephyr the Storm Gryphon',
                myth: 'Sky Sentinel Griffin',
                focus: 'Algorithms & Speed Thinking',
                intellect: 92,
                defense: 70,
                ability: 'Tempest Feather Shield',
                abilityDesc: 'Negates 1 incorrect test case penalty with wind speed!'
            },
            {
                id: 'kirin',
                defaultName: 'Lumina',
                title: 'Lumina the Astral Kirin',
                myth: 'Celestial Unicorn / Kirin',
                focus: 'Data Structures & Architecture',
                intellect: 88,
                defense: 85,
                ability: 'Constellation Starlight Beam',
                abilityDesc: 'Highlights error lines in code and restores companion energy!'
            },
            {
                id: 'phoenix',
                defaultName: 'Solara',
                title: 'Solara the Sun Phoenix',
                myth: 'Immortal Solar Firebird',
                focus: 'Debugging & Resilient Rebirth',
                intellect: 86,
                defense: 80,
                ability: 'Immortal Recompile Flame',
                abilityDesc: 'Revives failed coding runs instantly and clears test suites!'
            }
        ];

        pets.forEach(p => {
            const petCard = document.createElement('div');
            petCard.className = `pet-adopt-card ${selectedPetType === p.id ? 'selected' : ''}`;
            
            // Draw custom SVG (Baby Stage 1)
            const svgWrapper = document.createElement('div');
            svgWrapper.className = 'pet-svg-container';
            svgWrapper.innerHTML = getPetSVG(p.id, 1, 'happy');
            petCard.appendChild(svgWrapper);
            
            const info = document.createElement('div');
            info.style.width = '100%';
            info.innerHTML = `
                <h4>${p.title}</h4>
                <div class="pet-type-tag">${p.myth}</div>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 8px;">${p.focus}</div>
                <div style="font-size: 0.78rem; border-top: 1px solid var(--border-color); padding-top: 6px; text-align: left;">
                    <div style="display:flex; justify-content:space-between; margin-bottom: 2px;">
                        <span>Intellect:</span>
                        <strong style="color: var(--accent-green-dark);">${p.intellect}</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom: 6px;">
                        <span>Defense:</span>
                        <strong style="color: var(--accent-amber-dark);">${p.defense}</strong>
                    </div>
                    <div style="font-size: 0.72rem; color: var(--accent-purple-dark); background: var(--accent-purple-light); padding: 4px 6px; border-radius: 6px;">
                        <i class="fa-solid fa-sparkles"></i> <strong>${p.ability}:</strong> ${p.abilityDesc}
                    </div>
                </div>
            `;
            petCard.appendChild(info);
            
            petCard.addEventListener('click', () => {
                selectedPetType = p.id;
                if (!petName || pets.some(item => item.defaultName === petName)) {
                    petName = p.defaultName;
                }
                render();
            });
            grid.appendChild(petCard);
        });
        card.appendChild(grid);

        const currentSelectedPet = pets.find(p => p.id === selectedPetType) || pets[0];

        // Name input
        const nameWrapper = document.createElement('div');
        nameWrapper.className = 'pet-name-input-wrapper';
        nameWrapper.innerHTML = `<label for="pet-name">Give your mythical companion a name:</label>`;
        
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'pet-name-input';
        input.id = 'pet-name';
        input.placeholder = currentSelectedPet.defaultName;
        input.value = petName || currentSelectedPet.defaultName;
        input.maxLength = 18;
        input.addEventListener('input', (e) => {
            petName = e.target.value.trim();
        });
        nameWrapper.appendChild(input);
        card.appendChild(nameWrapper);

        // Controls
        const footer = document.createElement('div');
        footer.style.marginTop = '2.2rem';
        
        const backBtn = document.createElement('button');
        backBtn.className = 'btn-secondary';
        backBtn.textContent = 'Back';
        backBtn.addEventListener('click', () => {
            currentStep = 2;
            render();
        });
        footer.appendChild(backBtn);

        const finishBtn = document.createElement('button');
        finishBtn.className = 'btn-primary';
        finishBtn.innerHTML = 'Adopt & Begin Journey! <i class="fa-solid fa-wand-magic-sparkles"></i>';
        
        finishBtn.addEventListener('click', () => {
            const finalPetName = petName || currentSelectedPet.defaultName;
            
            // Set State
            stateManager.state.user.goal = selectedGoal;
            stateManager.state.user.tier = selectedTier;
            stateManager.state.pet.adopted = true;
            stateManager.state.pet.type = selectedPetType;
            stateManager.state.pet.name = finalPetName;
            stateManager.state.pet.stage = 1;
            stateManager.state.pet.level = 1;
            stateManager.state.pet.xp = 0;
            stateManager.state.pet.xpNeeded = 100;
            stateManager.state.pet.health = 100;
            stateManager.state.pet.energy = 100;
            stateManager.state.pet.mood = 100;
            stateManager.state.pet.intellect = currentSelectedPet.intellect;
            stateManager.state.pet.defense = currentSelectedPet.defense;
            stateManager.state.pet.ability = currentSelectedPet.ability;
            stateManager.state.pet.abilityDesc = currentSelectedPet.abilityDesc;
            stateManager.state.ui.currentScreen = 'dashboard';
            
            stateManager.saveState();
            stateManager.showToast(`Congratulations! You adopted ${finalPetName}! 🐾 Let the coding adventure begin!`, 'success');
            
            // Refresh route into main app
            stateManager.startRoute();
        });
        footer.appendChild(finishBtn);
        card.appendChild(footer);
    }

    render();
}
