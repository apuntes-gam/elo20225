---
title: "Lenguaje de Máquina: El código que ejecuta el procesador"
short_title: "Lenguaje de Máquina"

numbering:
  heading_1: true
  heading_2: true
  heading_3: true
---

# Lenguaje de Máquina: El código que ejecuta el procesador

% La condición de borde que define a una arquitectura de Von Neumann es que tanto las instrucciones del programa como los datos se almacenan en el mismo sistema de memoria. De este modo, el significado del contenido almacenado depende enteramente de la forma en que la CPU lo interprete.

El **Código de Máquina** (o Lenguaje de Máquina) es el único lenguaje que el procesador (CPU) entiende y ejecuta directamente de forma física. Está formado exclusivamente por secuencias de ceros y unos (`0` y `1`), los cuales representan estados eléctricos dentro de los circuitos del chip (por ejemplo, `0` = voltaje bajo / apagado, `1` = voltaje alto / encendido) (ver {numref}`Figura %s <machine-code>`).

```{figure} images/machine-code.png
:label: machine-code
:width: 100%
:align: center

Cualquier programa en ejecución —por ejemplo, un videojuego— es el resultado del procesamiento de su respectivo código de máquina por parte de la CPU.
```

:::::{tip} Características principales del Lenguaje de Máquina
:icon: false

::::{grid} 1 1 2 2

:::{card}
:header: Idioma nativo del hardware ✏️
Cuando se escribe una instrucción en un lenguaje de alto nivel como C (`int x = 5 + 3;`), el procesador no sabe leer palabras ni símbolos matemáticos. Para ejecutarla, es necesario traducirla a una secuencia binaria como `10110000 00000101...` para que los circuitos internos de la CPU abran y cierren compuertas lógicas y realicen la suma.
:::

:::{card}
:header: Depende totalmente del procesador ✨
No existe un único código de máquina universal. El patrón de `0` y `1` que significa *"sumar"* en un procesador de computador (como Intel x86-64 o Apple M4) es completamente distinto al de un microcontrolador (como el ATmega328P o el ARM Cortex-M4 de Arduino). Por ello, un programa en código de máquina compilado para una arquitectura no funciona directamente en otra.
:::

::::

:::::

---

# Lenguaje Assembler: El código que puede escribir una persona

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

## Características del Lenguaje Assembler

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

## Síntesis del proceso de ensamblado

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

---

# El Salto hacia la Productividad: Lenguajes de Alto Nivel

Programar directamente en Assembler resulta complejo, propenso a errores y obliga a reescribir el software cada vez que cambia el procesador. Para superar esta barrera, quienes desarrollan software utilizan **lenguajes de alto nivel** (como C, C++ o Rust) y recurren a la **compilación**: un proceso mediante el cual un programa traductor (el **compilador**) toma un texto legible por personas —denominado **código fuente**— y lo transforma automáticamente en el código Assembler correspondiente a la arquitectura destino.

De este modo, el desarrollo de software compilado se apoya en dos niveles sucesivos de traducción:

- **Compilación (Alto Nivel $\rightarrow$ Assembler):** Para abstraer los detalles del hardware y lograr portabilidad, se escriben programas en lenguajes de alto nivel como C o C++. El compilador analiza ese código fuente y genera automáticamente el código Assembler específico para la arquitectura destino (por ejemplo, x86-64 en un computador de escritorio o ARM Cortex-M4 en una placa Arduino UNO R4).
- **Ensamblado (Assembler $\rightarrow$ Código de Máquina):** El Lenguaje Assembler sustituye los bits por mnemónicos simbólicos acoplados al procesador, y el programa **ensamblador** traduce finalmente estas instrucciones al código de máquina binario.

```{mermaid}
flowchart LR
    CF["<b>Código Fuente<br/>(C, C++, etc.)</b><br/>Legible y portable"] -->|Compilador| ASM["<b>Lenguaje<br/>Assembler</b><br/>Simbólico, acoplado fuertemente a la CPU"]
    ASM -->|Ensamblador| CM["<b>Código de Máquina</b><br/>Binario ejecutable, residente en memoria y ejecutado por la CPU"]
```

