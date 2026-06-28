        document.addEventListener("DOMContentLoaded", () => {
        const privacyToggles = ["usageAnalytics", "personalizedContent"];

        privacyToggles.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;

            // LOAD
            const saved = localStorage.getItem(id);
            if (saved !== null) {
            el.checked = saved === "true";
            }

            // SAVE
            el.addEventListener("change", () => {
            localStorage.setItem(id, el.checked);
            });
        });
        });


        const logoutAllBtn = document.getElementById("logoutAllBtn");

        if (logoutAllBtn) {
        logoutAllBtn.addEventListener("click", () => {
            const confirmLogout = confirm(
            "This will log you out from all devices. Continue?"
            );

            if (confirmLogout) {
            alert("All sessions have been logged out.");
            // Backend: invalidate sessions
            }
        });
        }


        document.addEventListener("DOMContentLoaded", () => {
        const logoutAllBtn = document.getElementById("logoutAllBtn");
        const modal = document.getElementById("logoutModal");
        const cancelBtn = document.getElementById("cancelLogout");
        const confirmBtn = document.getElementById("confirmLogout");

        if (!logoutAllBtn || !modal) return;

        // OPEN MODAL
        logoutAllBtn.addEventListener("click", () => {
            modal.classList.add("active");
        });

        // CLOSE MODAL
        cancelBtn.addEventListener("click", () => {
            modal.classList.remove("active");
        });

        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
            modal.classList.remove("active");
            }
        });

        // CONFIRM LOGOUT
        confirmBtn.addEventListener("click", () => {
            modal.classList.remove("active");

            // هنا مكان الـ Backend call
            console.log("All sessions logged out");

            // Demo feedback
            alert("You have been logged out from all devices.");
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

