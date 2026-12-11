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

# Resumen

Apuntes diseñados para integrar el desarrollo de software estructurado (**C** y **C++**) con la arquitectura de computadores y el control directo de hardware embebido. A lo largo del curso se construye el puente entre la formulación metodológica de problemas de ingeniería y su ejecución real sobre sistemas físicos.

# Introducción

En la {numref}`Figura %s.a <sist-comp-act>` se muestra un modelo general de tres niveles para los sistemas de cómputo de propósito general. En ellos, el hardware físico es administrado por un **Sistema Operativo** (por ejemplo, Windows, Linux, Android o macOS), el cual permite ejecutar aplicaciones de utilidad para las personas. Sin embargo, en sistemas embebidos de recursos acotados —como los microcontroladores—, el software suele operar directamente sobre el silicio (*bare-metal*) sin un sistema operativo intermediario. En esta asignatura se estudiará cómo diseñar y construir programas para ambos entornos aplicando metodologías rigurosas de ingeniería.

A diferencia de una carrera puramente centrada en el desarrollo de software, en Ingeniería Electrónica, programar no consiste únicamente en escribir instrucciones sintácticamente correctas en una pantalla, sino en gobernar sistemas físicos con restricciones estrictas de memoria, tiempo y energía. 

Como se muestra en la {numref}`Figura %s.b <sist-comp-act>`, todo sistema computacional se estructura como una jerarquía de capas de abstracción desde la física hasta el software:

1. **Software** (Programas o aplicaciones de usuario)
2. **Sistema Operativo** (Drivers, sistema de archivos, gestión de procesos y operaciones de E/S)
3. **Arquitectura (ISA)** (Conjunto de instrucciones en lenguaje de máquina: *Intel i7, AMD Ryzen Zen 3, Apple M4, Xtensa LX6, ATmega328P*)
4. **Microarquitectura** (Implementación física del procesador)
5. **Circuitos digitales combinacionales y secuenciales** (ALU, registros, flip-flops)
6. **Componentes digitales** (Compuertas lógicas)
7. **Circuitos análogos**
8. **Componentes electrónicos** (Transistores, resistencias, diodos)
9. **Física**


Esta jerarquía de capas está asociada de forma lineal con la malla curricular de Ingeniería Civil Electrónica, tal como se muestra en la {numref}`Figura %s.c <sist-comp-act>`. Programación Procedural y Orientada a Objetos (`ELO20225`) ocupa el nivel superior de Software, conectando la lógica algorítmica con las capas inferiores de Sistema Operativo (`ELO321`), Arquitectura de Computadores (`ELO31325`) y Sistemas Digitales (`ELO30825`). Si el curso se redujera solo a enseñar la sintaxis de C o C++, los estudiantes programarían «a ciegas», desconociendo qué ocurre en el silicio cuando ejecutan una instrucción.

```{figure} images/sist-comp-act.png
:label:sist-comp-act
:width: 100%
:align: center
:number: 1

Sistema de Cómputo actual. a) Modelo de alto nivel de tres capas; b) Modelo de capas; c) Asociación a diferentes asignaturas de Ingeniería Civil Electrónica UTFSM.
```

Además, se debe tener en consideración que en Ingeniería Electrónica convergen disciplinas como el control y automatización, procesamiento digital de señales (DSP), electrónica de potencia y gestión de energía, dispositivos y circuitos integrados, telecomunicaciones, radiofrecuencia y sistemas integrados. Debido a esto, el software actúa como el puente indispensable que gobierna y abstrae el hardware físico.

<!--
De acuerdo con el currículo **IEEE/ACM CS2023**, esta asignatura desarrolla tres pilares fundamentales:

::::{grid} 1 1 3 3

:::{card} 1. Interfaz Hardware/Software
**Dominio integral del sistema:** Comprender la interacción holística desde el hardware de cómputo (CPU, memoria, entrada/salida) hasta el firmware, el sistema operativo y el software de aplicación.
:::

:::{card} 2. Fundamentos y Algoritmia
**Control a nivel de máquina:** Traducir modelos matemáticos o procesos físicos en algoritmos estructurados (secuencias, bucles, condicionales) y código compilado eficiente.
:::

:::{card} 3. Gestión de la Complejidad
**Abstracción y multiparadigma:** Descomponer sistemas en módulos con contratos claros (`.h`/`.c`) y modelar componentes físicos reales (sensores, actuadores, motores) como objetos reutilizables y mantenibles.
:::
::::
-->

# Arquitectura y Progresión Curricular del Curso

