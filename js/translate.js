"use strict";

// Keep the native arrow until the icon font is available.
const comboIcons = document.fonts
  ? document.fonts.load('24px "Material Icons"').then(
      (faces) => faces.length > 0,
      () => false,
    )
  : Promise.resolve(false);

function prepareCombo(select) {
  if (!select.parentElement.classList.contains("select-control")) {
    const wrapper = document.createElement("span");
    wrapper.className = "select-control";
    select.before(wrapper);
    wrapper.append(select);
  }
  select.classList.add("combo");
  comboIcons.then((available) => {
    if (
      !available ||
      !select.isConnected ||
      select.nextElementSibling?.classList.contains("select-arrow")
    )
      return;
    const arrow = document.createElement("span");
    arrow.className = "material-icons notranslate select-arrow";
    arrow.setAttribute("translate", "no");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "expand_more";
    select.after(arrow);
    select.parentElement.classList.add("has-icon");
  });
}

document.querySelectorAll("select.combo").forEach(prepareCombo);

const translationHost = document.getElementById("google_translate_element");
if (translationHost) {
  const status = document.querySelector(".translation-status");
  function labelTranslationSelect() {
    const select = translationHost.querySelector("select");
    if (!select) return;
    select.setAttribute("aria-labelledby", "translation-label");
    select.setAttribute("aria-describedby", "translation-note");
    prepareCombo(select);
    const placeholder = select.querySelector('option[value=""]');
    if (
      placeholder &&
      placeholder.textContent !==
        translationHost.parentElement.dataset.otherLabel
    )
      placeholder.textContent =
        translationHost.parentElement.dataset.otherLabel ||
        "Selecionar outros idiomas";
    status.hidden = true;
  }
  const observer = new MutationObserver(labelTranslationSelect);
  observer.observe(translationHost, { childList: true, subtree: true });
  window.googleTranslateElementInit = function () {
    new window.google.translate.TranslateElement(
      {
        pageLanguage:
          translationHost.parentElement.dataset.pageLanguage || "pt",
        autoDisplay: false,
      },
      "google_translate_element",
    );
    labelTranslationSelect();
  };
  const script = document.createElement("script");
  script.src =
    "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  script.async = true;
  script.onerror = function () {
    status.textContent =
      window.magooMessages?.translatorUnavailable ||
      "Tradutor indisponível. Tente recarregar a página.";
  };
  document.head.appendChild(script);
}