:::{note} Un mismo código de alto nivel, múltiples procesadores
Debido a esta separación por capas, una misma instrucción en un lenguaje de alto nivel como `resultado = a + b;` puede ejecutarse en plataformas completamente distintas sin modificar el código fuente. Al cambiar la arquitectura de destino (*compilación cruzada*), un compilador traducirá esa misma suma a instrucciones `add` de arquitectura **ARM** para un Arduino UNO R4, o a instrucciones `addl` de arquitectura **x86-64** para un computador de escritorio. Por esta razón, se dice que la compilación permite **portar** una misma solución de software a distintas arquitecturas de procesadores.
:::

:::{tip} Personas: La conexión con Grace Hopper y el nacimiento del primer compilador
:class: dropdown

```{figure} images/grace-hopper.png
:label: hopper
:width: 30%
:align: center
```

**Grace Murray Hopper** (Nueva York, 1906 – Arlington, 1992) fue una matemática, científica de la computación y contraalmirante de la Marina de los Estados Unidos. Tras obtener su doctorado en Matemáticas en la Universidad de Yale (1934), ingresó a la Reserva Naval en 1943, integrándose al equipo de programación de la computadora **Harvard Mark I** y, posteriormente, al desarrollo de la **UNIVAC I**.

Hopper dedicó su carrera a abstraer la complejidad de los circuitos electrónicos mediante lenguajes cercanos al razonamiento humano, transformando para siempre la forma de programar computadoras. Convencida de que la programación debía expresarse de manera similar al lenguaje natural —y no restringirse a especialistas capaces de memorizar códigos binarios u octales—, impulsó el desarrollo de los primeros traductores automáticos (como el sistema **A-0**) y sentó las bases conceptuales del lenguaje **COBOL** (1959). Además, popularizó el término *debugging* (depuración) tras documentar en la bitácora del Mark II una polilla (*bug*) atrapada en un relé que provocaba un fallo de hardware.
:::

---

(compilado-interpretado)=
# Tipos de Lenguajes: compilados e interpretados

Una vez comprendido cómo el código fuente llega hasta los circuitos del procesador mediante la compilación, surge una distinción fundamental en ciencias de la computación e ingeniería de software: **no todos los lenguajes de programación se traducen al código de máquina de la misma manera**. Esto significa que existen varios métodos para llevar el código fuente de alto nivel a Lenguaje de Máquina. Dependiendo del momento en que el código fuente se transforma en instrucciones ejecutables por el hardware, los lenguajes de alto nivel se clasifican principalmente en **compilados**, **interpretados** y **híbridos (compilación intermedia o JIT)**.

## Lenguajes Compilados (Traducción Anticipada)

En un **lenguaje compilado** (como **C**, **C++** o **Rust**), todo el código fuente se traduce completamente al **código de máquina** nativo de la arquitectura destino *antes* de que el programa sea ejecutado por el usuario final.

* **Flujo de trabajo:** Se escribe el código fuente (`.c`), se invoca al compilador (`gcc`, `clang`), y este genera un archivo binario ejecutable independiente (por ejemplo, `.exe` en Windows, un binario ELF en Linux/macOS, o un archivo `.hex`/`.bin` para grabar en la memoria Flash de un microcontrolador).
* **Independencia en tiempo de ejecución:** Una vez generado el ejecutable, el computador o microcontrolador destino **no necesita tener instalado el compilador** ni el código fuente original para correr el programa; la CPU ejecuta las instrucciones binarias directamente.
* **Ventaja principal:** Máxima velocidad de ejecución y consumo mínimo de memoria RAM, lo que los convierte en el estándar indiscutido para sistemas operativos, motores de videojuegos y **sistemas embebidos** (como placas Arduino o ESP32).

:::{figure}
:label: modelo-compilado
:align: center

```{mermaid}
flowchart TB
    subgraph Compilado["Modelo Compilado (Ej. C, C++)"]
        direction LR
        C_SRC["Código Fuente<br/>(programa.c)"] -->|"Compilador<br/>(Antes de ejecutar)"| C_BIN["Binario Nativo<br/>(Código de Máquina)"]
        C_BIN -->|"Ejecución directa"| C_CPU(["CPU"])
    end
```

Flujo de trabajo para lenguajes compilados 
:::