Para cerrar la brecha entre la ingeniería electrónica y el desarrollo de software profesional, la asignatura "Programación Procedural y Orientada a Objetos" se articula en 6 capítulos.

```{mermaid}
%%{init: {'flowchart': {'padding': 18, 'nodeSpacing': 30, 'rankSpacing': 45, 'htmlLabels': true}}}%%
flowchart LR
    subgraph Fundamentos["Bloque I: Fundamentos de Cómputo y Metodología de Ingeniería"]
        direction TB
        OBJ(["Objetivo de Ingeniería:\nSoluciones escalables\ny mantenibles"]) -.->|"Exige aplicar"| U1["<b>1. Diseño Modular</b>\na) Organización\n(bloques, contratos)\nb) Detalle (algoritmos,\ndiagramas de flujo)"]

        U1 --> |"Se implementa en"| U2
        
        U2["<b>2. Sistema de Cómputo</b>\nModelo de cómputo\nVon Neumann\n(CPU, memoria y E/S)"] -->|"Se programa mediante"| U3["<b>3. Lenguajes de\nProgramación</b>\nCódigo máquina, Assembler,\ncompilación y Ejecutable vs.\nFirmware."]

        OBJ ~~~ U2
    end
    
    subgraph Implementacion["Bloque II: Implementación en C, Abstracción en C++ e Integración"]
        direction TB
        U4["<b>4. Programación\nProcedural-Imperativa</b>\nLenguaje C\nEstructuras de control, \nmemoria, punteros y\nfirmware en placas"] -->|"Escalabilidad"| U5["<b>5. Programación\nOrientada a Objetos</b>\n Lenguaje C++\nEncapsulamiento y\nmodelado\norientado a objetos de\nHW/SW"]
        U5 -->|"Interacción"| U6["<b>6. Integración</b>\nPaneles de monitoreo\n(Dashboards)\ny comunicación placa-host."]
    end

    Fundamentos ~~~ Implementacion
    
```


## Mapa de Contenidos de los Apuntes

::::{grid} 1 1 2 2

:::{card}
:header: **1. Diseño Modular**
Metodología sistemática en dos fases: **Organización** (conceptualización, diagramas de arquitectura, diagramas de bloques y contratos de interfaz `.h`) y **Detalle** (algoritmos y diagramas de flujo).
:::

:::{card}
:header: **2. Modelos de Cómputo**
Estudio del modelo de Von Neumann, el ciclo de instrucción, la jerarquía de memoria y las diferencias estructurales entre computadores de propósito general y microcontroladores embebidos.
:::

:::{card}
:header: **3. Lenguajes de Programación**
Cadena de abstracción desde el código de máquina y Assembler hasta lenguajes de alto nivel (compilados vs. interpretados), culminando en la distinción entre **Ejecutable (con SO)** y **Firmware (bare-metal)**.
:::

:::{card}
:header: **4. Programación Procedural-Imperativa en Lenguaje C**
Implementación práctica en Lenguaje C del paradigma procedural sobre sistemas de cómputo Von Neumann (computadores y microcontroladores), dominando tipos de datos, control de flujo, memoria, punteros y compilación cruzada.
:::

:::{card}
:header: **5. Programación Orientada a Objetos**
(En desarrollo) Escalamiento de la abstracción mediante la Programación Orientada a Objetos en C++: clases, encapsulamiento, herencia y polimorfismo aplicados al modelado reutilizable de componentes de hardware y software.
:::

:::{card}
:header: **6. Integración**
(En desarrollo) Articulación completa del sistema IoT mediante comunicación serial o en red entre el firmware embebido y aplicaciones de interfaz gráfica (*Dashboards*) basadas en programación dirigida por eventos.
:::
::::

---

## Arquitectura Tecnológica IoT Simplificada

Para concretizar estos conceptos a lo largo del semestre, se utilizará una arquitectura de referencia que integra hardware embebido con software de monitoreo:

1. **Entrada (Hardware):** Sensores y dispositivos que recopilan magnitudes físicas sin procesar (por ejemplo, sensor ultrasónico de distancia o temperatura).
2. **Procesamiento (Firmware C/C++):** Microcontrolador (como **Arduino UNO** o **Arduino UNO R4**) programado mediante compilación cruzada desde **VS Code + PlatformIO**.
3. **Salida (Hardware):** Actuadores gobernados por señales digitales o modulación por ancho de pulso (**PWM**), tales como un puente H y un motor DC.
4. **Interfaz de Usuario (Software Host):** Panel de control (*Dashboard*) en el computador anfitrión que se comunica vía **UART/Serial** o **WiFi** para visualizar telemetría en tiempo real y enviar consignas de operación.