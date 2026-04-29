/* ===== switch.js — Theme Switcher ===== */

const THEMES = {
    light: { file: 'lightTheme.css', label: 'Light Theme' },
    blue:  { file: 'blueTheme.css',  label: 'Blue Theme'  },
    dark:  { file: 'darkTheme.css',  label: 'Dark Theme'  }
};

const STORAGE_KEY = 'elsafa-theme';

/* --- Apply a theme by key --- */
function applyTheme(key) {
    const theme = THEMES[key];
    if (!theme) return;

    // Swap the stylesheet
    const link = document.getElementById('theme-stylesheet');
    if (link) link.href = theme.file;

    // Persist choice
    localStorage.setItem(STORAGE_KEY, key);

    // Update active state on picker buttons
    document.querySelectorAll('.theme-option').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.theme === key);
    });
}

/* --- Build & inject the theme picker dropdown --- */
function buildThemePicker() {
    // Wrapper
    const wrapper = document.createElement('div');
    wrapper.className = 'theme-picker-wrapper';

    // Toggle button
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'theme-toggle-btn';
    toggleBtn.id = 'themeToggleBtn';
    toggleBtn.setAttribute('aria-label', 'Choose theme');
    toggleBtn.textContent = '🎨 Theme';

    // Dropdown panel
    const dropdown = document.createElement('div');
    dropdown.className = 'theme-dropdown';
    dropdown.id = 'themeDropdown';
    dropdown.setAttribute('role', 'menu');

    Object.entries(THEMES).forEach(([key, theme]) => {
        const btn = document.createElement('button');
        btn.className = 'theme-option';
        btn.dataset.theme = key;
        btn.textContent = theme.label;
        btn.setAttribute('role', 'menuitem');
        btn.addEventListener('click', () => {
            applyTheme(key);
            closeDropdown();
        });
        dropdown.appendChild(btn);
    });

    wrapper.appendChild(toggleBtn);
    wrapper.appendChild(dropdown);

    // Insert into header, before the responsive button
    const header = document.querySelector('.header');
    if (header) {
        const respBtn = document.getElementById('response');
        header.insertBefore(wrapper, respBtn || null);
    }

    // Toggle open/close
    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = dropdown.classList.toggle('open');
        toggleBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close when clicking outside
    document.addEventListener('click', closeDropdown);
}

function closeDropdown() {
    const dropdown = document.getElementById('themeDropdown');
    const toggleBtn = document.getElementById('themeToggleBtn');
    if (dropdown) dropdown.classList.remove('open');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
}

/* --- Inject picker styles --- */
function injectPickerStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .theme-picker-wrapper {
            position: relative;
            display: inline-block;
        }
        .theme-toggle-btn {
            background: rgba(255,255,255,0.18);
            color: #fff;
            border: 2px solid rgba(255,255,255,0.5);
            border-radius: 6px;
            padding: 6px 14px;
            font-size: 0.9rem;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.2s, transform 0.15s;
            letter-spacing: 0.5px;
        }
        .theme-toggle-btn:hover {
            background: rgba(255,255,255,0.32);
            transform: translateY(-1px);
        }
        .theme-dropdown {
            display: none;
            position: absolute;
            top: calc(100% + 8px);
            right: 0;
            background: #fff;
            border-radius: 8px;
            box-shadow: 0 6px 20px rgba(0,0,0,0.18);
            overflow: hidden;
            min-width: 170px;
            z-index: 200;
        }
        .theme-dropdown.open { display: block; }
        .theme-option {
            display: block;
            width: 100%;
            padding: 11px 18px;
            background: none;
            border: none;
            text-align: left;
            font-size: 0.95rem;
            font-weight: 600;
            color: #333;
            cursor: pointer;
            transition: background 0.15s;
        }
        .theme-option:hover { background: #f0f0f0; }
        .theme-option.active {
            background: #e8f0fe;
            color: #0a4378;
        }
    `;
    document.head.appendChild(style);
}

/* --- Responsive button wiring --- */
function wireResponsiveBtn() {
    const btn = document.getElementById('response');
    const topNav = document.getElementById('topNav');
    if (btn && topNav) {
        btn.addEventListener('click', () => topNav.classList.toggle('open'));
    }
}

/* --- Init on DOM ready --- */
document.addEventListener('DOMContentLoaded', () => {
    injectPickerStyles();
    buildThemePicker();

    // Load saved theme (default: light)
    const saved = localStorage.getItem(STORAGE_KEY) || 'light';
    applyTheme(saved);

    wireResponsiveBtn();
});
