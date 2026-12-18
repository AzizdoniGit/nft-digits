let hamMenuIcon = document.getElementById("ham-menu");
let navBar = document.getElementById("nav-bar");
let navLinks = navBar.querySelectorAll("li");

hamMenuIcon.addEventListener("click", () => {
  navBar.classList.toggle("active");
  hamMenuIcon.classList.toggle("fa-times");
});
navLinks.forEach((navLinks) => {
  navLinks.addEventListener("click", () => {
    navBar.classList.remove("active");
    hamMenuIcon.classList.toggle("fa-times");
  });
});



const collapsibleButtons = document.querySelectorAll(
  ".collapsible-trigger-btn"
);

collapsibleButtons.forEach((collapsibleButton) => {
  const collapsibleContentDataHeight =
    collapsibleButton.nextElementSibling.offsetHeight;
  collapsibleButton.nextElementSibling.style.height = 0;
  collapsibleButton.addEventListener("click", (e) => {
    if (
      !e.currentTarget.parentElement.classList.contains("collapsible-tab__open")
    ) {
      e.currentTarget.parentElement.classList.toggle("collapsible-tab__open");
      e.currentTarget.nextElementSibling.style.height = `${collapsibleContentDataHeight}px`;
    } else {
      e.currentTarget.parentElement.classList.remove("collapsible-tab__open");
      e.currentTarget.nextElementSibling.style.height = 0;
    }
  });
});

