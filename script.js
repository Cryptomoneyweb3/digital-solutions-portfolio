
// DIGITAL SOLUTIONS - WEBSITE FUNCTIONALITY

console.log("Digital Solutions website loaded successfully.");

// AUTOMATIC FOOTER YEAR
const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// CHECK THAT THE MAIN NAVIGATION EXISTS
const navigation = document.querySelector(".main-nav");

if (navigation) {
    console.log("Website navigation is ready.");
}

// CHECK THAT THE WHATSAPP CONTACT LINK EXISTS
const whatsappLink = document.querySelector(".whatsapp-button");

if (whatsappLink) {
    console.log("WhatsApp contact link is ready.");
}

console.log("Digital Solutions website checks completed.");

