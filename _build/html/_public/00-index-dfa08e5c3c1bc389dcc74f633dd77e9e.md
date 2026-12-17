---
title: "Programación Procedural y Orientada a Objetos (ELO20225)"
short_title: "Inicio"
numbering: false
---

**Gabriel Astudillo Muñoz**  
Profesor Part-Time, Departamento de Electrónica, Universidad Técnica Federico Santa María  
Profesor Adjunto, Escuela de Ingeniería Informática, Universidad de Valparaíso  
Doctor en Ciencias, mención Informática, USACH  
Magíster en Ciencias de la Ingeniería Electrónica, UTFSM  
Ingeniero Civil Electrónico, mención Computadores y Sistemas Digitales, UTFSM  

---

## Descripción General

Apuntes diseñados para integrar el desarrollo de software estructurado (**C** y **C++**) con la arquitectura de computadores y el control directo de hardware embebido. A lo largo del curso se construye el puente entre la formulación metodológica de problemas de ingeniería y su ejecución real sobre sistemas físicos.

::::{grid} 1 1 2 2
:gutter: 3

:::{card} 0. Introducción y Marco Curricular
:link: introduccion
Motivación de la asignatura según el estándar **IEEE/ACM CS2023**, torre de abstracción hardware/software, progresión del semestre y arquitectura tecnológica IoT de referencia.
:::

:::{card} 1. Diseño Modular
:link: diseno-modular
Metodología de ingeniería en dos etapas: **Organización** (conceptualización, diagramas de arquitectura/bloques y contratos de interfaz `.h`) y **Detalle** (algoritmos y diagramas de flujo) para construir soluciones escalables y mantenibles.
:::

:::{card} 2. Modelos de Cómputo
:link: modelos-computo
Fundamentos del hardware sobre el que operan los programas: modelo de **Von Neumann**, ciclo de instrucción, jerarquía de memoria y diferencias estructurales entre computadores y microcontroladores.
:::

:::{card} 3. Lenguajes de Programación
:link: lenguajes-programacion
Cadena de abstracción desde el código de máquina y Assembler hasta lenguajes compilados e interpretados, distinguiendo la estructura binaria de un **Ejecutable (con SO)** frente a **Firmware (bare-metal)**.
:::

:::{card} 4. Lenguaje C (Procedural)
:link: lenguaje-c
Implementación práctica del paradigma procedural: ciclo de compilación, tipos de datos, control de flujo, gestión de memoria, punteros y desarrollo de firmware modular.
:::

:::{card} 5–6. Abstracción (C++ / POO) e Integración *(En desarrollo)*
Próximas unidades dedicadas al modelado Orientado a Objetos de componentes de hardware/software en **C++** y su integración con interfaces de monitoreo (*Dashboards*) dirigidas por eventos.
:::
::::

---

## Entorno y Stack Tecnológico

El trabajo práctico y los laboratorios del curso se desarrollan sobre herramientas estándar de la industria embebida:

::::{grid} 1 1 3 3
:gutter: 2

:::{card} Desarrollo y Compilación
**VS Code + PlatformIO** para compilación nativa en computador anfitrión (`gcc`) y compilación cruzada hacia microcontroladores.
:::

:::{card} Plataforma Embebida
**Arduino UNO R4 WiFi** (microcontrolador Renesas RA4M1 / Arm Cortex-M4) integrado con sensores, actuadores PWM y comunicación Serial/WiFi.
:::

:::{card} Ingeniería de Software
Control de versiones distribuido con **Git**, documentación de interfaces mediante contratos `.h` y pruebas modulares.
:::
::::