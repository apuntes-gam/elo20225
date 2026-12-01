---
title: "Lenguaje C — Memoria, Punteros, Ámbitos y Funciones"
short_title: "Lenguaje C"
---

## 1. El Lenguaje de Programación C: Origen, Características y Evolución

### 1.1. Descripción General

El **lenguaje C** es un lenguaje de programación de propósito general, compilado, imperativo y procedural. Fue diseñado para ofrecer un equilibrio único entre la expresividad de un lenguaje de alto nivel (estructuras de control, funciones y tipos de datos estructurados) y el control directo sobre el hardware de bajo nivel (acceso explícito a direcciones de memoria, aritmética de punteros y manipulación a nivel de bits).

Gracias a su eficiencia, previsibilidad y cercanía con la arquitectura de computadores, C es el estándar de facto para el desarrollo de sistemas operativos, controladores (*drivers*), motores de bases de datos, compiladores y **firmware para sistemas embebidos y microcontroladores**.

---

### 1.2. Origen: ¿Dónde y por qué nació?

El lenguaje C nació entre **1969 y 1973** en los **Laboratorios Bell (AT&T)** en Estados Unidos, creado por **Dennis Ritchie** con contribuciones fundamentales de **Ken Thompson**. Su surgimiento estuvo directamente impulsado por el desarrollo del sistema operativo **UNIX**:

1. **Antecedentes ($\text{BCPL} \rightarrow \text{B} \rightarrow \text{C}$):** Ken Thompson había diseñado el lenguaje **B** (inspirado en BCPL) para programar las primeras versiones de UNIX en una minicomputadora PDP-7. Sin embargo, B carecía de un sistema de tipos (trataba todos los datos como una única palabra de máquina) y no lograba aprovechar las capacidades de la nueva arquitectura **PDP-11**, tales como el direccionamiento por bytes y el soporte de punto flotante.
2. **Reescritura del núcleo de UNIX:** Dennis Ritchie evolucionó el lenguaje B incorporando un sistema de tipos (`char`, `int`, `float`, estructuras y punteros), dando origen a **C**. En 1973, el núcleo (*kernel*) de UNIX fue reescrito casi en su totalidad en C, demostrando por primera vez que un sistema operativo completo podía desarrollarse en un lenguaje de alto nivel sin sacrificar rendimiento.

---

### 1.3. ¿Qué problema solucionó?

Antes de la aparición de C, el software de sistema (sistemas operativos, firmware y controladores de hardware) se escribía casi exclusivamente en **lenguaje ensamblador** (*assembly*):

::::{grid} 1 1 2 2
:gutter: 2

:::{card} El Dilema Histórico
* **Lenguaje Ensamblador:** Ofrecía máximo rendimiento y acceso total a registros y memoria, pero era **no portable** (atado a un único procesador). Migrar un sistema operativo a otra máquina implicaba reescribirlo desde cero.
* **Lenguajes de Alto Nivel (FORTRAN, COBOL):** Eran portables, pero demasiado abstractos y carecían de mecanismos para manipular direcciones de memoria o registros físicos.
:::

:::{card} La Solución de C
C resolvió la tensión entre **eficiencia** y **portabilidad**. Permitió escribir código de bajo nivel con una traducción casi directa a instrucciones de máquina, pero independiente de la arquitectura. Para trasladar UNIX o cualquier aplicación a un nuevo procesador, bastaba con adaptar el compilador de C a dicha arquitectura y recompilar el código fuente.
:::
::::

---

### 1.4. Características Principales

* **Acceso directo a memoria mediante punteros:** Permite leer y escribir direcciones físicas o virtuales de memoria, gestionar estructuras dinámicas y comunicarse directamente con registros mapeados en memoria (*MMIO*) de periféricos y microcontroladores.
* **Minimalismo y ejecución *Bare-Metal*:** El núcleo del lenguaje es sumamente compacto. Funcionalidades como entrada/salida (`stdio.h`), gestión de memoria dinámica (`stdlib.h`) o manejo de cadenas (`string.h`) residen en bibliotecas estándar opcionales, permitiendo ejecutar código en microcontroladores **sin sistema operativo**.
* **Tipado estático con flexibilidad:** Exige declarar el tipo de cada variable (`int`, `char`, `float`, `struct`, `enum`), pero otorga libertad mediante conversiones explícitas (*casting*) y operadores bit a bit (`&`, `|`, `^`, `~`, `<<`, `>>`).
* **Gestión transparente de memoria:** El programador controla explícitamente el ciclo de vida y ubicación de los datos (memoria estática, pila o *stack*, y memoria dinámica o *heap*), sin recolección de basura (*garbage collector*) que introduzca pausas o latencias impredecibles en tiempo real.
* **Preprocesador integrado:** Mediante directivas como `#include`, `#define` e `#ifdef`, habilita la compilación condicional para múltiples plataformas de hardware desde una misma base de código.

