document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            // Check current display style computed by CSS
            const isHidden = getComputedStyle(navLinks).display === 'none';
            
            if (isHidden) {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '80px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'var(--bg-body)';
                navLinks.style.padding = '2rem';
                navLinks.style.borderBottom = '1px solid var(--glass-border)';
            } else {
                navLinks.style.display = 'none';
            }
        });

        // Reset nav on resize to avoid layout bugs
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                navLinks.style.display = 'flex';
                navLinks.style.position = 'static';
                navLinks.style.flexDirection = 'row';
                navLinks.style.width = 'auto';
                navLinks.style.padding = '0';
                navLinks.style.borderBottom = 'none';
                navLinks.style.background = 'transparent';
            } else {
                navLinks.style.display = 'none';
            }
        });
    }
});