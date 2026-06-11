// Client-side navigation helper

const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", (e) => {
        // Normal page navigation
        console.log("Navigating to:", link.getAttribute("href"));
    });
});