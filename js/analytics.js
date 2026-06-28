        document.addEventListener("DOMContentLoaded", function () {
        // Chart colors
        const chartColors = {
            primary: "#1a3a5f",
            secondary: "#2c3e50",
            success: "#27ae60",
            warning: "#f39c12",
            danger: "#e74c3c",
            info: "#3498db",
            lightBlue: "#5dade2",
            purple: "#8e44ad",
            teal: "#1abc9c",
        };

        // 1. Transaction Trends Chart (Line)
        const transactionsCtx = document
            .getElementById("transactionsChart")
            .getContext("2d");
        new Chart(transactionsCtx, {
            type: "line",
            data: {
            labels: ["1", "5", "10", "15", "20", "25", "30"],
            datasets: [
                {
                label: "Transfers",
                data: [120, 190, 150, 240, 180, 210, 250],
                borderColor: chartColors.success,
                backgroundColor: chartColors.success + "20",
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                },
                {
                label: "Payments",
                data: [80, 120, 100, 160, 140, 170, 190],
                borderColor: chartColors.info,
                backgroundColor: chartColors.info + "20",
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                },
            ],
            },
            options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                display: false,
                },
            },
            scales: {
                y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: "Number of Transactions",
                    color: "#a0d2db",
                },
                ticks: {
                    color: "#a0d2db",
                    font: {
                    size: 12,
                    },
                },
                },
                x: {
                title: {
                    display: true,
                    text: "Days of Month",
                    color: "#a0d2db",
                },
                ticks: {
                    color: "#a0d2db",
                    font: {
                    size: 11,
                    },
                },
                },
            },
            },
        });

        // 2. Transfers Distribution Chart (Doughnut)
        const transfersCtx = document
            .getElementById("transfersChart")
            .getContext("2d");
        new Chart(transfersCtx, {
            type: "doughnut",
            data: {
            labels: ["Domestic", "International", "Government", "Corporate"],
            datasets: [
                {
                data: [45, 25, 20, 10],
                backgroundColor: [
                    chartColors.primary,
                    chartColors.info,
                    chartColors.success,
                    chartColors.warning,
                ],
                borderWidth: 2,
                },
            ],
            },
            options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                position: "bottom",
                labels: {
                    color: "#a0d2db",
                    font: {
                    size: 12,
                    },
                },
                },
            },
            },
        });

        // 3. Branches Performance Chart (Horizontal Bar)
        const branchesCtx = document.getElementById("branchesChart").getContext("2d");
        new Chart(branchesCtx, {
            type: "bar",
            data: {
            labels: [
                "Main Branch",
                "Riyadh Branch",
                "Jeddah Branch",
                "Dammam Branch",
                "Makkah Branch",
            ],
            datasets: [
                {
                label: "Number of Transactions (Thousands)",
                data: [12.5, 9.8, 8.2, 7.5, 6.3],
                backgroundColor: [
                    chartColors.primary,
                    chartColors.info,
                    chartColors.success,
                    chartColors.warning,
                    chartColors.purple,
                ],
                borderWidth: 1,
                },
            ],
            },
            options: {
            indexAxis: "y",
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                display: false,
                },
            },
            scales: {
                x: {
                beginAtZero: true,
                ticks: {
                    color: "#a0d2db",
                    font: {
                    size: 12,
                    },
                },
                },
                y: {
                ticks: {
                    color: "#a0d2db",
                    font: {
                    size: 11,
                    },
                },
                },
            },
            },
        });

        // 4. Channels Distribution Chart (Radar)
        const channelsCtx = document.getElementById("channelsChart").getContext("2d");
        new Chart(channelsCtx, {
        type: "radar",
        data: {
            labels: [
            "Mobile App",
            "Internet Banking",
            "ATM",
            "Branches",
            "Customer Service",
            ],
            datasets: [
            {
                label: "Usage Percentage %",
                data: [85, 70, 40, 60, 75],
                backgroundColor: chartColors.info + "40",
                borderColor: chartColors.info,
                borderWidth: 2,
                pointBackgroundColor: chartColors.info,
            },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
            r: {
                beginAtZero: true,
                max: 100,
                ticks: {
                stepSize: 20,
                color: "",
                font: {
                    size: 11,
                },
                },
                pointLabels: {
                color: "#a0d2db",
                font: {
                    size: 12,
                },
                },
            },
            },
            plugins: {
            legend: {
                display: false,
            },
            },
        },
        });

        // 5. Security Indicators Chart (Mixed)
        const securityCtx = document.getElementById("securityChart").getContext("2d");
        new Chart(securityCtx, {
            type: "bar",
            data: {
            labels: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
            ],
            datasets: [
                {
                type: "line",
                label: "Login Attempts",
                data: [12, 19, 8, 15, 10, 5, 7],
                borderColor: chartColors.danger,
                backgroundColor: "transparent",
                borderWidth: 3,
                tension: 0.4,
                },
                {
                type: "bar",
                label: "Secure Transactions",
                data: [2450, 3200, 2800, 3050, 2700, 1800, 2100],
                backgroundColor: chartColors.success + "80",
                borderColor: chartColors.success,
                borderWidth: 1,
                },
            ],
            },
            options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                position: "top",
                labels: {
                    color: "#a0d2db",
                    font: {
                    size: 12,
                    },
                },
                },
            },
            scales: {
                y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: "Number of Transactions",
                    color: "#a0d2db",
                },
                ticks: {
                    color: "#a0d2db",
                    font: {
                    size: 12,
                    },
                },
                },
                x: {
                title: {
                    display: true,
                    text: "Days of Week",
                    color: "#a0d2db",
                },
                ticks: {
                    color: "#a0d2db",
                    font: {
                    size: 11,
                    },
                },
                },
            },
            },
        });

        // 6. Services Performance Chart
        const performanceCtx = document
            .getElementById("performanceChart")
            .getContext("2d");
        new Chart(performanceCtx, {
            type: "bar",
            data: {
            labels: ["Transfer", "Payment", "Inquiry", "Update", "Report"],
            datasets: [
                {
                label: "Response Time (seconds)",
                data: [1.2, 2.1, 0.8, 1.5, 3.2],
                backgroundColor: [
                    chartColors.success,
                    chartColors.warning,
                    chartColors.success,
                    chartColors.info,
                    chartColors.danger,
                ],
                },
            ],
            },
            options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                display: false,
                },
            },
            scales: {
                y: {
                beginAtZero: true,
                max: 5,
                title: {
                    display: true,
                    text: "Seconds",
                    color: "#a0d2db",
                },
                ticks: {
                    color: "#a0d2db",
                    font: {
                    size: 12,
                    },
                },
                },
                x: {
                ticks: {
                    color: "#a0d2db",
                    font: {
                    size: 11,
                    },
                },
                },
            },
            },
        });

        // 7. Age Demographics Chart
        const ageCtx = document.getElementById("ageChart").getContext("2d");
        new Chart(ageCtx, {
            type: "pie",
            data: {
            labels: ["18-25", "26-35", "36-45", "46-55", "56+"],
            datasets: [
                {
                data: [15, 35, 25, 15, 10],
                backgroundColor: [
                    chartColors.lightBlue,
                    chartColors.info,
                    chartColors.primary,
                    chartColors.teal,
                    chartColors.warning,
                ],
                borderWidth: 2,
                },
            ],
            },
            options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                position: "bottom",
                labels: {
                    color: "#a0d2db",
                    font: {
                    size: 12,
                    },
                },
                },
            },
            },
        });

        // Sidebar toggle functionality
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

        // Filter period function
        function changePeriod(period) {
            document.querySelectorAll(".filter-btn").forEach((btn) => {
            btn.classList.remove("active");
            });
            event.target.classList.add("active");

            console.log("Updating data for period:", period);
            updateCharts(period);
        }

        // Update time function
        function updateTime() {
            const now = new Date();
            const options = {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
            };
            document.getElementById("update-time").textContent =
            "Last updated: " + now.toLocaleDateString("en-US", options);
        }

        // Update charts function
        function updateCharts(period) {
            console.log("Updating charts for period:", period);
            // Here you would make API calls to get new data
        }

        // Initialize
        updateTime();
        setInterval(updateTime, 60000);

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