/* =========================================================
   sitio.js
   - "Aquí está Kora": activa el botón cuando config.js
     tiene el link de la plataforma (koraUrl).
   - Botones de precios que eligen el motivo del formulario.
   - Formulario de contacto: llega a tu correo (Web3Forms)
     o, si no hay llave, abre WhatsApp con el mensaje listo.
   ========================================================= */
(function () {
  "use strict";

  var C = window.KORA_CONFIG || {};
  var t = function (es, en) { return window.App ? window.App.t(es, en) : es; };

  /* ---------- Aquí está Kora ---------- */
  function initAccess() {
    var card = document.querySelector("[data-access]");
    if (!card) return;
    var btn = card.querySelector("[data-access-btn]");
    var btnText = card.querySelector("[data-access-btn-text]");
    var url = card.querySelector("[data-access-url]");
    var lock = card.querySelector(".access__lock");
    function paint() {
      if (C.koraUrl) {
        card.classList.add("is-live");
        btn.classList.remove("is-soon");
        btn.href = C.koraUrl;
        btn.removeAttribute("aria-disabled");
        btn.target = "_blank";
        btn.rel = "noopener";
        btnText.textContent = t("Entrar a Kora →", "Sign in to Kora →");
        url.textContent = C.koraUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
        lock.textContent = "✓";
        card.querySelector("[data-access-title]").textContent = t("Kora ya está aquí.", "Kora is here.");
        card.querySelector("[data-access-lead]").textContent = t("Entra a la plataforma con tu institución, tu perfil y tu documento.", "Sign in with your institution, your profile and your ID.");
      } else {
        url.textContent = t("El enlace aparecerá aquí", "The link will appear here");
        if (C.demoUrl) {
          card.querySelector("[data-access-lead]").textContent = t(
            "Mientras llega el lanzamiento, pruébala con un colegio ficticio: entra como rector, docente, acudiente o estudiante.",
            "Until launch, try it with a fictional school: sign in as a principal, teacher, parent or student."
          );
        }
      }
      // Demostración pública (colegios ficticios).
      var demo = card.querySelector("[data-access-demo]");
      var nota = card.querySelector("[data-access-demo-nota]");
      if (demo && C.demoUrl) {
        demo.href = C.demoUrl;
        demo.hidden = false;
        nota.hidden = false;
        // Sin plataforma todavía, la demostración es el botón principal y "Disponible en 2027" pasa a segundo plano.
        if (!C.koraUrl) btn.hidden = true;
      }
    }
    paint();
    document.addEventListener("app:lang", paint);
  }

  /* ---------- Botones que eligen el motivo ---------- */
  function initMotivo() {
    document.querySelectorAll("[data-motivo]").forEach(function (a) {
      a.addEventListener("click", function () {
        var r = document.querySelector('.cform input[name="motivo"][value="' + a.getAttribute("data-motivo") + '"]');
        if (r) r.checked = true;
      });
    });
  }

  /* ---------- Formulario ---------- */
  function initForm() {
    var form = document.querySelector("[data-cform]");
    if (!form) return;
    var btn = form.querySelector("[data-cform-btn]");
    var status = form.querySelector("[data-cform-status]");
    var MOTIVOS = { cotizacion: "Cotización", fundador: "Colegio fundador", pregunta: "Pregunta" };

    function say(msg, kind) {
      status.textContent = msg;
      status.className = "cform__status" + (kind ? " is-" + kind : "");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.botcheck.checked) return;
      var d = {};
      new FormData(form).forEach(function (v, k) { d[k] = String(v).trim(); });

      var bad = null;
      ["nombre", "institucion", "correo"].forEach(function (k) {
        var field = form.querySelector('[name="' + k + '"]');
        var wrong = !d[k] || (k === "correo" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d[k]));
        field.closest(".cfield").classList.toggle("is-bad", wrong);
        if (wrong && !bad) bad = field;
      });
      if (bad) { bad.focus(); say(t("Revisa tu nombre, la institución y el correo.", "Check your name, school and email."), "bad"); return; }

      var motivo = MOTIVOS[d.motivo] || "Contacto";
      var asunto = "Kora · " + motivo + " · " + d.institucion;
      var resumen = [
        "Motivo: " + motivo,
        "Nombre: " + d.nombre + " (" + d.cargo + ")",
        "Institución: " + d.institucion + (d.ciudad ? ", " + d.ciudad : ""),
        "Estudiantes: " + d.estudiantes,
        "Correo: " + d.correo,
        d.telefono ? "Teléfono: " + d.telefono : "",
        d.mensaje ? "Mensaje: " + d.mensaje : ""
      ].filter(Boolean).join("\n");

      // Sin llave de Web3Forms: abre WhatsApp con el mensaje listo
      if (!C.web3formsKey) {
        window.open("https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent("Hola Jose, te escribo por Kora.\n\n" + resumen), "_blank", "noopener");
        say(t("Te abrí WhatsApp con el mensaje listo.", "WhatsApp opened with your message ready."), "ok");
        return;
      }

      btn.disabled = true;
      say(t("Enviando…", "Sending…"));
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: C.web3formsKey,
          subject: asunto,
          from_name: "Kora · Sitio web",
          replyto: d.correo,
          Motivo: motivo,
          Nombre: d.nombre,
          Cargo: d.cargo,
          "Institución": d.institucion,
          Ciudad: d.ciudad,
          Estudiantes: d.estudiantes,
          Correo: d.correo,
          "Teléfono": d.telefono,
          Mensaje: d.mensaje
        })
      })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res.success) throw new Error(res.message);
          form.reset();
          say(t("¡Listo! Recibí tu mensaje y te respondo pronto.", "Done! I got your message and will reply soon."), "ok");
        })
        .catch(function () {
          say(t("No se pudo enviar. Escríbeme por WhatsApp o al correo.", "It couldn't be sent. Write to me on WhatsApp or by email."), "bad");
        })
        .then(function () { btn.disabled = false; });
    });
  }

  function boot() {
    initAccess();
    initMotivo();
    initForm();
  }
  if (window.App && window.App.onReady) window.App.onReady(boot);
  else document.addEventListener("DOMContentLoaded", boot);
})();
