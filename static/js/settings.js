document.addEventListener('DOMContentLoaded', function() {
    const menuIcon = document.getElementById('menuIcon');
    const sidebarMenu = document.getElementById('sidebarMenu');
    const darkModeBtn = document.getElementById('darkModeBtn');
    const disableAnimationsBtn = document.getElementById('disableAnimationsBtn');
    const switchVersionBtn = document.getElementById('switchVersionBtn');
    const telegramFeaturesBtn = document.getElementById('telegramFeaturesBtn');
    const reportBugBtn = document.getElementById('reportBugBtn');
    const installAppBtn = document.getElementById('installAppBtn');
    const addAccountBtn = document.getElementById('addAccountBtn');
    const savedMessagesBtn = document.getElementById('savedMessagesBtn');
    const archivedChatsBtn = document.getElementById('archivedChatsBtn');
    const myStoriesBtn = document.getElementById('myStoriesBtn');
    const contactsBtn = document.getElementById('contactsBtn');
    const walletBtn = document.getElementById('walletBtn');
    const settingsBtn = document.getElementById('settingsBtn');
    const darkModeSwitch = document.getElementById('darkModeSwitch');
    const animationsSwitch = document.getElementById('animationsSwitch');
    const hidePhoneSwitch = document.getElementById('hidePhoneSwitch');
    const logoutBtn = document.getElementById('logoutBtn');

    if (menuIcon && sidebarMenu) {
        menuIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            sidebarMenu.classList.toggle('show');
        });
        document.addEventListener('click', function(e) {
            if (!sidebarMenu.contains(e.target) && !menuIcon.contains(e.target)) {
                sidebarMenu.classList.remove('show');
            }
        });
    }

    function applyTheme(theme) {
        const isLight = theme === 'light';
        document.body.classList.toggle('light-theme', isLight);
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        const sunIcon = document.querySelector('#themeToggle .fa-sun');
        const moonIcon = document.querySelector('#themeToggle .fa-moon');
        if (sunIcon) sunIcon.style.display = isLight ? 'none' : 'inline-block';
        if (moonIcon) moonIcon.style.display = isLight ? 'inline-block' : 'none';
        if (darkModeSwitch) darkModeSwitch.checked = !isLight;
    }

    function currentTheme() {
        return document.body.classList.contains('light-theme') ? 'light' : 'dark';
    }

    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', () => {
            applyTheme(currentTheme() === 'light' ? 'dark' : 'light');
        });
    }

    if (disableAnimationsBtn) {
        disableAnimationsBtn.addEventListener('click', () => {
            document.body.classList.toggle('no-animations');
            localStorage.setItem('noAnimations', document.body.classList.contains('no-animations'));
            if (animationsSwitch) animationsSwitch.checked = document.body.classList.contains('no-animations');
        });
    }

    if (localStorage.getItem('noAnimations') === 'true') {
        document.body.classList.add('no-animations');
    }

    if (switchVersionBtn) {
        switchVersionBtn.addEventListener('click', () => {
            alert('Switch to A version (demo)');
        });
    }

    if (telegramFeaturesBtn) {
        telegramFeaturesBtn.addEventListener('click', () => {
            alert('Telegram Features');
        });
    }

    if (reportBugBtn) {
        reportBugBtn.addEventListener('click', () => {
            window.location.href = '/complaint/';
        });
    }

    if (installAppBtn) {
        installAppBtn.addEventListener('click', () => {
            alert('Install App (PWA)');
        });
    }

    if (addAccountBtn) {
        addAccountBtn.addEventListener('click', () => {
            window.location.href = '/profile/settings/';
        });
    }

    if (savedMessagesBtn) {
        savedMessagesBtn.addEventListener('click', () => {
            window.location.href = '/saved-messages/';
        });
    }

    if (archivedChatsBtn) {
        archivedChatsBtn.addEventListener('click', () => {
            window.location.href = '/archived-chats/';
        });
    }

    if (myStoriesBtn) {
        myStoriesBtn.addEventListener('click', () => {
            window.location.href = '/my-stories/';
        });
    }

    if (contactsBtn) {
        contactsBtn.addEventListener('click', () => {
            window.location.href = '/contacts/';
        });
    }

    if (walletBtn) {
        walletBtn.addEventListener('click', () => {
            window.location.href = '/wallet/';
        });
    }

    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            window.location.href = '/settings/';
        });
    }

    if (darkModeSwitch) {
        darkModeSwitch.checked = currentTheme() !== 'light';
        darkModeSwitch.addEventListener('change', function() {
            applyTheme(this.checked ? 'dark' : 'light');
        });
    }

    if (animationsSwitch) {
        const noAnimations = localStorage.getItem('noAnimations') === 'true';
        document.body.classList.toggle('no-animations', noAnimations);
        animationsSwitch.checked = noAnimations;
        animationsSwitch.addEventListener('change', function() {
            document.body.classList.toggle('no-animations', this.checked);
            localStorage.setItem('noAnimations', this.checked);
        });
    }

    if (hidePhoneSwitch) {
        fetch('/api/user-profile/')
            .then(res => res.json())
            .then(data => {
                hidePhoneSwitch.checked = data.hide_phone || false;
            });
        hidePhoneSwitch.addEventListener('change', function() {
            fetch('/api/update-user/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': getCookie('csrftoken')
                },
                body: JSON.stringify({ hide_phone: this.checked })
            });
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            window.location.href = '/logout/';
        });
    }
});

function getCookie(name) {
    let value = null;
    if (document.cookie && document.cookie !== '') {
        document.cookie.split(';').forEach(cookie => {
            const [key, val] = cookie.trim().split('=');
            if (key === name) value = decodeURIComponent(val);
        });
    }
    return value;
}