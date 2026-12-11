for (const button of document.querySelectorAll("[data-dialog]")) {
  button.addEventListener("click", () => document.getElementById(button.dataset.dialog).showModal());
}

const exampleLines = document.querySelectorAll("[data-markdown-line]");
for (const line of exampleLines) {
  line.addEventListener("click", () => {
    const reveal = line.getAttribute("aria-pressed") === "false";
    for (const other of exampleLines) {
      const active = other === line && reveal;
      other.setAttribute("aria-pressed", String(active));
      other.querySelector("span").hidden = active;
      other.querySelector("code").hidden = !active;
    }
  });
}

const mobileMenu = document.querySelector("#mobile-menu");
if (mobileMenu) {
  for (const link of mobileMenu.querySelectorAll("a")) {
    link.addEventListener("click", () => mobileMenu.close());
  }

  const desktop = matchMedia("(min-width: 768px)");
  desktop.addEventListener("change", ({ matches }) => {
    if (matches && mobileMenu.open) mobileMenu.close();
  });
}
