// Add smooth scrolling behavior to all navigation links
document.addEventListener('DOMContentLoaded', () => {
    // Select all links inside the nav bar
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Prevent the default instant jump
            e.preventDefault();

            // Get the target section ID from the href attribute (e.g., "#about" becomes "about")
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                // Scroll to the element smoothly
                window.scrollTo({
                    top: targetElement.offsetTop - 60, // Subtract 60px so the sticky header doesn't cover the title
                    behavior: 'smooth'
                });
            }
        });
    });
});