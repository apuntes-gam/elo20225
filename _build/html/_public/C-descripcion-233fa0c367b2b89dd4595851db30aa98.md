---
title: "Descripción general"
:label: "C-descripcion"
short_title: "Descripción"
numering:
   start: 1
---

## Descripción General

El **lenguaje C** es un lenguaje de programación de propósito general, compilado, imperativo y procedural. Fue diseñado para ofrecer un equilibrio único entre la expresividad de un lenguaje de alto nivel (estructuras de control, funciones y tipos de datos estructurados) y el control directo sobre el hardware de bajo nivel (acceso explícito a direcciones de memoria, aritmética de punteros y manipulación a nivel de bits).

Gracias a su eficiencia, previsibilidad y cercanía con la arquitectura de computadores, C es el estándar de facto para el desarrollo de sistemas operativos, controladores (*drivers*), motores de bases de datos, compiladores y **firmware para sistemas embebidos y microcontroladores**.

:::::{tip} Características principales

::::{grid} 1 1 3 3

:::{card} Eficiencia
Compilación eficiente a código de máquina, con mínimo consumo de memoria RAM y CPU.
:::

:::{card} Portabilidad
Un mismo código fuente `.c` puede compilarse en Windows, Linux, macOS o microcontroladores.
:::

:::{card} Control de Hardware
Permite manipular direcciones de memoria (punteros) y bits individuales de registros físicos.
:::
::::

:::::

---

## Origen: ¿Dónde y por qué nació?

El lenguaje C nació entre **1969 y 1973** en los **Laboratorios Bell (AT&T)** en Estados Unidos, creado por **Dennis Ritchie** con contribuciones fundamentales de **Ken Thompson**. Su surgimiento estuvo directamente impulsado por el desarrollo del sistema operativo **UNIX**:

1. **Antecedentes ($\text{BCPL} \rightarrow \text{B} \rightarrow \text{C}$):** Ken Thompson había diseñado el lenguaje **B** (inspirado en BCPL) para programar las primeras versiones de UNIX en una minicomputadora PDP-7. Sin embargo, B carecía de un sistema de tipos (trataba todos los datos como una única palabra de máquina) y no lograba aprovechar las capacidades de la nueva arquitectura **PDP-11**, tales como el direccionamiento por bytes y el soporte de punto flotante.
2. **Reescritura del núcleo de UNIX:** Dennis Ritchie evolucionó el lenguaje B incorporando un sistema de tipos (`char`, `int`, `float`, estructuras y punteros), dando origen a **C**. En 1973, el núcleo (*kernel*) de UNIX fue reescrito casi en su totalidad en C, demostrando por primera vez que un sistema operativo completo podía desarrollarse en un lenguaje de alto nivel sin sacrificar rendimiento.

---

## ¿Qué problema solucionó?

Antes de la aparición de C, el software de sistema (sistemas operativos, firmware y controladores de hardware) se escribía casi exclusivamente en **lenguaje ensamblador** (*assembly*):

::::{grid} 1 1 2 2

:::{card} El Dilema Histórico
* **Lenguaje Ensamblador:** Ofrecía máximo rendimiento y acceso total a registros y memoria, pero era **no portable** (atado a un único procesador). Migrar un sistema operativo a otra máquina implicaba reescribirlo desde cero.
* **Lenguajes de Alto Nivel (FORTRAN, COBOL):** Eran portables, pero demasiado abstractos y carecían de mecanismos para manipular direcciones de memoria o registros físicos.
:::

:::{card} La Solución de C
C resolvió la tensión entre **eficiencia** y **portabilidad**. Permitió escribir código de bajo nivel con una traducción casi directa a instrucciones de máquina, pero independiente de la arquitectura. Para trasladar UNIX o cualquier aplicación a un nuevo procesador, bastaba con adaptar el compilador de C a dicha arquitectura y recompilar el código fuente.
:::
::::

---

## Características Principales

* **Acceso directo a memoria mediante punteros:** Permite leer y escribir direcciones físicas o virtuales de memoria, gestionar estructuras dinámicas y comunicarse directamente con registros mapeados en memoria (*MMIO*) de periféricos y microcontroladores.
* **Minimalismo y ejecución *Bare-Metal*:** El núcleo del lenguaje es sumamente compacto. Funcionalidades como entrada/salida (`stdio.h`), gestión de memoria dinámica (`stdlib.h`) o manejo de cadenas (`string.h`) residen en bibliotecas estándar opcionales, permitiendo ejecutar código en microcontroladores **sin sistema operativo**.
* **Tipado estático con flexibilidad:** Exige declarar el tipo de cada variable (`int`, `char`, `float`, `struct`, `enum`), pero otorga libertad mediante conversiones explícitas (*casting*) y operadores bit a bit (`&`, `|`, `^`, `~`, `<<`, `>>`).
* **Gestión transparente de memoria:** El programador controla explícitamente el ciclo de vida y ubicación de los datos (memoria estática, pila o *stack*, y memoria dinámica o *heap*), sin recolección de basura (*garbage collector*) que introduzca pausas o latencias impredecibles en tiempo real.
* **Preprocesador integrado:** Mediante directivas como `#include`, `#define` e `#ifdef`, habilita la compilación condicional para múltiples plataformas de hardware desde una misma base de código.

---

## Evolución Histórica y Estándares

A lo largo de más de cinco décadas, C ha evolucionado mediante estándares internacionales ISO/IEC que han mejorado su portabilidad, seguridad y expresividad sin romper la compatibilidad con el código legado:

| Estándar | Año | Hitos y Aportes Principales |
| :--- | :--- | :--- |
| **K&R C** | 1978 | Publicación del libro *The C Programming Language* por Brian Kernighan y Dennis Ritchie; actuó como especificación informal durante una década. |
| **ANSI C (C89 / C90)** | 1989–1990 | Primera estandarización oficial (`ANSI X3.159-1989` e `ISO/IEC 9899:1990`). Introdujo prototipos de funciones, el calificador `const` y consolidó la biblioteca estándar. |
| **C99** | 1999 | Incorporó tipos enteros de ancho exacto (`<stdint.h>` como `uint8_t`, `int32_t`), comentarios de una línea `//`, declaración de variables en cualquier punto del bloque (ej. `for (int i = 0; ...)`), funciones `inline` y arreglos de longitud variable (VLA). |
| **C11** | 2011 | Añadió soporte nativo para concurrencia y modelo de memoria multihilo (`<threads.h>`, `<stdatomic.h>`), aserciones estáticas (`_Static_assert`) y selección genérica (`_Generic`). |
| **C17 (C18)** | 2018 | Revisión técnica enfocada en corregir defectos y clarificar ambigüedades de C11 sin introducir nueva sintaxis. |
| **C23** | 2024 | Modernizó el lenguaje incorporando `constexpr`, `nullptr`, el tipo booleano nativo `bool` (sin requerir `<stdbool.h>`), literales binarios (`0b1010`), la directiva `#embed` para incrustar recursos binarios y mejoras en seguridad de tipos. |

:::{note} Legado e Influencia en Lenguajes Modernos
Además de mantenerse vigente en sistemas operativos (Linux, Windows, macOS) y sistemas embebidos, C estableció la sintaxis base (llaves `{}`, punto y coma `;`, operadores y estructuras de control) de gran parte de los lenguajes contemporáneos, incluyendo **C++**, **Java**, **C#**, **Objective-C**, **JavaScript**, **Go** y **Rust**.
:::

