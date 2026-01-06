document.addEventListener('DOMContentLoaded', () => {

    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const errorMessage = document.getElementById('error-message');

    // Check if user is already logged in
    if (sessionStorage.getItem('loggedInUserEmail')) {
        window.location.href = 'index.html';
    }

    // Signup Logic 
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const pass = document.getElementById('signup-password').value;

            // Get existing users or initialize empty array
            const users = JSON.parse(localStorage.getItem('users')) || [];

            // Check if user already exists
            const userExists = users.find(user => user.email === email);
            if (userExists) {
                errorMessage.textContent = 'User with this email already exists.';
                return;
            }

            // 1. Add new user to the users list
            users.push({ name, email, pass });
            localStorage.setItem('users', JSON.stringify(users));

            // 2. *** MODIFIED: Create the data object for the new user ***
            const masterData = JSON.parse(localStorage.getItem('eLearningData')) || {};
            
            // Get today's date for "memberSince"
            const joinDate = new Date().toLocaleDateString('en-US', {
                year: 'numeric', month: 'long', day: 'numeric'
            });

            // Create the default data structure for this new user
            masterData[email] = {
                userProfile: {
                    name: name,
                    email: email,
                    avatarUrl: "avatar.png",
                    bio: "No biography set.",
                    memberSince: joinDate
                },
                enrolledCourses: [],
                courseProgress: {},
                points: 0,
                dailyChallenge: { // This is for the LOGIN STREAK
                    lastCompleted: null, // Stores "YYYY-MM-DD"
                    streak: 0
                },
                // --- NEW: Add fields for the challenge QUESTION ---
                lastChallengeAnsweredDate: null,
                lastChallengeAnsweredId: null
                // --- END NEW ---
            };
            
            // Save the master data object back to localStorage
            localStorage.setItem('eLearningData', JSON.stringify(masterData));
            // *** END MODIFIED ***

            // Redirect to login page
            window.location.href = 'login.html';
        });
    }

    //  Login Logic
    if (loginForm) {
        // ... (Login logic remains unchanged) ...
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const pass = document.getElementById('login-password').value;

            const users = JSON.parse(localStorage.getItem('users')) || [];

            const user = users.find(user => user.email === email && user.pass === pass);

            if (user) {
                // Success! Store email in session storage
                sessionStorage.setItem('loggedInUserEmail', user.email);
                window.location.href = 'index.html';
            } else {
                errorMessage.textContent = 'Invalid email or password.';
            }
        });
    }
});