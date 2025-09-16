document.addEventListener('DOMContentLoaded', () => {
    const themeSwitcher = document.getElementById('theme-switcher');
    const body = document.body;
    const sunIcon = 'bi-sun-fill';
    const moonIcon = 'bi-moon-stars-fill';

    const getPreferredTheme = () => {
        const storedTheme = localStorage.getItem('theme');
        if (storedTheme) {
            return storedTheme;
        }
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    };

    const setTheme = (theme) => {
        if (theme === 'dark') {
            body.setAttribute('data-bs-theme', 'dark');
            themeSwitcher.querySelector('i').classList.remove(moonIcon);
            themeSwitcher.querySelector('i').classList.add(sunIcon);
        } else {
            body.setAttribute('data-bs-theme', 'light');
            themeSwitcher.querySelector('i').classList.remove(sunIcon);
            themeSwitcher.querySelector('i').classList.add(moonIcon);
        }
        localStorage.setItem('theme', theme);
    };

    setTheme(getPreferredTheme());

    themeSwitcher.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (!localStorage.getItem('theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
});

