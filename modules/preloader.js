const preloaderEl = document.createElement("div");
preloaderEl.id = 'preloader';
preloaderEl.innerHTML = '<div class="loader"></div>';
document.body.appendChild(preloaderEl);

export function showPreloader() {
    preloaderEl.classList.add('show');
}

export function hidePreloader() {
    setTimeout(() => {
        preloaderEl.classList.remove('show');
    }, 500);
}