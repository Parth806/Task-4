const root = document.documentElement;
const toggleBtn = document.getElementById("toggleBtn");
const yearSpan = document.getElementById("year");

// Set current year in footer
yearSpan.textContent = new Date().getFullYear();

// Theme toggle handler
toggleBtn.addEventListener("click", () => {
  const currentTheme = root.getAttribute("data-theme") || "light";
  const newTheme = currentTheme === "light" ? "dark" : "light";

  root.setAttribute("data-theme", newTheme);

  // Update button label and icon
  if (newTheme === "light") {
    toggleBtn.textContent = "🌞 Light";
  } else {
    toggleBtn.textContent = "🌙 Dark";
  }
});
