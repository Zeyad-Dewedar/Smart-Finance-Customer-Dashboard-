    // Initialize when page loads
    document.addEventListener("DOMContentLoaded", function () {
    // Conversation selection
    const conversationItems = document.querySelectorAll(".conversation-item");
    conversationItems.forEach((item) => {
        item.addEventListener("click", function () {
        // Remove active class from all items
        conversationItems.forEach((i) => i.classList.remove("active"));
        // Add active class to clicked item
        this.classList.add("active");

        // Update chat header with selected customer
        updateChatHeader(this);

        // Load conversation messages (simulated)
        loadConversation(this.dataset.conversationId || "1");
        });
    });

    // Filter buttons
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach((btn) => {
        btn.addEventListener("click", function () {
        filterButtons.forEach((b) => b.classList.remove("active"));
        this.classList.add("active");

        const filter = this.textContent.toLowerCase();
        filterConversations(filter);
        });
    });

    // Use template buttons
    const useTemplateButtons = document.querySelectorAll(".use-template-btn");
    useTemplateButtons.forEach((btn) => {
        btn.addEventListener("click", function () {
        const templateText = this.parentElement.querySelector("p").textContent;
        insertTemplateToMessageInput(templateText);
        });
    });

    // Quick reply buttons
    const replyButtons = document.querySelectorAll(".reply-btn");
    replyButtons.forEach((btn) => {
        btn.addEventListener("click", function () {
        const replyText = this.textContent;
        insertTemplateToMessageInput(replyText);
        });
    });

    // Send message
    const sendButton = document.querySelector(".send-btn");
    const messageInput = document.querySelector(".message-input textarea");

    sendButton.addEventListener("click", sendMessage);

    messageInput.addEventListener("keypress", function (e) {
        if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
        }
    });

    // Tool buttons
    const toolButtons = document.querySelectorAll(".tool-btn");
    toolButtons.forEach((btn) => {
        btn.addEventListener("click", function () {
        const action = this.querySelector("i").className;
        handleToolAction(action);
        });
    });

    // Action buttons in chat header
    const actionButtons = document.querySelectorAll(".action-btn");
    actionButtons.forEach((btn) => {
        btn.addEventListener("click", function () {
        const action = this.textContent.trim();
        handleChatAction(action);
        });
    });

    // Initialize with first conversation active
    if (conversationItems.length > 0) {
        conversationItems[0].classList.add("active");
        updateChatHeader(conversationItems[0]);
    }
    });

    // Function to update chat header
    function updateChatHeader(conversationItem) {
    const customerName = conversationItem.querySelector("h4").textContent;
    const accountNumber = conversationItem
        .querySelector(".account")
        .textContent.replace("Account: ", "");
    const statusBadge = conversationItem.querySelector(".badge").textContent;

    // Update chat header elements
    const chatHeader = document.querySelector(".current-customer");
    chatHeader.querySelector("h3").textContent = customerName;
    chatHeader.querySelector(
        "p"
    ).textContent = `Account: ${accountNumber} • Customer Since: 2022`;

    // Update avatar
    const avatar = chatHeader.querySelector(".customer-avatar");
    const initials = customerName
        .split(" ")
        .map((n) => n[0])
        .join("");
    avatar.textContent = initials;
    }

    // Function to filter conversations
    function filterConversations(filter) {
    const conversations = document.querySelectorAll(".conversation-item");

    conversations.forEach((conversation) => {
        const status = conversation
        .querySelector(".badge")
        .textContent.toLowerCase();

        switch (filter) {
        case "all":
            conversation.style.display = "flex";
            break;
        case "unread":
            conversation.style.display = conversation.querySelector(".unread-count")
            ? "flex"
            : "none";
            break;
        case "urgent":
            conversation.style.display = status === "urgent" ? "flex" : "none";
            break;
        default:
            conversation.style.display = "flex";
        }
    });
    }

    // Function to load conversation messages (simulated)
    function loadConversation(conversationId) {
    const chatMessages = document.querySelector(".chat-messages");

    // Simulate loading
    chatMessages.innerHTML = `
            <div class="message received">
                <div class="message-content">
                    <p>Loading conversation...</p>
                    <span class="message-time">Just now</span>
                </div>
            </div>
        `;

    // Simulate API call delay
    setTimeout(() => {
        // This would come from your API
        const messages = getMockMessages(conversationId);
        renderMessages(messages);
    }, 500);
    }

    // Function to render messages
    function renderMessages(messages) {
    const chatMessages = document.querySelector(".chat-messages");
    chatMessages.innerHTML = "";

    messages.forEach((msg) => {
        const messageDiv = document.createElement("div");
        messageDiv.className = `message ${msg.type}`;
        messageDiv.innerHTML = `
                <div class="message-content">
                    <p>${msg.text}</p>
                    <span class="message-time">${msg.time}</span>
                </div>
            `;
        chatMessages.appendChild(messageDiv);
    });

    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Function to send message
    function sendMessage() {
    const messageInput = document.querySelector(".message-input textarea");
    const text = messageInput.value.trim();

    if (text) {
        const chatMessages = document.querySelector(".chat-messages");

        // Create new message
        const messageDiv = document.createElement("div");
        messageDiv.className = "message sent";
        messageDiv.innerHTML = `
                <div class="message-content">
                    <p>${text}</p>
                    <span class="message-time">Just now</span>
                </div>
            `;

        chatMessages.appendChild(messageDiv);
        messageInput.value = "";

        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Simulate reply after 1 second
        setTimeout(() => {
        simulateReply();
        }, 1000);

        // Update conversation preview
        updateConversationPreview(text);
    }
    }

    // Function to simulate automated reply
    function simulateReply() {
    const replies = [
        "Thank you for your message. We're looking into this.",
        "Can you provide more details about your issue?",
        "Our team is working on resolving this matter.",
        "Please check your email for updates on this case.",
    ];

    const randomReply = replies[Math.floor(Math.random() * replies.length)];

    const chatMessages = document.querySelector(".chat-messages");
    const messageDiv = document.createElement("div");
    messageDiv.className = "message received";
    messageDiv.innerHTML = `
            <div class="message-content">
                <p>${randomReply}</p>
                <span class="message-time">Just now</span>
            </div>
        `;

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Function to update conversation preview
    function updateConversationPreview(messageText) {
    const activeConversation = document.querySelector(
        ".conversation-item.active"
    );
    if (activeConversation) {
        const preview = activeConversation.querySelector(".message-preview");
        preview.textContent =
        messageText.length > 50
            ? messageText.substring(0, 50) + "..."
            : messageText;

        // Remove unread badge if exists
        const unreadBadge = activeConversation.querySelector(".unread-count");
        if (unreadBadge) {
        unreadBadge.remove();
        }
    }
    }

    // Function to insert template into message input
    function insertTemplateToMessageInput(template) {
    const messageInput = document.querySelector(".message-input textarea");
    messageInput.value = template;
    messageInput.focus();
    }

    // Function to handle tool actions
    function handleToolAction(action) {
    if (action.includes("fa-paperclip")) {
        // Simulate file attachment
        alert("File attachment dialog would open here");
    } else if (action.includes("fa-smile")) {
        // Simulate emoji picker
        alert("Emoji picker would open here");
    } else if (action.includes("fa-file")) {
        // Simulate template picker
        alert("Template picker would open here");
    }
    }

    // Function to handle chat actions
    function handleChatAction(action) {
    switch (action) {
        case "Call":
        alert("Initiating call to customer...");
        break;
        case "Mark Resolved":
        markConversationAsResolved();
        break;
        case "Transfer":
        transferConversation();
        break;
    }
    }

    // Function to mark conversation as resolved
    function markConversationAsResolved() {
    const activeConversation = document.querySelector(
        ".conversation-item.active"
    );
    if (activeConversation) {
        const badge = activeConversation.querySelector(".badge");
        badge.textContent = "Resolved";
        badge.className = "badge resolved-badge";

        // Remove urgent styling if exists
        activeConversation.classList.remove("urgent");

        alert("Conversation marked as resolved!");
    }
    }

    // Function to transfer conversation
    function transferConversation() {
    const teamMembers = ["Ali", "Mona", "Youssef"];
    const selected = prompt(
        `Transfer to which team member?\n${teamMembers.join(", ")}`
    );

    if (selected && teamMembers.includes(selected)) {
        alert(`Conversation transferred to ${selected}`);
    }
    }

    // Mock data for demonstration
    function getMockMessages(conversationId) {
    const messages = {
        1: [
        {
            type: "received",
            text: "Hello, my international transfer is still pending since yesterday. I need it urgently.",
            time: "Yesterday, 2:45 PM",
        },
        {
            type: "sent",
            text: "Hello Ahmed, I've checked your transfer. International transfers take 24-48 hours to process. I've escalated it for priority handling.",
            time: "Yesterday, 3:00 PM",
        },
        {
            type: "received",
            text: "It's been more than 24 hours already. Can you provide an exact time?",
            time: "Today, 10:30 AM",
        },
        ],
        2: [
        {
            type: "received",
            text: "Thank you for helping me with my card issue yesterday!",
            time: "Yesterday, 4:20 PM",
        },
        {
            type: "sent",
            text: "You're welcome, Sarah! Happy to help. Is there anything else you need assistance with?",
            time: "Yesterday, 4:25 PM",
        },
        ],
        3: [
        {
            type: "received",
            text: "Can you check my card delivery status? It's been 7 days.",
            time: "2 hours ago",
        },
        {
            type: "sent",
            text: "Sure Omar, let me check the delivery status for your new card.",
            time: "1 hour ago",
        },
        ],
    };

    return messages[conversationId] || messages["1"];
    }

    // Search functionality
    const searchInput = document.querySelector(".search-box input");
    if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener("input", function () {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
        searchConversations(this.value);
        }, 300);
    });
    }

    function searchConversations(query) {
    const conversations = document.querySelectorAll(".conversation-item");
    const lowerQuery = query.toLowerCase();

    conversations.forEach((conversation) => {
        const name = conversation.querySelector("h4").textContent.toLowerCase();
        const account = conversation
        .querySelector(".account")
        .textContent.toLowerCase();
        const message = conversation
        .querySelector(".message-preview")
        .textContent.toLowerCase();

        if (
        name.includes(lowerQuery) ||
        account.includes(lowerQuery) ||
        message.includes(lowerQuery)
        ) {
        conversation.style.display = "flex";
        } else {
        conversation.style.display = "none";
        }
    });
    }

    // Add click outside to close active states (optional)
    document.addEventListener("click", function (e) {
    // Add any click-outside logic if needed
    });


