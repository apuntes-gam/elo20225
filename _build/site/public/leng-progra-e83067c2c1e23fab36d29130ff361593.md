---
title: "Lenguajes de Programación"
short_title: "Lenguajes de Programación"

numbering:
  heading_1: true
  heading_2: true
  heading_3: true
---

# El código que ejecuta el procesador (CPU)

%El condición de borde que define a una arquitectura de Neumann, en que tanto las instrucciones del programa como los datos se deben almacenar en el sistema de memoria. De este modo, el significado del contenido almacenado depende enteramente de la forma en que la CPU lo interprete. El código que hace funcionar un procesador se llama **Código de Máquina**. Cada tipo de procesador maneja su propio Lenguaje de Máquina. 

El Código Máquina (o Lenguaje de Máquina) es el único lenguaje que el procesador (CPU) entiende y ejecuta directamente de forma física. Está formado exclusivamente por secuencias de ceros y unos (0 y 1), los cuales representan estados eléctricos dentro de los circuitos del chip (por ejemplo, 0 = voltaje bajo / apagado, 1 = voltaje alto / encendido).

Para entenderlo de manera sencilla:

* Es el idioma nativo del hardware: Cuando escribes un programa en Python (x = 5 + 3), el procesador no sabe leer palabras ni símbolos matemáticos. Para ejecutar el programa, es necesario traducirlo a una cadena binaria como 10110000 00000101... para que los componentes internos del procesador puedan abrir y cerrar compuertas lógicas y realizar la suma.

* Cada instrucción tiene dos partes: Dentro de esa secuencia de bits, una parte le dice al procesador qué operación hacer (**opcode**, como sumar, mover un dato o saltar a otra línea) y la otra le indica con qué datos o registros trabajar (operandos).

* Depende totalmente del procesador: No existe un único código máquina universal. El patrón de 0 y 1 que significa "sumar" en un procesador de computador (como Intel o Apple M4) es completamente distinto al de un microcontrolador (como el ATmega328P o un ARM Cortex-M4 de Arduino). Por eso, un programa en Código de Máquina para una arquitectura no funciona directamente en otra.

:::{important} El puente final con la electrónica
El código máquina es la frontera exacta entre el software y el hardware: son las órdenes binarias crudas que gobiernan los buses y unidades aritmético-lógicas (ALU) del procesador para que un programa cobre vida.
:::

```{figure} images/machine-code.png
:label:machine-code
:width: 100%
:align: center
```

# El código que puede escribir una persona

Aunque el código máquina es el idioma natural de la CPU, escribir, leer o depurar miles de ceros y unos resulta prácticamente inviable para el ser humano. Para superar esta dificultad nació el **lenguaje Assembler (ensamblador)**, que funciona como una **traducción simbólica directa** del código máquina.

La relación entre ambos niveles se sustenta en cuatro principios:

::::{grid} 1 1 2 2

:::{card} 1. Mnemónicos en lugar de bits
En lugar de memorizar que la secuencia binaria `00001100` significa *"sumar dos registros"*, en Assembler se utilizan abreviaturas comprensibles llamadas **mnemónicos**, como `add` (sumar) o `mov` (mover datos).
:::

:::{card} 2. Correspondencia 1 a 1 con el chip
Cada línea de instrucción en Assembler equivale, por lo general, a **una única instrucción de código máquina**. Por ello es un lenguaje de **bajo nivel**: el programador manipula directamente registros internos de la CPU y direcciones de memoria.
:::

:::{card} 3. Acoplamiento a la arquitectura
Así como cada familia de procesadores tiene su propio código máquina, también posee su propio dialecto Assembler (por ejemplo, AVR para Arduino UNO clásico frente a ARM Thumb para Arduino UNO R4).
:::

:::{card} 4. El programa Ensamblador
Como el procesador solo ejecuta `0` y `1`, una herramienta llamada **ensamblador** (*assembler*) traduce el archivo de texto escrito en lenguaje Assembler hacia el **código máquina** binario que finalmente se graba en memoria.
:::
::::

# Comparación y Flujo de Traducción

```{mermaid}
flowchart TB
    subgraph Fila1[" "]
        direction LR
        PROG(["Programador / Ingeniero"]) -.->|Escribe y lee| ASM["<b>Lenguaje Assembler</b><br/>ADD R16, R17<br/>(Notación simbólica)"]
    end

    subgraph Fila2[" "]
        direction LR
        BIN["<b>Código Máquina</b><br/>0000 1111 0000 0001<br/>(Secuencia binaria)"] -.->|Ejecuta físicamente| CPU(["Procesador / Circuitos CPU"])
    end

    ASM -->|Programa Ensamblador| BIN

    style Fila1 fill:transparent,stroke:none
    style Fila2 fill:transparent,stroke:none
```

