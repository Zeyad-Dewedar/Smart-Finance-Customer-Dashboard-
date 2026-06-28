    // Sidebar toggle functionality
    document.addEventListener("DOMContentLoaded", function () {
    const menuBtn = document.getElementById("menu-btn");
    const closeBtn = document.getElementById("close-btn");
    const sidebar = document.querySelector("aside");

    if (menuBtn) {
        menuBtn.addEventListener("click", () => {
        sidebar.style.display = "block";
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
        sidebar.style.display = "none";
        });
    }

    // Auto-hide sidebar on large screens if opened on mobile
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
        sidebar.style.display = "block";
        } else {
        sidebar.style.display = "none";
        }
    });

    // Initialize for current screen size
    if (window.innerWidth <= 768) {
        sidebar.style.display = "none";
    }
    });


    // Quick Actions JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // إنشاء عناصر الوظائف السريعة
    createQuickActionsPanels();
    
    // تهيئة أزرار Quick Actions
    initQuickActions();
});

function createQuickActionsPanels() {
    const quickActionsCard = document.querySelector('.card .wallet-actions')?.parentElement;
    
    if (!quickActionsCard) return;
    
    // قم بإنشاء لوحات الإجراءات مع زر إغلاق
    const panelsHTML = `
        <!-- Collect Money Panel -->
        <div class="action-panel" id="add-money-panel">
            <div class="panel-header">
                <div class="panel-header-left">
                    <span class="material-icons-sharp">add</span>
                    <h3>Collect Money to Wallet</h3>
                </div>
                <button class="close-panel-btn">
                    <span class="material-icons-sharp">close</span>
                </button>
            </div>
            <form id="add-money-form">
                <div class="form-group">
                    <label for="amount">Amount (USD)</label>
                    <input type="number" id="amount" min="1" max="10000" placeholder="Enter amount" required>
                </div>
                <div class="form-group">
                    <label for="payment-method">Payment Method</label>
                    <select id="payment-method" required>
                        <option value="">Select payment method</option>
                        <option value="credit-card">Credit Card</option>
                        <option value="bank-transfer">Bank Transfer</option>
                        <option value="paypal">PayPal</option>
                    </select>
                </div>
                <div class="form-buttons">
                    <button type="submit" class="btn-submit">Add Money</button>
                    <button type="button" class="btn-cancel">Cancel</button>
                </div>
            </form>
        </div>

        <!-- Send Money Panel -->
        <div class="action-panel" id="send-money-panel">
            <div class="panel-header">
                <div class="panel-header-left">
                    <span class="material-icons-sharp">send</span>
                    <h3>Send Money</h3>
                </div>
                <button class="close-panel-btn">
                    <span class="material-icons-sharp">close</span>
                </button>
            </div>
            <form id="send-money-form">
                <div class="form-group">
                    <label for="recipient-email">Recipient Email</label>
                    <input type="email" id="recipient-email" placeholder="example@domain.com" required>
                </div>
                <div class="form-group">
                    <label for="send-amount">Amount (USD)</label>
                    <input type="number" id="send-amount" min="1" max="5000" placeholder="Enter amount" required>
                </div>
                <div class="form-group">
                    <label for="message">Message (Optional)</label>
                    <input type="text" id="message" placeholder="Enter message">
                </div>
                <div class="form-buttons">
                    <button type="submit" class="btn-submit">Send Money</button>
                    <button type="button" class="btn-cancel">Cancel</button>
                </div>
            </form>
        </div>

        <!-- Transfer Panel -->
        <div class="action-panel" id="transfer-panel">
            <div class="panel-header">
                <div class="panel-header-left">
                    <span class="material-icons-sharp">swap_horiz</span>
                    <h3>Transfer Between Accounts</h3>
                </div>
                <button class="close-panel-btn">
                    <span class="material-icons-sharp">close</span>
                </button>
            </div>
            <form id="transfer-form">
                <div class="form-group">
                    <label for="from-account">From Account</label>
                    <select id="from-account" required>
                        <option value="">Select source account</option>
                        <option value="savings">Savings Account</option>
                        <option value="checking">Checking Account</option>
                        <option value="wallet">Primary Wallet</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="to-account">To Account</label>
                    <select id="to-account" required>
                        <option value="">Select target account</option>
                        <option value="savings">Savings Account</option>
                        <option value="checking">Checking Account</option>
                        <option value="wallet">Primary Wallet</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="transfer-amount">Amount (USD)</label>
                    <input type="number" id="transfer-amount" min="1" max="10000" placeholder="Enter amount" required>
                </div>
                <div class="form-buttons">
                    <button type="submit" class="btn-submit">Transfer</button>
                    <button type="button" class="btn-cancel">Cancel</button>
                </div>
            </form>
        </div>

        <!-- Pay Bills Panel -->
        <div class="action-panel" id="pay-bills-panel">
            <div class="panel-header">
                <div class="panel-header-left">
                    <span class="material-icons-sharp">receipt</span>
                    <h3>Pay Bills</h3>
                </div>
                <button class="close-panel-btn">
                    <span class="material-icons-sharp">close</span>
                </button>
            </div>
            <form id="pay-bills-form">
                <div class="form-group">
                    <label for="bill-type">Bill Type</label>
                    <select id="bill-type" required>
                        <option value="">Select bill type</option>
                        <option value="electricity">Electricity</option>
                        <option value="water">Water</option>
                        <option value="internet">Internet</option>
                        <option value="phone">Phone</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="account-number">Account Number</label>
                    <input type="text" id="account-number" placeholder="Enter account number" required>
                </div>
                <div class="form-group">
                    <label for="bill-amount">Amount (USD)</label>
                    <input type="number" id="bill-amount" min="1" max="5000" placeholder="Enter amount" required>
                </div>
                <div class="form-buttons">
                    <button type="submit" class="btn-submit">Pay Bill</button>
                    <button type="button" class="btn-cancel">Cancel</button>
                </div>
            </form>
        </div>
        
        <!-- Notification -->
        <div class="notification" id="notification">
            <div class="notification-content">
                <span class="material-icons-sharp">check_circle</span>
                <span id="notification-message">Operation completed successfully!</span>
            </div>
            <button class="close-notification-btn">
                <span class="material-icons-sharp">close</span>
            </button>
        </div>
    `;
    
    // أضف اللوحات بعد Quick Actions
    quickActionsCard.insertAdjacentHTML('afterend', panelsHTML);
}

