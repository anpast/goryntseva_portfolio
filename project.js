/* =============================================
   PROJECT.JS — скрипт страницы проекта
   Подключается ПОСЛЕ script.js
   ============================================= */

/* Список всех проектов по порядку */
const PROJECTS = [
    'project1.html',
    'project2.html',
    'project3.html',
    'project4.html',
    'project5.html',
];

document.addEventListener('DOMContentLoaded', () => {

    /* ---- Sticky header shadow ---- */
    const header = document.querySelector('.header--sticky');
    if (header) {
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 10);
        }, { passive: true });
    }

    /* ---- Динамические ссылки стрелок ---- */
    const currentPage = location.pathname.split('/').pop() || 'project1.html';
    const currentIdx  = PROJECTS.indexOf(currentPage);

    if (currentIdx !== -1) {
        const prevIdx = (currentIdx - 1 + PROJECTS.length) % PROJECTS.length;
        const nextIdx = (currentIdx + 1) % PROJECTS.length;

        const prevBtn = document.getElementById('prevProject');
        const nextBtn = document.getElementById('nextProject');

        if (prevBtn) prevBtn.href = PROJECTS[prevIdx];
        if (nextBtn) nextBtn.href = PROJECTS[nextIdx];
    }

    /* ---- Анимация появления секций ---- */
    const sections = document.querySelectorAll('.project-main section');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('section-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        sections.forEach((section, i) => {
            section.style.transitionDelay = `${i * 0.05}s`;
            section.classList.add('section-hidden');
            observer.observe(section);
        });
    }

    /* ---- Lazy-load галереи (плавное появление) ---- */
    const galleryImg = document.querySelector('.project-gallery__image');
    if (galleryImg) {
        if (galleryImg.complete) {
            galleryImg.classList.add('loaded');
        } else {
            galleryImg.addEventListener('load', () => galleryImg.classList.add('loaded'));
        }
    }

    /* ---- Свайп на мобильных (влево/вправо) ---- */
    let touchStartX = 0;

    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(dx) < 60) return; // слишком короткий свайп

        const prevBtn = document.getElementById('prevProject');
        const nextBtn = document.getElementById('nextProject');

        if (dx > 0 && prevBtn) {
            // свайп вправо → предыдущий проект
            window.location.href = prevBtn.href;
        } else if (dx < 0 && nextBtn) {
            // свайп влево → следующий проект
            window.location.href = nextBtn.href;
        }
    }, { passive: true });

    /* ---- Навигация стрелками клавиатуры ← → ---- */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            const prevBtn = document.getElementById('prevProject');
            if (prevBtn) window.location.href = prevBtn.href;
        }
        if (e.key === 'ArrowRight') {
            const nextBtn = document.getElementById('nextProject');
            if (nextBtn) window.location.href = nextBtn.href;
        }
    });

});
