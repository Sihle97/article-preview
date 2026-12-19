var authorButton = document.querySelector(".author-button");
var linkButton = document.querySelector(".link-button");

var authorSection = document.querySelector(".author");
var socialIcons = document.querySelector(".page-links");

authorButton.addEventListener("click", () => {
    authorSection.classList.toggle("hidden");
    socialIcons.classList.toggle("hidden");
});

linkButton.addEventListener("click", () => {
    authorSection.classList.toggle("hidden");
    socialIcons.classList.toggle("hidden");
});

