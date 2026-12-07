const links = document.querySelectorAll(".nav-links a");
const header = document.querySelector("header");

function updateScrollOffset() {
  document.documentElement.style.setProperty(
    "--header-offset",
    `${header.offsetHeight + 16}px`
  );
}

window.addEventListener("resize", updateScrollOffset);
window.addEventListener("load", updateScrollOffset);
updateScrollOffset();

function updateActiveLink() {
  let currentId = "home";

  header.classList.toggle("scrolled", currentId !== "home");
  links.forEach((link) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (
      target &&
      target.getBoundingClientRect().top <= header.offsetHeight + 24
    ) {
      currentId = target.id;
    }
  });
  const isAtBottom =
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 2;

  if (isAtBottom) {
    currentId = "portfolio";
  }
  links.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentId}`,
    );
  });
}

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("resize", updateActiveLink);
updateActiveLink();
