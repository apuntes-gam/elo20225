window.addEventListener('message', (event) => {
  if (event.data && event.data.tipo === 'ajustar-iframe') {
    const iframes = document.querySelectorAll('iframe');
    iframes.forEach((iframe) => {
      // Verifica qué iframe envió el mensaje
      if (iframe.contentWindow === event.source) {
        iframe.style.height = `${event.data.altura}px`;
      }
    });
  }
});
