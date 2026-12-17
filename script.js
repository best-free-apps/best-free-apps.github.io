// Показываем заглушку, если иконка приложения отсутствует.
document.querySelectorAll('.app-icon img').forEach((image) => {
    const hideBrokenImage = () => {
        image.hidden = true;
    };

    image.addEventListener('error', hideBrokenImage, { once: true });

    if (image.complete && image.naturalWidth === 0) {
        hideBrokenImage();
    }
});

// Автоматически обновляем год в подвале сайта.
const year = document.getElementById('year');

if (year) {
    year.textContent = new Date().getFullYear();
}