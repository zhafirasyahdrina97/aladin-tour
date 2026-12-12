
// ========================================
// ALADIN TOUR - MAIN JAVASCRIPT
// ========================================


// 1. DARK MODE
const root = document.documentElement;
const themeBtn = document.querySelector('#themeToggle');
const savedTheme = localStorage.getItem('aladin-theme');

if (savedTheme) {
    if (savedTheme === 'dark') {
        root.dataset.theme = 'dark';
    } else {
        delete root.dataset.theme;
    }
}

if (themeBtn) {
    themeBtn.textContent =
        root.dataset.theme === 'dark' ? '☀' : '☾';

    themeBtn.addEventListener('click', () => {
        const next =
            root.dataset.theme === 'dark' ? 'light' : 'dark';

        if (next === 'light') {
            delete root.dataset.theme;
        } else {
            root.dataset.theme = next;
        }

        localStorage.setItem('aladin-theme', next);
        themeBtn.textContent = next === 'dark' ? '☀' : '☾';
    });
}


// 2. MOBILE MENU
const menu = document.querySelector('#menuToggle');

menu?.addEventListener('click', () => {
    document.body.classList.toggle('mobile-open');
});


// 3. ACTIVE NAVIGATION
document.querySelectorAll('.navlinks a').forEach(a => {
    if (
        a.pathname === location.pathname ||
        (
            a.getAttribute('href') === 'index.html' &&
            location.pathname.endsWith('/')
        )
    ) {
        a.classList.add('active');
    }
});


// 4. SCROLL REVEAL ANIMATION
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
} else {
    document.querySelectorAll('.reveal').forEach(el => {
        el.classList.add('visible');
    });
}


// 5. INFOGRAPHIC BAR CHART ANIMATION
const bars = document.querySelectorAll('.bar');

if ('IntersectionObserver' in window) {
    const barsObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    bar.style.width = bar.dataset.width || '0%';
                    barsObserver.unobserve(bar);
                }
            });
        },
        { threshold: 0.4 }
    );

    bars.forEach(bar => {
        barsObserver.observe(bar);
    });
} else {
    bars.forEach(bar => {
        bar.style.width = bar.dataset.width || '0%';
    });
}


// 6. FILTER WAWASAN DIGITAL
// Menggunakan .chart-card sesuai HTML lama

const filterButtons = document.querySelectorAll('.filter-btn');
const chartCards = document.querySelectorAll('.chart-card');

if (filterButtons.length > 0 && chartCards.length > 0) {

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {

            const filter = button.dataset.filter;

            // Tombol aktif
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
            });

            button.classList.add('active');

            // Filter kartu grafik
            chartCards.forEach(card => {
                const category = card.dataset.category;

                if (filter === 'all' || category === filter) {
                    card.hidden = false;
                } else {
                    card.hidden = true;
                }
            });
        });
    });
}


// 7. BACK TO TOP
const back = document.querySelector('.backtop');

window.addEventListener('scroll', () => {
    back?.classList.toggle('show', window.scrollY > 450);
});

back?.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


// 8. CONTACT FORM
const form = document.querySelector('#contactForm');

form?.addEventListener('submit', e => {
    e.preventDefault();

    const data = new FormData(form);

    const name = data.get('name');
    const message = data.get('message');
    const email = data.get('email');

    const msg =
        `Halo Aladin Tour, saya ${name}. ${message} Email: ${email}`;

    const url =
        'https://wa.me/?text=' + encodeURIComponent(msg);

    const notice = document.querySelector('.notice');

    if (notice) {
        notice.classList.add('show');
        notice.textContent =
            'Pesan siap dikirim melalui WhatsApp. Jendela WhatsApp akan dibuka.';
    }

    window.open(url, '_blank');
    form.reset();
});
