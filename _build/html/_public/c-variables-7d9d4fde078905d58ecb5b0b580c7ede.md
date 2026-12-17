---
title: "Variable y Constantes"
label: "C-variables"
short_title: "Variables y Constantes"
---

# Convenciones de Nomenclatura

| Elemento | Convención | Ejemplo |
| :--- | :--- | :--- |
| **Variables y funciones** | `lowerCamelCase` | `temperaturaAmbiente`, `writeRegister` |
| **Clases y estructuras** | `UpperCamelCase` | `FiguraBase`, `SensorDistancia` |
| **Constantes y macros** | `SCREAMING_SNAKE_CASE` | `SAMPLING_FREQ`, `MAX_BUFFER` |


# Macros

En C, una **macro** es una regla de sustitución textual definida mediante la directiva del preprocesador `#define`. A diferencia de las instrucciones propias del lenguaje (como declarar una variable o evaluar un `if`), las macros **no son procesadas por el compilador**, sino por el **preprocesador de C** en una etapa previa a la compilación.

Cuando el preprocesador encuentra `#define NOMBRE valor`, recorre el archivo fuente y realiza una operación equivalente a *"buscar y reemplazar"*: sustituye cada aparición literal de `NOMBRE` por `valor` antes de que se genere el código objeto.

```c
#define MAX_MUESTRAS 100
#define FACTOR_CONVERSION 3.3f
```

## ¿Para qué sirven las macros?

Las macros permiten evitar los llamados **"números mágicos"** (valores literales dispersos sin contexto en el código), centralizando parámetros de configuración en un único lugar. Sus usos más habituales son:

1. **Definir constantes simbólicas de configuración:** Tamaños de arreglos estáticos, frecuencias de muestreo, pines de hardware o límites físicos.
2. **Compilación condicional:** Activar o desactivar bloques de código mediante `#ifdef`, `#ifndef` y `#endif` (fundamental para proteger archivos de cabecera en programación modular o adaptar código a distintas plataformas).
3. **Macros con parámetros (tipo función):** Expresiones breves evaluadas en línea sin el costo de una llamada a función (aunque requieren extremo cuidado con los paréntesis).

:::{note} Ejemplo: Uso de macros en un programa en C

```c
#include <stdio.h>
#include <stdlib.h>

#define MAX_SENSORES 4
#define VOLTAJE_REF 3.3f
#define RESOLUCION_ADC 4095.0f

int main() {
    int lecturaDirecta = 2048;
    float voltajeMedido = (lecturaDirecta * VOLTAJE_REF) / RESOLUCION_ADC;

    printf("Sistema configurado para %d sensores\n", MAX_SENSORES);
    printf("Voltaje medido: %.2f V\n", voltajeMedido);

    exit(EXIT_SUCCESS);
}
```

Al preprocesar este archivo, el compilador nunca llega a ver `VOLTAJE_REF` ni `RESOLUCION_ADC`; en su lugar recibe directamente la expresión `(lecturaDirecta * 3.3f) / 4095.0f`.
:::

:::{note} Ejemplo: Compilación condicional en programación modular (*Include Guards*)

Más adelante (en la sección de programación modular) verás cómo dividir un proyecto en archivos de cabecera (`.h`) y archivos de implementación (`.c`). Si un mismo archivo `.h` se incluye varias veces de forma indirecta, el compilador arrojará errores por redefinición.

Para evitarlo, se combinan macros con las directivas `#ifndef` (*if not defined*), `#define` y `#endif`:

```c
/* Archivo: sensor_temperatura.h */
#ifndef SENSOR_TEMPERATURA_H
#define SENSOR_TEMPERATURA_H

#define TEMP_MAXIMA 85.0f

float leerTemperatura(void);

#endif /* SENSOR_TEMPERATURA_H */
```

* La primera vez que el preprocesador lee `sensor_temperatura.h`, `SENSOR_TEMPERATURA_H` aún no existe, por lo que define la macro y procesa el contenido.
* Si otro módulo vuelve a incluir el mismo `.h`, la condición `#ifndef` resulta falsa y el preprocesador omite todo el bloque hasta `#endif`, evitando duplicaciones.
:::

