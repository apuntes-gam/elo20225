---
title: "Fundamentos de Arquitectura de Computadores"
short_title: "Arquitectura de Sistemas de Cómputo"

numbering:
  heading_1: true
  heading_2: true
  heading_3: true
---

## Modelo Teórico de Cómputo de Turing

:::{tip} Personas: Alan Turing (1912 - 1954)
:class: dropdown

```{figure} images/turing.png
:label:02-turing
:width: 30%
:align: center

```

Nació en Londres, en 1912. Su trabajo doctoral culminó con la demostración formal que era posible la existencia de una máquina universal capaz de realizar cualquier cálculo si se le daban las instrucciones adecuadas. Acuño la palabra *Algorirmo* como una secuencia de órdenes para alcanzar un objetivo. La idea base de su máquina teórica fue que la misma máquina física puede realizar cualquier tarea sólo cambiando las instrucciones. Como consecuencia, fundamentó que un sistema que compute datos consta de una máquina lógica y de instrucciones, lo que llamamos actualmente Hardware y Software.

En 1952 fue procesado bajo las leyes británicas de la época debido a su homosexualidad y sometido a una castración química como alternativa a la prisión. Murió en 1954 a los 41 años por envenenamiento con cianuro. Décadas más tarde, el gobierno británico emitió una disculpa oficial y en 2013 la reina Isabel II le otorgó un indulto póstumo, consagrando su estatus como una de las figuras más determinantes de la historia moderna.
:::

Antes de que existieran los chips, los transistores o los microcontroladores como Arduino, el matemático británico Alan Turing (1936) imaginó cómo sería la máquina de cálculo más simple y poderosa posible. No la construyó con cables, sino como un modelo mental y matemático, para responder una pregunta fundamental: ¿qué significa realmente "computar" o resolver un problema paso a paso? Demostró matemáticamente la existencia de una *Máquina Universal* (una única máquina física capaz de realizar cualquier tarea cambiando sus instrucciones) e instauró la separación lógica entre **Hardware** y **Software**.

Hasta antes de Turing, si se necesitaba una máquina que sumara, había que construir un circuito sumador dedicado; si se quería descifrar mensajes, había que construir otra máquina física distinta desde cero. El hardware y la tarea estaban físicamente unidos.

Turing propuso una **Máquina Universal**, instaurando dos principios que son el fundamento de todo computador y microcontrolador moderno:

:::{important} Principios de la Máquina Universal

* Una sola máquina física para cualquier tarea: No es necesario modificar los cables ni el silicio para que un procesador ejecute una tarea nueva; basta con cambiar las instrucciones (la tabla de reglas).

* Separación entre Hardware y Software: Todo sistema de cómputo se divide en dos capas fundamentales:

    * Hardware (la máquina lógica): Los circuitos capaces de leer, escribir, direccionar y cambiar de estado.

    * Software (el algoritmo): La secuencia de reglas almacenadas en memoria que le indican al hardware qué hacer.
:::


::::{tip}Las 4 Piezas de una Máquina de Turing
:class: dropdown

Para entenderla desde la Ingeniería Electrónica, imagina que tienes un circuito físico compuesto por una memoria lineal, un cabezal lector/escritor y una máquina de estados finitos.


:::{grid} 1 1 2 

:::{card} 1. La Cinta (La Memoria)
Es una tira infinita dividida en casillas (como las celdas de la memoria RAM o de una memoria EEPROM). En cada casilla cabe un solo símbolo (por ejemplo: 0, 1 o espacio en blanco ␣).
:::

:::{card} 2. El Cabezal (Bus de Datos y Direcciones)
Es un dispositivo que apunta a una casilla a la vez. Solo puede realizar tres acciones elementales:

* Leer el símbolo actual.
* Escribir (sobrescribir) un nuevo símbolo.
* Moverse un paso a la izquierda (L) o a la derecha (R).
:::

:::{card} 3. El Registro de Estado (Estado Interno)
Es una pequeña memoria interna (equivalente a un conjunto de flip-flops) que recuerda en qué etapa del proceso se encuentra la máquina (por ejemplo: INVIRTIENDO o FIN).
:::

:::{card} 4. La Tabla de Reglas (El Programa)
Es una lista fija de instrucciones del tipo: "Si estoy en tal estado y leo tal símbolo, entonces escribo X, me muevo hacia Y y paso al estado Z".
:::

::::

