document.addEventListener("DOMContentLoaded", () => {
    
    const menuToggle = document.querySelector(".hamburger");
    const mainNavigation = document.querySelector(".nav-menu");

    if (menuToggle && mainNavigation) {
        
        menuToggle.addEventListener("click", () => {
            mainNavigation.classList.toggle("active");
            
            const menuIsExpanded = mainNavigation.classList.contains("active");
            menuToggle.setAttribute("aria-expanded", menuIsExpanded);
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                mainNavigation.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }
});