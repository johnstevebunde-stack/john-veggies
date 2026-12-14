// IMPORTANT: Set your real Kenyan WhatsApp number below before publishing.
// Use country code 254 and omit the leading zero, spaces and + sign. Example format: 2547XXXXXXXX
const WHATSAPP_NUMBER = "254757734392";

// Optional: add your social profile links here.
const FACEBOOK_URL = "";
const INSTAGRAM_URL = "";

document.getElementById("year").textContent = new Date().getFullYear();
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const whatsappLink = document.getElementById("whatsapp-link");
if (/^254\d{9}$/.test(WHATSAPP_NUMBER)) {
  const message = encodeURIComponent("Hello John Veggies, I'd like to enquire about your available vegetables and prices.");
  whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  whatsappLink.target = "_blank";
  whatsappLink.rel = "noopener";
} else {
  whatsappLink.addEventListener("click", event => {
    event.preventDefault();
    alert("Please add your WhatsApp number in script.js before publishing the website.");
  });
}