function initQuickActions() {
    // DOM Elements
    const actionButtons = document.querySelectorAll('.action-btn');
    const actionPanels = document.querySelectorAll('.action-panel');
    const notification = document.getElementById('notification');
    const notificationMessage = document.getElementById('notification-message');

    // Handle action button clicks
    actionButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get action type from h4 text
            const h4Text = this.querySelector('h4').textContent;
            const actionType = h4Text.toLowerCase().replace(' ', '-');
            
            // Activate the clicked action
            activateAction(this, actionType);
        });
    });

    // Function to activate an action
    function activateAction(button, actionType) {
        // Remove active class from all buttons and panels
        actionButtons.forEach(btn => btn.classList.remove('active'));
        actionPanels.forEach(panel => panel.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Show corresponding panel
        const panelId = `${actionType}-panel`;
        const panel = document.getElementById(panelId);
        if (panel) {
            panel.classList.add('active');
            
            // Scroll to panel smoothly
            panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    // Handle form submissions
    setupFormHandlers();

    // Add close functionality
    addCloseFunctionality();
}

function setupFormHandlers() {
    // Add Money Form
    const addMoneyForm = document.getElementById('add-money-form');
    if (addMoneyForm) {
        addMoneyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const amount = document.getElementById('amount')?.value;
            const method = document.getElementById('payment-method')?.value;
            
            if (!amount || !method) {
                showNotification('Please fill all required fields', true);
                return;
            }
            
            // Simulate API call
            setTimeout(() => {
                showNotification(`Successfully added $${amount} to your wallet`);
                this.reset();
                // Close panel after success
                setTimeout(() => {
                    closeAllPanels();
                }, 1500);
            }, 800);
        });
    }

    // Send Money Form
    const sendMoneyForm = document.getElementById('send-money-form');
    if (sendMoneyForm) {
        sendMoneyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('recipient-email')?.value;
            const amount = document.getElementById('send-amount')?.value;
            
            if (!email || !amount) {
                showNotification('Please fill all required fields', true);
                return;
            }
            
            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address', true);
                return;
            }
            
            // Simulate API call
            setTimeout(() => {
                showNotification(`Sent $${amount} to ${email}`);
                this.reset();
                setTimeout(() => {
                    closeAllPanels();
                }, 1500);
            }, 800);
        });
    }

    // Transfer Form
    const transferForm = document.getElementById('transfer-form');
    if (transferForm) {
        transferForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const fromAccount = document.getElementById('from-account')?.value;
            const toAccount = document.getElementById('to-account')?.value;
            const amount = document.getElementById('transfer-amount')?.value;
            
            if (!fromAccount || !toAccount || !amount) {
                showNotification('Please fill all required fields', true);
                return;
            }
            
            if (fromAccount === toAccount) {
                showNotification('Cannot transfer to the same account', true);
                return;
            }
            
            // Simulate API call
            setTimeout(() => {
                showNotification(`Transferred $${amount} from ${getAccountName(fromAccount)} to ${getAccountName(toAccount)}`);
                this.reset();
                setTimeout(() => {
                    closeAllPanels();
                }, 1500);
            }, 800);
        });
    }

    // Pay Bills Form
    const payBillsForm = document.getElementById('pay-bills-form');
    if (payBillsForm) {
        payBillsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const billType = document.getElementById('bill-type')?.value;
            const accountNumber = document.getElementById('account-number')?.value;
            const amount = document.getElementById('bill-amount')?.value;
            
            if (!billType || !accountNumber || !amount) {
                showNotification('Please fill all required fields', true);
                return;
            }
            
            // Simulate API call
            setTimeout(() => {
                showNotification(`Paid $${amount} for ${getBillTypeName(billType)} bill (Account: ${accountNumber})`);
                this.reset();
                setTimeout(() => {
                    closeAllPanels();
                }, 1500);
            }, 800);
        });
    }
}

