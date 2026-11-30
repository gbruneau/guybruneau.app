const audio = new Audio('assets/audio/human_error.flac');
audio.preload = 'auto';

window.addEventListener('DOMContentLoaded', () => {
    audio.play().catch(() => {
        // Autoplay blocked: play on the user's first interaction instead
        document.body.addEventListener('click', () => audio.play(), { once: true });
    });
});
