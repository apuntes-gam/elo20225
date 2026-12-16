console.warn("[RESIZE-ACTIVE]");

(function () {
  let ultimaAlturaCompilador = null;
  let ultimaAlturaCuestionario = null;

  function esIframeCompilador(frame) {
    if (!frame || frame.tagName !== "IFRAME") return false;
    const src = frame.getAttribute("src") || "";
    return (
      src.includes("base-page.html") ||
      frame.closest(".c-compiler-frame, .c-compiler-frame-620px") !== null
    );
  }

  function esIframeCuestionario(frame) {
    if (!frame || frame.tagName !== "IFRAME") return false;
    const src = (frame.getAttribute("src") || "").toLowerCase();
    return (
      src.includes("cierre") ||
      src.includes("preguntas") ||
      src.includes("ejercicios") ||
      src.includes("cuestionario") ||
      src.includes("quiz") ||
      frame.closest(".iframe-cuestionario") !== null
    );
  }

  function forzarReflujoPagina(frame) {
    if (frame) {
      frame.style.setProperty("position", "relative", "important");
      frame.style.setProperty("z-index", "1", "important");
    }

    let el = frame ? frame.parentElement : null;
    let profundidad = 0;

    while (el && el !== document.body && el !== document.documentElement && profundidad < 12) {
      el.style.setProperty("height", "auto", "important");
      el.style.setProperty("min-height", "0px", "important");
      el.style.setProperty("max-height", "none", "important");
      el.style.setProperty("overflow", "visible", "important");
      el.style.setProperty("overflow-y", "visible", "important");

      if (el.tagName === "MAIN" || el.tagName === "ARTICLE") {
        break;
      }

      el = el.parentElement;
      profundidad++;
    }

    if (document.documentElement) {
      void document.documentElement.offsetHeight;
    }
    if (document.body) {
      void document.body.offsetHeight;
    }
  }

  function aplicarAlturaAFrame(frame, alturaPx, esCuestionario) {
    if (!frame || typeof alturaPx !== "number" || !Number.isFinite(alturaPx) || alturaPx <= 0) {
      return;
    }
    const altoFinal = Math.ceil(alturaPx) + 12;
    if (esCuestionario) {
      ultimaAlturaCuestionario = altoFinal;
    } else {
      ultimaAlturaCompilador = altoFinal;
    }

    frame.style.setProperty("width", "100%", "important");
    frame.style.setProperty("display", "block", "important");
    frame.style.setProperty("position", "relative", "important");
    frame.style.setProperty("height", altoFinal + "px", "important");
    frame.style.setProperty("min-height", altoFinal + "px", "important");
    frame.style.setProperty("max-height", "none", "important");

    const contenedor = frame.closest(".iframe-cuestionario, .c-compiler-frame, .c-compiler-frame-620px");
    if (contenedor) {
      contenedor.style.setProperty("height", "auto", "important");
      contenedor.style.setProperty("min-height", "0px", "important");
      contenedor.style.setProperty("max-height", "none", "important");
      contenedor.style.setProperty("overflow", "visible", "important");
    }

    requestAnimationFrame(function () {
      forzarReflujoPagina(frame);
    });
  }

  window.addEventListener("message", function (event) {
    const data = event.data;
    if (!data || typeof data !== "object") return;

    const esCuestionario = data.type === "c-quiz-height";
    const esCompilador = data.type === "c-compiler-height";
    if (!esCuestionario && !esCompilador) return;

    const altura = Number(data.height);
    if (!Number.isFinite(altura) || altura <= 0) return;

    const iframes = Array.from(document.querySelectorAll("iframe"));
    const matchDirecto = iframes.filter((frame) => frame.contentWindow === event.source);

    if (matchDirecto.length > 0) {
      for (const frame of matchDirecto) {
        aplicarAlturaAFrame(frame, altura, esCuestionario);
      }
      return;
    }

    const candidatos = iframes.filter((frame) =>
      esCuestionario ? esIframeCuestionario(frame) : esIframeCompilador(frame)
    );
    if (candidatos.length === 1) {
      aplicarAlturaAFrame(candidatos[0], altura, esCuestionario);
    }
  });

  if (typeof MutationObserver !== "undefined") {
    const observer = new MutationObserver(function (mutations) {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (!(node instanceof Element)) continue;
          const candidatos =
            node.tagName === "IFRAME"
              ? [node]
              : Array.from(node.querySelectorAll("iframe"));

          for (const frame of candidatos) {
            if (esIframeCuestionario(frame) && ultimaAlturaCuestionario) {
              aplicarAlturaAFrame(frame, ultimaAlturaCuestionario - 12, true);
            } else if (esIframeCompilador(frame) && ultimaAlturaCompilador) {
              aplicarAlturaAFrame(frame, ultimaAlturaCompilador - 12, false);
            }
          }
        }
      }
    });

    const iniciarObservador = function () {
      if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true });
      }
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", iniciarObservador);
    } else {
      iniciarObservador();
    }
  }
})();