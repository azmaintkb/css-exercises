const dropdownContainer = document.querySelector(".dropdown-container");
const menuTitle = document.querySelector(".menu-title");
const dropdownMenu = document.querySelector(".dropdown-menu");

if (!dropdownContainer) {
  throw new Error("Missing required element: .dropdown-container");
}
if (!menuTitle) {
  throw new Error("Missing required element: .menu-title");
}
if (!dropdownMenu) {
  throw new Error("Missing required element: .dropdown-menu");
}

menuTitle.addEventListener("click", (e) => {
  if (e.target === e.currentTarget) {
    dropdownMenu.classList.toggle("visible");
  }
})

window.addEventListener("click", (e) => {
  if (!dropdownContainer.contains(e.target)) {
    dropdownMenu.classList.remove("visible")
  }
})
