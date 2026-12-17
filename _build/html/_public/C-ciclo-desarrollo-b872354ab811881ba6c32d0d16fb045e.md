---
title: "Ciclo de Desarrollo de Software"
short_title: "Ciclo de desarrollo"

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


```{embed} #myLabel
<div style="margin: 1.5rem 0; border: 1px solid #d0d7de; border-radius: 8px; overflow: hidden;">
  <iframe
    width="100%"
    height="520px"
    src="[https://godbolt.org/e?hideEditorToolbars=true#g:!((g:!((g:!((h:codeEditor,i:(filename:'ejemplo_for.c',fontScale:14,fontUsePx:'0',j:1,lang:c,selection:(endColumn:1,endLineNumber:1,positionColumn:1,positionLineNumber:1,selectionStartColumn:1,selectionStartLineNumber:1),source:'%23include+%3Cstdio.h%3E%0A%0Aint+main()+%7B%0A++++printf(%22Iniciando+muestreo+de+sensor...%5Cn%22)%3B%0A%0A++++for+(int+i+%3D+0%3B+i+%3C+5%3B+i%2B%2B)+%7B%0A++++++++int+valor_adc+%3D+i+*+250%3B%0A++++++++printf(%22Muestra+%25d:+ADC+%3D+%25d%5Cn%22,+i,+valor_adc)%3B%0A++++%7D%0A%0A++++printf(%22Muestreo+finalizado.%5Cn%22)%3B%0A++++return+0%3B%0A%7D%0A'),l:'5',n:'0',o:'C+source+%231',t:'0')),k:50,l:'4',n:'0',o:'',s:0,t:'0'),(g:!((h:output,i:(compilerName:'x86-64+gcc+14.2',editorid:1,fontScale:14,fontUsePx:'0',j:1,wrap:true),l:'5',n:'0',o:'Output+of+x86-64+gcc+14.2+(Compiler+%231)',t:'0')),k:50,l:'4',n:'0',o:'',s:0,t:'0')),l:'2',n:'0',o:'',t:'0')),version:4](https://godbolt.org/e?hideEditorToolbars=true#g:!((g:!((g:!((h:codeEditor,i:(filename:'ejemplo_for.c',fontScale:14,fontUsePx:'0',j:1,lang:c,selection:(endColumn:1,endLineNumber:1,positionColumn:1,positionLineNumber:1,selectionStartColumn:1,selectionStartLineNumber:1),source:'%23include+%3Cstdio.h%3E%0A%0Aint+main()+%7B%0A++++printf(%22Iniciando+muestreo+de+sensor...%5Cn%22)%3B%0A%0A++++for+(int+i+%3D+0%3B+i+%3C+5%3B+i%2B%2B)+%7B%0A++++++++int+valor_adc+%3D+i+*+250%3B%0A++++++++printf(%22Muestra+%25d:+ADC+%3D+%25d%5Cn%22,+i,+valor_adc)%3B%0A++++%7D%0A%0A++++printf(%22Muestreo+finalizado.%5Cn%22)%3B%0A++++return+0%3B%0A%7D%0A'),l:'5',n:'0',o:'C+source+%231',t:'0')),k:50,l:'4',n:'0',o:'',s:0,t:'0'),(g:!((h:output,i:(compilerName:'x86-64+gcc+14.2',editorid:1,fontScale:14,fontUsePx:'0',j:1,wrap:true),l:'5',n:'0',o:'Output+of+x86-64+gcc+14.2+(Compiler+%231)',t:'0')),k:50,l:'4',n:'0',o:'',s:0,t:'0')),l:'2',n:'0',o:'',t:'0')),version:4)"
    frameborder="0"
    allow="clipboard-write"
    loading="lazy"
    title="Editor interactivo de C - Ciclo for">
  </iframe>
</div>
```


Editor interactivo de C: modificación y ejecución en tiempo real de un ciclo `for`.

:::{note} Nota sobre la compilación en línea
Este entorno ejecuta el código mediante **compilación nativa** en un servidor remoto con `gcc`. Al realizar cualquier cambio en el editor de la izquierda, el panel derecho recompila y ejecuta automáticamente el binario resultante.
:::