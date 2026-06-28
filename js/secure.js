            document.getElementById("2faToggle").addEventListener("change", function () {
            if (this.checked) {
                alert("2FA Enabled Successfully");
            } else {
                alert("2FA Disabled");
            }
            });


        /* ================== ELEMENTS ================== */
        const otpModal = document.getElementById("otpModal");
        const otpBox = document.querySelector(".otp-box");
        const otpInputs = document.querySelectorAll(".otp-inputs input");
        const twoFaToggle = document.getElementById("2faToggle");
        const timerEl = document.getElementById("timer");
        const resendBtn = document.querySelector(".resend-btn");
        const verifyBtn = document.querySelector(".verify-btn");
        const changePasswordBtn = document.getElementById("changePasswordBtn");

        /* ================== GLOBAL STATE ================== */
        let timer;
        let timeLeft = 60;
        let otpReason = ""; // "2fa" | "password"

        /* ================== OPEN OTP ================== */
        function openOTP(reason) {
            otpReason = reason;
            otpModal.classList.add("active");

            otpInputs.forEach(i => i.value = "");
            otpInputs[0].focus();

            startTimer();
        }

        /* ================== TIMER ================== */
        function startTimer() {
            clearInterval(timer);
            timeLeft = 60;

            resendBtn.disabled = true;
            resendBtn.classList.remove("active");
            timerEl.textContent = timeLeft;

            timer = setInterval(() => {
                timeLeft--;
                timerEl.textContent = timeLeft;

                if (timeLeft <= 0) {
                    clearInterval(timer);
                    resendBtn.disabled = false;
                    resendBtn.classList.add("active");
                }
            }, 1000);
        }

        /* ================== RESEND OTP ================== */
        resendBtn.addEventListener("click", () => {
            if (!resendBtn.disabled) {
                alert("New OTP Sent");
                startTimer();
            }
        });

        /* ================== AUTO INPUT MOVE ================== */
        otpInputs.forEach((input, index) => {
            input.addEventListener("input", () => {
                if (input.value && index < otpInputs.length - 1) {
                    otpInputs[index + 1].focus();
                }
            });

            input.addEventListener("keydown", (e) => {
                if (e.key === "Backspace" && !input.value && index > 0) {
                    otpInputs[index - 1].focus();
                }
            });
        });

        /* ================== VERIFY OTP ================== */
        verifyBtn.addEventListener("click", () => {
            let otp = "";
            otpInputs.forEach(input => otp += input.value);

            if (otp !== "123456") {   // MOCK OTP
                showError();
                return;
            }

            clearInterval(timer);
            otpModal.classList.remove("active");

            if (otpReason === "2fa") {
                alert("Two-Factor Authentication Enabled");
            }

            if (otpReason === "password") {
                alert("Password Changed Successfully\nAll sessions logged out");
            }
        });

        /* ================== ERROR EFFECT ================== */
        function showError() {
            otpBox.classList.add("error");
            setTimeout(() => otpBox.classList.remove("error"), 400);
        }

        /* ================== CLOSE OTP ================== */
        function closeOTP() {
            clearInterval(timer);
            otpModal.classList.remove("active");

            if (otpReason === "2fa") {
                twoFaToggle.checked = false;
            }
        }

        /* ================== 2FA TOGGLE ================== */
        twoFaToggle.addEventListener("change", function () {
            if (this.checked) {
                openOTP("2fa");
            }
        });

        /* ================== CHANGE PASSWORD ================== */
        if (changePasswordBtn) {
            changePasswordBtn.addEventListener("click", function (e) {
                e.preventDefault();

                const current = document.querySelector('input[placeholder="Current Password"]').value;
                const newPass = document.querySelector('input[placeholder="New Password"]').value;
                const confirm = document.querySelector('input[placeholder="Confirm New Password"]').value;

                if (!current || !newPass || !confirm) {
                    alert("All fields are required");
                    return;
                }

                if (newPass !== confirm) {
                    alert("Passwords do not match");
                    return;
                }

                if (newPass.length < 8) {
                    alert("Password must be at least 8 characters");
                    return;
                }

                openOTP("password");
            });
        }


    document.addEventListener("DOMContentLoaded", () => {
    const newPasswordInput = document.getElementById("newPassword");
    const strengthText = document.getElementById("strengthText");
    const updateBtn = document.getElementById("changePasswordBtn");

    if (!newPasswordInput) return;

    newPasswordInput.addEventListener("input", () => {
        const value = newPasswordInput.value;

        strengthText.className = "password-strength-text";

        if (!value.length) {
        strengthText.textContent = "";
        updateBtn.disabled = true;
        return;
        }

        let strength = 0;
        if (value.length >= 8) strength++;
        if (/[A-Z]/.test(value)) strength++;
        if (/[0-9]/.test(value)) strength++;
        if (/[^A-Za-z0-9]/.test(value)) strength++;

        if (strength <= 1) {
        strengthText.textContent = "Weak password";
        strengthText.classList.add("password-weak");
        updateBtn.disabled = true;
        } else if (strength <= 3) {
        strengthText.textContent = "Medium strength password";
        strengthText.classList.add("password-medium");
        updateBtn.disabled = true;
        } else {
        strengthText.textContent = "Strong password";
        strengthText.classList.add("password-strong");
        updateBtn.disabled = false;
        }
    });
    });

        document.querySelectorAll(".toggle-password").forEach((icon) => {
        icon.addEventListener("click", () => {
            const input = document.getElementById(icon.dataset.target);

            if (input.type === "password") {
            input.type = "text";
            icon.textContent = "visibility_off";
            } else {
            input.type = "password";
            icon.textContent = "visibility";
            }
        });
        });

         document.addEventListener("DOMContentLoaded", function () {
           const sidebar = document.getElementById("sidebar");
           const menuBtn = document.getElementById("menu-btn");
           const closeBtn = document.getElementById("close-btn");

           if (!sidebar || !menuBtn || !closeBtn) {
             console.log("❌ Element not found");
             return;
           }

           menuBtn.onclick = () => {
             sidebar.classList.add("show-sidebar");
             console.log("✅ sidebar opened");
           };

           closeBtn.onclick = () => {
             sidebar.classList.remove("show-sidebar");
             console.log("❌ sidebar closed");
           };
         });




