---
title: "Lenguajes de Programación"
short_title: "Lenguajes de Programación"

numbering:
  heading_1: true
  heading_2: true
  heading_3: true
---

# El código que ejecuta el procesador

%El condición de borde que define a una arquitectura de Neumann, en que tanto las instrucciones del programa como los datos se deben almacenar en el sistema de memoria. De este modo, el significado del contenido almacenado depende enteramente de la forma en que la CPU lo interprete. El código que hace funcionar un procesador se llama **Código de Máquina**. Cada tipo de procesador maneja su propio Lenguaje de Máquina. 

El Código Máquina (o Lenguaje de Máquina) es el único lenguaje que el procesador (CPU) entiende y ejecuta directamente de forma física. Está formado exclusivamente por secuencias de ceros y unos (0 y 1), los cuales representan estados eléctricos dentro de los circuitos del chip (por ejemplo, 0 = voltaje bajo / apagado, 1 = voltaje alto / encendido) (ver) {numref}`Figura %s <machine-code>`).

```{figure} images/machine-code.png
:label:machine-code
:width: 100%
:align: center

Cualquier programa en ejecución, por ejemplo, un juego, es el resultado del procesamiento del código de máquina respectivo por parte de la CPU.
```

Para entenderlo de manera sencilla:

::::{grid} 1 1 2 3

:::{card}
:header: Idioma nativo del hardware ✏️
Cuando se escribe un programa en Python (x = 5 + 3), el procesador no sabe leer palabras ni símbolos matemáticos. Para ejecutar el programa, es necesario traducirlo a una secuencia binaria como 10110000 00000101... para que los componentes internos del procesador puedan abrir y cerrar compuertas lógicas y realizar la suma.
:::

:::{card}
:header: Depende totalmente del procesador ✨
No existe un único código máquina universal. El patrón de 0 y 1 que significa "sumar" en un procesador de computador (como Intel o Apple M4) es completamente distinto al de un microcontrolador (como el ATmega328P o un ARM Cortex-M4 de Arduino). Por eso, un programa en Código de Máquina para una arquitectura no funciona directamente en otra.
:::

:::{card}
:header: Executable content 🔁
Execute notebook cells, store results, and insert outputs across pages.
:::
::::

* Es el idioma nativo del hardware: Cuando se escribe un programa en Python (x = 5 + 3), el procesador no sabe leer palabras ni símbolos matemáticos. Para ejecutar el programa, es necesario traducirlo a una secuencia binaria como 10110000 00000101... para que los componentes internos del procesador puedan abrir y cerrar compuertas lógicas y realizar la suma.

* Cada instrucción tiene dos partes: Dentro de esa secuencia de bits, una parte le dice al procesador qué operación hacer (**opcode**, como sumar, mover un dato o saltar a otra línea) y la otra le indica con qué datos o registros trabajar (operandos).

* Depende totalmente del procesador: No existe un único código máquina universal. El patrón de 0 y 1 que significa "sumar" en un procesador de computador (como Intel o Apple M4) es completamente distinto al de un microcontrolador (como el ATmega328P o un ARM Cortex-M4 de Arduino). Por eso, un programa en Código de Máquina para una arquitectura no funciona directamente en otra.

:::{important} El puente con la electrónica
El código máquina es la frontera exacta entre el software y el hardware: son las órdenes binarias crudas que gobiernan los buses y unidades aritmético-lógicas (ALU) del procesador para que un programa cobre vida.
:::


# El código que puede escribir una persona

Aunque el código máquina es el idioma natural de la CPU, escribir, leer o depurar miles de ceros y unos resulta prácticamente inviable para el ser humano. Para superar esta dificultad nació el **lenguaje Assembler (ensamblador)**, que funciona como una **traducción simbólica directa** del código máquina. El proceso que convierte el código escrito en Assembler al Código de Máquina final, se llama **ensamblado**.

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



:::{figure}
:label: assembler-machine-code
:align: center

```{mermaid}
flowchart TD
    PROG(["Persona que programa"]) -.->|Escribe y lee| ASM["<b>Lenguaje Assembler</b><br/>add R16, R17, R18<br/>(Notación simbólica)"]
    ASM -->|Programa Ensamblador| BIN["<b>Código Máquina</b><br/>0000 1111 0000 0001<br/>(Secuencia binaria)"]
    BIN -.->|Ejecuta físicamente| CPU(["Procesador / Circuitos CPU"])
```