// ===============================
// Elements
// ===============================
const modal = document.getElementById("newConversationModal");
const newBtn = document.getElementById("newConversationBtn");
const cancelBtn = document.getElementById("cancelChat");
const createBtn = document.getElementById("createChat");

const nameInput = document.getElementById("customerName");
const accountInput = document.getElementById("accountNumber");
const messageInput = document.getElementById("firstMessage");

const conversationsList = document.querySelector(".conversations-list");

// ===============================
// Open Modal
// ===============================
if (newBtn) {
  newBtn.addEventListener("click", () => {
    modal.classList.add("active");
  });
}

// ===============================
// Close Modal
// ===============================
cancelBtn.addEventListener("click", () => {
  modal.classList.remove("active");
});

// Close modal when clicking outside
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});

// ===============================
// Create Conversation
// ===============================
createBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const account = accountInput.value.trim();
  const message = messageInput.value.trim();

  if (!name || !account || !message) {
    alert("Please fill all fields");
    return;
  }

  const initials = name
    .split(" ")
    .map(word => word[0])
    .join("")
    .toUpperCase();

  const conversationItem = document.createElement("div");
  conversationItem.className = "conversation-item pending";

  conversationItem.innerHTML = `
    <div class="customer-avatar">${initials}</div>
    <div class="conversation-details">
      <div class="customer-header">
        <h4>${name}</h4>
        <span class="badge pending-badge">Pending</span>
        <span class="time">Now</span>
      </div>
      <p class="message-preview">${message}</p>
      <div class="conversation-footer">
        <span class="account">Account: ${account}</span>
        <span class="unread-count">1</span>
      </div>
    </div>
  `;

  // Remove active from others
  document
    .querySelectorAll(".conversation-item")
    .forEach(item => item.classList.remove("active"));

  // Add & activate new conversation
  conversationItem.classList.add("active");
  conversationsList.prepend(conversationItem);

  // Close modal
  modal.classList.remove("active");

  // Clear inputs
  nameInput.value = "";
  accountInput.value = "";
  messageInput.value = "";
});

// ===============================
// Select Conversation
// ===============================
document.addEventListener("click", (e) => {
  const conversation = e.target.closest(".conversation-item");
  if (!conversation) return;

  document
    .querySelectorAll(".conversation-item")
    .forEach(item => item.classList.remove("active"));

  conversation.classList.add("active");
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