function addCloseFunctionality() {
    // Close panel buttons
    const closePanelBtns = document.querySelectorAll('.close-panel-btn');
    const cancelBtns = document.querySelectorAll('.btn-cancel');
    const closeNotificationBtn = document.querySelector('.close-notification-btn');
    
    // Close panel when clicking X button
    closePanelBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            closeAllPanels();
        });
    });
    
    // Close panel when clicking Cancel button
    cancelBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            closeAllPanels();
        });
    });
    
    // Close notification
    if (closeNotificationBtn) {
        closeNotificationBtn.addEventListener('click', function() {
            const notification = document.getElementById('notification');
            if (notification) {
                notification.style.display = 'none';
            }
        });
    }
    
    // Close notification automatically after 4 seconds
    setInterval(() => {
        const notification = document.getElementById('notification');
        if (notification && notification.style.display === 'flex') {
            notification.style.display = 'none';
        }
    }, 4000);
    
    // Close panel when clicking outside (optional)
    document.addEventListener('click', function(event) {
        const panels = document.querySelectorAll('.action-panel.active');
        const actionButtons = document.querySelectorAll('.action-btn');
        
        if (panels.length === 0) return;
        
        let isClickInsidePanel = false;
        let isClickOnActionButton = false;
        
        panels.forEach(panel => {
            if (panel.contains(event.target)) {
                isClickInsidePanel = true;
            }
        });
        
        actionButtons.forEach(btn => {
            if (btn.contains(event.target)) {
                isClickOnActionButton = true;
            }
        });
        
        if (!isClickInsidePanel && !isClickOnActionButton) {
            closeAllPanels();
        }
    });
    
    // Close panel with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeAllPanels();
        }
    });
}

// Function to close all panels
function closeAllPanels() {
    const actionButtons = document.querySelectorAll('.action-btn');
    const actionPanels = document.querySelectorAll('.action-panel');
    
    // Remove active class from all buttons
    actionButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add fade out animation to panels
    actionPanels.forEach(panel => {
        if (panel.classList.contains('active')) {
            panel.style.animation = 'fadeOut 0.3s ease forwards';
            setTimeout(() => {
                panel.classList.remove('active');
                panel.style.animation = '';
            }, 300);
        }
    });
    
    // Reset all forms
    document.querySelectorAll('form').forEach(form => {
        if (form.id.includes('-form')) {
            form.reset();
        }
    });
}

// Helper functions
function showNotification(message, isError = false) {
    const notification = document.getElementById('notification');
    const notificationMessage = document.getElementById('notification-message');
    
    if (!notification || !notificationMessage) return;
    
    notificationMessage.textContent = message;
    
    if (isError) {
        notification.classList.add('error');
        notification.querySelector('.material-icons-sharp').textContent = 'error';
    } else {
        notification.classList.remove('error');
        notification.querySelector('.material-icons-sharp').textContent = 'check_circle';
    }
    
    notification.style.display = 'flex';
    
    // Auto-hide notification after 4 seconds
    setTimeout(() => {
        notification.style.display = 'none';
    }, 4000);
}

function getAccountName(account) {
    const accounts = {
        'savings': 'Savings Account',
        'checking': 'Checking Account',
        'wallet': 'Primary Wallet'
    };
    return accounts[account] || account;
}

function getBillTypeName(billType) {
    const bills = {
        'electricity': 'Electricity',
        'water': 'Water',
        'internet': 'Internet',
        'phone': 'Phone'
    };
    return bills[billType] || billType;
}

// Initialize when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initQuickActions);
} else {
    initQuickActions();
}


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
