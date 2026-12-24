const article = document.querySelector("article");

document.querySelectorAll(".share-button").forEach(button => {
    button.addEventListener("click", () => {
        article.classList.toggle("share-open");
    });
});
