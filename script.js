const toggleButton = document.getElementById('theme-toggle');

toggleButton.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    
    if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        toggleButton.textContent = '🌙';
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        toggleButton.textContent = '☀️';
    }
});
