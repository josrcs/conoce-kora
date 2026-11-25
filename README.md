# Kora: sitio web

Página de **Kora**, la plataforma de gestión académica para colegios de Colombia.
Hecha con HTML, CSS y JavaScript (sin frameworks), con la misma identidad que la página de Kora del portafolio.

## Cómo abrirlo

Abre la carpeta `kora` en VS Code → clic derecho en `index.html` → **Open with Live Server**.

## Qué tiene

| Sección | Qué dice |
|---|---|
| Inicio | Qué es Kora y que llega en 2027 |
| **Aquí está Kora** | El espacio para el link de la plataforma (ver abajo) |
| Qué es | Todo lo académico en un solo lugar, y la comparación sin Kora / con Kora |
| Historia | Por qué se llama Kora: la kora de los griots y *kórē*, la pupila |
| Por qué y para qué | El problema que resuelve y para qué sirve |
| Módulos | De qué consta: planillas, boletines, corte preventivo, asistencia… |
| Para quién | Qué ve cada perfil del colegio |
| Así se verá | Vistas previas de la plataforma |
| Lanzamiento | Cuenta regresiva al primer trimestre de 2027 |
| Precios | Solo cotización, más el programa de colegios fundadores |
| Preguntas | Preguntas frecuentes |
| Contacto | Formulario que llega a tu correo, WhatsApp y correo |

Tiene tema claro/oscuro y español/inglés, igual que el portafolio.

## ⭐ Lo que puedes cambiar: `assets/js/config.js`

- **`koraUrl`**: el link de la plataforma. Mientras esté vacío (`""`), la sección
  "Aquí está Kora" dice *Disponible en 2027*. Cuando Kora esté lista, pega el link
  (por ejemplo `"https://kora.app"`) y el botón cambia solo a **Entrar a Kora →**.
- `lanzamiento`: la fecha de la cuenta regresiva.
- `correo`, `whatsapp`, `telefonoVisible`: tus datos de contacto.
- `web3formsKey`: la llave de Web3Forms (la misma del portafolio). Los mensajes del
  formulario te llegan al correo. Si la dejas vacía, el formulario abre WhatsApp.

## Publicarlo en GitHub Pages

1. El sitio está en el repositorio `conoce-kora`.
2. **Settings → Pages → Deploy from a branch → main / (root)**.
3. Queda en `https://josrcs.github.io/conoce-kora/`.
