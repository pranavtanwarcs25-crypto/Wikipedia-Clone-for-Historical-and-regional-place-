
const themeToggleBtn = document.getElementById("themeToggle");

themeToggleBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  themeToggleBtn.textContent = isDark ? "Switch to Light Mode" : "Toggle Dark Mode";
});

const searchInput = document.getElementById("sectionSearch");
const sections = document.querySelectorAll(".clearfix section");
const statusMessage = document.getElementById("statusMessage");

searchInput.addEventListener("input", function () {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  sections.forEach(function (sec) {
    const text = sec.textContent.toLowerCase();
    if (query === "" || text.includes(query)) {
      sec.style.display = "";
      visibleCount++;
    } else {
      sec.style.display = "none";
    }
  });

  if (query === "") {
    statusMessage.textContent = "";
  } else {
    statusMessage.textContent = "Matching sections: " + visibleCount;
  }
});