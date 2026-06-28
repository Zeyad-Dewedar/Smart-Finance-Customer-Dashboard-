        document
        .querySelectorAll('#preferences select, #preferences input[type="checkbox"]')
        .forEach((el) => {
            el.addEventListener("change", () => {
            console.log("Preference updated");
            });
        });


        const themeSelect = document.getElementById("themeSelect");

        // LOAD SAVED THEME
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme) {
        document.body.classList.toggle("light-theme", savedTheme === "light");
        themeSelect.value = savedTheme;
        }

        // CHANGE THEME
        themeSelect.addEventListener("change", () => {
        const theme = themeSelect.value;

        document.body.classList.toggle("light-theme", theme === "light");
        localStorage.setItem("theme", theme);
        });


        const languageSelect = document.getElementById("languageSelect");

        // LOAD SAVED LANGUAGE
        const savedLang = localStorage.getItem("language");
        if (savedLang) {
            document.documentElement.lang = savedLang;
            document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
            languageSelect.value = savedLang;
            }

            // CHANGE LANGUAGE
            languageSelect.addEventListener("change", () => {
            const lang = languageSelect.value;

            document.documentElement.lang = lang;
            document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

            localStorage.setItem("language", lang);
            });



            const fontSizeSelect = document.getElementById("fontSizeSelect");

            // LOAD
            const savedFont = localStorage.getItem("fontSize") || "normal";
            document.body.classList.add(`font-${savedFont}`);
            fontSizeSelect.value = savedFont;

            // CHANGE
            fontSizeSelect.addEventListener("change", () => {
            document.body.classList.remove("font-normal", "font-large");

            const size = fontSizeSelect.value;
            document.body.classList.add(`font-${size}`);
            localStorage.setItem("fontSize", size);
            });



    document.addEventListener("DOMContentLoaded", function () {
    const notificationIds = [
        "emailNotifications",
        "loginAlerts",
        "marketingMessages",
    ];

    notificationIds.forEach(function (id) {
        const checkbox = document.getElementById(id);

        if (!checkbox) {
        console.warn("Checkbox not found:", id);
        return;
        }

        // LOAD saved value
        const savedValue = localStorage.getItem(id);
        if (savedValue !== null) {
        checkbox.checked = savedValue === "true";
        }

        // SAVE on change
        checkbox.addEventListener("change", function () {
        localStorage.setItem(id, checkbox.checked);
        console.log(id, "saved as", checkbox.checked);
        });
    });
    });


    document.addEventListener("DOMContentLoaded", function () {
    const defaultPageSelect = document.getElementById("defaultPage");
    if (!defaultPageSelect) return;

    // LOAD
    const savedPage = localStorage.getItem("defaultPage");
    if (savedPage) {
        defaultPageSelect.value = savedPage;
    }

    // SAVE
    defaultPageSelect.addEventListener("change", function () {
        localStorage.setItem("defaultPage", defaultPageSelect.value);
        console.log("Default page saved:", defaultPageSelect.value);
    });
    });

    document.addEventListener("DOMContentLoaded", function () {
        const autoRefreshToggle = document.getElementById("autoRefresh");
        if (!autoRefreshToggle) return;

        // LOAD
        const savedRefresh = localStorage.getItem("autoRefresh");
        if (savedRefresh !== null) {
            autoRefreshToggle.checked = savedRefresh === "true";
        }

        // SAVE
        autoRefreshToggle.addEventListener("change", function () {
        localStorage.setItem("autoRefresh", autoRefreshToggle.checked);
        console.log("Auto refresh:", autoRefreshToggle.checked);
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






