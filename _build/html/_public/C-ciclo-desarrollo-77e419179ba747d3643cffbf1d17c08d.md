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

## Ciclo de Compilación simplificado on-line

En el siguiente entorno interactivo puedes modificar el código fuente en C, alterar los límites o el paso del ciclo `for`, y observar tanto la **salida en consola** como la recompilación en tiempo real mediante `gcc`.

::::{tip} Desafíos rápidos para probar en el editor
1. **Modificar el rango:** Cambia la condición `i < 5` por `i <= 10` y observa cómo cambia la salida sin modificar la estructura del programa.
2. **Simular lectura de sensor:** Reemplaza el cálculo lineal por una conversión a voltaje (por ejemplo, `float voltaje = (valor_adc * 5.0) / 1023.0;` como en un conversor ADC de 10 bits) e imprímelo usando el especificador `%.2f`.
3. **Explorar el flujo de compilación:** Introduce deliberadamente un error de sintaxis (por ejemplo, omite un `;`) para observar cómo el **Compilador** detiene el proceso antes de generar el binario ejecutable.


:::{iframe} /C-compiler/base-page.html#code=%23include%20%3Cstdio.h%3E%0A%23include%20%3Cstdlib.h%3E%0A%0Aint%20main%28%29%20%7B%0A%20%20%20%20printf%28%22Iniciando%20muestreo%20de%20sensor...%5Cn%22%29%3B%0A%0A%20%20%20%20for%20%28int%20i%20%3D%200%3B%20i%20%3C%205%3B%20i%2B%2B%29%20%7B%0A%20%20%20%20%20%20%20%20int%20valor_adc%20%3D%20i%20%2A%20250%3B%0A%20%20%20%20%20%20%20%20printf%28%22Muestra%20%25d%3A%20ADC%20%3D%20%25d%5Cn%22%2C%20i%2C%20valor_adc%29%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20printf%28%22Muestreo%20finalizado.%5Cn%22%29%3B%0A%20%20%20%20exit%28EXIT_SUCCESS%29%3B%0A%7D
:width: 100%
:::

::::








::::{dropdown} Editor de código en vivo
:open: true

:::{iframe} /C-compiler/base-page.html#code=%23include%20%3Cstdio.h%3E%0A%23include%20%3Cstdlib.h%3E%0A%0Aint%20main%28%29%20%7B%0A%20%20%20%20printf%28%22Iniciando%20muestreo%20de%20sensor...%5Cn%22%29%3B%0A%0A%20%20%20%20for%20%28int%20i%20%3D%200%3B%20i%20%3C%205%3B%20i%2B%2B%29%20%7B%0A%20%20%20%20%20%20%20%20int%20valor_adc%20%3D%20i%20%2A%20250%3B%0A%20%20%20%20%20%20%20%20printf%28%22Muestra%20%25d%3A%20ADC%20%3D%20%25d%5Cn%22%2C%20i%2C%20valor_adc%29%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20printf%28%22Muestreo%20finalizado.%5Cn%22%29%3B%0A%20%20%20%20exit%28EXIT_SUCCESS%29%3B%0A%7D
:width: 100%
:::

::::



:::{note} Nota sobre la compilación en línea
Este entorno ejecuta el código mediante **compilación nativa** en un servidor remoto con `gcc`, ofrecida como servicio en [WandBox](https://wandbox.org/). Al realizar cualquier cambio en el editor, el código se debe «Compilar y Ejecutar». La salida se muestra en la consola simulada.
:::