## Lenguajes Interpretados (Traducción en Tiempo Real)

En un **lenguaje interpretado** (como **Python**, **JavaScript** o **Bash**), no se genera previamente un archivo ejecutable en código de máquina nativo. En su lugar, existe un programa residente en el sistema llamado **intérprete**, el cual lee el código fuente línea por línea (o bloque por bloque), analiza cada instrucción y la ejecuta en ese preciso instante.

* **Flujo de trabajo:** Se escribe el archivo de texto con el código fuente (por ejemplo, `script.py`) y se entrega directamente al intérprete (`python3 script.py`), que actúa como intermediario continuo entre el código y el procesador.
* **Dependencia en tiempo de ejecución:** Para que el programa funcione en otra máquina, es indispensable que dicha máquina cuente con el intérprete correspondiente instalado.
* **Ventaja principal:** Alta velocidad de desarrollo, facilidad para realizar pruebas interactivas y portabilidad inmediata del código fuente sin necesidad de recompilar para cada sistema operativo. Como contrapartida, su ejecución es más lenta y requiere mayor capacidad de memoria y procesamiento debido a la sobrecarga del intérprete.

:::{figure}
:label: modelo-interpretado
:align: center

```{mermaid}
flowchart TB
    subgraph Interpretado["Modelo Interpretado (Ej. Python)"]
        direction LR
        I_SRC["Código Fuente<br/>(script.py)"] -->|"Lectura en vivo"| INT["Programa Intérprete<br/>(Traduce y ejecuta)"]
        INT <-->|"Instrucciones en tiempo real"| I_CPU(["CPU"])
    end
```

Flujo de trabajo para lenguajes interpretados
:::
## El Enfoque Híbrido: Bytecode y Máquinas Virtuales

