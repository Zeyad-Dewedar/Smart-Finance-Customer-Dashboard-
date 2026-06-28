    document.addEventListener("DOMContentLoaded", () => {
    /* ================= FAQ TOGGLE ================= */
    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach((question) => {
        question.addEventListener("click", () => {
        const answer = question.nextElementSibling;

        if (answer.style.display === "block") {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }
        });
    });

    /* ================= FAQ SEARCH ================= */
    const helpSearch = document.getElementById("helpSearch");

    if (helpSearch) {
        helpSearch.addEventListener("input", () => {
        const value = helpSearch.value.toLowerCase();
        const faqItems = document.querySelectorAll(".faq-item");

        faqItems.forEach((item) => {
            const text = item.innerText.toLowerCase();
            item.style.display = text.includes(value) ? "block" : "none";
        });
        });
    }

    /* ================= LIVE CHAT OPEN / CLOSE ================= */
    const chatBtn = document.getElementById("chatBtn");
    const chatWindow = document.getElementById("chatWindow");
    const closeChat = document.getElementById("closeChat");
    const openChatBtn = document.getElementById("openChat");

    if (chatBtn) {
        chatBtn.addEventListener("click", () => {
        chatWindow.style.display = "flex";
        });
    }

    if (openChatBtn) {
        openChatBtn.addEventListener("click", () => {
        chatWindow.style.display = "flex";
        });
    }

    if (closeChat) {
        closeChat.addEventListener("click", () => {
        chatWindow.style.display = "none";
        });
    }

    /* ================= CHAT SEND MESSAGE ================= */
    const chatInput = document.querySelector(".chat-input input");
    const chatSendBtn = document.querySelector(".chat-input button");
    const chatBody = document.querySelector(".chat-body");

    function sendMessage() {
        const messageText = chatInput.value.trim();
        if (messageText === "") return;

        // User message
        const userMsg = document.createElement("div");
        userMsg.classList.add("message", "user");
        userMsg.innerText = messageText;
        chatBody.appendChild(userMsg);

        chatInput.value = "";
        chatBody.scrollTop = chatBody.scrollHeight;

        // Auto support reply (fake bot)
        setTimeout(() => {
        const supportMsg = document.createElement("div");
        supportMsg.classList.add("message", "support");
        supportMsg.innerText =
            "Thanks for your message, our support team will assist you shortly.";
        chatBody.appendChild(supportMsg);
        chatBody.scrollTop = chatBody.scrollHeight;
        }, 1000);
    }

    if (chatSendBtn) {
        chatSendBtn.addEventListener("click", sendMessage);
    }

    if (chatInput) {
        chatInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            sendMessage();
        }
        });
    }
    });


    document.addEventListener("DOMContentLoaded", () => {
    console.log("Help.js loaded ✅");

    const ticketHeaders = document.querySelectorAll(".ticket-header");
    console.log("Tickets found:", ticketHeaders.length);

    ticketHeaders.forEach((header) => {
        header.addEventListener("click", () => {
        const ticketItem = header.closest(".ticket-item");
        ticketItem.classList.toggle("active");
        });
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



