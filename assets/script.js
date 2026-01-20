
// Loading Screen
let leafletReady = false;
let domReady = false;

function checkReady() {
    if (leafletReady && domReady) {
        setTimeout(() => {
            document.getElementById('loadingScreen').classList.add('hidden');
        }, 500);
    }
}

// Check if Leaflet is loaded
const checkLeaflet = setInterval(() => {
    if (typeof L !== 'undefined') {
        leafletReady = true;
        clearInterval(checkLeaflet);
        initMap();
        checkReady();
    }
}, 100);

// DOM Ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        domReady = true;
        checkReady();
    });
} else {
    domReady = true;
    checkReady();
}

// Intersection Observer for Reveal
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ========================================
// INTERACTIVE GIS MAP - EMBED WEB GIS
// ========================================
function initMap() {
    // Ganti path di bawah dengan path folder Web GIS kamu
    // Contoh struktur: qgis2web_2026_01_07-11_19_50_479858/index.html
    const webgisPath = 'data/peta.html';

    // Embed Web GIS menggunakan iframe
    const mapContainer = document.getElementById('map');
    mapContainer.innerHTML = `
                <iframe src="${webgisPath}" 
                        title="Interactive GIS Map"
                        allow="geolocation">
                </iframe>
            `;

    console.log('✅ Web GIS Map loaded successfully!');
}

// Search Filter
try {
    const clinicSearch = document.getElementById('clinicSearch');
    if (clinicSearch) {
        clinicSearch.addEventListener('input', function (e) {
            const term = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.clinic-card');
            cards.forEach(card => {
                const text = card.innerText.toLowerCase();
                card.style.display = text.includes(term) ? 'flex' : 'none';
            });
        });
    }
} catch (e) {
    console.log("Search input not found, skipping search filter logic.");
}

// Slider Controls
const clinicGrid = document.getElementById('clinicGrid');
document.getElementById('prevBtn').addEventListener('click', () => {
    clinicGrid.scrollBy({ left: -380, behavior: 'smooth' });
});
document.getElementById('nextBtn').addEventListener('click', () => {
    clinicGrid.scrollBy({ left: 380, behavior: 'smooth' });
});


// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Simple Active Link Update
    const sections = ['home', 'about', 'directory', 'maps', 'tools'];
    let current = 'home';

    sections.forEach(id => {
        const section = document.getElementById(id);
        if (section) {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = id;
            }
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Mobile Menu Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.querySelector('i').classList.toggle('fa-bars');
        navToggle.querySelector('i').classList.toggle('fa-times');
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.querySelector('i').classList.add('fa-bars');
            navToggle.querySelector('i').classList.remove('fa-times');
        });
    });
}
