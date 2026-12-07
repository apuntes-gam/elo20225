---
title: "Lenguaje de Máquina: El código que ejecuta el procesador"
short_title: "Lenguaje de Máquina"

numbering:
  heading_1: true
  heading_2: true
  heading_3: true
---

# Descripción General

% La condición de borde que define a una arquitectura de Von Neumann es que tanto las instrucciones del programa como los datos se almacenan en el mismo sistema de memoria. De este modo, el significado del contenido almacenado depende enteramente de la forma en que la CPU lo interprete.

El **Código de Máquina** (o Lenguaje de Máquina) es el único lenguaje que el procesador (CPU) entiende y ejecuta directamente de forma física. Está formado exclusivamente por secuencias de ceros y unos (`0` y `1`), los cuales representan estados eléctricos dentro de los circuitos del chip (por ejemplo, `0` = voltaje bajo / apagado, `1` = voltaje alto / encendido) (ver {numref}`Figura %s <machine-code>`).

```{figure} images/machine-code.png
:label: machine-code
:width: 100%
:align: center

Cualquier programa en ejecución —por ejemplo, un videojuego— es el resultado del procesamiento de su respectivo código de máquina por parte de la CPU.
```

# Características 

:::::{tip} Características principales del Lenguaje de Máquina
:icon: false

::::{grid} 1 1 2 2

:::{card}
:header: Idioma nativo del hardware ✏️
Cuando se escribe una instrucción en un lenguaje de alto nivel como C (`int x = 5 + 3;`), el procesador no sabe leer palabras ni símbolos matemáticos. Para ejecutarla, es necesario traducirla a una secuencia binaria como `10110000 00000101...` para que los circuitos internos de la CPU abran y cierren compuertas lógicas y realicen la suma.
:::

:::{card}
:header: Depende totalmente del procesador ✨
No existe un único código de máquina universal. El patrón de `0` y `1` que significa *"sumar"* en un procesador de computador (como Intel x86-64 o Apple M4) es completamente distinto al de un microcontrolador (como el ATmega328P o el ARM Cortex-M4 de Arduino). Por ello, un programa en código de máquina compilado para una arquitectura no funciona directamente en otra.
:::

::::

:::::

