// Scroll Reveal Animations
window.sr = ScrollReveal({
    distance: '60px',
    duration: 1500,
    delay: 200,
    reset: false
});

// header section
sr.reveal('#header', { origin: 'top' });

// mission-vision section
sr.reveal('#mission-vision', { origin: 'bottom', interval: 100 });

// achievements-about section
sr.reveal('#achievements-about', { origin: 'bottom', interval: 100 });

// why-us section
sr.reveal('#why-us', { origin: 'bottom', interval: 100 });

// mini-faq section
sr.reveal('#mini-faq', { origin: 'bottom', interval: 100 });