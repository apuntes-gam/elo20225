---
title: "Ciclo de Desarrollo de Software"
short_title: "Ciclo de desarrollo"
label: "C-ciclo-desarrollo"
numbering:
  heading_1: true
  heading_2: true
  heading_3: true
---

## Desarrollo de Software

En términos generales, el desarrollo de cualquier software basado en un lenguaje compilado se puede modelar a través del proceso descrito en la {numref}`Figura %s <compilacion-generica>`.

```{figure} images/compilacion-generica.png
:label: compilacion-generica
:width: 100%
:align: center

Proceso general de desarrollo y compilación de software.
```

## Ciclo de Compilación específico de C

Un computador no entiende texto en español ni instrucciones en C directamente; únicamente ejecuta **código binario (lenguaje de máquina)**. Para transformar nuestro código en un programa ejecutable se atraviesa el siguiente flujo:

```{mermaid}
flowchart LR
    SRC["<b>Código Fuente</b><br/>(programa.c)"] --> PRE["<b>Preprocesador</b><br/>(Directivas #)"]
    PRE --> COMP["<b>Compilador</b><br/>(Código Assembler)"]
    COMP --> ASM["<b>Ensamblador</b><br/>(Código Objeto .o)"]
    ASM --> LINK["<b>Enlazador (Linker)</b><br/>(Bibliotecas estándar)"]
    LINK --> EXE["<b>Ejecutable</b><br/>(Binario listo)"]
```

## Ejemplo: Estructura Mínima de un Programa en C

```c
#include <stdio.h>

// Punto de entrada obligatorio de todo programa en C
int main() {
    printf("Hola, Ingenieria Electronica!\n");
    return 0;
}
```

### Explicación paso a paso
1. `#include <stdio.h>`: Directiva del preprocesador que inserta la biblioteca estándar de entrada y salida (*Standard Input/Output*), necesaria para usar `printf`.
2. `int main() { ... }`: Función principal donde comienza la ejecución del programa. Las llaves `{}` delimitan su bloque de código.
3. `printf("...\n");`: Envía una cadena de texto a la consola. El carácter de escape `\n` produce un salto de línea. Toda sentencia en C termina obligatoriamente con punto y coma (`;`).
4. `return 0;`: Indica al sistema operativo que el programa finalizó correctamente sin errores.

---

## Compilación Nativa vs. Compilación Cruzada

Dependiendo de la arquitectura donde se compila y dónde se ejecuta el binario, distinguimos dos escenarios:

::::{grid} 1 1 2 2

:::{card} Caso 1: Compilación Nativa
**Arquitectura destino = Arquitectura de desarrollo.** El compilador y ensamblador generan un **Ejecutable** con cabecera del Sistema Operativo anfitrión más el código de máquina del programa.
:::

:::{card} Caso 2: Compilación Cruzada
**Arquitectura destino ≠ Arquitectura de desarrollo.** En esta asignatura compilamos desde el computador anfitrión (VS Code + PlatformIO) para generar **Firmware** puro (sin cabecera de SO) destinado al microcontrolador **RA4M1 (Arm Cortex-M4)** de la placa **Arduino UNO R4 WiFi**.
:::
::::

---

## Laboratorio Interactivo: Experimentando con el Ciclo de Compilación

En el siguiente entorno interactivo puedes modificar el código fuente en C, alterar los límites o el paso del ciclo `for`, y observar tanto la **salida en consola** como la recompilación en tiempo real mediante `gcc`.

:::{tip} Desafíos rápidos para probar en el editor
1. **Modificar el rango:** Cambia la condición `i < 5` por `i <= 10` y observa cómo cambia la salida sin modificar la estructura del programa.
2. **Simular lectura de sensor:** Reemplaza el cálculo lineal por una conversión a voltaje (por ejemplo, `float voltaje = (valor_adc * 5.0) / 1023.0;` como en un conversor ADC de 10 bits) e imprímelo usando el especificador `%.2f`.
3. **Explorar el flujo de compilación:** Introduce deliberadamente un error de sintaxis (por ejemplo, omite un `;`) para observar cómo el **Compilador** detiene el proceso antes de generar el binario ejecutable.
:::


```{code} C++
#include <stdio.h>

int main() {
    printf("Iniciando muestreo de sensor...\n");

    for (int i = 0; i < 5; i++) {
        int valor_adc = i * 250;
        printf("Muestra %d: ADC = %d\n", i, valor_adc);
    }

    printf("Muestreo finalizado.\n");
    return 0;
}
```

```{iframe} https://onecompiler.com/embed/c?hideNew=true&hideLanguageSelection=true&theme=light
:width: 100%
:align: center
:label: onecompiler-for
```


Editor interactivo de C: modificación y ejecución en tiempo real de un ciclo `for`.

:::{note} Nota sobre la compilación en línea
Este entorno ejecuta el código mediante **compilación nativa** en un servidor remoto con `gcc`. Al realizar cualquier cambio en el editor de la izquierda, el panel derecho recompila y ejecuta automáticamente el binario resultante.
:::


:::{iframe} https://onlinecompiler.io
:width: 100%
:title: Editor interactivo de Python
:data-key: af1aa099bc08bc5cefb9f2a9abca4762

Ejecuta y modifica el código directamente en el navegador.
:::

<div class="runcode" data-key="af1aa099bc08bc5cefb9f2a9abca4762" data-lang="gcc-15">
  <script type="text/plain">
    #include <stdio.h>

    int main(void) {
        char name[64];
        scanf("%63s", name);
        printf("Hello, %s!\n", name);
    }
  </script>
  <a data-credit href="https://onlinecompiler.io/">Runs on OnlineCompiler.io</a>
</div>


::::{dropdown} Probar código en vivo
:icon: terminal

:::{iframe} /C-cuestionario/compilador-c.html
:width: 100%
:height: 460px
:::

::::