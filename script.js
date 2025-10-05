document.addEventListener('DOMContentLoaded', function() {
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const mobileNav = document.getElementById('mobile-nav');
    const closeBtn = document.getElementById('close-btn');

    // Function to open the mobile menu
    const openMenu = () => {
        mobileNav.classList.add('active');
    };

    // Function to close the mobile menu
    const closeMenu = () => {
        mobileNav.classList.remove('active');
    };

    // Event listeners
    hamburgerMenu.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);

    // Close menu when clicking a link inside it
    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
});