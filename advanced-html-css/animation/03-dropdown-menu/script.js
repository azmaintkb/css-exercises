const dropdownContainer = document.querySelector(".dropdown-container");
const menuTitle = document.querySelector(".menu-title");
const dropdownMenu = document.querySelector(".dropdown-menu");

menuTitle.addEventListener("click", function (e) {
  if (e.target === e.currentTarget) {
    toggleClass("visible", dropdownMenu);
  }
});

onClickOutside(dropdownContainer, function () {
  removeClass("visible", dropdownMenu);
});
