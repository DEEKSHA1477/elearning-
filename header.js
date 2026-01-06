document.addEventListener('DOMContentLoaded', () => {
    const navContainer = document.getElementById('main-nav-container');
    if (!navContainer) return;

    const currentPage = window.location.pathname.split('/').pop();
    const userEmail = sessionStorage.getItem('loggedInUserEmail'); // Get logged in user

    // --- NEW: Get user points ---
    let userPoints = 0;
    if (userEmail) {
        const masterData = JSON.parse(localStorage.getItem('eLearningData')) || {};
        const userData = masterData[userEmail];
        if (userData && userData.points) {
            userPoints = userData.points;
        }
    }
    // --- END NEW ---

    const navLinks = [
        { href: 'index.html', text: 'Home' },
        { href: 'my-courses.html', text: 'My Courses' },
        { href: 'profile.html', text: 'Profile' }
    ];

    let navHTML = '<ul>';
    navLinks.forEach(link => {
        const isActive = (link.href === currentPage);
        navHTML += `
            <li>
                <a href="${link.href}" ${isActive ? 'aria-current="page"' : ''}>
                    ${link.text}
                </a>
            </li>
        `;
    });
    
    // --- MODIFIED: Add user email AND points ---
    if (userEmail) {
        navHTML += `<li class="nav-user-points" id="nav-user-points">${userPoints} Points</li>`;
        navHTML += `<li class="nav-user"><span>${userEmail}</span></li>`;
    }
    navHTML += '<li><a href="#" id="logout-btn">Logout</a></li>';
    // --- END MODIFIED ---

    navHTML += '</ul>';
    navContainer.innerHTML = navHTML;

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('loggedInUserEmail');
            window.location.href = 'login.html';
        });
    }
});