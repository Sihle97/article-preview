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
    authorButton.setAttribute("aria-expanded", String(ariaExpanded));
    switchAria(ariaExpanded);
    article.toggle("share-open")

    if (ariaExpanded) {
        firstLink.focus();
    } else {
        authorButton.focus();
    }
});

linkButton.addEventListener("click", () => {
    set aria expanded to false
    toggle share - open in aricle

    focus on
});





// const article = document.querySelector("article");

// document.querySelectorAll(".share-button").forEach(button => {
//     button.addEventListener("click", () => {
//         article.classList.toggle("share-open");
//     });
// });