---

### 1.5. Evolución Histórica y Estándares

A lo largo de más de cinco décadas, C ha evolucionado mediante estándares internacionales ISO/IEC que han mejorado su portabilidad, seguridad y expresividad sin romper la compatibilidad con el código legado:

| Estándar | Año | Hitos y Aportes Principales |
| :--- | :--- | :--- |
| **K&R C** | 1978 | Publicación del libro *The C Programming Language* por Brian Kernighan y Dennis Ritchie; actuó como especificación informal durante una década. |
| **ANSI C (C89 / C90)** | 1989–1990 | Primera estandarización oficial (`ANSI X3.159-1989` e `ISO/IEC 9899:1990`). Introdujo prototipos de funciones, el calificador `const` y consolidó la biblioteca estándar. |
| **C99** | 1999 | Incorporó tipos enteros de ancho exacto (`<stdint.h>` como `uint8_t`, `int32_t`), comentarios de una línea `//`, declaración de variables en cualquier punto del bloque (ej. `for (int i = 0; ...)`), funciones `inline` y arreglos de longitud variable (VLA). |
| **C11** | 2011 | Añadió soporte nativo para concurrencia y modelo de memoria multihilo (`<threads.h>`, `<stdatomic.h>`), aserciones estáticas (`_Static_assert`) y selección genérica (`_Generic`). |
| **C17 (C18)** | 2018 | Revisión técnica enfocada en corregir defectos y clarificar ambigüedades de C11 sin introducir nueva sintaxis. |
| **C23** | 2024 | Modernizó el lenguaje incorporando `constexpr`, `nullptr`, el tipo booleano nativo `bool` (sin requerir `<stdbool.h>`), literales binarios (`0b1010`), la directiva `#embed` para incrustar recursos binarios y mejoras en seguridad de tipos. |

:::{note} Legado e Influencia en Lenguajes Modernos
Además de mantenerse vigente en sistemas operativos (Linux, Windows, macOS) y sistemas embebidos, C estableció la sintaxis base (llaves `{}`, punto y coma `;`, operadores y estructuras de control) de gran parte de los lenguajes contemporáneos, incluyendo **C++**, **Java**, **C#**, **Objective-C**, **JavaScript**, **Go** y **Rust**.
:::





### Compilación Nativa vs. Compilación Cruzada

Dependiendo de la arquitectura donde se compila y dónde se ejecuta el binario, distinguimos dos escenarios:

::::{grid} 1 1 2 2

:::{card} Caso 1: Compilación Nativa
**Arquitectura destino = Arquitectura de desarrollo.** El compilador y ensamblador generan un **Ejecutable** con cabecera del Sistema Operativo anfitrión más el código de máquina del programa.
:::

:::{card} Caso 2: Compilación Cruzada
**Arquitectura destino ≠ Arquitectura de desarrollo.** En esta asignatura compilamos desde el computador anfitrión (VS Code + PlatformIO) para generar **Firmware** puro (sin cabecera de SO) destinado al microcontrolador **RA4M1 (Arm Cortex-M4)** de la placa **Arduino UNO R4 WiFi**.
:::
::::

---

## 2. Variables, Convenciones y Tipos de Datos

Una **variable** es un espacio reservado en la memoria del sistema de cómputo asociado a un identificador simbólico.

### Convenciones de Nomenclatura

| Elemento | Convención | Ejemplo |
| :--- | :--- | :--- |
| **Variables y funciones** | `lowerCamelCase` | `temperaturaAmbiente`, `writeRegister` |
| **Clases y estructuras** | `UpperCamelCase` | `FiguraBase`, `SensorDistancia` |
| **Constantes y macros** | `SCREAMING_SNAKE_CASE` | `SAMPLING_FREQ`, `MAX_BUFFER` |

### Tipos de Datos Primitivos en ANSI C y `<stdint.h>`

En lenguajes estáticamente tipados como C, toda variable debe declararse indicando su tipo de dato para que el compilador asigne exactamente los bytes necesarios:

