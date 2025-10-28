// Scroll Reveal Animations
window.sr = ScrollReveal({
    distance: '60px',
    duration: 1500,
    delay: 200,
    reset: false
});

// header section
sr.reveal('#header', { origin: 'top' });

// features section
sr.reveal('#features', { origin: 'bottom', interval: 100 });

// benefits section
sr.reveal('#benefits', { origin: 'bottom', interval: 100 });

// eligibility section
sr.reveal('#eligibility', { origin: 'bottom', interval: 100 });

// documents section
sr.reveal('#documents', { origin: 'bottom', interval: 100 });

// emi-calculator-cta section
sr.reveal('#emi-calculator-cta', { origin: 'left', interval: 100 });