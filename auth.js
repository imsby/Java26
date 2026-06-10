function requireLogin() {
    if (!localStorage.getItem('isLogin')) {
        window.location.replace('login.html');
        return false;
    }
    initSidebar();
    return true;
}

function initSidebar() {
    const name = localStorage.getItem('displayName') || localStorage.getItem('username') || '用户';
    const avatar = document.getElementById('userAvatar');
    const nameEl = document.getElementById('userName');
    if (avatar) avatar.textContent = name.charAt(0).toUpperCase();
    if (nameEl) nameEl.textContent = name;
}

function logout() {
    localStorage.removeItem('isLogin');
    localStorage.removeItem('username');
    localStorage.removeItem('displayName');
    window.location.replace('login.html');
}
