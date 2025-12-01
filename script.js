// Jahr im Footer automatisch setzen
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Button im Hero scrollt zu "Über mich"
const scrollButton = document.getElementById("scrollButton");
const aboutSection = document.getElementById("about");

if (scrollButton && aboutSection) {
  scrollButton.addEventListener("click", () => {
    aboutSection.scrollIntoView({ behavior: "smooth" });
  });
}
