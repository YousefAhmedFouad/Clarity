var navbar = document.getElementById("navbarNavAltMarkup");

var navLinkID = [
  "homeLink",
  "techLink",
  "testimonialsLink",
  "faqLink",
  "contactLink",
];

for (var i = 0; i < navLinkID.length; i++) {
    document.getElementById(navLinkID[i]).onclick = function () {
        navbar.classList.remove("show");
    };
}


function showMessage() {
  alert("Thank you for your message! We'll get back to you soon.");
}