
const menuBtn = document.querySelector(".menu_logo");
const sidebarOpenFull = document.querySelector(".bg-side-long");
const sidebarClosed = document.querySelector(".bg-side-short");
const layoutContainer = document.querySelector(".layout-container");

menuBtn.addEventListener("click", () => {
  if (sidebarOpenFull.style.display === "none") {
    sidebarOpenFull.style.display = "block";
    sidebarClosed.style.display = "none";
    layoutContainer.style.gridTemplateColumns = "250px 5fr";
  } else {
    sidebarOpenFull.style.display = "none";
    sidebarClosed.style.display = "block";
    layoutContainer.style.gridTemplateColumns = "120px 5fr";
  }
});