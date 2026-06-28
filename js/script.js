            window.onload = function () {
                const chart = document.querySelector("#chart").getContext("2d");

                new Chart(chart, {
                type: "line",
                data: {
                    labels: [
                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "Jun",
                    "Jul",
                    "Aug",
                    "Sep",
                    "Oct",
                    "Nov",
                    "Dec",
                    ],
                    datasets: [
                    {
                        label: "BTC",
                        data: [
                        29374, 33537, 49631, 59095, 57828, 36684, 33572, 39974,
                        48847, 48116, 61004, 55000,
                        ],
                        borderColor: "red",
                        borderWidth: 2,
                    },
                    {
                        label: "ETH",
                        data: [
                        31500, 41000, 88800, 26000, 46000, 32698, 5000, 3000,
                        18656, 24832, 36844, 42000,
                        ],
                        borderColor: "blue",
                        borderWidth: 2,
                    },
                    ],
                },
                options: {
                    responsive: true,
                    scales: {
                    x: {
                        ticks: {
                        color: "#a0d2db", // لون الأرقام على المحور الأفقي
                        },
                    },
                    y: {
                        ticks: {
                        color: "#a0d2db", // لون الأرقام على المحور العمودي
                        },
                    },
                    },
                },
                });

            };


    document.addEventListener("DOMContentLoaded", function () {
    const sidebar = document.querySelector("main aside");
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
