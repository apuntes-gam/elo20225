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

| Categoría | Tipo ANSI C | Tipo Exacto(`<stdint.h>`) | Tamaño en Memoria |  Especificador `printf`/`scanf` |
| :--- | :--- | :--- | :--- | :--- |
| **Enteros con signo** | `char` | `int8_t` | 1 Byte (8 bits) |  %c o %d o %i |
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




:::{note}Ejemplo: Declaración de Variables y Constantes

```c
#include <stdio.h>

#define PI 3.14159   // Constante simbólica mediante macro

int main() {
    const int VOLTAJE_NOMINAL = 5; // Constante tipada en memoria
    float corriente = 0.25f;       // Variable decimal
    float potencia;                // Variable declarada sin inicializar

    potencia = VOLTAJE_NOMINAL * corriente;

    printf("Voltaje: %d V | Corriente: %.2f A\n", VOLTAJE_NOMINAL, corriente);
    printf("Potencia calculada: %.3f W\n", potencia);
    printf("Constante PI: %f\n", PI);

    exit(EXIT_SUCESS);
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