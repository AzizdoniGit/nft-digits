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
    hamMenuIcon.classList.remove("fa-times");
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

// Login / Sign up: the site has no server. Without this the browser sent the
// form as a GET request and put the email and password into the address bar.
document.querySelectorAll(".main form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const button = form.querySelector("button");
    const text = button.textContent;
    button.textContent = "Demo: no server";
    button.disabled = true;
    setTimeout(() => {
      button.textContent = text;
      button.disabled = false;
    }, 2500);
  });
});
