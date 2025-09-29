const nav = document.querySelector("nav ul");
const indicator = document.querySelector(".active-indicator");
const items = document.querySelectorAll("nav ul li");

function updateIndicator(element) {
  const button = element.querySelector("button");
  const rect = button.getBoundingClientRect();
  const navRect = nav.getBoundingClientRect();

  indicator.style.width = `${rect.width}px`;
  indicator.style.left = `${rect.left - navRect.left}px`;
}

items.forEach(item => {
  item.addEventListener("click", () => {
    items.forEach(i => i.classList.remove("active"));
    item.classList.add("active");
    updateIndicator(item);
  });
});