| Categoría | Tipo ANSI C | Tipo Exacto (`<stdint.h>`) | Tamaño en Memoria |
| :--- | :--- | :--- | :--- |
| **Enteros con signo** | `char` | `int8_t` | 1 Byte (8 bits) |
| **Enteros con signo** | `short int` | `int16_t` | 2 Bytes (16 bits) |
| **Enteros con signo** | `int` | `int32_t` | 4 Bytes (32 bits) |
| **Enteros con signo** | `long int` | `int64_t` | 8 Bytes (64 bits) |
| **Enteros sin signo** | `unsigned char` | `uint8_t` | 1 Byte (8 bits) |
| **Enteros sin signo** | `unsigned short int` | `uint16_t` | 2 Bytes (16 bits) |
| **Enteros sin signo** | `unsigned int` | `uint32_t` | 4 Bytes (32 bits) |
| **Enteros sin signo** | `unsigned long int` | `uint64_t` | 8 Bytes (64 bits) |
| **Punto flotante (IEEE 754)** | `float` | — | 4 Bytes (precisión simple) |
| **Punto flotante (IEEE 754)** | `double` | — | 8 Bytes (doble precisión) |

:::{note} El tipo `char` y la codificación ASCII
En C, `char` es un tipo entero de 1 byte. Al asignar un carácter entre comillas simples (`char trainType = 'A';`), la memoria almacena su código numérico ASCII (`65`):
* `printf("%c\n", trainType);` imprime `A`.
* `printf("%i\n", trainType);` imprime `65`.
:::

---

## 3. Organización de la Memoria y Mapas de Memoria

De acuerdo con el modelo de Von Neumann, toda memoria principal es un arreglo lineal de bytes donde cada celda (**registro de memoria**) almacena **1 byte (8 bits)** y posee una dirección única (usualmente expresada en hexadecimal, `0x...`).

### Unidades Binarias de Almacenamiento (IEC)

$$
1\text{ [byte]} \triangleq 8\text{ [bits]}, \quad
1\text{ [KiB]} \triangleq 1024\text{ [bytes]}, \quad
1\text{ [MiB]} \triangleq 1024^2\text{ [bytes]}, \quad
1\text{ [GiB]} \triangleq 1024^3\text{ [bytes]}
$$

Para consultar en tiempo de compilación cuántos bytes ocupa cualquier variable o tipo de dato en la arquitectura destino, se emplea el operador `sizeof()`:

```c
int32_t total = 0x8E3A5B;      // Ocupa 4 bytes consecutivos (00 8E 3A 5B)
int16_t temperatura = 780;     // Ocupa 2 bytes consecutivos (03 0C)
int64_t premio = 483729105672314589; // Ocupa 8 bytes consecutivos
```

---

## 4. Arreglos y Cadenas de Caracteres (`strings`)

Un **arreglo** (*array*) es una estructura que almacena $N$ elementos homogéneos (todos del mismo tipo de dato) en posiciones **contiguas** de memoria, indexados desde `0` hasta `N - 1`.

```c
int16_t A[150];                      // Reserva 150 * 2 = 300 bytes contiguos
double voltajes[3] = {3.4, 4.8, 1.2}; // Reserva 3 * 8 = 24 bytes contiguos
int C[] = {3, 10, 78, 70};           // Tamaño inferido automáticamente (4 enteros)
```

:::{warning} Strings en C
En C **no existe** un tipo de dato nativo `string`. Una cadena de texto es un arreglo de `char` terminado obligatoriamente por el carácter nulo `'\0'`:

```c
char msg[] = "Hola Mundo";
// strlen(msg) -> 10 (cantidad de caracteres visibles)
// sizeof(msg) -> 11 Bytes (incluye el terminador '\0' al final)
```
:::

---

## 5. Direcciones de Memoria y Punteros

Todo objeto almacenado en memoria posee una dirección base. En C disponemos de dos operadores fundamentales para trabajar con direcciones:

* **Operador de dirección (`&`):** Obtiene la dirección de memoria donde comienza una variable (se imprime con el especificador `%p` en `printf`).
* **Operador de indirección / desreferencia (`*`):** Declara una variable **puntero** (que almacena una dirección de memoria) o accede/modifica el contenido almacenado en dicha dirección.

```c
double a0 = 10.0;
double* ptr_a0 = &a0; // ptr_a0 guarda la dirección de memoria de a0

printf("Dirección de a0: %p\n", ptr_a0);
printf("Valor apuntado:  %f\n", *ptr_a0); // Lee 10.0

*ptr_a0 = 45.6; // Modifica indirectamente el contenido de a0 a 45.6
```

### Relación entre Arreglos y Punteros

El nombre de un arreglo equivale a la dirección de memoria de su primer elemento (`voltajes == &voltajes[0]`):

```c
double voltajes[3] = {3.4, 4.8, 1.2};
double* ptr_test = &voltajes[1]; // Apunta al segundo elemento (4.8)
*ptr_test = 666.0;               // Equivalente a voltajes[1] = 666.0
```

---

## 6. Bloques de Código y Ámbito (*Scope*) de Variables

