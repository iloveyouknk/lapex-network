// Language System
const langToggle = document.getElementById('lang-toggle');
let currentLang = localStorage.getItem('lang') || 'tr';

// Set initial language
setLanguage(currentLang);

// Toggle language
langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'tr' ? 'en' : 'tr';
    setLanguage(currentLang);
    localStorage.setItem('lang', currentLang);
});

function setLanguage(lang) {
    langToggle.textContent = lang.toUpperCase();

    // Update all elements with data-tr and data-en attributes
    document.querySelectorAll('[data-tr][data-en]').forEach(el => {
        if (lang === 'tr') {
            el.textContent = el.getAttribute('data-tr');
        } else {
            el.textContent = el.getAttribute('data-en');
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-placeholder-tr][data-placeholder-en]').forEach(el => {
        if (lang === 'tr') {
            el.placeholder = el.getAttribute('data-placeholder-tr');
        } else {
            el.placeholder = el.getAttribute('data-placeholder-en');
        }
    });
}
