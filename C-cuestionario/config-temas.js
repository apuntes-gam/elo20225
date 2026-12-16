/*
  CONFIGURACIÓN DE TEMAS — ELO20225
  Define el orden pedagógico en que aparecen los temas en el selector
  e inicializa el arreglo global donde cada archivo de tópico registra sus preguntas.
*/
const topicOrder = [
  "Entrada/Salida",
  "Macros",
  "Variables",
  "Ámbito",
  "Tipos de datos",
  "Operadores",
  "Condicionales (If-Else / Switch)",
  "Bucles",
  "Funciones",
  "Arreglos",
  "Cadenas (Strings)",
  "Punteros"
];

const questions = [];


(function () {
  function obtenerAlturaCuestionario() {
    const body = document.body;
    const html = document.documentElement;
    return Math.ceil(
      Math.max(
        body ? body.scrollHeight : 0,
        body ? body.offsetHeight : 0,
        html ? html.scrollHeight : 0,
        html ? html.offsetHeight : 0
      )
    );
  }

  function ajustarAltura() {
    const altura = obtenerAlturaCuestionario();
    if (!Number.isFinite(altura) || altura <= 0) return;

    if (window.frameElement) {
      const altoFinal = (altura + 12) + "px";
      window.frameElement.style.setProperty("position", "relative", "important");
      window.frameElement.style.setProperty("height", altoFinal, "important");
      window.frameElement.style.setProperty("min-height", altoFinal, "important");
      window.frameElement.style.setProperty("max-height", "none", "important");
    }

    if (window.parent && window.parent !== window) {
      requestAnimationFrame(function () {
        window.parent.postMessage(
          { type: "c-quiz-height", height: altura },
          "*"
        );
      });
    }
  }

  window.addEventListener("load", ajustarAltura);
  window.addEventListener("resize", ajustarAltura);
  document.addEventListener("click", function () {
    setTimeout(ajustarAltura, 60);
  });
  document.addEventListener("change", ajustarAltura);

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(ajustarAltura);
    if (document.body) {
      ro.observe(document.body);
    }
  }

  if (document.readyState !== "loading") {
    ajustarAltura();
  }
})();