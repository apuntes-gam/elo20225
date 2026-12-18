---
title: "Arreglos y Cadenas de Caracteres"
short_title: "Arreglos"
label: "C-arreglos"
---

# Arreglos

Un **arreglo** (*array*) es una estructura de datos estática que almacena $N$ elementos homogéneos (todos del mismo tipo de dato) en posiciones **contiguas** de memoria RAM, indexados desde `0` hasta `N - 1`.

Debido a esta contigüidad física en la memoria Von Neumann, el procesador puede calcular la dirección exacta de cualquier elemento `i` en tiempo constante $O(1)$ mediante la relación:

$$
\text{Dirección}(A[i]) = \text{Dirección\_Base}(A) + i \times \text{sizeof}(\text{tipo})
$$

## Formas de Declaración e Inicialización

```c
#include <stdint.h>

// 1. Declaración sin inicializar (contenido indeterminado en el stack)
int16_t A[150];                         // Reserva 150 * 2 = 300 bytes contiguos

// 2. Inicialización explícita completa
double voltajes[3] = {3.4, 4.8, 1.2};   // Reserva 3 * 8 = 24 bytes contiguos

// 3. Tamaño inferido automáticamente por el compilador
int C[] = {3, 10, 78, 70};              // Reserva 4 * sizeof(int) bytes

// 4. Inicialización parcial (los elementos restantes se rellenan con 0)
uint16_t buffer_adc[8] = {512, 600};    // {512, 600, 0, 0, 0, 0, 0, 0}
```

:::{tip} Cálculo Portable de la Longitud de un Arreglo
Para evitar números mágicos al recorrer un arreglo local, calcula su cantidad de elementos dividiendo el tamaño total en bytes entre el tamaño de su primer elemento:

```c
int datos[] = {10, 20, 30, 40, 50};
size_t longitud = sizeof(datos) / sizeof(datos[0]); // 20 / 4 = 5 elementos
```

*(Nota: Esta expresión solo funciona en el mismo ámbito donde se declaró el arreglo; dentro de una función que recibe el arreglo como parámetro, `sizeof` devolverá el tamaño del puntero).*
:::

## Recorrido y Procesamiento de Arreglos 1D

En ingeniería electrónica, los arreglos unidimensionales se utilizan constantemente para almacenar **buffers de muestreo** de sensores o señales discretas y aplicar filtros digitales (como un promedio móvil).

### Ejemplo: Filtrado y Estadísticas de Muestras de Sensor

```c
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

#define NUM_MUESTRAS 6

// Recibe el arreglo como solo lectura (const) y su tamaño explícito
float calcular_promedio(const uint16_t muestras[], size_t n) {
    uint32_t suma = 0; // Acumulador de 32 bits para evitar overflow
    for (size_t i = 0; i < n; i++) {
        suma += muestras[i];
    }
    return (float)suma / (float)n;
}

uint16_t encontrar_maximo(const uint16_t muestras[], size_t n) {
    uint16_t max = muestras[0];
    for (size_t i = 1; i < n; i++) {
        if (muestras[i] > max) {
            max = muestras[i];
        }
    }
    return max;
}

int main(void) {
    uint16_t lecturas_adc[NUM_MUESTRAS] = {498, 512, 530, 505, 519, 510};

    float promedio = calcular_promedio(lecturas_adc, NUM_MUESTRAS);
    uint16_t valor_max = encontrar_maximo(lecturas_adc, NUM_MUESTRAS);

    printf("Promedio ADC: %.2f | Valor máximo: %u\n", promedio, valor_max);
    exit(EXIT_SUCCESS);
}
```

:::{warning} Acceso Fuera de Rango (*Buffer Overflow*)
El lenguaje C **no realiza** verificación automática de límites en tiempo de ejecución para los índices `[0, N - 1]`. Acceder o escribir en `lecturas_adc[6]` o `lecturas_adc[-1]` constituye **comportamiento indefinido (*undefined behavior*)**: en memoria física suele sobrescribir posiciones adyacentes de la RAM (corrompiendo otras variables locales o direcciones de retorno en el *stack*) o provocar un fallo crítico del sistema (`Segmentation fault` en sistemas operativos con memoria protegida).
:::

## Arreglos Bidimensionales (Matrices 2D)

Un **arreglo bidimensional** organiza elementos homogéneos en una estructura tabular de **filas** y **columnas** (`tipo nombre[FILAS][COLUMNAS]`).

