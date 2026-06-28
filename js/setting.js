    document.addEventListener("DOMContentLoaded", () => {
    /* ================== ELEMENTS ================== */

    const editBtn = document.getElementById("editBtn");
    const saveBtn = document.getElementById("saveBtn");
    const cancelBtn = document.getElementById("cancelBtn");

    const viewOnly = document.querySelectorAll(".view-only");
    const editOnly = document.querySelectorAll(".edit-only");

    const changePicBtn = document.getElementById("changePicBtn");
    const imgInput = document.getElementById("imgInput");
    const profileImg = document.getElementById("profileImg");

    if (!editBtn) return; // حماية لو الصفحة مش Profile

    /* ================== EDIT MODE ================== */

    editBtn.addEventListener("click", () => {
        // إخفاء النصوص
        viewOnly.forEach((el) => el.classList.add("hidden"));

        // إظهار inputs
        editOnly.forEach((el) => {
        el.classList.remove("hidden");

        // لو الحقل مقفول
        if (el.dataset.locked === "true") {
            el.setAttribute("readonly", true);
        } else {
            el.removeAttribute("readonly");
        }
        });

        editBtn.classList.add("hidden");
        saveBtn.classList.remove("hidden");
        cancelBtn.classList.remove("hidden");
    });

    /* ================== SAVE ================== */

    saveBtn.addEventListener("click", () => {
        const fields = [
        ["firstNameText", "firstNameInput"],
        ["lastNameText", "lastNameInput"],
        ["ageText", "ageInput"],
        ["mobileText", "mobileInput"],
        ["altPhoneText", "altPhoneInput"],
        ["landlineText", "landlineInput"],
        ["addressText", "addressInput"],
        ["cityText", "cityInput"],
        ];

        fields.forEach(([textId, inputId]) => {
        const textEl = document.getElementById(textId);
        const inputEl = document.getElementById(inputId);

        if (!textEl || !inputEl) return;

        // تجاهل الحقول المقفولة
        if (inputEl.dataset.locked === "true") return;

        textEl.textContent = inputEl.value;
        });

        exitEditMode();
    });

    /* ================== CANCEL ================== */

    cancelBtn.addEventListener("click", () => {
        const fields = [
        ["firstNameText", "firstNameInput"],
        ["lastNameText", "lastNameInput"],
        ["ageText", "ageInput"],
        ["mobileText", "mobileInput"],
        ["altPhoneText", "altPhoneInput"],
        ["landlineText", "landlineInput"],
        ["addressText", "addressInput"],
        ["cityText", "cityInput"],
        ];

        fields.forEach(([textId, inputId]) => {
        const textEl = document.getElementById(textId);
        const inputEl = document.getElementById(inputId);

        if (!textEl || !inputEl) return;

        inputEl.value = textEl.textContent;
        });

        exitEditMode();
    });

    /* ================== EXIT EDIT MODE ================== */

    function exitEditMode() {
        viewOnly.forEach((el) => el.classList.remove("hidden"));
        editOnly.forEach((el) => el.classList.add("hidden"));

        editBtn.classList.remove("hidden");
        saveBtn.classList.add("hidden");
        cancelBtn.classList.add("hidden");
    }

    /* ================== IMAGE UPLOAD ================== */

    if (changePicBtn && imgInput) {
        changePicBtn.addEventListener("click", () => imgInput.click());

        imgInput.addEventListener("change", () => {
        const file = imgInput.files[0];
        if (file) {
            profileImg.src = URL.createObjectURL(file);
        }
        });
    }
    });


    document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("requestModal");
    const closeModal = document.getElementById("closeModal");
    const cancelRequest = document.getElementById("cancelRequest");
    const submitRequest = document.getElementById("submitRequest");

    const modalFieldName = document.getElementById("modalFieldName");
    const modalCurrentValue = document.getElementById("modalCurrentValue");
    const modalReason = document.getElementById("modalReason");

    // تأكيد إنه مقفول أول ما الصفحة تفتح
    modal.classList.add("hidden");

    // فتح الـ modal
    document.addEventListener("click", (e) => {
        const btn = e.target.closest(".request-btn");
        if (!btn) return;

        const row = btn.closest(".info-row");
        if (!row) return;

        modalFieldName.textContent = row
        .querySelector("label")
        .innerText.replace("🔒", "")
        .trim();

        modalCurrentValue.textContent = row.querySelector(".view-only").innerText;

        modalReason.value = "";

        modal.classList.remove("hidden");
    });

    // إغلاق
    function closeRequestModal() {
        modal.classList.add("hidden");
    }

    closeModal.onclick = closeRequestModal;
    cancelRequest.onclick = closeRequestModal;

    // إرسال الطلب
    submitRequest.onclick = () => {
        if (!modalReason.value.trim()) {
        alert("Please enter a reason for change");
        return;
        }

        console.log({
        field: modalFieldName.textContent,
        currentValue: modalCurrentValue.textContent,
        reason: modalReason.value,
        });

        alert("Request submitted successfully");
        closeRequestModal();
    };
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