Muchos lenguajes modernos (como **Java**, **C#** o la implementación estándar de **Python**) combinan ambas estrategias para equilibrar portabilidad y rendimiento:

1. **Compilación intermedia:** El código fuente se compila primero a un lenguaje intermedio compacto llamado **bytecode** (no es código de máquina de ningún procesador real, sino un código universal diseñado para una CPU imaginaria).
2. **Ejecución en Máquina Virtual:** Un entorno en tiempo de ejecución —como la **JVM** (*Java Virtual Machine*) o el **CLR** de .NET— interpreta ese *bytecode* o lo compila al vuelo hacia código de máquina nativo mediante técnicas **JIT** (*Just-In-Time Compilation*).

## Comparativa Técnica para Ingeniería

::::{grid} 1 1 2 2

:::{card}
:header: **¿Cuándo elegir un Lenguaje Compilado (C / C++)?**
* Cuando el hardware tiene **recursos limitados** (microcontroladores con pocos kilobytes de RAM y sin sistema operativo).
* Cuando se requiere **respuesta en tiempo real**, control preciso de tiempos y acceso directo a registros o periféricos.
* En software de base: kernels de sistemas operativos, controladores de dispositivos (*drivers*) y simulaciones de alto rendimiento.
:::

:::{card}
:header: **¿Cuándo elegir un Lenguaje Interpretado (Python)?**
* Para **prototipado rápido**, análisis de datos, visualización científica y automatización de tareas en computadores de escritorio o servidores.
* Cuando el tiempo de desarrollo humano es más crítico que los milisegundos de ejecución del procesador.
* Como herramienta complementaria en ingeniería para probar algoritmos antes de implementarlos en C sobre el hardware definitivo.
:::
::::

| Criterio | Lenguajes Compilados (C, C++, Rust) | Lenguajes Interpretados (Python, JS, Bash) |
| :--- | :--- | :--- |
| **Momento de traducción** | Anticipada (*Ahead-of-Time*), antes de ejecutar. | En tiempo real, mientras se ejecuta el programa. |
| **Artefacto distribuido** | Archivo binario ejecutable en código de máquina. | Archivo de texto con el código fuente original. |
| **Velocidad de ejecución** | Muy alta (ejecución nativa directa en la CPU). | Menor (existe sobrecarga por traducción continua). |
| **Detección de errores de sintaxis** | Antes de ejecutar (el compilador detiene la generación del binario). | Durante la ejecución, al alcanzar la línea defectuosa. |
| **Uso en sistemas embebidos** | Estándar de la industria (firmware y control de hardware). | Limitado a placas con suficiente memoria (ej. MicroPython en ESP32). |

:::{tip} ¿Por qué este curso utiliza C?
En ingeniería electrónica y de sistemas computacionales, **C** representa el equilibrio ideal: ofrece la claridad estructural de un lenguaje de alto nivel, pero al ser **compilado directamente a código de máquina**, permite comprender exactamente cómo cada instrucción y variable se traduce al hardware real sin capas ocultas entre el programa y el procesador.
:::

:::{tip} Término «bug» en Ciencias de la Computación
:class: dropdown

```{figure} images/bug.jpg
:label:bug
:width: 60%
:align: center

Foto del error que originó el término «bug informático» (Fuente: [Wikipedia](https://commons.wikimedia.org/wiki/File:First_Computer_Bug,_1947.jpg#/media/Archivo:First_Computer_Bug,_1947.jpg)).
```

El término bug (bicho) se usaba en ingeniería desde el siglo XIX para describir fallos mecánicos o eléctricos inexplicables; Thomas Edison ya lo mencionaba en sus cartas en 1878.

Su paso definitivo a la informática ocurrió el 9 de septiembre de 1947 en la Universidad de Harvard. Mientras el equipo de la pionera Grace Hopper investigaba un fallo en la computadora electromecánica Harvard Mark II, encontraron una polilla atrapada entre los contactos del relé #70 del panel F, lo que impedía el paso de corriente. Los operadores retiraron el insecto, lo pegaron con cinta adhesiva en la bitácora del sistema y escribieron debajo: "First actual case of bug being found" («Primer caso real de un bug encontrado»).

A partir de ese episodio, Hopper y su equipo popularizaron tanto el término bug para cualquier error de hardware o software, como el verbo debugging (depuración) para el proceso de localizar y corregir fallos en un programa.
:::

---
# Ejecutable vs. Firmware

Una distinción fundamental en el diseño de sistemas embebidos es cómo el código de máquina se estructura para ejecutarse en el procesador:

:::{important} Diferencia Estructural
- **Programa Ejecutable (con Sistema Operativo):** Está compuesto por **dos partes** codificadas en lenguaje de máquina: una **cabecera** (dependiente del Sistema Operativo, como ELF o Mach-O, que indica cómo cargar y administrar el proceso) y el **código del programa**.
- **Firmware (Bare-Metal / Sin SO):** Está compuesto únicamente por el **código de máquina del programa** (sin cabecera de sistema operativo) y se ejecuta directamente sobre el procesador en sistemas computacionales que carecen de un SO de propósito general.
:::

## Anatomía y Arranque de cada Artefacto

Cuando el compilador y el enlazador (*linker*) finalizan su trabajo, el formato del archivo binario resultante depende enteramente de **quién tomará el control del hardware** al momento de iniciar el programa:

::::{grid} 1 1 2 2

:::{card}
:header: **Programa Ejecutable (Entorno con SO)**
* **Contenedor con metadatos:** Incluye una cabecera estándar (como **PE/EXE** en Windows, **ELF** en Linux o **Mach-O** en macOS) con números mágicos de identificación, tabla de secciones, requisitos de memoria RAM y bibliotecas dinámicas necesarias.
* **Carga gestionada:** El **cargador (*loader*) del Sistema Operativo** lee primero esta cabecera, reserva espacio en memoria virtual, configura permisos y finalmente transfiere el control al punto de entrada (`main()`).
* **Retorno al sistema:** Al terminar su ejecución, el proceso devuelve un código de estado al Sistema Operativo (por ejemplo, `return 0;`) y libera los recursos asignados.
:::

:::{card}
:header: **Firmware / Bare-Metal (Sin SO)**
* **Imagen binaria pura:** Se distribuye como un volcado plano de instrucciones y constantes (archivos `.bin` o registros de direcciones en formato Intel `.hex`) sin envoltorios ni metadatos de sistema operativo.
* **Arranque directo por hardware:** Al energizar o reiniciar el microcontrolador (*reset*), el contador de programa (`PC`) apunta automáticamente a una dirección física fija de la memoria Flash (vector de reinicio) y comienza a ejecutar las instrucciones de máquina de inmediato.
* **Ejecución continua:** No existe un sistema operativo al cual regresar; por ello, todo firmware embebido opera dentro de un bucle infinito (`while (1)` o `loop()`) hasta que se corte la alimentación.
:::
::::

## Flujo de Carga y Ejecución en el Hardware

El en diagrama de la {numref}`Figura %s <comparacion-con-sin-so>` compara cómo llegan las instrucciones de máquina a la CPU según exista o no un Sistema Operativo intermediario:

:::{figure}
:label: comparacion-con-sin-so

```{mermaid}
flowchart TB
    subgraph ConSO["Entorno con Sistema Operativo (PC / Servidor)"]
        direction LR
        EXE["<b>Archivo Ejecutable</b><br/>Cabecera (ELF / PE / Mach-O)<br/>+ Código de Máquina"] -->|"Lee cabecera y asigna RAM"| OS["<b>Sistema Operativo</b><br/>(Loader / Kernel)"]
        OS -->|"Planifica proceso"| CPU1(["CPU"])
    end

    subgraph SinSO["Entorno Bare-Metal / Embebido (Microcontrolador)"]
        direction LR
        FW["<b>Firmware (.bin / .hex)</b><br/>Únicamente Código de Máquina<br/>(Grabado en Memoria Flash)"] -->|"Arranque directo tras Reset<br/>(Sin intermediarios)"| CPU2(["CPU"])
    end

    ConSO ~~~ SinSO
```

Comparación en los procesos de carga para entornos con y sin Sistema Operativo.
:::


## Ejemplos Concretos en Ingeniería

Para visualizar esta diferencia en la práctica, observa cómo un mismo programa escrito en C genera artefactos distintos según la plataforma destino:

* **Ejemplo 1 — Computador de escritorio (Ejecutable):**
  Al compilar `gcc main.c -o programa` en Linux o macOS, se obtiene un archivo ejecutable (`ELF` o `Mach-O`). Si intentas copiar ese archivo directamente a la memoria de un microcontrolador, la CPU fallará de inmediato porque los primeros bytes del archivo no son instrucciones válidas del procesador, sino la **cabecera descriptiva** destinada al Sistema Operativo.
* **Ejemplo 2 — Microcontrolador (Firmware):**
  Al compilar un proyecto para **Arduino UNO** (ATmega328P) o **Arduino UNO R4** (ARM Cortex-M4), la cadena de herramientas extrae exclusivamente la sección de código máquina mediante utilidades como `objcopy`, generando un archivo `.hex` o `.bin`. Ese bloque puro de instrucciones se graba en la memoria no volátil (Flash) del chip y gobierna directamente los registros, temporizadores y pines de entrada/salida.

## Comparativa Final

| Dimensión | Programa Ejecutable | Firmware (Bare-Metal) |
| :--- | :--- | :--- |
| **Presencia de Sistema Operativo** | Requiere un SO (Windows, Linux, macOS). | No requiere SO; corre directamente sobre el silicio. |
| **Estructura del binario** | **Cabecera del SO** + Código de máquina + Datos. | **Código de máquina puro** + Vector de interrupciones. |
| **Formatos habituales** | `.exe` (PE), binarios ELF, Mach-O. | `.bin` (raw binary), `.hex` (Intel HEX). |
| **Mecanismo de inicio** | Cargado a RAM por el *loader* del SO. | Ejecutado desde Flash por el *reset* físico de la CPU. |
| **Ciclo de vida** | Inicia, ejecuta su tarea y termina devolviendo control al SO. | Ejecución perpetua mediante un bucle principal infinito. |

# Conclusión

:::{tip} El Mapa Completo del Software al Hardware
A lo largo de este capítulo hemos recorrido toda la cadena de abstracción computacional: desde la idea algorítmica escrita en un **lenguaje de alto nivel**, pasando por su traducción simbólica en **Assembler**, hasta convertirse en **código de máquina** binario. Finalmente, dependiendo de si el destino es un computador gobernado por un **Sistema Operativo** o un **sistema embebido autónomo**, ese código de máquina se empaqueta como un **ejecutable** con cabecera o como **firmware** puro listo para dar vida al hardware.
:::
