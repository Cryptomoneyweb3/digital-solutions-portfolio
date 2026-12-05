
// SAVANNA BITES - WEBSITE FUNCTIONALITY

console.log("Savanna Bites website loaded successfully.");

// AUTOMATIC FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// CHECK NAVIGATION
const navigation = document.querySelector(".navigation");

if (navigation) {
    console.log("Restaurant navigation is ready.");
}

// CHECK MENU
const menuCards = document.querySelectorAll(".menu-card");

console.log("Restaurant menu items:", menuCards.length);

// WEBSITE READY
console.log("Savanna Bites demonstration website is ready.");