Aunque conceptualmente lo visualizamos como una tabla 2D, en la memoria física Von Neumann (que es lineal) el compilador de C almacena las filas una tras otra de forma contigua (**orden por filas** o *row-major order*).

### Ejemplo 1: Tabla de Calibración Multisensor

Supongamos un sistema que registra **3 sensores de temperatura** durante **4 instantes de tiempo** (`float matriz[3][4]`):

```c
#include <stdio.h>
#include <stdlib.h>

#define SENSORES 3
#define TOMAS 4

int main(void) {
    // 3 filas (sensores) x 4 columnas (mediciones)
    float temperaturas[SENSORES][TOMAS] = {
        {22.1f, 22.4f, 22.8f, 23.0f}, // Sensor 0
        {25.0f, 25.5f, 26.1f, 26.3f}, // Sensor 1
        {19.8f, 20.0f, 20.1f, 20.4f}  // Sensor 2
    };

    // Recorrido mediante ciclos anidados (fila externa, columna interna)
    for (int s = 0; s < SENSORES; s++) {
        float suma = 0.0f;
        for (int t = 0; t < TOMAS; t++) {
            suma += temperaturas[s][t];
        }
        printf("Sensor %d -> Temperatura media: %.2f C\n", s, suma / TOMAS);
    }

    exit(EXIT_SUCCESS);
}
```

### Ejemplo 2: Mapa de Bits para Matriz LED Embebida

En sistemas embebidos (como la matriz LED integrada de `8 × 12` de un **Arduino UNO R4 WiFi**), los arreglos 2D de `uint8_t` permiten representar directamente patrones gráficos en memoria:

```c
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

#define FILAS 5
#define COLS  5

int main(void) {
    // Patrón de flecha hacia arriba en una matriz de 5x5
    const uint8_t icono[FILAS][COLS] = {
        {0, 0, 1, 0, 0},
        {0, 1, 1, 1, 0},
        {1, 0, 1, 0, 1},
        {0, 0, 1, 0, 0},
        {0, 0, 1, 0, 0}
    };

    for (int f = 0; f < FILAS; f++) {
        for (int c = 0; c < COLS; c++) {
            printf("%c ", icono[f][c] ? '#' : '.');
        }
        printf("\n");
    }

    exit(EXIT_SUCCESS);
}
```

## Cierre Arreglos

::::{tip} Práctica en línea
:class: dropdown

:::{note} Instrucciones
Acá van las instrucciones práctica de arreglos
:::

:::{iframe} /C-compiler/base-page.html
:width: 100%
:class: c-compiler-frame-620px
:::

::::

::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-arreglos.html
:width: 100%
:class: iframe-cuestionario-880px
:::

::::


# Cadenas de Caracteres (*Strings* en C)

En C **no existe** un tipo de dato primitivo `string`. Una cadena de texto se representa como un arreglo unidimensional de tipo `char` terminado obligatoriamente por el **carácter nulo `'\0'`** (código ASCII `0`), que indica a las funciones estándar dónde termina el texto en memoria:

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char msg[] = "Hola Mundo";
    // En memoria: {'H','o','l','a',' ','M','u','n','d','o','\0'}

    printf("Texto: %s\n", msg);
    printf("Longitud visible (strlen): %zu caracteres\n", strlen(msg)); // 10
    printf("Memoria ocupada (sizeof):  %zu bytes\n", sizeof(msg));      // 11 (incluye '\0')

    // Formateo seguro de mensajes para telemetría Serial/UART con snprintf
    char trama_uart[32];
    int temp = 24;
    snprintf(trama_uart, sizeof(trama_uart), "TEMP:%dC\n", temp);
    printf("Trama lista para enviar: %s", trama_uart);

    exit(EXIT_SUCCESS);
}
```

:::{important} Funciones Seguras de `<string.h>`
Al construir o copiar cadenas de texto en buffers de tamaño fijo (como tramas de comunicación UART o mensajes en pantallas OLED), prefiere `snprintf()` y `strncpy()` en lugar de `sprintf()` o `strcpy()`, garantizando siempre espacio para el terminador `'\0'`.
:::

## Cierre Cadenas de Caracteres (Strings)

::::{tip} Práctica en línea
:class: dropdown

:::{note} Instrucciones
Acá van las instrucciones práctica de arreglos
:::

:::{iframe} /C-compiler/base-page.html
:width: 100%
:class: c-compiler-frame-620px
:::

::::

::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-cadenas.html
:width: 100%
:class: iframe-cuestionario-880px
:::

::::
