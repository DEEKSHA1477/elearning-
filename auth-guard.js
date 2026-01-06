// This script runs before the page content loads
const loggedInUser = sessionStorage.getItem('loggedInUserEmail');

if (!loggedInUser) {
    // If no user is logged in, redirect to login page
    window.location.href = 'login.html';
}