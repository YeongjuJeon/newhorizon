// 모바일 메뉴버튼 토글
const open = document.querySelector(".menu_mobile");
const mobileMenu = document.querySelector(".menu_mobile_open");
const close = document.querySelector(".close_btn");

open.addEventListener("click", () => {
    mobileMenu.classList.add("active");
});
close.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
});
