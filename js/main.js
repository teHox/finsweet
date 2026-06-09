const burger = () => {
  const burgerBtn = document.querySelector("#burger-btn");
  const headerMenu = document.querySelector("#header-menu");

  burgerBtn.addEventListener("click", () => {
    burgerBtn.classList.toggle("burger-btn_active");
    headerMenu.classList.toggle("header__menu_active");
  });
};

const DOMLoaded = () => {
  burger();
};

window.addEventListener("DOMContentLoaded", DOMLoaded);