## Diferencias entre Macros (`#define`) y Variables Globales Constantes (`const`)

Más adelante (en la sección de alcance y clases de almacenamiento) veremos en detalle el uso de **variables globales constantes** declaradas con el calificador `const` fuera de `main()`. Aunque ambas permiten representar valores fijos en todo el programa, funcionan de manera distinta:

| Característica | Macro (`#define`) | Variable Global Constante (`const`) |
| :--- | :--- | :--- |
| **Quién la procesa** | El **preprocesador** (sustitución de texto antes de compilar). | El **compilador** (crea un símbolo real en el programa). |
| **Tipo de dato** | **No tiene tipo** (es solo texto; el tipo se infiere recién donde se reemplaza). | **Fuertemente tipada** (`const int`, `const float`, etc.). |
| **Uso de memoria** | **No ocupa espacio en RAM** ni tiene dirección de memoria (`&MACRO` es inválido). | Puede reservar espacio en memoria (generalmente en segmento de solo lectura `.rodata`) y posee dirección. |
| **Alcance (*Scope*)** | Desde la línea del `#define` hasta el final del archivo (o hasta un `#undef`). | Respeta las reglas de alcance de C (archivo o bloque). |
| **Depuración (*Debugging*)** | El depurador ve el valor literal reemplazado, no el nombre de la macro. | El depurador reconoce el identificador y su tipo de dato. |

## ¿Cuándo conviene usar una macro frente a `const`?

En la práctica profesional en C moderno, se recomienda preferir `const` siempre que sea posible porque ofrece verificación de tipos por parte del compilador. Sin embargo, existen **escenarios específicos donde las macros son indispensables o más adecuadas**:

* **Guardas de inclusión en programación modular (`#ifndef` / `#define`):** Controlan qué declaraciones ve el preprocesador al enlazar múltiples archivos `.h` y `.c`, algo imposible de hacer con variables `const`.
* **Tamaño de arreglos estáticos en ANSI C / C89:** En estándares antiguos de C, la dimensión de un arreglo global o local debe ser una expresión constante conocida en tiempo de preprocesamiento (`int buffer[MAX_BUFFER];`), donde una variable `const` puede generar error de compilación.
* **Sistemas embebidos con memoria extremadamente limitada:** Cuando se desea asegurar que el literal quede incrustado directamente en la instrucción del procesador sin riesgo de reservar espacio adicional en memoria de datos.

:::{warning} Cuidado con la sintaxis de `#define`
Una macro **no es una sentencia de C**, por lo que **no lleva punto y coma (`;`) ni signo igual (`=`)**:
* **Incorrecto:** `#define PI = 3.14159;` $\rightarrow$ Reemplazará `PI` por `= 3.14159;`, provocando un error de sintaxis difícil de rastrear.
* **Correcto:** `#define PI 3.14159`
:::

## Cierre Macros

::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-macros.html
:width: 100%
:class: iframe-cuestionario-880px
:::

::::

# Variables y Constantes

* **Variable:** Espacio reservado en la memoria RAM identificado por un nombre simbólico cuyo valor puede cambiar durante la ejecución. En C es obligatorio declarar su tipo de dato antes de usarla.
* **Constante:** Identificador cuyo valor permanece inmutable durante todo el programa.

%| Tipo de Dato | Descripción | Tamaño Típico | Especificador `printf`/`scanf` |
%| :--- | :--- | :---: | :---: |
%| `int` | Número entero con signo | 4 bytes | `%d` o `%i` |
%| `float` | Número decimal (precisión simple) | 4 bytes | `%f` |
%| `double` | Número decimal (doble precisión) | 8 bytes | `%lf` |
%| `char` | Un único carácter ASCII | 1 byte | `%c` |

%# Tipos de Datos Primitivos en ANSI C y `<stdint.h>`

En lenguajes estáticamente tipados como C, toda variable debe declararse indicando su tipo de dato para que el compilador asigne exactamente los bytes necesarios:

