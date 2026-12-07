---
title: "Ejecutables y Firmware"
short_title: "Ejecutables y Firmware"

numbering:
  heading_1: true
  heading_2: true
  heading_3: true
---

# Descripción General

Una distinción fundamental en el diseño de sistemas embebidos es cómo el código de máquina se estructura para ejecutarse en el procesador:

:::{important} Diferencia Estructural
- **Programa Ejecutable (con Sistema Operativo):** Está compuesto por **dos partes** codificadas en lenguaje de máquina: una **cabecera** (dependiente del Sistema Operativo, como ELF o Mach-O, que indica cómo cargar y administrar el proceso) y el **código del programa**.
- **Firmware (Bare-Metal / Sin SO):** Está compuesto únicamente por el **código de máquina del programa** (sin cabecera de sistema operativo) y se ejecuta directamente sobre el procesador en sistemas computacionales que carecen de un SO de propósito general.
:::

## Anatomía y Arranque de cada Artefacto

Cuando el compilador y el enlazador (*linker*) finalizan su trabajo, el formato del archivo binario resultante depende enteramente de **quién tomará el control del hardware** al momento de iniciar el programa:

::::{grid} 1 1 2 2

:::{card}
:header: **Programa Ejecutable (Entorno con SO)**
* **Contenedor con metadatos:** Incluye una cabecera estándar (como **PE/EXE** en Windows, **ELF** en Linux o **Mach-O** en macOS) con números mágicos de identificación, tabla de secciones, requisitos de memoria RAM y bibliotecas dinámicas necesarias.
* **Carga gestionada:** El **cargador (*loader*) del Sistema Operativo** lee primero esta cabecera, reserva espacio en memoria virtual, configura permisos y finalmente transfiere el control al punto de entrada (`main()`).
* **Retorno al sistema:** Al terminar su ejecución, el proceso devuelve un código de estado al Sistema Operativo (por ejemplo, `return 0;`) y libera los recursos asignados.
:::

:::{card}
:header: **Firmware / Bare-Metal (Sin SO)**
* **Imagen binaria pura:** Se distribuye como un volcado plano de instrucciones y constantes (archivos `.bin` o registros de direcciones en formato Intel `.hex`) sin envoltorios ni metadatos de sistema operativo.
* **Arranque directo por hardware:** Al energizar o reiniciar el microcontrolador (*reset*), el contador de programa (`PC`) apunta automáticamente a una dirección física fija de la memoria Flash (vector de reinicio) y comienza a ejecutar las instrucciones de máquina de inmediato.
* **Ejecución continua:** No existe un sistema operativo al cual regresar; por ello, todo firmware embebido opera dentro de un bucle infinito (`while (1)` o `loop()`) hasta que se corte la alimentación.
:::
::::

## Flujo de Carga y Ejecución en el Hardware

El en diagrama de la {numref}`Figura %s <comparacion-con-sin-so>` compara cómo llegan las instrucciones de máquina a la CPU según exista o no un Sistema Operativo intermediario:

:::{figure}
:label: comparacion-con-sin-so

```{mermaid}
flowchart TB
    subgraph ConSO["Entorno con Sistema Operativo (PC / Servidor)"]
        direction LR
        EXE["<b>Archivo Ejecutable</b><br/>Cabecera (ELF / PE / Mach-O)<br/>+ Código de Máquina"] -->|"Lee cabecera y asigna RAM"| OS["<b>Sistema Operativo</b><br/>(Loader / Kernel)"]
        OS -->|"Planifica proceso"| CPU1(["CPU"])
    end

    subgraph SinSO["Entorno Bare-Metal / Embebido (Microcontrolador)"]
        direction LR
        FW["<b>Firmware (.bin / .hex)</b><br/>Únicamente Código de Máquina<br/>(Grabado en Memoria Flash)"] -->|"Arranque directo tras Reset<br/>(Sin intermediarios)"| CPU2(["CPU"])
    end

    ConSO ~~~ SinSO
```

Comparación en los procesos de carga para entornos con y sin Sistema Operativo.
:::


## Ejemplos Concretos en Ingeniería

Para visualizar esta diferencia en la práctica, observa cómo un mismo programa escrito en C genera artefactos distintos según la plataforma destino:

* **Ejemplo 1 — Computador de escritorio (Ejecutable):**
  Al compilar `gcc main.c -o programa` en Linux o macOS, se obtiene un archivo ejecutable (`ELF` o `Mach-O`). Si intentas copiar ese archivo directamente a la memoria de un microcontrolador, la CPU fallará de inmediato porque los primeros bytes del archivo no son instrucciones válidas del procesador, sino la **cabecera descriptiva** destinada al Sistema Operativo.
* **Ejemplo 2 — Microcontrolador (Firmware):**
  Al compilar un proyecto para **Arduino UNO** (ATmega328P) o **Arduino UNO R4** (ARM Cortex-M4), la cadena de herramientas extrae exclusivamente la sección de código máquina mediante utilidades como `objcopy`, generando un archivo `.hex` o `.bin`. Ese bloque puro de instrucciones se graba en la memoria no volátil (Flash) del chip y gobierna directamente los registros, temporizadores y pines de entrada/salida.

## Comparativa Final

| Dimensión | Programa Ejecutable | Firmware (Bare-Metal) |
| :--- | :--- | :--- |
| **Presencia de Sistema Operativo** | Requiere un SO (Windows, Linux, macOS). | No requiere SO; corre directamente sobre el silicio. |
| **Estructura del binario** | **Cabecera del SO** + Código de máquina + Datos. | **Código de máquina puro** + Vector de interrupciones. |
| **Formatos habituales** | `.exe` (PE), binarios ELF, Mach-O. | `.bin` (raw binary), `.hex` (Intel HEX). |
| **Mecanismo de inicio** | Cargado a RAM por el *loader* del SO. | Ejecutado desde Flash por el *reset* físico de la CPU. |
| **Ciclo de vida** | Inicia, ejecuta su tarea y termina devolviendo control al SO. | Ejecución perpetua mediante un bucle principal infinito. |

# Conclusión

:::{tip} El Mapa Completo del Software al Hardware
A lo largo de este capítulo hemos recorrido toda la cadena de abstracción computacional: desde la idea algorítmica escrita en un **lenguaje de alto nivel**, pasando por su traducción simbólica en **Assembler**, hasta convertirse en **código de máquina** binario. Finalmente, dependiendo de si el destino es un computador gobernado por un **Sistema Operativo** o un **sistema embebido autónomo**, ese código de máquina se empaqueta como un **ejecutable** con cabecera o como **firmware** puro listo para dar vida al hardware.
:::