%```{mermaid}
%graph TD
%    subgraph CPU["Procesador (CPU)"]
%        UC["Unidad de Control<br/>(PC, IR, MAR, MDR)"]
%        ALU["ALU"]
%        REG["Registros de Uso General<br/>(r1 ... rk)"]
%    end
%
%    MEM["Memoria Principal<br/>(Instrucciones + Datos)"]
%    IO["Entrada / Salida"]
%
%    UC <-->|Bus de Control| MEM
%    UC -->|Bus de Direcciones| MEM
%    CPU <-->|Bus de Datos| MEM
%    CPU <-->|Bus del Sistema| IO
%```



(von-neumann)=
## Arquitectura de Von Neumann

:::{tip} Personas: John Von Neumann (1903 - 1957)
:class: dropdown

```{figure} images/neumann.png
:label:01-Neumann
:width: 20%
:align: center
```

En el año 1925 terminó su doctorado en Matemáticas en Budapest a los 22 años. En 1930 emigró a Estados Unidos para incorporarse a la Universidad de Princeton. En 1936 conoció a Alan Turing en dicha Universidad y se interesó en su trabajo sobre una máquina de cómputo universal. En base a esto, en 1945 formalizó en el informe sobre el EDVAC el modelo de diseño informático estándar que sigue vigente en la actualidad, basado en almacenar programas e instrucciones en la misma memoria física que los datos, junto con una CPU compuesta por unidad de control, unidad aritmético-lógica (ALU) y registros.
:::

### Descripción general

El término *máquina de Von Neumann abarca* dos conceptos. En su sentido más estricto, describe una arquitectura donde instrucciones y datos conviven en el mismo sistema de almacenamiento (a diferencia de la arquitectura Harvard, que los separa en memorias distintas). Este modelo fue propuesto por John von Neumann en el año 1945, en su [informe técnico](./docs/[1945]Firstdraft-EDVAC.pdf) sobre la máquina de cómputo [{abbr}`EDVAC (Electronic Discrete Variable Automatic Computer)`](https://en.wikipedia.org/wiki/EDVAC) [@john1945first]. Por otro lado, en el lenguaje cotidiano, también se emplea para referirse a cualquier equipo que procesa datos siguiendo en forma secuencial un único hilo de instrucciones sobre cierto conjunto de datos. Esto significa que un computador Von Neumann es prácticamente cualquier sistema de cómputo actual, los que se describen en términos estructurales según el diagrama de la {numref}`Figura %s <modelo-neumann>`.

```{figure} images/modelo-neumann.png
:label:modelo-neumann
:width: 80%
:align: center

Diagrama de alto nivel de un computador de Von Neumann.
```

En resumen, la arquitectura base de los computadores modernos, está sustentada en dos principios:
  1. **Programa almacenado:** Para que el procesador ejecute un código, tanto las instrucciones como los datos deben residir en la memoria principal del sistema.
  2. **Ejecución secuencial:** Todo programa almacenado es ejecutado instrucción tras instrucción en orden por la Unidad de Control.

### Componentes del modelo de Neumann

El componente principal de una arquitectura de Von Neumann es la Unidad Central de Procesamiento (CPU), la cual está compuesta por la unidad de control y la Unidad Aritmético-Lógica (ALU). La **CPU** se encarga de interactuar directamente con la **Memoria** del sistema y con los subsistemas de **Entrada y Salida** para ejecutar de manera continua una secuencia de instrucciones, conocida como programa, que procesa los datos y realiza las operaciones solicitadas.

El condición de borde que define a esta arquitectura en que tanto las instrucciones del programa como los datos se almacenan en el sistema de memoria. De este modo, el significado del contenido almacenado depende enteramente de la forma en que la CPU lo interprete. Esta característica resulta imprescindible para el funcionamiento de herramientas como los compiladores, cuyo trabajo consiste en traducir un lenguaje de programación a una serie de datos que, posteriormente, el procesador interpreta y ejecuta como instrucciones de máquina.


:::{tip} Personas: La conexión con Grace Hopper y el nacimiento del primer compilador
:class: dropdown

```{figure} images/grace-hopper.png
:label:hooper
:width: 30%
:align: center
```

**Grace Murray Hopper** (Nueva York, 1906 – Arlington, 1992) fue una matemática, científica de la computación y contraalmirante de la Marina de los Estados Unidos. Tras obtener su doctorado en Matemáticas en la Universidad de Yale (1934), ingresó a la Reserva Naval en 1943, integrándose al equipo de programación de la computadora **Harvard Mark I** y, posteriormente, al desarrollo de la **UNIVAC I**.

Hopper dedicó su carrera a abstraer la complejidad del hardware mediante lenguajes cercanos al razonamiento humano, liderando además la creación de **FLOW-MATIC** y participando en el comité que diseñó **COBOL**.


La condición de borde que define a la arquitectura de Von Neumann —donde tanto las instrucciones del programa como los datos se almacenan en el mismo sistema de memoria y su significado depende enteramente de cómo los interprete la CPU— fue la piedra angular que permitió a **Grace Hopper** crear el primer compilador de la historia (**sistema A-0**, en 1952, para la computadora UNIVAC I).

Hasta entonces, se asumía que las computadoras solo servían para realizar cálculos numéricos y que cada instrucción debía escribirse manualmente en código de máquina. Hopper comprendió que, si las instrucciones en memoria son simples patrones de bits indistinguibles de los datos, **un programa podía manipular otro programa como si fuera un conjunto de datos de entrada**:

1. **El código fuente como entrada:** El compilador lee las instrucciones simbólicas escritas por el programador como simples datos de texto.
2. **La traducción como procesamiento:** Analiza esos símbolos y ensambla subrutinas previamente almacenadas.
3. **El programa objeto como salida:** Escribe en memoria un nuevo bloque de bytes que, una vez finalizado el proceso, el procesador deja de tratar como «datos» y pasa a interpretar y ejecutar directamente como **instrucciones de máquina**.

Gracias a esta propiedad de memoria unificada, herramientas modernas como los compiladores de C (`gcc` o `clang`) pueden generar código ejecutable o firmware directamente como datos binarios listos para ser ejecutados por la CPU.

Su visión transformó para siempre la relación entre los seres humanos y el hardware. Convencida de que la programación debía ser accesible mediante expresiones cercanas al lenguaje natural y no restringida a especialistas capaces de memorizar códigos numéricos binarios u octales, impulsó el desarrollo de los primeros traductores automáticos y sentó las bases conceptuales del lenguaje COBOL (1959). Además, popularizó el término debugging (depuración) tras documentar en la bitácora del Mark II una polilla atrapada en un relé que provocaba un fallo de hardware.
:::


Toda esta ejecución está guiada por una señal de reloj periódica. Aunque llevar a cabo una sola instrucción requiere una serie de pasos internos, las tecnologías de implementación en los procesadores modernos permiten solapar estas etapas para lograr, idealmente, la ejecución de una instrucción por cada ciclo de reloj. Sin embargo, a pesar del rápido e importante incremento en la velocidad de la CPU, el rendimiento general del sistema se ve limitado por las operaciones de entrada/salida y por la memoria, cuyos avances en velocidad han sido más lentos en comparación con la tecnología del procesador.


## Estructura de un Sistema Computacional

La {numref}`Figura %s <modelo-01>` muestra un modelo de un sistema de cómputo general. En términos generales, estos sistemas se organizan en capas lógicas: a) los programas que los usuarios ejecutan, b) el **Kernel (Sistema Operativo)** y c) el **Hardware** (CPU con jerarquía de caché `L1`, `MLC`, `LLC`, memoria principal y periféricos de Entrada/Salida).

