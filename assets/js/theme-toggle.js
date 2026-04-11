// theme-toggle.js
document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    
    // Check and apply saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemDark)) {
        root.setAttribute('data-theme', 'dark');
    } else {
        root.setAttribute('data-theme', 'light');
    }

    // RTL Application Logic (defined globally so it can be used below)
    const updateRtlUI = (isRtl, rtlBtn) => {
        if (isRtl) {
            document.documentElement.setAttribute('dir', 'rtl');
            document.documentElement.setAttribute('lang', 'ar');
            if (rtlBtn) {
                rtlBtn.className = 'nav-icon-btn active';
                rtlBtn.innerHTML = '<i class="fas fa-language"></i>';
                rtlBtn.title = 'Switch to LTR';
            }
            
            const links = document.getElementsByTagName('link');
            for (let i = 0; i < links.length; i++) {
                if (links[i].href.includes('bootstrap.min.css') && !links[i].href.includes('bootstrap.rtl.min.css')) {
                    links[i].href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css';
                }
            }
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
            document.documentElement.setAttribute('lang', 'en');
            if (rtlBtn) {
                rtlBtn.className = 'nav-icon-btn';
                rtlBtn.innerHTML = '<i class="fas fa-language"></i>';
                rtlBtn.title = 'Switch to RTL';
            }
            
            const links = document.getElementsByTagName('link');
            for (let i = 0; i < links.length; i++) {
                if (links[i].href.includes('bootstrap.rtl.min.css')) {
                    links[i].href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css';
                }
            }
        }
    };

    // Apply saved RTL state
    const savedRtl = localStorage.getItem('rtl');
    updateRtlUI(savedRtl === 'true', null);

    // Set up Theme Toggles
    const themeToggles = document.querySelectorAll('[id^="themeToggle"]');
    
    const updateThemeButtons = (theme) => {
        themeToggles.forEach(btn => {
            btn.classList.add('nav-icon-btn');
            if (theme === 'dark') {
                btn.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                btn.innerHTML = '<i class="fas fa-moon"></i>';
            }
        });
    };

    updateThemeButtons(root.getAttribute('data-theme'));

    themeToggles.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const currentTheme = root.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeButtons(newTheme);
        });
    });

    // Set up RTL toggles
    const rtlToggles = document.querySelectorAll('[id^="rtlToggle"]');
    
    // Check if we need to inject an RTL toggle for any theme toggle that's in a nav-item
    themeToggles.forEach(themeToggle => {
        const themeToggleItem = themeToggle.parentElement;
        if (themeToggleItem && themeToggleItem.classList.contains('nav-item')) {
            // Check if there's already an RTL toggle in this nav or nearby
            const parent = themeToggleItem.parentNode;
            if (!parent.querySelector('[id^="rtlToggle"]')) {
                const rtlLi = document.createElement('li');
                rtlLi.className = 'nav-item ms-xl-2 me-xl-1 mb-3 mb-xl-0 d-flex align-items-center';
                
                const rtlBtn = document.createElement('button');
                rtlBtn.id = 'rtlToggleAuto';
                rtlBtn.className = 'nav-icon-btn';
                rtlBtn.innerHTML = '<i class="fas fa-language"></i>';
                
                rtlLi.appendChild(rtlBtn);
                parent.insertBefore(rtlLi, themeToggleItem);
            }
        }
    });

    // Re-select in case we injected
    const allRtlToggles = document.querySelectorAll('[id^="rtlToggle"]');

    const updateAllRtlUI = (isRtl) => {
        updateRtlUI(isRtl, null); // Update document state
        allRtlToggles.forEach(btn => {
            if (isRtl) {
                btn.className = 'nav-icon-btn active';
                btn.innerHTML = '<i class="fas fa-language"></i>';
                btn.title = 'Switch to LTR';
            } else {
                btn.className = 'nav-icon-btn';
                btn.innerHTML = '<i class="fas fa-language"></i>';
                btn.title = 'Switch to RTL';
            }
        });
    };

    // Initial state
    updateAllRtlUI(savedRtl === 'true');

    allRtlToggles.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
            const newRtl = !isRtl;
            localStorage.setItem('rtl', newRtl.toString());
            updateAllRtlUI(newRtl);
        });
    });
});
