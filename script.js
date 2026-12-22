
"use strict";

/* =========================================
   CONFIGURACIÓN CLEVIX TECH
========================================= */

const CONFIG = {
  whatsapp: "51924489650",

  // Agrega aquí la dirección real de Facebook.
  facebook: ""
};


/* =========================================
   MENÚ DE NAVEGACIÓN
========================================= */

function initializeMenu() {

  const menuButton = document.getElementById("menuToggle");
  const navigation = document.getElementById("mainNav");

  if (!menuButton || !navigation) return;

  function closeMenu() {

    navigation.classList.remove("open");

    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menú");

    menuButton.textContent = "☰";

  }

  menuButton.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuButton.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú" : "Abrir menú"
    );

    menuButton.textContent = isOpen ? "✕" : "☰";

  });

  navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMenu);

  });

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeMenu();
    }

  });

  window.addEventListener("resize", () => {

    if (window.innerWidth > 700) {
      closeMenu();
    }

  });

}


/* =========================================
   CONFIGURACIÓN DE WHATSAPP
========================================= */

function openWhatsApp(message) {

  const url = new URL(
    `https://wa.me/${CONFIG.whatsapp}`
  );

  url.searchParams.set("text", message);

  window.open(
    url.toString(),
    "_blank",
    "noopener,noreferrer"
  );

}


/* =========================================
   ENLACES DE CONTACTO
========================================= */

function initializeContact() {

  const whatsappLinks = document.querySelectorAll(
    'a[href*="wa.me/"]'
  );

  whatsappLinks.forEach(link => {

    link.addEventListener("click", () => {

      // El enlace conserva su destino y mensaje original.

    });

  });

}


/* =========================================
   FACEBOOK
========================================= */

function initializeFacebook() {

  const facebookLink = document.getElementById("facebookLink");

  if (!facebookLink) return;

  if (CONFIG.facebook.trim() !== "") {

    facebookLink.href = CONFIG.facebook;

    facebookLink.target = "_blank";

    facebookLink.rel = "noopener noreferrer";

  } else {

    facebookLink.addEventListener("click", event => {

      event.preventDefault();

      alert(
        "La página de Facebook de CLEVIX TECH todavía no está configurada."
      );

    });

  }

}


/* =========================================
   AÑO AUTOMÁTICO
========================================= */

function initializeYear() {

  const yearElement = document.getElementById("currentYear");

  if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

  }

}


/* =========================================
   INICIO DE LA PÁGINA
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  initializeMenu();

  initializeContact();

  initializeFacebook();

  initializeYear();

});
