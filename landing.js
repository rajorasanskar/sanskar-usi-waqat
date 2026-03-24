document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation Logic
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100; // Trigger point offset

        revealElements.forEach((el) => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    // Initial check in case elements are already in view
    revealOnScroll();

    // Attach to scroll event
    window.addEventListener('scroll', revealOnScroll);

    // Parallax Effect for Background Orbs
    const parallaxBg = document.getElementById('parallax-bg');
    
    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20; // max movement 20px
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        
        parallaxBg.style.transform = `translate(${x}px, ${y}px)`;
    });

    // FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(faq => faq.classList.remove('active'));
            
            // Toggle clicked item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
});
