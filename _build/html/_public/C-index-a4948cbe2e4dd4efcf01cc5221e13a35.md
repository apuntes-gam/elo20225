---
title: "Programación Procedural-Imperativa en Lenguaje C"
short_title: "Programación Procedural-Imperativa en Lenguaje C"
numbering:
  headings: true
  heading_1: true
  heading_2: false
---

En los capítulos anteriores se estableció **cómo descomponer un problema de ingeniería** mediante interfaces y algoritmos (Diseño Modular), **sobre qué arquitectura física se ejecuta** (Modelos de Cómputo Von Neumann) y **cómo las instrucciones se traducen hasta convertirse en ejecutables o firmware** (Lenguajes de Programación).

Este capítulo se enfoca en la **implementación práctica**. Para ello, es fundamental distinguir entre el **paradigma conceptual** que se aplicará y el **lenguaje específico** que se utilizará para materializarlo:

:::{important} Paradigma vs. Herramienta de Implementación
- **El Paradigma (Programación Procedural-Imperativa):** Es la forma de estructurar la solución. Es **imperativa** porque describe el algoritmo como una secuencia explícita de órdenes que modifican el estado de la memoria paso a paso (asignaciones, decisiones y ciclos); y es **procedural** porque organiza esas instrucciones en unidades reutilizables (procedimientos o funciones) que implementan los contratos definidos en el diseño modular.
- **La Implementación (Lenguaje C):** Es el lenguaje de programación elegido para implementar este paradigma sobre computadores y microcontroladores. C ofrece una correspondencia directa y transparente con el modelo de Von Neumann —exponiendo tipos de datos de tamaño preciso, gestión explícita de memoria—, lo que lo convierte en el estándar de la industria electrónica y de sistemas embebidos.
:::

---

# Hoja de Ruta del Capítulo

Cada subsección de este capítulo desarrolla una pieza clave para traducir un diseño modular hacia código C funcional, verificable y compilado para hardware real:

::::{grid} 1 1 2 2

:::{card} **Fundamentos, entorno de desarrollo y sitaxis base**
Origen histórico, características *bare-metal*, estándares ISO (`C99`–`C23`), configuración del entorno (**VS Code + GCC / PlatformIO**) y etapas del **ciclo de compilación** nativa y cruzada.

* {ref}`4.1 Descripción<C-descripcion>`
* {ref}`4.2 Entornos de desarrollo<C-IDE>`
* {ref}`4.3 Ciclo de desarrollo<C-ciclo-desarrollo>`
* {ref}`4.4 Primer programa <C-hola-mundo>`
:::

:::{card} **Variables, Alcance, Tipos de datos y Control Imperativo**
:link: C-hola-mundo
Estructura mínima de un programa, entrada/salida estándar (`printf`/`scanf`), variables, tipos de ancho fijo (`<stdint.h>`), alcance (*scope*) y clases de almacenamiento (`static`, `auto`, `extern`), *casting*, operadores y estructuras de decisión y repetición (`if`, `switch`, `for`, `while`).

* {ref}`4.5 Variables y Constante <C-variables>`
* {ref}`4.6 Ámbito de variables <C-scope>`
* {ref}`4.7 Conversión de Tipos de Datos <C-casting>`
* {ref}`4.8 Control de flujo <C-control-flujo>`
:::

:::{card} **Modularización Procedural y Alcance**
:link: C-funciones
Traducción de contratos de diseño a funciones y archivos `.h`/`.c`, paso de parámetros por valor y por referencia, recursividad.

* {ref}`4.9 Funciones <C-funciones>`
:::

:::{card} **Memoria, Punteros y Estructuras de Datos**
:link: C-arreglos
Arreglos contiguos, cadenas de caracteres (`'\0'`), mapas de memoria Von Neumann, aritmética y uso de **punteros**, y definición de tipos simbólicos mediante `enum` y `typedef`.

* {ref}`4.10 Arreglos <C-arreglos>`
* {ref}`4.11 Memoria y punteros <C-memoria-punteros>`
* {ref}`4.12 Enumeraciones <C-enums>`

:::
::::

---

# Del Modelo Conceptual al Código C

El siguiente diagrama resume cómo los conceptos de los capítulos previos convergen en las herramientas específicas de este capítulo:

```{mermaid}
%%{init: {'flowchart': {'padding': 16, 'nodeSpacing': 25, 'rankSpacing': 40}}}%%
flowchart TB
    MOD["<b>Diseño Modular</b>\nContratos (.h) y\nDiagramas de Flujo"] -->|"Se estructuran como"| PROC["<b>Paradigma\nProcedural-Imperativo</b>\nFunciones +\nEstado secuencial"]
    HW["<b>Modelo de\nVon Neumann</b>\nCPU, Registros y\nDirecciones de RAM"] -->|"Se controlan mediante"| C_LANG["<b>Lenguaje C</b>\nTipos exactos, Punteros\ny Compilación Cruzada"]
    PROC --> C_LANG