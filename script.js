document.addEventListener('DOMContentLoaded', function() {
    const menuIcon = document.querySelector('.menu-toggle'); // changed from .menu-icon
    const closeBtn = document.querySelector('.close-sidebar'); // changed from .close-btn
    const navMenu = document.querySelector('ul');

    menuIcon.addEventListener('click', function() {
        navMenu.classList.add('sidebar-open');
        menuIcon.style.display = 'none';
        closeBtn.style.display = 'block';
    });

    closeBtn.addEventListener('click', function() {
        navMenu.classList.remove('sidebar-open');
        closeBtn.style.display = 'none';
        menuIcon.style.display = 'block';
    });
});