/* =============================================
   ABOUT.JS — скрипт страницы «Обо мне»
   Подключается ПОСЛЕ script.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* ---- Sticky header shadow on scroll ---- */
    const header = document.querySelector('.header--sticky');
    if (header) {
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 10);
        }, { passive: true });
    }

    /* ---- Попап ---- */
    const bonusBtn     = document.getElementById('bonusBtn');
    const popupOverlay = document.getElementById('popupOverlay');
    const popupClose   = document.getElementById('popupClose');

    function openPopup() {
        popupOverlay.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        // Фокус внутрь попапа для доступности
        setTimeout(() => popupClose && popupClose.focus(), 50);
    }

    function closePopup() {
        popupOverlay.classList.remove('is-open');
        document.body.style.overflow = '';
    }

    if (bonusBtn)     bonusBtn.addEventListener('click', openPopup);
    if (popupClose)   popupClose.addEventListener('click', closePopup);

    // Закрытие кликом по оверлею (вне попапа)
    if (popupOverlay) {
        popupOverlay.addEventListener('click', (e) => {
            if (e.target === popupOverlay) closePopup();
        });
    }

    // Закрытие клавишей Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && popupOverlay?.classList.contains('is-open')) {
            closePopup();
        }
    });

    /* ---- Анимация появления секций при скролле ---- */
    const sections = document.querySelectorAll('.about-main section');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('section-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        sections.forEach((section, i) => {
            section.style.transitionDelay = `${i * 0.05}s`;
            section.classList.add('section-hidden');
            observer.observe(section);
        });
    }

});
