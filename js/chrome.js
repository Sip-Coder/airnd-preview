(function () {
  const sheet = document.getElementById("sections-sheet");
  const openBtn = document.querySelector("[data-open-sections]");
  if (!sheet || !openBtn || typeof sheet.showModal !== "function") return;

  function setExpanded(open) {
    openBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function closeSheet() {
    if (sheet.open) sheet.close();
  }

  function openSheet() {
    if (!sheet.open) sheet.showModal();
    setExpanded(true);
  }

  openBtn.addEventListener("click", function () {
    if (sheet.open) closeSheet();
    else openSheet();
  });

  sheet.querySelectorAll("[data-close-sections]").forEach(function (btn) {
    btn.addEventListener("click", closeSheet);
  });

  sheet.addEventListener("click", function (event) {
    if (event.target === sheet) closeSheet();
  });

  sheet.addEventListener("close", function () {
    setExpanded(false);
  });

  addEventListener("resize", function () {
    if (window.matchMedia("(min-width: 701px)").matches) closeSheet();
  });
})();
