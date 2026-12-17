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
**Control a nivel de máquina:** Traducir modelos matemáticos o procesos físicos en instrucciones secuenciales (secuencias, bucles, condicionales) básicas.
:::

:::{card} 3. Gestión de la Complejidad
**Abstracción y multiparadigma:** Modelar componentes físicos reales (sensores, actuadores, motores) como objetos interactivos con interfaces encapsuladas, reutilizables y mantenibles.
:::
::::

---

## Arquitectura y Progresión Curricular del Curso

El curso articula competencias transversales de Ingeniería de Software —métodos de desarrollo, pruebas unitarias, pruebas de integración y control de versiones con **Git**— junto con una progresión gradual en tres unidades:

```{mermaid}
flowchart LR
    U1["<b>U1: Marco teórico</b><br/> Comprender cómo se realiza el cómputo en los sistemas actuales. Conocer y aplicar una metodlogía para desarrollar soluciones en ingeniería."] -->
    U2["<b>U2: Lenguaje C</b><br/>Programas sencillos en tarjetas de desarrollo y computadores de escritorio"] --> 
    U3["<b>U3: Abstracción (C++)</b><br/>Modelado Orientado a Objetos de sistemas de HW/SW."]
    U3 --> U4["<b>U4: FrontEnd</b><br/>Dashboards y programación dirigida por eventos"]
```

### Arquitectura Tecnológica IoT Simplificada

Para concretizar estos conceptos, se utilizará un sistema de software/hardware básico:

1. **Entrada (Hardware):** Sensores y dispositivos que recopilan datos físicos sin procesar (ej. sensor ultrasónico de distancia).
2. **Procesamiento (Firmware C/C++):** Microcontrolador (ej. Arduino UNO / ATmega328P) programado mediante compilación cruzada desde **VS Code + PlatformIO**.
3. **Salida (Hardware):** Actuadores gobernados por señales eléctricas o PWM (ej. puente H y motor DC).
4. **Interfaz de Usuario (Software Host):** Panel de control (*Dashboard*) en el computador anfitrión que se comunica vía UART/Serial o WiFi para recibir telemetría y enviar órdenes.


