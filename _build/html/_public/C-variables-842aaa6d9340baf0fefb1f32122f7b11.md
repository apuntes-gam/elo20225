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
En C, `char` es un tipo entero de 1 byte. Al asignar un carácter entre comillas simples (`char trainType = 'A';`), la memoria almacena su [código numérico ASCII](https://es.wikipedia.org/wiki/ASCII) (`65`):
* `printf("%c\n", trainType);` imprime `A`.
* `printf("%i\n", trainType);` imprime `65`.
:::

::::{tip} Tabla de Referencia ASCII (0 – 127)
:class: dropdown
:open: false

| Dec | +0 | +1 | +2 | +3 | +4 | +5 | +6 | +7 | +8 | +9 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **0** | `NUL` (`'\0'`) | `SOH` | `STX` | `ETX` | `EOT` | `ENQ` | `ACK` | `BEL` (`'\a'`) | `BS` (`'\b'`) | `TAB` (`'\t'`) |
| **10** | `LF` <br> (`'\n'`) | `VT` (`'\v'`) | `FF` (`'\f'`) | `CR` (`'\r'`) | `SO` | `SI` | `DLE` | `DC1` | `DC2` | `DC3` |
| **20** | `DC4` | `NAK` | `SYN` | `ETB` | `CAN` | `EM` | `SUB` | `ESC` | `FS` | `GS` |
| **30** | `RS` | `US` | Espacio  | `!` | `"` | `#` | `$` | `%` | `&` | `'` |
| **40** | `(` | `)` | `*` | `+` | `,` | `-` | `.` | `/` | `0` | `1` |
| **50** | `2` | `3` | `4` | `5` | `6` | `7` | `8` | `9` | `:` | `;` |
| **60** | `<` | `=` | `>` | `?` | `@` | `A` | `B` | `C` | `D` | `E` |
| **70** | `F` | `G` | `H` | `I` | `J` | `K` | `L` | `M` | `N` | `O` |
| **80** | `P` | `Q` | `R` | `S` | `T` | `U` | `V` | `W` | `X` | `Y` |
| **90** | `Z` | `[` | `\` | `]` | `^` | `_` | `` ` `` | `a` | `b` | `c` |
| **100** | `d` | `e` | `f` | `g` | `h` | `i` | `j` | `k` | `l` | `m` |
| **110** | `n` | `o` | `p` | `q` | `r` | `s` | `t` | `u` | `v` | `w` |
| **120** | `x` | `y` | `z` | `{` | `\|` | `}` | `~` | `DEL` | — | — |

::::

:::{note} Ejemplo: Declaración de Variables y Constantes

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

::::{tip} Práctica en línea
:class: dropdown

:::{note} Instrucciones
Haga un programa que muestre en pantalla el tamaño en bytes de las variables del ejemplo anterior, utilizando el operador `sizeof()`. 
:::

:::{iframe} /C-compiler/base-page.html#code=%23include%20%3Cstdio.h%3E%0A%23include%20%3Cstdlib.h%3E%0A%23include%20%3Cstdint.h%3E%0A%0Aint%20main()%20%7B%0A%20%20%20%20int32_t%20total%20%3D%200x8E3A5B%3B%0A%20%20%20%20int16_t%20temperatura%20%3D%20780%3B%0A%20%20%20%20int64_t%20premio%20%3D%20483729105672314589LL%3B%0A%0A%20%20%20%20%2F%2F%20Complete%20las%20siguientes%20instrucciones%0A%20%20%20%20printf(%22Memoria%20utilizada%5Cn%22)%3B%0A%20%20%20%20printf(%22total%3A%20%25zu%20bytes%5Cn%22%2C%20sizeof(total))%3B%0A%20%20%20%20printf(%22temperatura%3A%20%25zu%20bytes%5Cn%22%2C%20sizeof(temperatura))%3B%0A%20%20%20%20printf(%22premio%3A%20%25zu%20bytes%5Cn%22%2C%20sizeof(premio))%3B%0A%0A%20%20%20%20exit(EXIT_SUCCESS)%3B%0A%7D
:width: 100%
:class: c-compiler-frame-620px
:::

::::

::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-variables.html
:width: 100%
:class: iframe-auto
:::

::::