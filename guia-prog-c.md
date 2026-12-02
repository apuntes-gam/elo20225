---
title: "Guía de Estudio: Curso Completo de Programación en C"
short_title: "Curso en Línea de C"
---

## Descripción General del Recurso

Este documento sistematiza los contenidos técnicos y prácticos de la lista de reproducción **«PROGRAMACIÓN CON C [curso completo]»** impartida por **yacklyon**, estructurada en un bloque introductorio y **14 capítulos temáticos** (~5 horas de formación práctica) que cubren desde los fundamentos de compilación hasta el manejo de arreglos unidimensionales y bidimensionales en C.

:::{note} Enlace a la Lista de Reproducción Oficial
* **Plataforma:** YouTube — Canal *yacklyon*
* **URL:** <https://www.youtube.com/playlist?list=PLg9145ptuAig7vzvLMYBssAzSjhnGaRmQ>
* **Enfoque:** Programación procedural e imperativa en C estándar desde cero con ejemplos prácticos.
:::

---

## Mapa de Contenidos por Capítulo

| Cap. | Título del Episodio | Duración | Temas Clave Cubiertos |
| :---: | :--- | :---: | :--- |
| **00** | **Presentación del Curso** | `01:16` | Objetivos del curso, alcance del lenguaje C y metodología de aprendizaje. |
| **01** | **Introducción a C** | `02:34` | Historia del lenguaje C, características principales y campos de aplicación. |
| **02** | **Fundamentos de Programación** | `04:17` | Lógica de programación, algoritmos, compilación y estructura general de un programa. |
| **03** | **Variables y Constantes** | `08:40` | Declaración de variables, tipos de datos primitivos, identificadores y uso de `const` / `#define`. |
| **04** | **Programas e IDEs para usar C** | `22:26` | Instalación y configuración de compiladores (`GCC` / `MinGW`) y entornos de desarrollo. |
| **05** | **Primeros Pasos en C** | `37:24` | Estructura de `main()`, directivas `#include <stdio.h>`, entrada/salida con `printf()` y `scanf()`. |
| **06** | **Operadores en C** | `31:51` | Operadores aritméticos, relacionales, lógicos, de asignación e incremento/decremento. |
| **07** | **Estructuras Condicionales** | `28:33` | Control de flujo selectivo mediante `if`, `if-else`, `else if` y condicionales anidados. |
| **08** | **Bucles y Ciclos Repetitivos** | `46:46` | Estructuras iterativas `while`, `do-while` y `for`; control de iteración con `break` y `continue`. |
| **09** | **Selección Múltiple (`switch`)** | `16:21` | Evaluación de múltiples casos discretos con `switch`, `case`, `break` y `default`. |
| **10** | **Funciones** | `37:59` | Modularización, prototipos, declaración y definición de funciones, parámetros y `return`. |
| **11** | **Recursividad (*Recursion*)** | `09:44` | Funciones que se invocan a sí mismas, caso base, caso recursivo y pila de llamadas. |
| **12** | **Clases de Almacenamiento** | `15:13` | Ámbito (*scope*) y tiempo de vida de variables: `auto`, `static`, `extern` y `register`. |
| **13** | **Arreglos (*Arrays*)** | `18:36` | Vectores unidimensionales: declaración, inicialización, indexación desde `0` y recorrido. |
| **14** | **Matrices (Arreglos 2D)** | `34:15` | Arreglos bidimensionales (filas y columnas), recorrido mediante bucles `for` anidados. |

---

## Desarrollo Detallado por Capítulos

### Módulo I: Fundamentos y Entorno de Desarrollo (Capítulos 00 – 05)

#### Capítulo 00 y 01: Presentación e Introducción al Lenguaje C
* **Propósito:** Contextualizar el papel de C como lenguaje compilado de propósito general, base de los sistemas operativos modernos y de la programación de sistemas embebidos.
* **Conceptos clave:** Portabilidad, eficiencia cercana al hardware y sintaxis estructurada.

#### Capítulo 02: Fundamentos de Programación en C
* **Ciclo de vida de un programa:** Escritura del código fuente (`.c`), proceso de compilación y enlazado (*linking*) para generar un archivo ejecutable binario.
* **Estructura mínima:** Directivas del preprocesador, función principal `int main()` y código de salida `return 0;`.

#### Capítulo 03: Variables y Constantes
* **Variables:** Reserva de espacios de memoria asociados a un tipo de dato (`int`, `float`, `double`, `char`) y a un identificador válido.
* **Constantes:** Definición de valores inmutables durante la ejecución mediante el calificador `const` o macros del preprocesador (`#define`).

#### Capítulo 04: Programas para Utilizar C
* **Herramientas de desarrollo:** Configuración del compilador **GCC** y entornos de desarrollo integrados (IDE / editores como Code::Blocks, Dev-C++ o VS Code) para compilar y ejecutar programas localmente.

