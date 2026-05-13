// booking btn
const bookButtons = document.querySelectorAll(".book-session");

if (bookButtons.length > 0) {
  bookButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const teacherId = btn.dataset.id;
      window.location.href = "session.html?id=" + teacherId;
    });
  });
}



// search bar
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card-horizontal");

if (searchInput) {
  searchInput.addEventListener("input", function () {
    const value = searchInput.value.toLowerCase();

    cards.forEach(card => {
      const teacherName = card.querySelector("h3").textContent.toLowerCase();

      if (teacherName.includes(value)) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
}
