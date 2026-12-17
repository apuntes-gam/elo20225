console.log("##################");

(function () {
  let ultimaAlturaConocida = null;

  function esIframeCompilador(frame) {
    if (!frame || frame.tagName !== "IFRAME") return false;
    const src = frame.getAttribute("src") || "";
    return (
      src.includes("base-page.html") ||
      frame.closest(".c-compiler-frame, .c-compiler-frame-620px") !== null
    );
  }

  /*function forzarReflujoPagina() {
    if (!document.body) return;
    void document.body.offsetHeight;
    window.dispatchEvent(new Event("resize"));
  }*/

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
      window.dispatchEvent(new Event("resize"));
    }

  function aplicarAlturaAFrame(frame, alturaPx) {
    if (!frame || typeof alturaPx !== "number" || !Number.isFinite(alturaPx) || alturaPx <= 0) {
      return;
    }
    const altoFinal = Math.ceil(alturaPx) + 8;
    ultimaAlturaConocida = altoFinal;

    frame.style.setProperty("position", "relative", "important");
    frame.style.setProperty("height", altoFinal + "px", "important");
    frame.style.setProperty("min-height", altoFinal + "px", "important");
    frame.style.setProperty("max-height", "none", "important");

    const contenedor = frame.closest(".c-compiler-frame, .c-compiler-frame-620px");
    if (contenedor) {
      contenedor.style.setProperty("height", "auto", "important");
      contenedor.style.setProperty("min-height", "0px", "important");
      contenedor.style.setProperty("max-height", "none", "important");
      contenedor.style.setProperty("overflow", "visible", "important");
    }

    requestAnimationFrame(forzarReflujoPagina);
  }

  function actualizarTodosLosCompiladores(alturaPx) {
    const iframes = document.querySelectorAll("iframe");
    for (const frame of iframes) {
      if (esIframeCompilador(frame)) {
        aplicarAlturaAFrame(frame, alturaPx);
      }
    }
  }

  window.addEventListener("message", function (event) {
    const data = event.data;
    if (!data || data.type !== "c-compiler-height") return;

    const altura = Number(data.height);
    if (!Number.isFinite(altura) || altura <= 0) return;

    let matched = false;
    const iframes = document.querySelectorAll("iframe");
    for (const frame of iframes) {
      if (frame.contentWindow === event.source) {
        aplicarAlturaAFrame(frame, altura);
        matched = true;
      }
    }

    if (!matched) {
      actualizarTodosLosCompiladores(altura);
    }
  });

  if (typeof MutationObserver !== "undefined") {
    const observer = new MutationObserver(function (mutations) {
      if (!ultimaAlturaConocida) return;
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (!(node instanceof Element)) continue;
          const candidatos =
            node.tagName === "IFRAME"
              ? [node]
              : Array.from(node.querySelectorAll("iframe"));

          for (const frame of candidatos) {
            if (esIframeCompilador(frame)) {
              aplicarAlturaAFrame(frame, ultimaAlturaConocida);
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