const modeButton = document.getElementById('mode');

if (modeButton) {
    modeButton.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        modeButton.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    });
}
