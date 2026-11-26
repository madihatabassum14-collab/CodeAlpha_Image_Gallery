// Select all gallery images
const images = document.querySelectorAll(".gallery-container img");

// Select the lightbox elements
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const closeButton = document.querySelector(".close");

// Open the lightbox when an image is clicked
images.forEach(function(image) {

    image.addEventListener("click", function() {

        lightbox.style.display = "flex";
        lightboxImage.src = image.src;

    });

});

// Close the lightbox using the close button
closeButton.addEventListener("click", function() {

    lightbox.style.display = "none";

});

// Close when clicking the dark background
lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {
        lightbox.style.display = "none";
    }

});