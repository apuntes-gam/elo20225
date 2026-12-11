---
title: "Introducción"
short_title: "Introducción"
numbering: false
---

## ¿Por qué es necesaria esta asignatura?

En la Ingeniería Electrónica convergen disciplinas como el control y automatización, procesamiento digital de señales (DSP), electrónica de potencia y gestión de energía, dispositivos y circuitos integrados, telecomunicaciones, radiofrecuencia y sistemas integrados. En todas ellas, el software actúa como el puente indispensable que gobierna y abstrae el hardware físico.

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

---

## Arquitectura y Progresión Curricular del Curso

El curso articula competencias transversales de Ingeniería de Software —diseño modular, pruebas unitarias y de integración, documentación técnica y control de versiones con **Git**— junto con una progresión gradual estructurada en dos bloques formativos:

```{mermaid}
flowchart TB
    subgraph Fundamentos["Bloque I: Fundamentos de Cómputo y Metodología de Ingeniería"]
        direction LR
        U1["<b>1. Arquitectura de Computadores</b><br/>Modelo de Von Neumann, CPU,<br/>memoria y sistemas embebidos"] -->|"¿Cómo organizar?"| U2["<b>2. Diseño Modular</b><br/>Organización (bloques y contratos .h)<br/>y Detalle (algoritmos y flujos)"]
        U2 -->|"¿Cómo traducir?"| U3["<b>3. Lenguajes de Programación</b><br/>Código máquina, Assembler,<br/>compilación y Ejecutable vs. Firmware"]
    end

    subgraph Implementacion["Bloque II: Implementación en C, Abstracción en C++ e Integración"]
        direction LR
        U4["<b>4. Lenguaje C (Procedural)</b><br/>Estructuras de control, memoria,<br/>punteros y firmware en placas"] -->|"Escalabilidad"| U5["<b>5. Abstracción (C++ / POO)</b><br/>Encapsulamiento y modelado<br/>orientado a objetos de HW/SW"]
        U5 -->|"Interacción"| U6["<b>6. FrontEnd y Eventos</b><br/>Paneles de monitoreo (Dashboards)<br/>y comunicación con el host"]
    end

    Fundamentos ~~~ Implementacion
```

```{mermaid}
flowchart TB
    subgraph Fundamentos["Bloque I: Fundamentos de Cómputo y Metodología de Ingeniería"]
        direction LR
        OBJ(["<b>Objetivo de Ingeniería</b><br/>Soluciones escalables<br/>y mantenibles"]) -.->|"Exige aplicar"| U2["<b>2. Diseño Modular</b><br/>Organización (bloques, contratos)<br/>y Detalle (algoritmos, diagramas de flujo)"]
        U1["<b>1. Arquitectura de Computadores</b><br/>Sistemas de cómputo Von Neumann<br/>(CPU, memoria y E/S)"] -->|"Sustento físico para"| U2
        U2 -->|"Se traduce al hardware vía"| U3["<b>3. Lenguajes de Programación</b><br/>Código máquina, Assembler,<br/>compilación y Ejecutable vs. Firmware"]
    end

    subgraph Implementacion["Bloque II: Implementación en C, Abstracción en C++ e Integración"]
        direction LR
        U4["<b>4. Lenguaje C (Procedural)</b><br/>Estructuras de control, memoria,<br/>punteros y firmware en placas"] -->|"Escalabilidad"| U5["<b>5. Abstracción (C++ / POO)</b><br/>Encapsulamiento y modelado<br/>orientado a objetos de HW/SW"]
        U5 -->|"Interacción"| U6["<b>6. FrontEnd y Eventos</b><br/>Paneles de monitoreo (Dashboards)<br/>y comunicación con el host"]
    end

    Fundamentos ~~~ Implementacion
```


### Mapa de Contenidos de los Apuntes

::::{grid} 1 1 2 2

:::{card}
:header: **1. Arquitectura de Computadores**
Estudio del modelo de Von Neumann, el ciclo de instrucción, la jerarquía de memoria y las diferencias estructurales entre computadores de propósito general y microcontroladores embebidos.
:::

:::{card}
:header: **2. Diseño Modular**
Metodología sistemática en dos fases: **Organización** (conceptualización, diagramas de arquitectura, diagramas de bloques y contratos de interfaz `.h`) y **Detalle** (algoritmos y diagramas de flujo).
:::

:::{card}
:header: **3. Lenguajes de Programación**
Cadena de abstracción desde el código de máquina y Assembler hasta lenguajes de alto nivel (compilados vs. interpretados), culminando en la distinción entre **Ejecutable (con SO)** y **Firmware (bare-metal)**.
:::

:::{card}
:header: **4. Lenguaje C (y transición a C++ / FrontEnd)**
Implementación práctica del paradigma procedural sobre computadores y microcontroladores, sentando las bases de memoria y modularidad para escalar hacia la Orientación a Objetos en C++ y paneles de control.
:::
::::

---

### Arquitectura Tecnológica IoT Simplificada

Para concretizar estos conceptos a lo largo del semestre, se utilizará una arquitectura de referencia que integra hardware embebido con software de monitoreo:

1. **Entrada (Hardware):** Sensores y dispositivos que recopilan magnitudes físicas sin procesar (por ejemplo, sensor ultrasónico de distancia o temperatura).
2. **Procesamiento (Firmware C/C++):** Microcontrolador (como **Arduino UNO** o **Arduino UNO R4**) programado mediante compilación cruzada desde **VS Code + PlatformIO**.
3. **Salida (Hardware):** Actuadores gobernados por señales digitales o modulación por ancho de pulso (**PWM**), tales como un puente H y un motor DC.
4. **Interfaz de Usuario (Software Host):** Panel de control (*Dashboard*) en el computador anfitrión que se comunica vía **UART/Serial** o **WiFi** para visualizar telemetría en tiempo real y enviar consignas de operación.