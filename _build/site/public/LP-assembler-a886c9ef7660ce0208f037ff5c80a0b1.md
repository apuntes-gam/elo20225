---
title: "Lenguaje Assembler: El código que puede escribir una persona"
short_title: "Lenguaje Assembler"

numbering:
  heading_1: true
  heading_2: true
  heading_3: true
---

# Descripción General

Aunque el código de máquina es el idioma natural de la CPU, escribir, leer o depurar miles de ceros y unos resulta prácticamente inviable para el ser humano. Para tender un puente entre el razonamiento humano y el hardware, surgió el **Lenguaje Assembler (ensamblador)**: una representación simbólica directa del código de máquina. El proceso mediante el cual se convierte un programa escrito en Assembler hacia el código de máquina final se denomina **ensamblado** (ver {numref}`Figura %s <assembler-machine-code>`).

:::{figure}
:label: assembler-machine-code
:align: center

```{mermaid}
flowchart TD
    PROG(["Persona que programa"]) -.->|Escribe y lee| ASM["<b>Lenguaje Assembler</b><br/>add R16, R17, R18<br/>(Notación simbólica)"]
    ASM -->|Programa Ensamblador| BIN["<b>Código Máquina</b><br/>0000 1111 0000 0001<br/>(Secuencia binaria)"]
    BIN -.->|Ejecuta físicamente| CPU(["Procesador / Circuitos CPU"])
```

Diagrama que muestra la relación entre la persona programadora, el Lenguaje Assembler, el código de máquina y el procesador.
:::

:::{tip} Personas: Kathleen Booth y el origen del primer assembler
:class: dropdown

```{figure} images/grace-hopper.png
:label: booth
:width: 30%
:align: center
```

**Grace Murray Hopper** (Nueva York, 1906 – Arlington, 1992) fue una matemática, científica de la computación y contraalmirante de la Marina de los Estados Unidos. Tras obtener su doctorado en Matemáticas en la Universidad de Yale (1934), ingresó a la Reserva Naval en 1943, integrándose al equipo de programación de la computadora **Harvard Mark I** y, posteriormente, al desarrollo de la **UNIVAC I**.

Hopper dedicó su carrera a abstraer la complejidad de los circuitos electrónicos mediante lenguajes cercanos al razonamiento humano, transformando para siempre la forma de programar computadoras. Convencida de que la programación debía expresarse de manera similar al lenguaje natural —y no restringirse a especialistas capaces de memorizar códigos binarios u octales—, impulsó el desarrollo de los primeros traductores automáticos (como el sistema **A-0**) y sentó las bases conceptuales del lenguaje **COBOL** (1959). Además, popularizó el término *debugging* (depuración) tras documentar en la bitácora del Mark II una polilla (*bug*) atrapada en un relé que provocaba un fallo de hardware.
:::



# Características del Lenguaje Assembler

A diferencia de los lenguajes modernos de alto nivel, el Lenguaje Assembler opera directamente sobre la arquitectura interna del procesador. Sus propiedades fundamentales se resumen en cuatro aspectos:

```{card}
:header: **Propiedades clave**

::::{grid} 1 1 2 2

:::{card} 1. Mnemónicos en lugar de bits
En lugar de memorizar que la secuencia binaria `00001100` significa *"sumar dos registros"*, en Assembler se utilizan abreviaturas comprensibles llamadas **mnemónicos**, como `add` (sumar) o `mov` (mover datos).
:::

:::{card} 2. Correspondencia 1 a 1 con el chip
Cada línea de instrucción en Assembler equivale, por lo general, a **una única instrucción de código máquina**. Por ello es un lenguaje de **bajo nivel**: el programador manipula directamente registros internos de la CPU y direcciones de memoria.
:::

:::{card} 3. Acoplamiento a la arquitectura
Así como cada familia de procesadores tiene su propio código de máquina, también posee su propio dialecto Assembler (por ejemplo, AVR para Arduino UNO clásico frente a ARM Thumb para Arduino UNO R4).
:::

:::{card} 4. El programa Ensamblador
Como el procesador solo ejecuta `0` y `1`, una herramienta llamada **ensamblador** (*assembler*) traduce el archivo de texto escrito en Lenguaje Assembler hacia el **código máquina** binario que finalmente se graba en memoria.
:::
::::
```

# Síntesis del proceso de ensamblado

:::{tip} Síntesis
El **Lenguaje Assembler es la cara legible del código máquina**: permite controlar cada ciclo y registro del hardware con precisión absoluta sin tener que programar a ciegas en binario, actuando como el último escalón antes de que las instrucciones se conviertan en señales eléctricas dentro del procesador.

La {numref}`Figura %s <ensamblado>` ilustra este flujo completo mediante un ejemplo real para un procesador MIPS32, evidenciando cómo tanto las instrucciones simbólicas en Assembler como su traducción binaria permanecen estrechamente acopladas a la arquitectura específica del procesador objetivo.
:::

```{figure} images/ensamblado.png
:label: ensamblado
:width: 100%
:align: center

Secuencia de tres pasos para generar código ejecutable: a) una persona escribe el programa en Assembler; b) mediante un programa llamado **ensamblador**, se genera el código de máquina; c) finalmente, dicho código binario se ejecuta directamente en el procesador.
```
