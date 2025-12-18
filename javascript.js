

const menu = document.querySelector("nav ul");
const toggle = document.querySelector(".menu-toggle");

toggle.addEventListener("click", () => {
    menu.classList.toggle("show");
});






function searchItems() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let items = document.querySelectorAll('.event-card, .hotel-card');

  items.forEach(function(item) {
    let text = item.textContent.toLowerCase();
    item.style.display = text.includes(input) ? "block" : "none";
  });
}





let scrollUp = document.querySelector(".scroll_up");

// إظهار السهم بعد النزول
window.addEventListener("scroll", function () {
  if (document.documentElement.scrollTop > 200) {
    scrollUp.style.display = "block";
  } else {
    scrollUp.style.display = "none";
  }
});

// الرجوع لأول الصفحة
scrollUp.addEventListener("click", function (e) {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