| Nivel de Abstracción | Ejemplo Representativo | ¿Quién lo comprende? |
| :--- | :--- | :--- |
| **Lenguaje Assembler** | `add R16, R17` | La persona que programa (representación simbólica directa de las operaciones del chip). |
| **Código Máquina** | `0000 1111 0000 0001` | Únicamente los circuitos digitales internos del procesador (CPU). |

:::{tip} Síntesis
El **lenguaje Assembler es la cara legible del código máquina**: permite controlar cada ciclo y registro del hardware con precisión absoluta sin tener que programar a ciegas en binario, actuando como el último escalón antes de que las instrucciones se conviertan en señales eléctricas dentro del procesador.
:::

La {numref}`Figura %s <ensamblado>` muestra un ejemplo de código de máquina para un procesador MIPS32. Este código de máquina actualmente se obtiene a través de un proceso que se llama "ensamblado". Este proceso consiste en traducir un lenguaje más cercano a las personas, que se llama "Lenguaje Assembler". Este lenguaje y el código de máquina asociado está muy acoplado al tipo de procesador que se quiere programar.

La regla fundamental de una arquitectura de Von Neumann es que instrucciones y datos coexisten en la misma memoria principal. En consecuencia, un mismo patrón de bits puede representar un dato numérico o una orden ejecutiva; su significado depende exclusivamente de cómo lo interprete la CPU.

Para que el procesador pueda ejecutar un programa, sus órdenes deben estar codificadas en Lenguaje de Máquina (secuencias binarias específicas de cada familia de procesadores). En la práctica, los programadores no escriben estos bits directamente, sino que recurren a una capa intermedia:

* Lenguaje Assembler: Notación simbólica (mnemónicos) más comprensible para las personas, pero fuertemente acoplada a la arquitectura del procesador objetivo.

* Ensamblado: Proceso de traducción que convierte el código escrito en Assembler al Código de Máquina final, tal como se observa en el ejemplo para MIPS32 de la {numref}`Figura %s <ensamblado>`.

```{figure} images/ensamblado.png
:label:ensamblado
:width: 100%
:align: center
```

Sin embargo, programar directamente en Assembler resulta complejo, propenso a errores y obliga a reescribir el software cada vez que cambia el procesador. Para superar esta barrera, las personas que deben programar utilizan lenguajes de alto nivel (como C o C++) y recurren a la **compilación**: un proceso mediante el cual un programa traductor (el compilador) toma un código legible por humanos (que se llama "Código fuente") y lo transforma automáticamente en el código Assembler correspondiente a la arquitectura destino.

El desarrollo de software se apoya en dos niveles sucesivos de traducción: 

* Ensamblado (Assembler $\rightarrow$ Código de Máquina): El Lenguaje Assembler sustituye los bits por mnemónicos simbólicos más comprensibles para las personas, aunque sigue estando fuertemente acoplado a la arquitectura del hardware objetivo. El ensamblador traduce estas instrucciones al código de máquina final.
  
* Compilación (Alto Nivel $\rightarrow$ Assembler): Para abstraer los detalles del procesador y lograr portabilidad, escribimos programas en lenguajes de alto nivel como C, C++, Java, entre otros. El compilador lee ese código fuente como datos de entrada y genera automáticamente el código Assembler específico para la arquitectura destino (por ejemplo, x86-64 en un PC o Arm Cortex-M4 en una placa Arduino UNO R4).

```{mermaid}
flowchart LR
    CF["<b>Código Fuente\n(C, C++, etc)</b><br/>Legible y portable"] -->|Compilador| ASM["<b>Lenguaje\nAssembler</b><br/>Simbólico, acoplado fuertemente a la CPU"]
    ASM -->|Ensamblador| CM["<b>Código de Máquina</b><br/>Binario ejecutable, residente en memoria y ejecutado por la CPU"]
```

:::{hint} El puente entre portabilidad y hardware
La combinación de compilación y ensamblado permite que un mismo programa en Alto Nivel (por ejemplo, en C) puede compilarse para distintos microcontroladores o procesadores sin reescribir su lógica: basta con cambiar el compilador y ensamblador destino (compilación cruzada) para generar el código de máquina exacto que cada procesador sabe interpretar.
:::