En C, los bloques se delimitan con llaves `{ ... }` y determinan el **ámbito de visibilidad y tiempo de vida** de las variables:

1. **Variables Locales:** Declaradas dentro de una función o estructura de control (como `for (int i = 0; ...)`). Solo existen dentro de ese bloque y sus sub-bloques.
2. **Variables Globales:** Declaradas fuera de todas las funciones. Son accesibles desde cualquier punto del archivo.
3. **Sombreado (*Shadowing*):** Si un bloque declara una variable local con el mismo nombre que una global, **la variable local tiene prioridad** dentro de ese bloque y oculta temporalmente a la global.

```c
int i, j; // Variables globales

void prueba() {
    int i;    // Variable local a prueba(): oculta a la 'i' global
    i = 20;   // Modifica la 'i' local
    j = 12;   // Modifica la 'j' global (no existe 'j' local aquí)
}

int main() {
    int j;    // Variable local a main(): oculta a la 'j' global
    i = 23;   // Modifica la 'i' global
    j = 100;  // Modifica la 'j' local de main()
    prueba();
    // Aquí i global vale 23 y j local de main() sigue valiendo 100
    return 0;
}
```

---

## 7. Conversión de Tipos (*Type Casting*)

::::{tab-set}
:::{tab-item} Conversión Implícita (Coerción)
El compilador promueve automáticamente un tipo de menor rango/precisión a uno mayor siguiendo la jerarquía `char -> int -> float -> double` para evitar pérdida de información:

```c
int32_t a = 5;
float b = 2.5f;
float resultado = a + b; // 'a' se promueve implícitamente a 5.0f -> 7.5f

// Precaución: asignar de mayor a menor trunca datos sin aviso
float pi = 3.14159f;
int pi_entero = pi;      // Pierde decimales -> 3
```
:::

:::{tab-item} Conversión Explícita (Casting)
El programador fuerza la conversión anteponiendo `(tipo)` cuando necesita evitar divisiones enteras o truncamientos no deseados:

```c
int num = 5, den = 2;

float div1 = num / den;          // División entera -> 2.000000
float div2 = (float)num / den;   // Casting explícito -> 2.500000
```
:::
::::

---

## 8. Funciones y Paso de Argumentos

Una función encapsula una subrutina imperativa que recibe parámetros (variables locales al *callee*) y opcionalmente retorna un resultado al *caller*. Si no retorna valor, su tipo de retorno es `void` (procedimiento).

### Paso por Valor vs. Paso por Referencia

```{mermaid}
flowchart LR
    subgraph Valor["Paso por Valor"]
        V1["Argumento en Caller<br/>(int a = 5)"] -->|Copia el dato| V2["Parámetro en Callee<br/>(int x = 5)"]
    end
    subgraph Ref["Paso por Referencia"]
        R1["Dirección en Caller<br/>(&a)"] -->|Copia la dirección| R2["Puntero en Callee<br/>(int* p)"]
        R2 -.->|Modifica original| R1
    end
```

* **Paso por valor:** Se copia el contenido del argumento. Duplica memoria y los cambios dentro de la función **no afectan** a la variable original del *caller*.
* **Paso por referencia:** Se pasa la dirección de memoria (`&var`) a un parámetro puntero (`tipo* ptr`), permitiendo modificar directamente la variable del *caller*.

:::{tip} Patrón Recomendado para Entradas y Salidas por Referencia
Para proteger los parámetros de entrada contra modificaciones accidentales y devolver resultados mediante punteros de salida, utiliza el calificador `const` en las entradas:

```c
void calcularEstadisticas(const double* entrada, int n, double* salidaPromedio) {
    double suma = 0.0;
    for (int i = 0; i < n; i++) {
        suma += entrada[i];
    }
    *salidaPromedio = suma / n;
}
```
:::

---

## 9. Enumeraciones (`enum`)

Las enumeraciones reemplazan números mágicos por identificadores simbólicos enteros, mejorando la legibilidad y mantenibilidad del firmware. Por defecto, el primer elemento toma el valor `0` y cada siguiente incrementa en `1`.

```c
typedef enum {
    ADELANTE,   // 0
    ATRAS,      // 1
    DERECHA,    // 2
    IZQUIERDA   // 3
} estado_t;

estado_t estadoActual = ADELANTE;

if (estadoActual == ADELANTE) {
    // Lógica de avance del robot/motor
}
```

:::{note} Convención de tipos definidos en C
Por convención estándar en C, los tipos de datos definidos por el usuario mediante `typedef` o estructuras suelen llevar el sufijo `_t` (por ejemplo, `estado_t`, `uint8_t`, `size_t`).
:::
