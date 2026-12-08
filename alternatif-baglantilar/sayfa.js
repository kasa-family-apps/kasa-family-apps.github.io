"use strict";
const copy = {
  "en": {
    "label": "Choose language",
    "cta": "Open in Google Play",
    "note": "No direct APK download.",
    "privacy": "Privacy policy",
    "pm": [
      "An offline vault for your passwords.",
      "Your records and files stay on your device."
    ],
    "keys": [
      "A privacy-focused, offline keyboard.",
      "Secure Text and your clipboard are close at hand."
    ]
  },
  "de": {
    "label": "Sprache wählen",
    "cta": "In Google Play öffnen",
    "note": "Kein direkter APK-Download.",
    "privacy": "Datenschutzerklärung",
    "pm": [
      "Ein Offline-Tresor für deine Passwörter.",
      "Deine Einträge und Dateien bleiben auf deinem Gerät."
    ],
    "keys": [
      "Eine Offline-Tastatur mit Fokus auf Datenschutz.",
      "Sicherer Text und Zwischenablage sind griffbereit."
    ]
  },
  "tr": {
    "label": "Dil seçimi",
    "cta": "Google Play’de aç",
    "note": "Doğrudan APK indirilmez.",
    "privacy": "Gizlilik politikası",
    "pm": [
      "Şifrelerin için çevrimdışı kasa.",
      "Kayıtların ve dosyaların cihazında kalır."
    ],
    "keys": [
      "Gizlilik odaklı, çevrimdışı klavye.",
      "Güvenli Metin ve pano elinin altında."
    ]
  }
};
const root = document.documentElement;
const key = "kasa-alt-store-" + root.dataset.app + "-language";
const switcher = document.querySelector(".languages");
const buttons = [...switcher.querySelectorAll("button")];
function setLanguage(lang) {
  if (!Object.hasOwn(copy, lang)) return;
  const t = copy[lang];
  root.lang = lang;
  switcher.setAttribute("aria-label", t.label);
  for (const [selector, value] of Object.entries({
    "#description-one": t[root.dataset.app][0],
    "#description-two": t[root.dataset.app][1],
    "#play-label": t.cta, "#apk-note": t.note, "#privacy": t.privacy
  })) document.querySelector(selector).textContent = value;
  buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === lang)));
}
let preferred = "en";
try { preferred = localStorage.getItem(key) || "en"; } catch {}
setLanguage(preferred);
buttons.forEach(button => button.addEventListener("click", () => {
  const language = button.dataset.language;
  setLanguage(language);
  try { localStorage.setItem(key, language); } catch {}
}));