#### Capítulo 05: Primeros Pasos en C
* **Entrada y salida estándar (`<stdio.h>`):**
  * Salida formateada en consola con `printf()` utilizando especificadores de formato (`%d` / `%i`, `%f`, `%c`, `%s`).
  * Lectura de datos desde teclado con `scanf()` pasando la dirección de memoria de la variable mediante el operador `&`.

```c
#include <stdio.h>

int main() {
    int edad;
    printf("Ingrese su edad: ");
    scanf("%d", &edad);
    printf("Edad registrada: %d años\n", edad);
    return 0;
}
```

---

### Módulo II: Operadores y Control de Flujo (Capítulos 06 – 09)

#### Capítulo 06: Operadores en C
* **Aritméticos:** Suma (`+`), resta (`-`), multiplicación (`*`), división entera/flotante (`/`) y módulo o residuo (`%`).
* **Asignación y unarios:** Asignación compuesta (`+=`, `-=`, `*=`, `/=`) e incremento/decremento prefijo y postfijo (`++i`, `i++`, `--i`, `i--`).
* **Relacionales y lógicos:** Comparaciones (`==`, `!=`, `<`, `>`, `<=`, `>=`) y conectores booleanos (`&&` AND, `||` OR, `!` NOT).

#### Capítulo 07: Condicionales
* **Toma de decisiones:** Ejecución bifurcada según el resultado lógico de una expresión booleana (`if`, `else`, `else if`) y anidamiento de condiciones.

#### Capítulo 08: Bucles (*Loops*)
* **Iteración controlada por condición:**
  * `while`: Evalúa la condición antes de ejecutar el bloque (0 o más iteraciones).
  * `do-while`: Ejecuta el bloque al menos una vez antes de evaluar la condición (1 o más iteraciones).
* **Iteración controlada por contador:**
  * `for (inicialización; condición; actualización)`: Estructura compacta para recorridos deterministas.

#### Capítulo 09: Estructura `switch`
* **Selección múltiple:** Alternativa limpia a cadenas extensas de `if-else if` cuando se evalúa una variable entera o carácter (`int` o `char`) contra valores constantes (`case`), destacando la importancia de `break` para evitar el *fall-through* y `default` para casos no contemplados.

---

### Módulo III: Modularización y Memoria (Capítulos 10 – 12)

#### Capítulo 10: Funciones
* **Descomposición en subrutinas:** Separación de un programa en bloques reutilizables.
* **Anatomía de una función:** Prototipo (declaración previa a `main`), tipo de retorno (`void` o tipo de dato), lista de parámetros formales, cuerpo imperativo y sentencia `return`.

#### Capítulo 11: Recursividad (*Recursion*)
* **Definición:** Técnica en la que una función se llama a sí misma para resolver subproblemas más pequeños de la misma naturaleza (ej. cálculo de factorial o serie de Fibonacci).
* **Requisitos obligatorios:** Un **caso base** que detenga las llamadas y un **caso recursivo** que aproxime el problema hacia dicho caso base para evitar desbordamiento de pila (*stack overflow*).

#### Capítulo 12: Clases de Almacenamiento (*Storage Classes*)
* **Visibilidad y ciclo de vida:** Comportamiento de las variables en memoria según su especificador:
  * `auto`: Variables locales por defecto dentro de un bloque.
  * `static`: Conserva el valor de una variable local entre múltiples llamadas a una función, o restringe la visibilidad de una variable/función al archivo actual.
  * `extern`: Permite compartir variables globales definidas en otro archivo fuente.
  * `register`: Sugiere al compilador almacenar la variable en un registro de la CPU para acceso rápido.

---

### Módulo IV: Estructuras de Datos Contiguas (Capítulos 13 – 14)

#### Capítulo 13: Arreglos (*Arrays*)
* **Vectores unidimensionales:** Colección finita y homogénea de elementos almacenados de forma contigua en memoria.
* **Operaciones básicas:** Declaración (`tipo nombre[N];`), acceso por índice (`0` hasta `N - 1`), lectura, escritura y recorrido mediante ciclos `for`.

#### Capítulo 14: Matrices (Arreglos Bidimensionales)
* **Tablas de datos:** Arreglos organizados en filas y columnas (`tipo matriz[FILAS][COLUMNAS];`).
* **Manipulación:** Uso de dos ciclos `for` anidados (índice externo `i` para filas e índice interno `j` para columnas) para llenar, procesar e imprimir matrices en consola.

```c
#include <stdio.h>

int main() {
    int matriz[2][3] = {
        {10, 20, 30},
        {40, 50, 60}
    };

    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", matriz[i][j]);
        }
        printf("\n");
    }
    return 0;
}
```