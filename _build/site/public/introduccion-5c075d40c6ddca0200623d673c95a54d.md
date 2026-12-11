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


<!--
---

## Metodología para Desarrollar Soluciones

Construir software confiable —especialmente al utilizar asistentes de IA como herramienta de apoyo— exige rigor metodológico y análisis crítico antes de escribir código:

| Fase | Pregunta Clave | Artefactos de Diseño | Paradigma Asociado |
| :--- | :--- | :--- | :--- |
| **1. Organización** | *¿Qué hay que resolver?* | Definición y conceptualización del problema, diagrama de arquitectura y diagramas de bloques. | **Programación Procedural** (descomposición en módulos). |
| **2. Detalle** | *¿Cómo resuelvo el problema?* | Definición de la operación de cada bloque mediante pasos secuenciales, decisiones y bucles. | **Programación Imperativa** (gestión explícita del estado). |

### Principios de Modularización

Al descomponer una solución en bloques o subrutinas reutilizables, cada módulo debe cumplir dos criterios de diseño:

* **Bajo Acoplamiento:** Mínimo nivel de dependencia con otros módulos para permitir modificar o agregar características sin afectar el sistema completo.
* **Alta Cohesividad:** Realizar una única tarea bien definida.

::::{tab-set}
:::{tab-item} Definición de Interfaz (Contrato)
```c
void writeRegister(byte reg, byte value) {
    /*
     * Permite escribir un registro con el valor especificado.
     * Entradas:
     *   reg   : nro de registro (8 bits)
     *   value : valor del registro (8 bits)
     * Salidas: ninguna
     */
}
```
:::

:::{tab-item} Implementación Imperativa
```c
void writeRegister(byte reg, byte value) {
    setModeInactive();
    setModeLatch();
    writeDataBus(reg);

    delayMicroseconds(3);
    setModeInactive();
    delayMicroseconds(1);
    writeDataBus(value);
    setModeWrite();

    delayMicroseconds(1);
    setModeInactive();

    for (int i = 0; i < 8; i++) {
        pinMode(DA[i], INPUT);
    }
}
```
:::
::::

:::{tip} Relación entre Paradigmas
Los paradigmas no son excluyentes: la **Programación Orientada a Objetos (POO)** encapsula datos y métodos en clases (`SensorDistancia`, `Motor`), pero internamente sus métodos se implementan mediante **flujo procedural** (llamadas a funciones) e **instrucciones imperativas** (secuencias, bucles y modificación de variables de estado).
:::

-->