(() => {
  const langSelect = document.getElementById("lang-select");
  const modal = document.getElementById("booking-modal");
  const closeBtn = document.getElementById("close-modal");
  const backdrop = modal.querySelector(".modal-backdrop");
  const bookingForm = document.getElementById("booking-form");
  const bookingSuccess = document.getElementById("booking-success");

  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    localStorage.setItem("nordkapp_lang", lang);
  }

  const savedLang = localStorage.getItem("nordkapp_lang") || "en";
  langSelect.value = TRANSLATIONS[savedLang] ? savedLang : "en";
  applyLanguage(langSelect.value);

  langSelect.addEventListener("change", (e) => {
    applyLanguage(e.target.value);
  });

  function openModal() {
    bookingSuccess.hidden = true;
    bookingForm.hidden = false;
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".open-booking").forEach((btn) => {
    btn.addEventListener("click", openModal);
  });

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    bookingForm.hidden = true;
    bookingSuccess.hidden = false;
  });
})();
