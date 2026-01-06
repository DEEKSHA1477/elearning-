document.addEventListener('DOMContentLoaded', () => {

    // --- NEW: Point System Constants ---
    const POINTS_DAILY_LOGIN = 1;
    const POINTS_STREAK_BONUS = 5; // e.g., for a 7-day streak
    const POINTS_ENROLL = 10;
    const POINTS_COMPLETE_LESSON = 5;
    const POINTS_COMPLETE_COURSE = 50; // Bonus
    const PENALTY_UNENROLL = -5;
    const POINTS_CHALLENGE_CORRECT = 10; 
    // --- END NEW ---


    // --- MODIFIED: CORE HELPER FUNCTIONS ---
    function getCurrentUserEmail() {
        return sessionStorage.getItem('loggedInUserEmail');
    }
    function getMasterData() {
        return JSON.parse(localStorage.getItem('eLearningData')) || {};
    }
    function getCurrentUserData() {
        const masterData = getMasterData();
        const email = getCurrentUserEmail();
        if (!email) return {}; 
        
        let userData = masterData[email]; // Get user data

        if (!userData) {
            // Safeguard to create data for users who existed before the points update
            userData = {
                userProfile: { name: "User", email: email, avatarUrl: "avatar.png", bio: "", memberSince: new Date().toLocaleDateString('en-US') },
                enrolledCourses: [],
                courseProgress: {},
                points: 0,
                dailyChallenge: { lastCompleted: null, streak: 0 },
                lastChallengeAnsweredDate: null,
                lastChallengeAnsweredId: null
            };
            masterData[email] = userData; // Assign back to masterData
            localStorage.setItem('eLearningData', JSON.stringify(masterData));
        }

        if (typeof userData.lastChallengeAnsweredDate === 'undefined') {
            userData.lastChallengeAnsweredDate = null;
            userData.lastChallengeAnsweredId = null;
        }

        return userData;
    }
    function saveCurrentUserData(userData) {
        const masterData = getMasterData();
        const email = getCurrentUserEmail();
        if (email) {
            masterData[email] = userData;
            localStorage.setItem('eLearningData', JSON.stringify(masterData));
        }
    }
    function getEnrolledCourses() {
        return getCurrentUserData().enrolledCourses || [];
    }
    function getCourseProgress() {
        return getCurrentUserData().courseProgress || {};
    }
    function getUserProfile() {
        const defaultProfile = {
            name: "User",
            email: getCurrentUserEmail(),
            avatarUrl: "avatar.png",
            bio: "No biography set.",
            memberSince: null
        };
        const profile = getCurrentUserData().userProfile || {};
        return { ...defaultProfile, ...profile, email: getCurrentUserEmail() };
    }

    // --- NEW: Point and Date Helper Functions ---
    function updatePointDisplays() {
        const userData = getCurrentUserData();
        const points = userData.points || 0;
        const navPointEl = document.getElementById('nav-user-points');
        if (navPointEl) navPointEl.textContent = `${points} Points`;
        
        const profilePointEl = document.getElementById('stats-points');
        if (profilePointEl) profilePointEl.textContent = points;
    }

    function addPoints(amount, reason) {
        const userData = getCurrentUserData();
        if (!userData.points) userData.points = 0; 
        
        userData.points += amount;
        
        if (userData.points < 0) userData.points = 0; 

        saveCurrentUserData(userData); // This function saves the data
        console.log(`Points: ${amount > 0 ? '+' : ''}${amount}. Reason: ${reason}`);
        
        updatePointDisplays();
    }

    function getTodaysDateString() {
        const today = new Date();
        return today.toISOString().split('T')[0];
    }

    function handleDailyLogin() {
        const userData = getCurrentUserData();
        if (!userData.dailyChallenge) { 
            userData.dailyChallenge = { lastCompleted: null, streak: 0 };
        }

        const today = getTodaysDateString();
        const last = userData.dailyChallenge.lastCompleted;

        if (last === today) {
            return; // Already logged in today
        }

        let streak = userData.dailyChallenge.streak || 0;
        let awardedPoints = 0;

        if (last === null) {
            streak = 1;
            awardedPoints = POINTS_DAILY_LOGIN;
        } else {
            const yesterday = new Date(today);
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayString = yesterday.toISOString().split('T')[0];
            
            if (last === yesterdayString) {
                streak++;
                awardedPoints = POINTS_DAILY_LOGIN;
                if (streak % 7 === 0) { 
                    awardedPoints += POINTS_STREAK_BONUS;
                    console.log(`Streak bonus! ${POINTS_STREAK_BONUS} points.`);
                }
            } else {
                streak = 1;
                awardedPoints = POINTS_DAILY_LOGIN;
            }
        }
        
        userData.dailyChallenge.lastCompleted = today;
        userData.dailyChallenge.streak = streak;
        saveCurrentUserData(userData); 
        
        if (awardedPoints > 0) {
            addPoints(awardedPoints, `Daily login (Streak: ${streak})`);
        }
    }

    function getChallengeOfTheDay() {
        if (typeof dailyChallenges === 'undefined' || dailyChallenges.length === 0) {
            return null;
        }
        const dayOfMonth = new Date().getDate();
        const index = (dayOfMonth - 1) % dailyChallenges.length; 
        return dailyChallenges[index];
    }

    /**
     * Renders the Daily Challenge UI on the dashboard
     */
    function renderDailyChallenge() {
        const container = document.getElementById('daily-challenge-container');
        if (!container) return;

        const userData = getCurrentUserData();
        const streak = userData.dailyChallenge.streak || 0;
        const challenge = getChallengeOfTheDay();
        const today = getTodaysDateString();
        const hasAnsweredToday = userData.lastChallengeAnsweredDate === today;

        if (!challenge) {
            container.innerHTML = `<p>Error: Could not load daily challenges.</p>`;
            return;
        }

        let cardHTML = `
            <div class="daily-challenge-card">
                <h3>Daily Challenge</h3>
                <div class="challenge-stats">
                    <div class="stat-item">
                        <span class="stat-value">${streak}</span>
                        <span class="stat-label">Day Streak</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">+${POINTS_DAILY_LOGIN}</span>
                        <span class="stat-label">Today's Login</span>
                    </div>
                </div>
                <p class="challenge-question"><b>Challenge:</b> ${challenge.question}</p>
        `;

        if (hasAnsweredToday) {
            cardHTML += `
                <div class="challenge-completed-message">
                    You've already completed today's challenge. Come back tomorrow!
                </div>
            `;
        } else {
            const optionsHTML = challenge.options.map((option, index) => {
                const escapedOption = option.replace(/</g, "&lt;").replace(/>/g, "&gt;");
                
                return `
                <li class="challenge-option">
                    <label>
                        <input type="radio" name="challenge-option" value="${option}">
                        ${escapedOption}
                    </label>
                </li>
                `;
            }).join('');

            cardHTML += `
                <ul class="challenge-options-list">
                    ${optionsHTML}
                </ul>
                <button type="button" id="submit-challenge-btn" class="btn-secondary">Submit</button>
                <div class="challenge-feedback" id="challenge-feedback"></div>
            `;
        }

        cardHTML += `</div>`;
        container.innerHTML = cardHTML;

        if (!hasAnsweredToday) {
            const submitBtn = document.getElementById('submit-challenge-btn');
            submitBtn.addEventListener('click', () => {
                handleSubmitChallenge(challenge);
            });
        }
    }

    /**
     * Handles the logic when a user submits a challenge
     */
    function handleSubmitChallenge(challenge) {
        const selectedOption = document.querySelector('input[name="challenge-option"]:checked');
        const feedbackEl = document.getElementById('challenge-feedback');

        if (!selectedOption) {
            feedbackEl.textContent = "Please select an answer.";
            return;
        }

        const userAnswer = selectedOption.value;
        const isCorrect = (userAnswer === challenge.answer);
        const userData = getCurrentUserData();

        userData.lastChallengeAnsweredDate = getTodaysDateString();
        userData.lastChallengeAnsweredId = challenge.id;

        if (isCorrect) {
            addPoints(POINTS_CHALLENGE_CORRECT, `Correct daily challenge ${challenge.id}`);
            feedbackEl.textContent = `Correct! +${POINTS_CHALLENGE_CORRECT} points!`;
            feedbackEl.className = 'challenge-feedback correct';
        } else {
            const escapedAnswer = challenge.answer.replace(/</g, "&lt;").replace(/>/g, "&gt;");
            feedbackEl.textContent = `Not quite. The correct answer was: ${escapedAnswer}`;
            feedbackEl.className = 'challenge-feedback incorrect';
        }
        
        saveCurrentUserData(userData);

        document.getElementById('submit-challenge-btn').disabled = true;
        document.querySelectorAll('input[name="challenge-option"]').forEach(radio => {
            radio.disabled = true;
        });
    }
    // --- END MODIFIED HELPERS ---


    // --- PAGE-SPECIFIC LOGIC ---
    
    if (document.getElementById('dashboard-my-courses')) {
        handleDailyLogin(); 
        renderDailyChallenge(); 
        setupDashboardPage(); 
    }
    if (document.getElementById('my-course-list-container')) {
        setupMyCoursesPage();
    }
    if (document.getElementById('lesson-title')) { 
        setupLessonPage();
    }
    if (document.getElementById('profile-display')) {
        setupProfilePage();
    }
    
    // --- FUNCTION DEFINITIONS ---

    /**
     * 1. Sets up the new dashboard homepage
     */
    function setupDashboardPage() {
        const myCoursesContainer = document.getElementById('dashboard-my-courses');
        const catalogContainer = document.getElementById('dashboard-catalog-courses');
        const welcomeEl = document.getElementById('dashboard-welcome');

        if (typeof courses === 'undefined') {
             myCoursesContainer.innerHTML = "<p>Error: Course data not found.</p>";
             catalogContainer.innerHTML = "<p>Error: Course data not found.</p>";
             return;
        }

        const profile = getUserProfile();
        const enrolledCourseIds = getEnrolledCourses();
        const progressData = getCourseProgress();

        welcomeEl.textContent = `Welcome back, ${profile.name}!`;

        const myCourses = [];
        const catalogCourses = [];

        courses.forEach(course => {
            if (enrolledCourseIds.includes(course.id.toString())) {
                let totalLessons = 0;
                if(course.modules) {
                    course.modules.forEach(module => {
                        if(module.lessons) totalLessons += module.lessons.length;
                    });
                }
                const courseProgress = progressData[course.id];
                let completedCount = (courseProgress && courseProgress.completedLessons) ? courseProgress.completedLessons.length : 0;
                course.percentComplete = (totalLessons > 0) ? Math.round((completedCount / totalLessons) * 100) : 0;
                
                myCourses.push(course);
            } else {
                catalogCourses.push(course);
            }
        });

        myCoursesContainer.innerHTML = '';
        if (myCourses.length === 0) {
            myCoursesContainer.innerHTML = "<p>You aren't enrolled in any courses yet. Why not start one below?</p>";
        } else {
            myCourses.forEach(course => {
                const card = createMyCourseCard(course); 
                myCoursesContainer.appendChild(card);
            });
        }

        // --- NEW: Add event listener for Certificate buttons ---
        myCoursesContainer.querySelectorAll('.btn-certificate').forEach(button => {
            button.addEventListener('click', (e) => {
                const courseId = e.target.dataset.courseId;
                const courseTitle = e.target.dataset.courseTitle;
                generateCertificate(courseId, courseTitle);
            });
        });
        // --- END NEW ---


        catalogContainer.innerHTML = '';
        if (catalogCourses.length === 0) {
            catalogContainer.innerHTML = "<p>You've enrolled in all available courses!</p>";
        } else {
            catalogCourses.forEach(course => {
                const card = createCatalogCourseCard(course, false); 
                catalogContainer.appendChild(card);
            });
        }

        catalogContainer.querySelectorAll('.enroll-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const courseId = e.target.dataset.courseId;
                enrollInCourse(courseId); 
                setupDashboardPage(); 
            });
        });
    }

    /**
     * Helper function to create a "My Course" card (with progress)
     */
    function createMyCourseCard(course) {
        const card = document.createElement('article');
        card.className = 'course-card';
        let lessonLink = "#";
        if (course.modules && course.modules[0] && course.modules[0].lessons[0]) {
            lessonLink = `lesson.html?courseId=${course.id}&lessonId=${course.modules[0].lessons[0].lessonId}`;
        } else if (course.lessonPage) {
            lessonLink = course.lessonPage;
        }
        
        // --- NEW: Certificate Button Logic ---
        let buttonHTML = '';
        if (course.percentComplete === 100) {
            // Use data-attributes to pass info
            buttonHTML = `<button class="btn-certificate" data-course-id="${course.id}" data-course-title="${course.title}">Download Certificate</button>`;
        }
        // --- END NEW ---

        card.innerHTML = `
            <img src="${course.image}" alt="${course.altText}">
            <h3><a href="${lessonLink}">${course.title}</a></h3>
            <p>${course.description}</p>
            <div class="progress-bar-label">${course.percentComplete}% Complete</div>
            <div class="progress-bar">
                <div class="progress" style="width: ${course.percentComplete}%;"></div>
            </div>
            ${buttonHTML} `;
        return card;
    }

    /**
     * Helper function to create a "Catalog" card (with enroll button)
     */
    function createCatalogCourseCard(course, isEnrolled) {
        const card = document.createElement('article');
        card.className = 'course-card';
        let lessonLink = "#"; 
        if (course.modules && course.modules[0] && course.modules[0].lessons[0]) {
            lessonLink = `lesson.html?courseId=${course.id}&lessonId=${course.modules[0].lessons[0].lessonId}`;
        } else if (course.lessonPage) {
            lessonLink = course.lessonPage;
        }
        
        card.innerHTML = `
            <img src="${course.image}" alt="${course.altText}">
            <h3><a href="${lessonLink}">${course.title}</a></h3>
            <p>${course.description}</p>
            <button 
                class="btn enroll-btn" 
                data-course-id="${course.id}" 
                ${isEnrolled ? 'disabled' : ''}>
                ${isEnrolled ? 'Enrolled' : 'Enroll Now'}
            </button>
        `;
        return card;
    }


    /**
     * 2. Enroll function (awards points)
     */
    function enrollInCourse(courseId) {
        const userData = getCurrentUserData();
        if (!userData.enrolledCourses.includes(courseId)) {
            userData.enrolledCourses.push(courseId);
            userData.courseProgress[courseId] = { 
                completedLessons: [],
                completedBonusAwarded: false
            };
            saveCurrentUserData(userData);
            
            addPoints(POINTS_ENROLL, `Enrolled in course ${courseId}`);
        }
    }
    
    /**
     * 3. My Courses page setup
     */
    function setupMyCoursesPage() {
        const container = document.getElementById('my-course-list-container');
        const filterControls = document.getElementById('my-courses-filter');
        let currentFilter = 'all';
        
        filterControls.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON') {
                filterControls.querySelector('.active').classList.remove('active');
                e.target.classList.add('active');
                currentFilter = e.target.dataset.filter;
                loadMyCourses(currentFilter);
            }
        });

        container.addEventListener('click', (e) => {
            if (e.target.classList.contains('unenroll-btn')) {
                const courseId = e.target.dataset.courseId;
                if (confirm('Are you sure you want to unenroll from this course?')) {
                    unenrollFromCourse(courseId);
                    loadMyCourses(currentFilter); 
                }
            }
            // --- NEW: Certificate Listener ---
            if (e.target.classList.contains('btn-certificate')) {
                const courseId = e.target.dataset.courseId;
                const courseTitle = e.target.dataset.courseTitle;
                generateCertificate(courseId, courseTitle);
            }
            // --- END NEW ---
        });

        loadMyCourses(currentFilter);
    }

    /**
     * 4. Load My Courses list
     */
    function loadMyCourses(filter = 'all') {
        const container = document.getElementById('my-course-list-container');
        const enrolledCourses = getEnrolledCourses(); 
        const progressData = getCourseProgress(); 
        container.innerHTML = ''; 
        if (typeof courses === 'undefined') {
             container.innerHTML = "<p>Error: Course data not found.</p>";
             return;
        }
        let myCourses = courses.filter(course => enrolledCourses.includes(course.id.toString()));
        myCourses.forEach(course => {
            let totalLessons = 0;
            if(course.modules) {
                course.modules.forEach(module => {
                    if(module.lessons) totalLessons += module.lessons.length;
                });
            }
            course.totalLessons = totalLessons;
            const courseProgress = progressData[course.id];
            let completedCount = 0;
            if(courseProgress && courseProgress.completedLessons) {
                completedCount = courseProgress.completedLessons.length;
            }
            course.percentComplete = (totalLessons > 0) ? Math.round((completedCount / totalLessons) * 100) : 0;
        });
        if (filter === 'inprogress') {
            myCourses = myCourses.filter(course => course.percentComplete > 0 && course.percentComplete < 100);
        } else if (filter === 'completed') {
            myCourses = myCourses.filter(course => course.percentComplete === 100);
        }
        if (myCourses.length === 0) {
            container.innerHTML = `<p>You have no courses in the "${filter}" category.</p>`;
            return;
        }
        myCourses.forEach(course => {
            const card = document.createElement('article');
            card.className = 'course-card';
            let lessonLink = "#";
            if (course.modules && course.modules[0] && course.modules[0].lessons[0]) {
                lessonLink = `lesson.html?courseId=${course.id}&lessonId=${course.modules[0].lessons[0].lessonId}`;
            } else if (course.lessonPage) {
                lessonLink = course.lessonPage;
            }

            // --- NEW: Certificate Button Logic ---
            let buttonHTML = '';
            if (course.percentComplete === 100) {
                buttonHTML = `<button class="btn-certificate" data-course-id="${course.id}" data-course-title="${course.title}">Download Certificate</button>`;
            }
            // --- END NEW ---

            card.innerHTML = `
                <img src="${course.image}" alt="${course.altText}">
                <h3><a href="${lessonLink}">${course.title}</a></h3>
                <p>${course.description}</p>
                <div class="progress-bar-label">${course.percentComplete}% Complete</div>
                <div class="progress-bar">
                    <div class="progress" style="width: ${course.percentComplete}%;"></div>
                </div>
                <button class="unenroll-btn" data-course-id="${course.id}">Unenroll</button>
                ${buttonHTML} `;
            container.appendChild(card);
        });
    }

    /**
     * 5. Unenroll function (applies penalty)
     */
    function unenrollFromCourse(courseId) {
        const userData = getCurrentUserData();
        const course = courses.find(c => c.id.toString() === courseId);
        let isCompleted = false;
        
        if (course) {
            let totalLessons = 0;
            if(course.modules) course.modules.forEach(m => totalLessons += m.lessons.length);
            
            const progress = (userData.courseProgress[courseId] && userData.courseProgress[courseId].completedLessons) ? userData.courseProgress[courseId].completedLessons.length : 0;
            
            if (totalLessons > 0 && progress === totalLessons) {
                isCompleted = true;
            }
        }

        userData.enrolledCourses = userData.enrolledCourses.filter(id => id !== courseId);
        delete userData.courseProgress[courseId];
        saveCurrentUserData(userData);

        if (!isCompleted) {
            addPoints(PENALTY_UNENROLL, `Unenrolled from incomplete course ${courseId}`);
        }
    }


    /**
     * 6. Lesson page setup (awards lesson/course points)
     */
    function setupLessonPage() {
        const urlParams = new URLSearchParams(window.location.search);
        const courseId = urlParams.get('courseId');
        const lessonId = urlParams.get('lessonId');
        const mainContentEl = document.getElementById('main-content');
        const lessonTitleEl = document.getElementById('lesson-title');
        const playerContainerEl = document.getElementById('lesson-player-container');
        const transcriptEl = document.getElementById('lesson-transcript');
        const accordionContainer = document.getElementById('lesson-sidebar-accordion');
        const courseTitleSidebarEl = document.getElementById('course-title-sidebar');
        const completeBtn = document.getElementById('complete-lesson-btn');
        const pointsEl = document.getElementById('lesson-points');
        const quizEl = document.getElementById('lesson-quiz');

        if (!courseId || !lessonId) {
            mainContentEl.innerHTML = '<h2>Error: Invalid lesson URL.</h2>';
            return;
        }
        const course = courses.find(c => c.id.toString() === courseId);
        if (!course || !course.modules) {
            mainContentEl.innerHTML = '<h2>Error: Course content not found.</h2>';
            return;
        }
        let currentLesson = null;
        for (const module of course.modules) {
            currentLesson = module.lessons.find(l => l.lessonId === lessonId);
            if (currentLesson) break;
        }
        if (!currentLesson) {
            mainContentEl.innerHTML = '<h2>Error: Lesson not found.</h2>';
            return;
        }

        document.title = `${currentLesson.title} | ${course.title}`;
        courseTitleSidebarEl.textContent = course.title;
        lessonTitleEl.textContent = currentLesson.title;
        transcriptEl.innerHTML = currentLesson.transcript;
        playerContainerEl.innerHTML = `
            <iframe 
                src="${currentLesson.videoUrl}" 
                title="YouTube video player for ${currentLesson.title}"
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
            </iframe>
        `;
        
        if (currentLesson.pointsToRemember && currentLesson.pointsToRemember.length > 0) {
            pointsEl.innerHTML = `<ul>${currentLesson.pointsToRemember.map(point => `<li>${point}</li>`).join('')}</ul>`;
        } else {
            pointsEl.innerHTML = '<p>No key points for this lesson.</p>';
        }

        if (currentLesson.quiz) {
            const quiz = currentLesson.quiz;
            quizEl.innerHTML = `
                <p class="quiz-question">${quiz.question}</p>
                <ul class="quiz-options">
                    ${quiz.options.map((option, index) => `<li class="quiz-option" data-correct="${option.correct}">${option.text}</li>`).join('')}
                </ul>
                <div class="quiz-feedback"></div>
            `;
            const options = quizEl.querySelectorAll('.quiz-option');
            let quizAnswered = false;
            options.forEach(option => {
                option.addEventListener('click', () => {
                    if (quizAnswered) return; 
                    quizAnswered = true;
                    const isCorrect = option.dataset.correct === 'true';
                    const feedback = quizEl.querySelector('.quiz-feedback');
                    if (isCorrect) {
                        option.classList.add('correct');
                        feedback.textContent = 'Correct!';
                        feedback.style.color = '#155724';
                    } else {
                        option.classList.add('incorrect');
                        feedback.textContent = 'Not quite. The correct answer is highlighted.';
                        feedback.style.color = '#721c24';
                        quizEl.querySelector('[data-correct="true"]').classList.add('correct');
                    }
                });
            });
        } else {
            quizEl.innerHTML = '<p>No quiz for this lesson.</p>';
        }

        accordionContainer.innerHTML = ''; 
        course.modules.forEach((module) => {
            const isModuleActive = module.lessons.some(l => l.lessonId === lessonId);
            const moduleEl = document.createElement('div');
            moduleEl.innerHTML = `
                <h4>
                    <button type="button" class="accordion-trigger" 
                        aria-expanded="${isModuleActive}" aria-controls="module-${module.moduleId}-content">
                        ${module.title}
                    </button>
                </h4>
                <div id="module-${module.moduleId}-content" class="accordion-panel" 
                    role="region" ${!isModuleActive ? 'hidden' : ''}>
                    <ul>
                        ${module.lessons.map(lesson => `
                            <li>
                                <a href="lesson.html?courseId=${course.id}&lessonId=${lesson.lessonId}"
                                   ${lesson.lessonId === lessonId ? 'aria-current="page"' : ''}>
                                    ${lesson.title}
                                </a>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            `;
            accordionContainer.appendChild(moduleEl);
        });
        
        setupAccordions(accordionContainer); 

        const userData = getCurrentUserData();
        const courseProgress = (userData.courseProgress[courseId] && userData.courseProgress[courseId].completedLessons) ? userData.courseProgress[courseId].completedLessons : [];
        
        if (courseProgress.includes(lessonId)) {
            completeBtn.textContent = 'Completed!';
            completeBtn.disabled = true;
        }
        
        // --- THIS IS THE BUG FIX ---
        completeBtn.addEventListener('click', () => {
            const freshUserData = getCurrentUserData(); 
            if (!freshUserData.courseProgress[courseId]) {
                freshUserData.courseProgress[courseId] = { completedLessons: [], completedBonusAwarded: false };
            }
            const freshCourseProgress = freshUserData.courseProgress[courseId].completedLessons;

            if (!freshCourseProgress.includes(lessonId)) {
                freshCourseProgress.push(lessonId);
                
                completeBtn.textContent = 'Completed!';
                completeBtn.disabled = true;

                // Award points for the lesson
                addPoints(POINTS_COMPLETE_LESSON, `Completed lesson ${lessonId}`);

                // Check for course completion
                const updatedProgressCount = freshCourseProgress.length;
                let totalLessons = 0;
                course.modules.forEach(m => totalLessons += m.lessons.length);

                if (updatedProgressCount === totalLessons) {
                    if (!freshUserData.courseProgress[courseId].completedBonusAwarded) {
                        addPoints(POINTS_COMPLETE_COURSE, `Completed course ${course.title}`);
                        freshUserData.courseProgress[courseId].completedBonusAwarded = true; 
                    }
                }
                
                // --- BUG FIX: Save all changes *after* points are added ---
                saveCurrentUserData(freshUserData); 
                // --- END BUG FIX ---
            }
        });
    }


    /**
     * 7. Profile page setup (displays points)
     */
    function setupProfilePage() {
        const displaySection = document.getElementById('profile-display');
        const editFormSection = document.getElementById('profile-edit-form');
        const profileForm = document.getElementById('profile-form');
        const editBtn = document.getElementById('edit-profile-btn');
        const cancelBtn = document.getElementById('cancel-edit-btn');
        const resetBtn = document.getElementById('reset-profile-btn');
        const displayName = document.getElementById('display-name');
        const displayEmail = document.getElementById('display-email');
        const displayAvatar = document.getElementById('profile-avatar-img');
        const displayBio = document.getElementById('display-bio');
        const displayMemberSince = document.getElementById('display-member-since');
        const statsEnrolled = document.getElementById('stats-enrolled');
        const statsCompleted = document.getElementById('stats-completed');
        const statsPoints = document.getElementById('stats-points'); 
        const inputName = document.getElementById('input-name');
        const inputEmail = document.getElementById('input-email');
        const inputAvatar = document.getElementById('input-avatar');
        const inputBio = document.getElementById('input-bio');

        function loadProfileData() {
            const userData = getCurrentUserData();
            const profile = userData.userProfile || getUserProfile(); 
            
            displayName.textContent = profile.name;
            displayEmail.textContent = profile.email;
            displayBio.textContent = profile.bio || "No biography set.";
            displayAvatar.src = profile.avatarUrl || "avatar.png";
            displayAvatar.onerror = () => { displayAvatar.src = "avatar.png"; };
            
            if (profile.memberSince) {
                displayMemberSince.textContent = `Member since ${profile.memberSince}`;
            } else {
                displayMemberSince.textContent = "Just joined!";
            }

            statsPoints.textContent = userData.points || 0;
            
            const enrolledCourses = getEnrolledCourses();
            const progress = getCourseProgress();
            let completedCount = 0;
            if (typeof courses !== 'undefined') {
                enrolledCourses.forEach(courseId => {
                    const course = courses.find(c => c.id.toString() === courseId);
                    if (!course || !course.modules) return;
                    let totalLessons = 0;
                    course.modules.forEach(module => {
                        if (module.lessons) totalLessons += module.lessons.length;
                    });
                    const courseProgress = (progress[courseId] && progress[courseId].completedLessons) ? progress[courseId].completedLessons.length : 0;
                    if (totalLessons > 0 && courseProgress === totalLessons) {
                        completedCount++;
                    }
                });
            }
            statsEnrolled.textContent = enrolledCourses.length;
            statsCompleted.textContent = completedCount;
            inputName.value = profile.name;
            inputEmail.value = profile.email;
            inputEmail.readOnly = true; 
            inputAvatar.value = (profile.avatarUrl === 'avatar.png') ? '' : profile.avatarUrl;
            inputBio.value = (profile.bio === 'No biography set.') ? '' : profile.bio;
        }

        editBtn.addEventListener('click', () => {
            displaySection.classList.add('hidden');
            editFormSection.classList.remove('hidden');
        });
        function showDisplay() {
            editFormSection.classList.add('hidden');
            displaySection.classList.remove('hidden');
        }
        cancelBtn.addEventListener('click', showDisplay);
        
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault(); 
            const userData = getCurrentUserData();
            const newProfile = {
                ...userData.userProfile, 
                name: inputName.value,
                avatarUrl: inputAvatar.value || 'avatar.png',
                bio: inputBio.value.trim() || 'No biography set.',
            };
            userData.userProfile = newProfile;
            saveCurrentUserData(userData);
            loadProfileData(); 
            showDisplay(); 
        });

        resetBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to reset your profile? This will not un-enroll you from courses.')) {
                const userData = getCurrentUserData();
                userData.userProfile = {
                    name: "User",
                    email: getCurrentUserEmail(),
                    avatarUrl: "avatar.png",
                    bio: "No biography set.",
                    memberSince: userData.userProfile.memberSince 
                };
                saveCurrentUserData(userData);
                loadProfileData(); 
                showDisplay(); 
            }
        });
        loadProfileData();
    }

    /**
     * 8. Accordion setup
     */
    function setupAccordions(container) {
        const accordionTriggers = container.querySelectorAll('.accordion-trigger');
        accordionTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const targetPanel = document.getElementById(trigger.getAttribute('aria-controls'));
                const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
                trigger.setAttribute('aria-expanded', !isExpanded);
                if (isExpanded) {
                    targetPanel.setAttribute('hidden', '');
                } else {
                    targetPanel.removeAttribute('hidden');
                }
            });
        });
    }

    // --- NEW: Certificate Generation Function ---
    /**
     * Opens a new window with a generated certificate
     * @param {string} courseId - The ID of the course
     * @param {string} courseTitle - The title of the course
     */
    function generateCertificate(courseId, courseTitle) {
        const userData = getCurrentUserData();
        const profile = userData.userProfile || { name: "Valued Student" };
        const completionDate = new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // The HTML for the new window
        const certHTML = `
            <html>
            <head>
                <title>Certificate of Completion</title>
                <link rel="preconnect" href="https://fonts.googleapis.com">
                <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
                <link href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
                <style>
                    /* Inlining styles for the new window */
                    body { 
                        background: #f8f9fa; 
                        font-family: 'Nunito Sans', sans-serif; 
                    }
                    .cert-container {
                        font-family: 'Nunito Sans', sans-serif;
                        padding: 50px;
                        border: 10px solid #4a90e2; /* primary-color */
                        width: 700px;
                        margin: 50px auto;
                        text-align: center;
                        background: #fff;
                        color: #2d3748; /* text-color */
                    }
                    .cert-container h1 {
                        font-size: 3rem;
                        font-weight: 800;
                        margin: 0;
                    }
                    .cert-container p {
                        font-size: 1.2rem;
                        color: #718096; /* text-light */
                    }
                    .cert-name {
                        font-size: 2.5rem;
                        color: #4a90e2; /* primary-color */
                        font-weight: 700;
                        margin: 30px 0;
                        border-bottom: 2px solid #e2e8f0; /* border-color */
                        padding-bottom: 20px;
                    }
                    .cert-course {
                        font-size: 1.5rem;
                        font-weight: 600;
                    }
                    .cert-date {
                        margin-top: 40px;
                        color: #718096; /* text-light */
                    }
                </style>
            </head>
            <body>
                <div class="cert-container">
                    <h1>Certificate of Completion</h1>
                    <p>This certificate is awarded to</p>
                    <div class="cert-name">${profile.name}</div>
                    <p>for successfully completing the course</p>
                    <div class="cert-course">${courseTitle}</div>
                    <div class="cert-date">Awarded on: ${completionDate}</div>
                </div>
            </body>
            </html>
        `;

        // Open the new window and write the HTML
        const certWindow = window.open('', '_blank');
        certWindow.document.write(certHTML);
        certWindow.document.close();

        // Wait a moment for assets to load, then trigger the print dialog
        setTimeout(() => {
            certWindow.print();
        }, 500);
    }
    // --- END NEW ---

});