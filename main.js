let icon = document.querySelector("#icon");
let body = document.body;

icon.addEventListener("click", () => {
  body.classList.toggle("gun-deyis");

  if (icon.classList.contains("fa-moon")) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
});
