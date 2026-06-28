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
