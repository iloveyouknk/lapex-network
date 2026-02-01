const SERVER_IP = "play.lapexnw.com.tr";

// Language Data
const langData = {
    tr: {
        nav: ["Anasayfa", "Lapex Client", "Kurallar", "Destek"],
        hero: {
            badge: "ONLINE • 1.8 - 1.20",
            title: "EŞSİZ PVP",
            desc: "Türkiye'nin en gelişmiş altyapısına sahip practice sunucusu. Sınırları zorla.",
            copy: "Kopyala",
            discord: "DISCORD"
        },
        features: {
            title: "NEDEN LAPEX?",
            cards: [
                { title: "01. PERFORMANS", desc: "Optimize edilmiş makine parkuru ile sıfır gecikme." },
                { title: "02. KORUMA", desc: "Özel geliştirilmiş anti-cheat yazılımı." },
                { title: "03. TOPLULUK", desc: "Saygılı ve rekabetçi oyuncu kitlesi." }
            ]
        },
        stats: {
            players: "OYUNCU AKTİF",
            ping: "ORTALAMA PING"
        },
        footer: {
            terms: "Hizmet Şartları",
            privacy: "Gizlilik Politikası"
        }
    },
    en: {
        nav: ["Home", "Lapex Client", "Rules", "Support"],
        hero: {
            badge: "ONLINE • 1.8 - 1.20",
            title: "UNIQUE PVP",
            desc: "Turkey's most advanced practice server infrastructure. Push the limits.",
            copy: "Copy IP",
            discord: "DISCORD"
        },
        features: {
            title: "WHY LAPEX?",
            cards: [
                { title: "01. PERFORMANCE", desc: "Zero lag with optimized server infrastructure." },
                { title: "02. PROTECTION", desc: "Custom developed anti-cheat software." },
                { title: "03. COMMUNITY", desc: "Respectful and competitive player base." }
            ]
        },
        stats: {
            players: "PLAYERS ONLINE",
            ping: "AVERAGE PING"
        },
        footer: {
            terms: "Terms of Service",
            privacy: "Privacy Policy"
        }
    }
};

let currentLang = localStorage.getItem('lang') || 'tr';
let isGrayscale = localStorage.getItem('theme') === 'grayscale';

// DOM Elements
const langToggle = document.getElementById('lang-toggle');
const themeToggle = document.getElementById('theme-toggle');

// Initialize
function init() {
    setLanguage(currentLang);
    setTheme(isGrayscale);

    // Status Fetch
    updatePlayerCount();

    // GSAP Animations
    initAnimations();
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    const data = langData[lang];

    // Navbar
    const navItems = document.querySelectorAll('.nav-item:not([href^="http"])'); // Simple selector, typically needs specific IDs for robustness, fitting for now
    if (navItems.length >= 3) {
        navItems[0].innerText = data.nav[0];
        navItems[1].innerText = data.nav[1];
        navItems[2].innerText = data.nav[2];
        // Destek usually is external link, skipping text change or handle if needed
    }
    document.getElementById('lang-toggle').innerText = lang.toUpperCase();

    // Hero
    const heroTitle = document.querySelector('.glitch-text');
    if (heroTitle) {
        heroTitle.innerText = data.hero.title;
        heroTitle.setAttribute('data-text', data.hero.title);
        document.querySelector('.hero p').innerText = data.hero.desc;
    }

    // Features
    const featureTitle = document.querySelector('.section-badge');
    if (featureTitle) featureTitle.innerText = data.features.title;

    const cards = document.querySelectorAll('.card');
    if (cards.length > 0) {
        cards.forEach((card, i) => {
            if (data.features.cards[i]) {
                card.querySelector('h3').innerText = data.features.cards[i].title;
                card.querySelector('p').innerText = data.features.cards[i].desc;
            }
        });
    }

    // Footer
    const footerLinks = document.querySelectorAll('.footer-inner a[href$=".html"]');
    if (footerLinks.length >= 2) {
        footerLinks[0].innerText = data.footer.terms;
        footerLinks[1].innerText = data.footer.privacy;
    }
}

function setTheme(grayscale) {
    isGrayscale = grayscale;
    localStorage.setItem('theme', grayscale ? 'grayscale' : 'normal');

    if (grayscale) {
        document.body.classList.add('grayscale-mode');
    } else {
        document.body.classList.remove('grayscale-mode');
    }
}

// Event Listeners
if (langToggle) {
    langToggle.addEventListener('click', () => {
        setLanguage(currentLang === 'tr' ? 'en' : 'tr');
    });
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        setTheme(!isGrayscale);
    });
}

function copyIP() {
    navigator.clipboard.writeText(SERVER_IP);
    const btnText = document.getElementById('ip-text');
    const original = btnText.innerText;

    btnText.innerText = currentLang === 'tr' ? "KOPYALANDI!" : "COPIED!";

    setTimeout(() => {
        btnText.innerText = SERVER_IP;
    }, 2000);
}

async function updatePlayerCount() {
    try {
        const response = await fetch(`https://api.mcsrvstat.us/3/${SERVER_IP}`);
        const data = await response.json();
        const count = data.online ? data.players.online : 0;
        document.getElementById('player-count').innerText = count;
    } catch {
        document.getElementById('player-count').innerText = "-";
    }
}

function initAnimations() {
    // Basic GSAP interactions
    if (typeof gsap !== 'undefined') {
        gsap.utils.toArray('.card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, { scale: 1.02, duration: 0.3 });
            });
            card.addEventListener('mouseleave', () => {
                gsap.to(card, { scale: 1, duration: 0.3 });
            });
        });

        // Cube rotation tracking mouse (subtle)
        document.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.clientX) / 50;
            const y = (window.innerHeight / 2 - e.clientY) / 50;

            gsap.to('.cube-wrapper', {
                rotationY: x,
                rotationX: y,
                duration: 1
            });
        });
    }
}

document.addEventListener('DOMContentLoaded', init);
