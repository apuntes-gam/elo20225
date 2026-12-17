---
title: "Programación Procedural-Imperativa en Lenguaje C"
short_title: "Lenguaje C"
numbering:
  headings: true
  heading_1: false
  heading_2: false
---

# Programación Procedural-Imperativa en Lenguaje C

En los capítulos anteriores establecimos **cómo descomponer un problema de ingeniería** mediante interfaces y algoritmos (Diseño Modular), **sobre qué arquitectura física se ejecuta** (Modelos de Cómputo Von Neumann) y **cómo las instrucciones se traducen hasta convertirse en ejecutables o firmware** (Lenguajes de Programación).

En este capítulo damos el salto hacia la **implementación práctica**. Para ello, es fundamental distinguir entre el **paradigma conceptual** que aprenderemos a aplicar y el **lenguaje específico** que utilizaremos para materializarlo:

:::{important} Paradigma vs. Herramienta de Implementación
- **El Paradigma (Programación Procedural-Imperativa):** Es la forma de estructurar la solución. Es **imperativa** porque describe el algoritmo como una secuencia explícita de órdenes que modifican el estado de la memoria paso a paso (asignaciones, decisiones y ciclos); y es **procedural** porque organiza esas instrucciones en unidades reutilizables (procedimientos o funciones) que implementan los contratos definidos en el diseño modular.
- **La Concreción (Lenguaje C):** Es el lenguaje de programación elegido para materializar este paradigma sobre computadores y microcontroladores. C ofrece una correspondencia directa y transparente con el modelo de Von Neumann —exponiendo tipos de datos de tamaño preciso, gestión explícita de memoria y direcciones físicas—, lo que lo convierte en el estándar de la industria electrónica y de sistemas embebidos.
:::

---

## Hoja de Ruta del Capítulo

Cada subsección de este capítulo desarrolla una pieza clave para traducir un diseño modular hacia código C funcional, verificable y compilado para hardware real:

::::{grid} 1 1 2 2
:gutter: 3

:::{card} **Fundamentos y Entorno de C**
:link: C-descripcion
Origen histórico, características *bare-metal*, estándares ISO (`C99`–`C23`), configuración del entorno (**VS Code + GCC / PlatformIO**) y etapas del **ciclo de compilación** nativa y cruzada.
:::

:::{card} **Sintaxis Base, Tipos y Control Imperativo**
:link: C-hola-mundo
Estructura mínima de un programa, entrada/salida estándar (`printf`/`scanf`), variables, tipos de ancho fijo (`<stdint.h>`), *casting*, operadores y estructuras de decisión y repetición (`if`, `switch`, `for`, `while`).
:::

:::{card} **Modularización Procedural y Alcance**
:link: C-funciones
Traducción de contratos de diseño a funciones y archivos `.h`/`.c`, paso de parámetros por valor y por referencia, recursividad, alcance (*scope*) y clases de almacenamiento (`static`, `auto`, `extern`).
:::

:::{card} **Memoria, Punteros y Estructuras de Datos**
:link: C-arreglos
Arreglos contiguos, cadenas de caracteres (`'\0'`), mapas de memoria Von Neumann, aritmética y uso de **punteros**, y definición de tipos simbólicos mediante `enum` y `typedef`.
:::
::::

---

## Del Modelo Conceptual al Código C

El siguiente diagrama resume cómo los conceptos de los capítulos previos convergen en las herramientas específicas de este capítulo:

```{mermaid}
%%{init: {'flowchart': {'padding': 16, 'nodeSpacing': 25, 'rankSpacing': 40}}}%%
flowchart TB
    MOD["<b>Diseño Modular</b>\nContratos (.h) y\nDiagramas de Flujo"] -->|"Se estructuran como"| PROC["<b>Paradigma Procedural-Imperativo</b>\nFunciones + Estado secuencial"]
    HW["<b>Modelo Von Neumann</b>\nCPU, Registros y\nDirecciones de RAM"] -->|"Se controlan mediante"| C_LANG["<b>Lenguaje C</b>\nTipos exactos, Punteros\ny Compilación Cruzada"]
    PROC --> C_LANG