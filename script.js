const links = document.querySelectorAll(".card a");

links.forEach(link => {
    link.addEventListener("click", () => {
        alert("Abrindo projeto...");
    });
});