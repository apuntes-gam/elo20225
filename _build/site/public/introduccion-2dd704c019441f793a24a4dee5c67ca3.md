---
title: "Introducción, Diseño y Fundamentos de Arquitectura de Computadores"
short_title: "Introducción y Arquitectura de Sistemas de Cómputo"
---

## 1. ¿Por qué es necesaria esta asignatura?

En la Ingeniería Electrónica convergen disciplinas como el control y automatización, procesamiento digital de señales (DSP), electrónica de potencia y gestión de energía, dispositivos y circuitos integrados, telecomunicaciones, radiofrecuencia y sistemas integrados. En todas ellas, el software actúa como el puente indispensable que gobierna y abstrae el hardware físico.

De acuerdo con el currículo **IEEE/ACM CS2023**, esta asignatura desarrolla tres pilares fundamentales:

::::{grid} 1 1 3 3

:::{card} 1. Interfaz Hardware/Software
**Dominio integral del sistema:** Comprender la interacción holística desde el hardware físico (CPU, memoria, registros, periféricos) hasta el firmware, el sistema operativo y el software de aplicación.
:::

:::{card} 2. Fundamentos y Algoritmia
**Control a nivel de máquina:** Traducir modelos matemáticos o procesos físicos en instrucciones secuenciales (secuencias, bucles, condicionales) bajo restricciones estrictas de memoria (Stack, Heap, Data segments, Flash).
:::

:::{card} 3. Gestión de la Complejidad
**Abstracción y multiparadigma:** Modelar componentes físicos reales (sensores, actuadores, motores) como objetos interactivos con interfaces encapsuladas, reutilizables y mantenibles.
:::
::::

---

## 2. Arquitectura y Progresión Curricular del Curso

El curso articula competencias transversales de Ingeniería de Software —métodos de desarrollo, pruebas unitarias, pruebas de integración y control de versiones con **Git**— junto con una progresión gradual en tres unidades:

```{mermaid}
flowchart LR
    U1["<b>U1: Bajo Nivel (C)</b><br/>Firmware y gestión directa de registros GPIO"] --> U2["<b>U2: Abstracción (C++)</b><br/>Modelado POO de sensores y actuadores"]
    U2 --> U3["<b>U3: Alto Nivel (Java/Python/C++)</b><br/>Dashboards y programación dirigida por eventos"]
```

### Arquitectura Tecnológica IoT Simplificada

Para concretar estos conceptos en la práctica, trabajaremos sobre el ciclo completo de un sistema embebido conectado:

1. **Entrada (Hardware):** Sensores y dispositivos que recopilan datos físicos sin procesar (ej. sensor ultrasónico de distancia).
2. **Procesamiento (Firmware C/C++):** Microcontrolador (ej. Arduino UNO / ATmega328P) programado mediante compilación cruzada desde **VS Code + PlatformIO**.
3. **Salida (Hardware):** Actuadores gobernados por señales eléctricas o PWM (ej. puente H y motor DC).
4. **Interfaz de Usuario (Software Host):** Panel de control (*Dashboard*) en el computador anfitrión que se comunica vía UART/Serial o WiFi para recibir telemetría y enviar órdenes.

---

## 3. Metodología para Desarrollar Soluciones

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


## 4. Modelo Teórico de Cómputo de Turing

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

Turing propuso la Máquina Universal de Turing, instaurando dos principios que son el fundamento de todo computador y microcontrolador moderno:

:::{important} Principios de la Máquina Universal

Una sola máquina física para cualquier tarea: No es necesario modificar los cables ni el silicio para que un procesador ejecute una tarea nueva; basta con cambiar las instrucciones (la tabla de reglas).

Separación entre Hardware y Software: Todo sistema de cómputo se divide en dos capas fundamentales:

Hardware (la máquina lógica): Los circuitos capaces de leer, escribir, direccionar y cambiar de estado.

Software (el algoritmo): La secuencia de reglas almacenadas en memoria que le indican al hardware qué hacer.
:::





:::{tip}Las 4 Piezas de una Máquina de Turing
:class: dropdown

Para entenderla desde la Ingeniería Electrónica, imagina que tienes un circuito físico compuesto por una memoria lineal, un cabezal lector/escritor y una máquina de estados finitos.


::::{grid} 1 1 2 

::::{card} 1. La Cinta (La Memoria)
Es una tira infinita dividida en casillas (como las celdas de la memoria RAM o de una memoria EEPROM). En cada casilla cabe un solo símbolo (por ejemplo: 0, 1 o espacio en blanco ␣).
::::

::::{card} 2. El Cabezal (Bus de Datos y Direcciones)
Es un dispositivo que apunta a una casilla a la vez. Solo puede realizar tres acciones elementales:

Leer el símbolo actual.

Escribir (sobrescribir) un nuevo símbolo.

Moverse un paso a la izquierda (L) o a la derecha (R).
::::

::::{card} 3. El Registro de Estado (Estado Interno)
Es una pequeña memoria interna (equivalente a un conjunto de flip-flops) que recuerda en qué etapa del proceso se encuentra la máquina (por ejemplo: INVIRTIENDO o FIN).
::::

::::{card} 4. La Tabla de Reglas (El Programa / Firmware)
Es una lista fija de instrucciones del tipo: "Si estoy en tal estado y leo tal símbolo, entonces escribo X, me muevo hacia Y y paso al estado Z".
::::
:::


:::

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

Toda esta ejecución está guiada por una señal de reloj periódica. Aunque llevar a cabo una sola instrucción requiere una serie de pasos internos, las tecnologías de implementación en los procesadores modernos permiten solapar estas etapas para lograr, idealmente, la ejecución de una instrucción por cada ciclo de reloj. Sin embargo, a pesar del rápido e importante incremento en la velocidad de la CPU, el rendimiento general del sistema se ve limitado por las operaciones de entrada/salida y por la memoria, cuyos avances en velocidad han sido más lentos en comparación con la tecnología del procesador.


## 5. Estructura de un Sistema Computacional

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

## 6. Generación de Código Ejecutable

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

## 6. Ejecutable vs. Firmware

Una distinción fundamental en el diseño de sistemas embebidos es cómo el código de máquina se estructura para ejecutarse en el procesador:

:::{important} Diferencia Estructural
* **Programa Ejecutable (con Sistema Operativo):** Está compuesto por **dos partes** codificadas en lenguaje de máquina: una **cabecera** (dependiente del Sistema Operativo, como ELF o Mach-O, que indica cómo cargar y administrar el proceso) y el **código del programa**.
* **Firmware (Bare-Metal / Sin SO):** Está compuesto únicamente por el **código de máquina del programa** (sin cabecera de sistema operativo) y se ejecuta directamente sobre el procesador en sistemas computacionales que carecen de un SO de propósito general.
:::
