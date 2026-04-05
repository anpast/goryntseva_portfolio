document.addEventListener("DOMContentLoaded", () => {
    // Ждем полной загрузки страницы (картинок, шрифтов)
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        const siteWrapper = document.querySelector('.site-wrapper');
        
        // Добавляем небольшую задержку для красоты
        setTimeout(() => {
            // Прячем прелоадер
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            
            // Показываем контент сайта
            siteWrapper.classList.add('anim-content-show');
        }, 600); 
    });
});