(function() {
    'use strict';

    // ── DOM refs ──
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const showPasswordCheckbox = document.getElementById('showPasswordCheckbox');
    const togglePasswordBtn = document.getElementById('togglePasswordBtn');
    const passwordEyeIcon = document.getElementById('passwordEyeIcon');
    const loginForm = document.getElementById('loginForm');
    const toast = document.getElementById('toastMessage');
    const forgotLink = document.getElementById('forgotPasswordLink');
    const signupLink = document.getElementById('signupLink');

    // ── Toggle password visibility (both checkbox & button) ──
    function setPasswordVisibility(visible) {
        if (visible) {
            passwordInput.type = 'text';
            passwordEyeIcon.className = 'fas fa-eye-slash';
        } else {
            passwordInput.type = 'password';
            passwordEyeIcon.className = 'fas fa-eye';
        }
        // keep checkbox in sync
        showPasswordCheckbox.checked = visible;
    }

    // checkbox → toggle
    showPasswordCheckbox.addEventListener('change', function(e) {
        setPasswordVisibility(e.target.checked);
    });

    // button (eye) → toggle
    togglePasswordBtn.addEventListener('click', function() {
        const isVisible = passwordInput.type === 'text';
        setPasswordVisibility(!isVisible);
    });

    // ── Show toast message ──
    function showToast(msg, duration = 2800) {
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => {
            toast.classList.remove('show');
        }, duration);
    }

    // ── Form submit ──
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        if (!email) {
            showToast('Please enter your email address.');
            emailInput.focus();
            return;
        }
        if (!password) {
            showToast('Please enter your password.');
            passwordInput.focus();
            return;
        }

        // Simple email format check
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast('Please enter a valid email address.');
            emailInput.focus();
            return;
        }

        // ── Success simulation ──
        showToast('✓ Signed in successfully! (demo)', 2200);
        console.log('Login attempt:', { email, password });
        // In a real app you would send this to your backend.
    });

    // ── Forgot password / Sign up (demo) ──
    forgotLink.addEventListener('click', function(e) {
        e.preventDefault();
        showToast('🔐 Password reset link sent to your email (demo)', 2500);
    });

    signupLink.addEventListener('click', function(e) {
        e.preventDefault();
        showToast('📝 Redirecting to sign-up page… (demo)', 2000);
    });

    // ── Optional: close toast on outside click ──
    document.addEventListener('click', function(e) {
        if (toast.classList.contains('show') && !toast.contains(e.target) && !loginForm.contains(e.target)) {
            toast.classList.remove('show');
        }
    });

    // ── init: ensure password is hidden ──
    setPasswordVisibility(false);

    // ── extra: clear toast on focus ──
    emailInput.addEventListener('focus', () => toast.classList.remove('show'));
    passwordInput.addEventListener('focus', () => toast.classList.remove('show'));

})();