Diagrama que muestra la relación entre persona programadora, assember, código de máquina y procesador.
:::


:::{tip} Síntesis
El **lenguaje Assembler es la cara legible del código máquina**: permite controlar cada ciclo y registro del hardware con precisión absoluta sin tener que programar a ciegas en binario, actuando como el último escalón antes de que las instrucciones se conviertan en señales eléctricas dentro del procesador.

La {numref}`Figura %s <ensamblado>` muestra un ejemplo de código de máquina para un procesador MIPS32. Este código de máquina actualmente se obtiene a través de un proceso que se llama "ensamblado". Este proceso consiste en traducir un lenguaje más cercano a las personas, que se llama "Lenguaje Assembler". Este lenguaje y el código de máquina asociado está muy acoplado al tipo de procesador que se quiere programar.
:::

```{figure} images/ensamblado.png
:label:ensamblado
:width: 100%
:align: center

Secuencia de tres pasos de generación de un código que puede ejecutar un procesador: a) Una persona escribe el programa en Assembler; b) a través de un programa llamadado **ensamblador**, se genera el código de máquina; c) Finalmente, dicho código se puede ejecutar directamente en el hardware (procesador).
```

# El Salto hacia la Productividad: Lenguajes de Alto Nivel

Sin embargo, programar directamente en Assembler resulta complejo, propenso a errores y obliga a reescribir el software cada vez que cambia el procesador. Para superar esta barrera, las personas que deben programar utilizan lenguajes de alto nivel (como C o C++) y recurren a la **compilación**: un proceso mediante el cual un programa traductor (el compilador) toma un código legible por humanos (que se llama "Código fuente") y lo transforma automáticamente en el código Assembler correspondiente a la arquitectura destino.

El desarrollo de software se apoya en dos niveles sucesivos de traducción: 

* Ensamblado (Assembler $\rightarrow$ Código de Máquina): El Lenguaje Assembler sustituye los bits por mnemónicos simbólicos más comprensibles para las personas, aunque sigue estando fuertemente acoplado a la arquitectura del hardware objetivo. El ensamblador traduce estas instrucciones al código de máquina final.
  
* Compilación (Alto Nivel $\rightarrow$ Assembler): Para abstraer los detalles del procesador y lograr portabilidad, escribimos programas en lenguajes de alto nivel como C, C++, Java, entre otros. El compilador lee ese código fuente como datos de entrada y genera automáticamente el código Assembler específico para la arquitectura destino (por ejemplo, x86-64 en un PC o Arm Cortex-M4 en una placa Arduino UNO R4).

```{mermaid}
flowchart LR
    CF["<b>Código Fuente\n(C, C++, etc)</b><br/>Legible y portable"] -->|Compilador| ASM["<b>Lenguaje\nAssembler</b><br/>Simbólico, acoplado fuertemente a la CPU"]
    ASM -->|Ensamblador| CM["<b>Código de Máquina</b><br/>Binario ejecutable, residente en memoria y ejecutado por la CPU"]
```

:::{note} Un mismo código de alto nivel, múltiples procesadores
Debido a esta separación por capas, una misma línea en un lenguaje de alto nivel como `resultado = a + b` puede ejecutarse en plataformas completamente distintas sin modificar el código fuente. Al cambiar la arquitectura de destino (*compilación cruzada*), un compilador traducirá esa misma suma a instrucciones `add` de arquitectura **ARM** para un Arduino UNO R4, o a instrucciones `addl` de arquitectura **x86-64** para un computador de escritorio. Por razón, se dice que la compilación permite que una misma solución de software se pueda **portar** a distintas arquitecturas de procesadores.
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
# Tipos de Lenguajes: compilados e interpretados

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

# Ejecutable vs. Firmware

Una distinción fundamental en el diseño de sistemas embebidos es cómo el código de máquina se estructura para ejecutarse en el procesador:

:::{important} Diferencia Estructural
* **Programa Ejecutable (con Sistema Operativo):** Está compuesto por **dos partes** codificadas en lenguaje de máquina: una **cabecera** (dependiente del Sistema Operativo, como ELF o Mach-O, que indica cómo cargar y administrar el proceso) y el **código del programa**.
* **Firmware (Bare-Metal / Sin SO):** Está compuesto únicamente por el **código de máquina del programa** (sin cabecera de sistema operativo) y se ejecuta directamente sobre el procesador en sistemas computacionales que carecen de un SO de propósito general.
:::
