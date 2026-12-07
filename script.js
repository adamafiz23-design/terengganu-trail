
console.log("Terengganu Trail is running!");
// HERO IMAGE SLIDER

const heroImages = [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=90",
    "images/redang.jpg",
    "images/chinatown.jpg",
    "images/floating-mosque.jpg",
    "images/perhentian.jpg",
    "images/setiu.jpg",
    "images/crystal-mosque.jpg",
    "images/drawbridge.jpg"
];

let currentHeroImage = 0;

const heroImage = document.querySelector(".hero-image");
const nextButton = document.querySelector(".arrow-right");
const previousButton = document.querySelector(".arrow-left");

// Display selected image
function showHeroImage(index) {

    heroImage.style.opacity = 0;

    const imageLoader = new Image();

    imageLoader.onload = function () {

        heroImage.style.backgroundImage =
            `url("${heroImages[index]}")`;

        const imageRatio =
            imageLoader.naturalHeight / imageLoader.naturalWidth;

        const heroWidth = heroImage.parentElement.clientWidth;

        const newHeight = heroWidth * imageRatio;

        heroImage.parentElement.style.height = newHeight + "px";

        heroImage.style.opacity = 1;
    };

    imageLoader.src = heroImages[index];
}

// Next image
nextButton.addEventListener("click", function () {
    currentHeroImage++;

    if (currentHeroImage >= heroImages.length) {
        currentHeroImage = 0;
    }

    showHeroImage(currentHeroImage);
});

// Previous image
previousButton.addEventListener("click", function () {
    currentHeroImage--;

    if (currentHeroImage < 0) {
        currentHeroImage = heroImages.length - 1;
    }

    showHeroImage(currentHeroImage);
});

// Show first image
showHeroImage(currentHeroImage);
// Automatic image slider
setInterval(function () {
    currentHeroImage++;

    if (currentHeroImage >= heroImages.length) {
        currentHeroImage = 0;
    }

    showHeroImage(currentHeroImage);

}, 5000);

// MOBILE NAVIGATION TOGGLE
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {

    navToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        navToggle.setAttribute("aria-expanded", isOpen);
        navToggle.innerHTML = isOpen ? "✕" : "☰";
    });

    // Close menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            navToggle.setAttribute("aria-expanded", "false");
            navToggle.innerHTML = "☰";
        });
    });

}
