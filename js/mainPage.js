// Scroll Reveal Animations
window.sr = ScrollReveal({
    distance: '60px',
    duration: 1500,
    delay: 200,
    reset: false
});

// home section
sr.reveal('#home', { origin: 'top' });

// banks section
sr.reveal('.banks-heading', { origin: 'bottom', interval: 100 });
sr.reveal('#banks h4', { origin: 'bottom', interval: 100 });
sr.reveal('.banks-logos img', { origin: 'bottom', interval: 100 });

// achievements section
sr.reveal('.achievements-item', { origin: 'left', interval: 150 });

// cta section
sr.reveal('#cta', { origin: 'bottom' });

// random section
sr.reveal('#random', { origin: 'bottom' });

// compare section
sr.reveal('.compare-div', { origin: 'bottom' });

// customer section
sr.reveal('#customer', { origin: 'left' });

// review section
sr.reveal('.review-box', { origin: 'bottom', interval: 200 });

// apply process section
sr.reveal('.process-container', { origin: 'left', interval: 150 });

// apply section
sr.reveal('#Apply-now', { origin: 'left', interval: 150 });

// faq section
sr.reveal('#FAQ', { origin: 'bottom', interval: 150 });