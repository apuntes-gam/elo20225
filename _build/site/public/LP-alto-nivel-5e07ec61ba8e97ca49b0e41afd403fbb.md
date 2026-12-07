---
title: "El Salto hacia la Productividad: Lenguajes de Alto Nivel"
short_title: "Lenguajes de Alto Nivel"

numbering:
  heading_1: true
  heading_2: true
  heading_3: true
---

# Descripción General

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

# Lenguajes Compilados (Traducción Anticipada)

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

# Lenguajes Interpretados (Traducción en Tiempo Real)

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
# El Enfoque Híbrido: Bytecode y Máquinas Virtuales

Muchos lenguajes modernos (como **Java**, **C#** o la implementación estándar de **Python**) combinan ambas estrategias para equilibrar portabilidad y rendimiento:

1. **Compilación intermedia:** El código fuente se compila primero a un lenguaje intermedio compacto llamado **bytecode** (no es código de máquina de ningún procesador real, sino un código universal diseñado para una CPU imaginaria).
2. **Ejecución en Máquina Virtual:** Un entorno en tiempo de ejecución —como la **JVM** (*Java Virtual Machine*) o el **CLR** de .NET— interpreta ese *bytecode* o lo compila al vuelo hacia código de máquina nativo mediante técnicas **JIT** (*Just-In-Time Compilation*).

# Comparativa Técnica para Ingeniería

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