```{figure} images/modelo-01.png
:label:modelo-01
:width: 80%
:align: center
```

Todo sistema computacional se estructura como una jerarquía de capas de abstracción desde la física hasta el software:

1. **Software** (Programas o aplicaciones de usuario)
2. **Sistema Operativo** (Drivers, sistema de archivos, gestión de procesos y operaciones de E/S)
3. **Arquitectura (ISA)** (Conjunto de instrucciones en lenguaje de máquina: *Intel i7, AMD Ryzen Zen 3, Apple M4, Xtensa LX6, ATmega328P*)
4. **Microarquitectura** (Implementación física del procesador)
5. **Circuitos digitales combinacionales y secuenciales** (ALU, registros, flip-flops)
6. **Componentes digitales** (Compuertas lógicas)
7. **Circuitos análogos**
8. **Componentes electrónicos** (Transistores, resistencias, diodos)
9. **Física**

## Generación de Código Ejecutable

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

---

## Ejecutable vs. Firmware

Una distinción fundamental en el diseño de sistemas embebidos es cómo el código de máquina se estructura para ejecutarse en el procesador:

:::{important} Diferencia Estructural
* **Programa Ejecutable (con Sistema Operativo):** Está compuesto por **dos partes** codificadas en lenguaje de máquina: una **cabecera** (dependiente del Sistema Operativo, como ELF o Mach-O, que indica cómo cargar y administrar el proceso) y el **código del programa**.
* **Firmware (Bare-Metal / Sin SO):** Está compuesto únicamente por el **código de máquina del programa** (sin cabecera de sistema operativo) y se ejecuta directamente sobre el procesador en sistemas computacionales que carecen de un SO de propósito general.
:::
