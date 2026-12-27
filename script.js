const article = document.querySelector("article");
const authorButton = document.querySelector(".author-button");
const linkButton = document.querySelector(".link-button")
const firstLink = document.querySelector("a");
let ariaExpanded = false;

function switchAria(ariaFlag) {

    if (ariaFlag) {
        console.log("Setting to false");
        ariaExpanded = false;
    } else {
        console.log("Setting to true");
        ariaExpanded = true;
    }
}

document.querySelectorAll(".share-button").forEach(button => {
    button.addEventListener("click", () => {
        switchAria(ariaExpanded);
        authorButton.setAttribute("aria-expanded", String(ariaExpanded));
        article.classList.toggle("share-open")

        if (ariaExpanded) {
            firstLink.focus();
        } else {
            authorButton.focus();
        }
    })
});
