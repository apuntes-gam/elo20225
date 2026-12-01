---
title: "Unidad 2: Lenguaje C — Memoria, Punteros, Ámbitos y Funciones"
short_title: "U2: Lenguaje C"
---

## 1. Diseño Modular y Contexto de Desarrollo en C

Para resolver problemas de ingeniería de hardware y software en lenguaje C aplicamos el método de dos etapas:

1. **Organización (*¿Qué resolver?*):** Conceptualización mediante diagramas de arquitectura y bloques funcionales con **bajo acoplamiento** (mínima dependencia entre módulos) y **alta cohesividad** (una sola tarea bien definida por módulo).
2. **Detalle (*¿Cómo resolverlo?*):** Implementación imperativa paso a paso mediante secuencias, condicionales y bucles que manipulan el estado del sistema.



### Compilación Nativa vs. Compilación Cruzada

Dependiendo de la arquitectura donde se compila y dónde se ejecuta el binario, distinguimos dos escenarios:

::::{grid} 1 1 2 2
:gutter: 2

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
