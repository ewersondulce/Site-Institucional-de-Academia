document.addEventListener("DOMContentLoaded", function() {

    // 1. NAVIGATION LOGIC (Existing code)
    const navCollapse = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.navbar-collapse .nav-link, .navbar-collapse .btn');
    navLinks.forEach((l) => {
        l.addEventListener('click', () => {
            if (navCollapse.classList.contains('show')) {
                new bootstrap.Collapse(navCollapse).hide();
            }
        });
    });

    // 2. FORM VALIDATION LOGIC (New code)
    const joinForm = document.getElementById('joinForm');
    const successMsg = document.getElementById('successMessage');
    const phoneInput = document.getElementById('floatingPhone');

    // Helper: Real-time number input restriction for Phone field
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            // Remove any non-numeric characters immediately
            this.value = this.value.replace(/[^0-9]/g, '');
        });
    }

    if (joinForm) {
        joinForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Stop page reload

            let isValid = true;

            // Get Elements
            const name = document.getElementById('floatingName');
            const email = document.getElementById('floatingEmail');
            const goal = document.getElementById('goalSelect');

            // Reset previous error styles
            [name, email, phoneInput, goal].forEach(el => el.classList.remove('is-invalid'));

            // A. Name Validation
            if (name.value.trim() === "") {
                name.classList.add('is-invalid');
                isValid = false;
            }

            // B. Email Validation (Simple Regex)
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email.value)) {
                email.classList.add('is-invalid');
                isValid = false;
            }

            // C. Phone Validation (Must be exactly 10 digits)
            if (phoneInput.value.length !== 10) {
                phoneInput.classList.add('is-invalid');
                isValid = false;
            }

            // D. Dropdown Validation
            if (goal.value === "") {
                goal.classList.add('is-invalid');
                isValid = false;
            }

            // If everything is valid
            if (isValid) {
                // Simulate API delay
                const btn = document.getElementById('submitBtn');
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...';
                btn.disabled = true;

                setTimeout(() => {
                    // Hide form, Show success
                    joinForm.classList.add('d-none');
                    successMsg.classList.remove('d-none');
                }, 1500);
            }
        });
    }
});