| Categoría | Tipo ANSI C | Tipo Exacto(`<stdint.h>`) | Tamaño en Memoria | Especificador `printf`/`scanf` |
| :--- | :--- | :--- | :--- | :--- |
| **Enteros con signo** | `char` | `int8_t` | 1 Byte (8 bits) | %c o %d o %i |
| **Enteros con signo** | `short int` | `int16_t` | 2 Bytes (16 bits) | %d o %i |
| **Enteros con signo** | `int` | `int32_t` | 4 Bytes (32 bits) | %d o %i |
| **Enteros con signo** | `long int` | `int64_t` | 8 Bytes (64 bits) | %d o %i |
| **Enteros sin signo** | `unsigned char` | `uint8_t` | 1 Byte (8 bits) | %c o %d o %i |
| **Enteros sin signo** | `unsigned short int` | `uint16_t` | 2 Bytes (16 bits) | %d o %i |
| **Enteros sin signo** | `unsigned int` | `uint32_t` | 4 Bytes (32 bits) | %d o %i |
| **Enteros sin signo** | `unsigned long int` | `uint64_t` | 8 Bytes (64 bits) | %d o %i |
| **Punto flotante (IEEE 754)** | `float` | — | 4 Bytes (precisión simple) | %f |
| **Punto flotante (IEEE 754)** | `double` | — | 8 Bytes (doble precisión) | %f |

:::{note} El tipo `char` y la codificación ASCII
En C, `char` es un tipo entero de 1 byte. Al asignar un carácter entre comillas simples (`char trainType = 'A';`), la memoria almacena su código numérico ASCII (`65`):
* `printf("%c\n", trainType);` imprime `A`.
* `printf("%i\n", trainType);` imprime `65`.
:::

::::{tip} Tabla de Referencia ASCII (0 – 127)
:class: dropdown
:open: false

