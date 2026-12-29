const btn = document.querySelector(".menu-btn");
const links = document.querySelector(".nav-links");
if (btn && links) {
  btn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
}

document.querySelectorAll("form[data-preview]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = form.querySelector(".note");
    if (note) note.textContent = "Toto je jen grafický náhled. Formulář zatím nic neodesílá.";
  });
});