:::{tip} Personas: La conexión con Grace Hopper y el nacimiento del primer compilador
:class: dropdown

```{figure} images/grace-hopper.png
:label:hooper
:width: 30%
:align: center
```

**Grace Murray Hopper** (Nueva York, 1906 – Arlington, 1992) fue una matemática, científica de la computación y contraalmirante de la Marina de los Estados Unidos. Tras obtener su doctorado en Matemáticas en la Universidad de Yale (1934), ingresó a la Reserva Naval en 1943, integrándose al equipo de programación de la computadora **Harvard Mark I** y, posteriormente, al desarrollo de la **UNIVAC I**.

Hopper dedicó su carrera a abstraer la complejidad del hardware mediante lenguajes cercanos al razonamiento humano, su visión transformó la relación entre los seres humanos y el hardware. Convencida de que la programación debía ser accesible mediante expresiones cercanas al lenguaje natural y no restringida a especialistas capaces de memorizar códigos numéricos binarios u octales, impulsó el desarrollo de los primeros traductores automáticos y sentó las bases conceptuales del lenguaje **COBOL** (1959). Además, popularizó el término debugging (depuración) tras documentar en la bitácora del Mark II una polilla (bug) atrapada en un relé que provocaba un fallo de hardware.

:::

(compilado-interpretado)=
### Compilación vs. Interpretación

El procesador **únicamente maneja Lenguaje de Máquina** específico de su arquitectura. Para llevar el código fuente de alto nivel a producción existen dos mecanismos:

::::{tab-set}
:::{tab-item} Lenguajes Compilados (C, C++, Rust, Go)
La traducción ocurre **una sola vez** durante la etapa de desarrollo:

1. **Archivo de Código Fuente:** Escrito en lenguaje de alto nivel (ej. `.c`).
2. **Compilador:** Genera el código en **Assembler** dependiente del procesador objetivo.
3. **Ensamblador:** Traduce el código assembler a **Código de Máquina**.

```c
#include <stdio.h>

int main() {
    printf("Hola Mundo desde C en Intel\n");
    return 0;
}
```
:::

:::{tab-item} Lenguajes Interpretados (Python, JS, Bash, Ruby, PHP)
La traducción ocurre **en tiempo de ejecución**, instrucción por instrucción:

1. El **Intérprete** analiza la sintaxis y semántica de cada línea del código fuente.
2. Genera un código intermedio (*Bytecode*) ejecutado por una Máquina Virtual que utiliza rutinas previamente compiladas.
3. Cada vez que el programa corre en producción se repite el proceso de interpretación.
:::
::::


:::{tip} Término «bug» en Ciencias de la Computación
:class: dropdown

```{figure} images/bug.jpg
:label:bug
:width: 60%
:align: center
```

El término bug (bicho) se usaba en ingeniería desde el siglo XIX para describir fallos mecánicos o eléctricos inexplicables; Thomas Edison ya lo mencionaba en sus cartas en 1878.

Su paso definitivo a la informática ocurrió el 9 de septiembre de 1947 en la Universidad de Harvard. Mientras el equipo de la pionera Grace Hopper investigaba un fallo en la computadora electromecánica Harvard Mark II, encontraron una polilla atrapada entre los contactos del relé #70 del panel F, lo que impedía el paso de corriente. Los operadores retiraron el insecto, lo pegaron con cinta adhesiva en la bitácora del sistema y escribieron debajo: "First actual case of bug being found" («Primer caso real de un bug encontrado»).

A partir de ese episodio, Hopper y su equipo popularizaron tanto el término bug para cualquier error de hardware o software, como el verbo debugging (depuración) para el proceso de localizar y corregir fallos en un programa.
:::

---

## Ejecutable vs. Firmware

Una distinción fundamental en el diseño de sistemas embebidos es cómo el código de máquina se estructura para ejecutarse en el procesador:

:::{important} Diferencia Estructural
* **Programa Ejecutable (con Sistema Operativo):** Está compuesto por **dos partes** codificadas en lenguaje de máquina: una **cabecera** (dependiente del Sistema Operativo, como ELF o Mach-O, que indica cómo cargar y administrar el proceso) y el **código del programa**.
* **Firmware (Bare-Metal / Sin SO):** Está compuesto únicamente por el **código de máquina del programa** (sin cabecera de sistema operativo) y se ejecuta directamente sobre el procesador en sistemas computacionales que carecen de un SO de propósito general.
:::