| Dec | Hex | Carácter | Dec | Hex | Carácter | Dec | Hex | Carácter | Dec | Hex | Carácter |
| :---: | :---: | :--- | :---: | :---: | :--- | :---: | :---: | :--- | :---: | :---: | :--- |
| 0 | `0x00` | `NUL` (`'\0'`) | 32 | `0x20` | Espacio (`' '`) | 64 | `0x40` | `@` | 96 | `0x60` | `` ` `` |
| 1 | `0x01` | `SOH` | 33 | `0x21` | `!` | 65 | `0x41` | `A` | 97 | `0x61` | `a` |
| 2 | `0x02` | `STX` | 34 | `0x22` | `"` | 66 | `0x42` | `B` | 98 | `0x62` | `b` |
| 3 | `0x03` | `ETX` | 35 | `0x23` | `#` | 67 | `0x43` | `C` | 99 | `0x63` | `c` |
| 4 | `0x04` | `EOT` | 36 | `0x24` | `$` | 68 | `0x44` | `D` | 100 | `0x64` | `d` |
| 5 | `0x05` | `ENQ` | 37 | `0x25` | `%` | 69 | `0x45` | `E` | 101 | `0x65` | `e` |
| 6 | `0x06` | `ACK` | 38 | `0x26` | `&` | 70 | `0x46` | `F` | 102 | `0x66` | `f` |
| 7 | `0x07` | `BEL` (`'\a'`) | 39 | `0x27` | `'` | 71 | `0x47` | `G` | 103 | `0x67` | `g` |
| 8 | `0x08` | `BS` (`'\b'`) | 40 | `0x28` | `(` | 72 | `0x48` | `H` | 104 | `0x68` | `h` |
| 9 | `0x09` | `TAB` (`'\t'`) | 41 | `0x29` | `)` | 73 | `0x49` | `I` | 105 | `0x69` | `i` |
| 10 | `0x0A` | `LF` (`'\n'`) | 42 | `0x2A` | `*` | 74 | `0x4A` | `J` | 106 | `0x6A` | `j` |
| 11 | `0x0B` | `VT` (`'\v'`) | 43 | `0x2B` | `+` | 75 | `0x4B` | `K` | 107 | `0x6B` | `k` |
| 12 | `0x0C` | `FF` (`'\f'`) | 44 | `0x2C` | `,` | 76 | `0x4C` | `L` | 108 | `0x6C` | `l` |
| 13 | `0x0D` | `CR` (`'\r'`) | 45 | `0x2D` | `-` | 77 | `0x4D` | `M` | 109 | `0x6D` | `m` |
| 14 | `0x0E` | `SO` | 46 | `0x2E` | `.` | 78 | `0x4E` | `N` | 110 | `0x6E` | `n` |
| 15 | `0x0F` | `SI` | 47 | `0x2F` | `/` | 79 | `0x4F` | `O` | 111 | `0x6F` | `o` |
| 16 | `0x10` | `DLE` | 48 | `0x30` | `0` | 80 | `0x50` | `P` | 112 | `0x70` | `p` |
| 17 | `0x11` | `DC1` | 49 | `0x31` | `1` | 81 | `0x51` | `Q` | 113 | `0x71` | `q` |
| 18 | `0x12` | `DC2` | 50 | `0x32` | `2` | 82 | `0x52` | `R` | 114 | `0x72` | `r` |
| 19 | `0x13` | `DC3` | 51 | `0x33` | `3` | 83 | `0x53` | `S` | 115 | `0x73` | `s` |
| 20 | `0x14` | `DC4` | 52 | `0x34` | `4` | 84 | `0x54` | `T` | 116 | `0x74` | `t` |
| 21 | `0x15` | `NAK` | 53 | `0x35` | `5` | 85 | `0x55` | `U` | 117 | `0x75` | `u` |
| 22 | `0x16` | `SYN` | 54 | `0x36` | `6` | 86 | `0x56` | `V` | 118 | `0x76` | `v` |
| 23 | `0x17` | `ETB` | 55 | `0x37` | `7` | 87 | `0x57` | `W` | 119 | `0x77` | `w` |
| 24 | `0x18` | `CAN` | 56 | `0x38` | `8` | 88 | `0x58` | `X` | 120 | `0x78` | `x` |
| 25 | `0x19` | `EM` | 57 | `0x39` | `9` | 89 | `0x59` | `Y` | 121 | `0x79` | `y` |
| 26 | `0x1A` | `SUB` | 58 | `0x3A` | `:` | 90 | `0x5A` | `Z` | 122 | `0x7A` | `z` |
| 27 | `0x1B` | `ESC` | 59 | `0x3B` | `;` | 91 | `0x5B` | `[` | 123 | `0x7B` | `{` |
| 28 | `0x1C` | `FS` | 60 | `0x3C` | `<` | 92 | `0x5C` | `\` | 124 | `0x7C` | `\|` |
| 29 | `0x1D` | `GS` | 61 | `0x3D` | `=` | 93 | `0x5D` | `]` | 125 | `0x7D` | `}` |
| 30 | `0x1E` | `RS` | 62 | `0x3E` | `>` | 94 | `0x5E` | `^` | 126 | `0x7E` | `~` |
| 31 | `0x1F` | `US` | 63 | `0x3F` | `?` | 95 | `0x5F` | `_` | 127 | `0x7F` | `DEL` |
::::

:::{note}Ejemplo: Declaración de Variables y Constantes

```c
#include <stdio.h>
#include <stdlib.h>

#define PI 3.14159   // Constante simbólica mediante macro

int main() {
    const int VOLTAJE_NOMINAL = 5; // Constante tipada en memoria
    float corriente = 0.25f;       // Variable decimal
    float potencia;                // Variable declarada sin inicializar

    potencia = VOLTAJE_NOMINAL * corriente;

    printf("Voltaje: %d V | Corriente: %.2f A\n", VOLTAJE_NOMINAL, corriente);
    printf("Potencia calculada: %.3f W\n", potencia);
    printf("Constante PI: %f\n", PI);

    exit(EXIT_SUCCESS);
}
```

Explicación paso a paso
 
* `#define PI 3.14159`: Antes de compilar, el preprocesador reemplaza textualmente cada aparición de `PI` por `3.14159` (no ocupa memoria RAM).
* `const int VOLTAJE_NOMINAL = 5;`: Crea una variable entera de solo lectura; si intentas modificarla después, el compilador marcará un error.
* `%.2f`: El modificador `.2` indica a `printf` que muestre exactamente 2 cifras decimales.
:::


## Unidades Binarias de Almacenamiento (IEC)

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



## Cierre de Variables

::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-variables.html
:width: 100%
:class: iframe-auto
:::

::::