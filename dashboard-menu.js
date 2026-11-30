function toggleDashboardMenu() {
    const sidebar = document.getElementById("dashboardSidebar");
    const button = document.getElementById("dashboardMenuToggle");
    const isOpen = sidebar.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
}