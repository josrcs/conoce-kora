/* =========================================================
   config.js
   ⭐ Lo que puedes cambiar sin tocar el resto del código.
   ========================================================= */
window.KORA_CONFIG = {
  // Link para entrar a la plataforma Kora.
  // Mientras esté vacío (""), la sección "Aquí está Kora" dice "Disponible en 2027".
  // Cuando Kora esté lista, pega aquí el link, por ejemplo: "https://kora.app"
  koraUrl: "",

  // Demostración pública de Kora con colegios ficticios (ver DEMO.md en el repositorio de Kora).
  // Mientras esté vacío, no se muestra. Cuando la publiques, pega aquí su link,
  // por ejemplo: "https://demo-kora.vercel.app". Aparece el botón "Probar la demostración".
  demoUrl: "",

  // Fecha en que empieza el trimestre de lanzamiento (año, mes 1-12, día)
  lanzamiento: [2027, 1, 1],

  // Contacto
  correo: "rodcolmenaresjose@gmail.com",
  whatsapp: "573234598684",          // solo números, con el 57 de Colombia
  telefonoVisible: "+57 323 459 8684",

  // Formulario de contacto: los mensajes llegan directo a tu correo con Web3Forms
  // (la misma llave del portafolio). Si la dejas vacía, el formulario abre WhatsApp.
  web3formsKey: "6b9ac7c4-5acb-4aa1-a513-c6edfe2c1893",

  // Tu portafolio (aparece en el pie de página)
  portafolioUrl: "https://josrcs.github.io/portafolio/",

  // Animación de entrada (false para quitarla)
  intros: true
};

/* Los scripts compartidos con el portafolio leen esta otra variable */
window.PORTFOLIO_CONFIG = Object.assign({ koraLanzamiento: window.KORA_CONFIG.lanzamiento }, window.KORA_CONFIG);
