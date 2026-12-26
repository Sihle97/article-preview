const article = document.querySelector("article");
const authorButton = document.querySelector(".author-button");
const linkButton = document.querySelector(".link-button")
const firstLink = document.querySelector("a");
let ariaExpanded = false;

function switchAria(ariaExpanded) {

    if (ariaExpanded) {
        ariaExpanded = false;
    } else {
        ariaExpanded = true;
    }
}

authorButton.addEventListener("click", () => {
    switchAria(ariaExpanded);
    authorButton.setAttribute("aria-expanded", String(ariaExpanded));
    article.toggle("share-open")
});

linkButton.addEventListener("click", () => {
    switchAria(ariaExpanded);
    authorButton.setAttribute("aria-expanded", String(ariaExpanded));
    article.toggle("share-open")

    if (ariaExpanded) {
        firstLink.focus();
    } else {
        authorButton.focus();
    }
});





// const article = document.querySelector("article");

// document.querySelectorAll(".share-button").forEach(button => {
//     button.addEventListener("click", () => {
//         article.classList.toggle("share-open");
//     });
// });
