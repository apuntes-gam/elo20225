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

:::{seealso} Ejemplo: Filtrado y Estadísticas de Muestras de Sensor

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

:::

:::{warning} Acceso Fuera de Rango (*Buffer Overflow*)
El lenguaje C **no realiza** verificación automática de límites en tiempo de ejecución para los índices `[0, N - 1]`. Acceder o escribir en `lecturas_adc[6]` o `lecturas_adc[-1]` constituye **comportamiento indefinido (*undefined behavior*)**: en memoria física suele sobrescribir posiciones adyacentes de la RAM (corrompiendo otras variables locales o direcciones de retorno en el *stack*) o provocar un fallo crítico del sistema (`Segmentation fault` en sistemas operativos con memoria protegida).
:::

## Arreglos Bidimensionales (Matrices 2D)

Un **arreglo bidimensional** organiza elementos homogéneos en una estructura tabular de **filas** y **columnas** (`tipo nombre[FILAS][COLUMNAS]`).

Aunque conceptualmente lo visualizamos como una tabla 2D, en la memoria física Von Neumann (que es lineal) el compilador de C almacena las filas una tras otra de forma contigua (**orden por filas** o *row-major order*).

:::{seealso} Ejemplo: Tabla de Calibración Multisensor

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
:::

:::{seealso} Ejemplo: Mapa de Bits para Matriz LED Embebida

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
:::

## Cierre Arreglos

::::{tip} Práctica en línea
:class: dropdown
:open: false

:::{note} Instrucciones
**Análisis de muestras ADC y mapa de alertas (matriz 2×4)**

Completa el código marcado con `TODO` para leer desde `stdin` las lecturas ADC (`0` a `4095`) de **2 sensores × 4 tomas** junto con un `umbral` de alerta, calcular el promedio y la cantidad de alertas por sensor, y desplegar un mapa visual 2D (`!` si supera el umbral, `.` en caso contrario):

1. **Prototipos (ya declarados antes de `main`):**
   * Revisa que en C todo arreglo 2D pasado como parámetro debe indicar explícitamente el número de columnas (`TOMAS`), mientras que una fila individual `matriz[s]` puede entregarse a una función que espera un arreglo 1D (`const uint16_t muestras[]`).

2. **Definiciones (debajo de `main`):**
   * `calcular_promedio(const uint16_t muestras[], size_t n)`:

     Si `n == 0`, retorna `0.0f`. Acumula las muestras en una variable `uint32_t suma` y retorna `(float)suma / (float)n`.
   * `contar_sobre_umbral(const uint16_t muestras[], size_t n, uint16_t umbral)`:

     Recorre `[0, n - 1]` y retorna cuántos elementos cumplen estrictamente `muestras[i] > umbral`.
   * `mostrar_mapa_alertas(uint16_t matriz[][TOMAS], size_t filas, uint16_t umbral)`:

     Mediante dos ciclos anidados (fila externa, columna interna), muestra `"! "` si `matriz[f][c] > umbral` o `". "` en caso contrario, y un salto de línea al final de cada fila.

3. **Completar dentro de `main(void)`:**
   * Calcula `num_sensores` usando `sizeof(promedios) / sizeof(promedios[0])`.
   * Dentro del ciclo `for`, invoca `calcular_promedio(matriz[s], TOMAS)` y `contar_sobre_umbral(matriz[s], TOMAS, umbral)`.
   * Después del resumen, invoca `mostrar_mapa_alertas(matriz, SENSORES, umbral)`.

**Código base para el compilador en línea:**

```c
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

#define SENSORES 2
#define TOMAS    4
#define ADC_MAX  4095

// 1. Prototipos
float calcular_promedio(const uint16_t muestras[], size_t n);
size_t contar_sobre_umbral(const uint16_t muestras[], size_t n, uint16_t umbral);
void mostrar_mapa_alertas(uint16_t matriz[][TOMAS], size_t filas, uint16_t umbral);

int main(void) {
    uint16_t matriz[SENSORES][TOMAS];
    float promedios[SENSORES];
    uint16_t umbral = 0;

    // Lectura de la matriz 2x4 y validacion de rango ADC
    for (size_t s = 0; s < SENSORES; s++) {
        for (size_t t = 0; t < TOMAS; t++) {
            int val = 0;
            if (scanf("%d", &val) != 1 || val < 0 || val > ADC_MAX) {
                printf("Error: ingrese %d lecturas ADC validas (0 a %d).\n",
                       SENSORES * TOMAS, ADC_MAX);
                exit(EXIT_FAILURE);
            }
            matriz[s][t] = (uint16_t)val;
        }
    }

    int u_tmp = 0;
    if (scanf("%d", &u_tmp) != 1 || u_tmp < 0 || u_tmp > ADC_MAX) {
        printf("Error: ingrese un umbral valido (0 a %d).\n", ADC_MAX);
        exit(EXIT_FAILURE);
    }
    umbral = (uint16_t)u_tmp;

    // TODO: Reemplaza 0 por el calculo portable usando sizeof(promedios) / sizeof(promedios[0])
    size_t num_sensores = 0;
    size_t total_alertas = 0;

    for (size_t s = 0; s < num_sensores; s++) {
        // TODO: Invoca calcular_promedio(matriz[s], TOMAS)
        promedios[s] = 0.0f;
        // TODO: Invoca contar_sobre_umbral(matriz[s], TOMAS, umbral)
        size_t alertas_s = 0;
        total_alertas += alertas_s;
        printf("Sensor %zu -> Promedio: %.2f | Alertas (> %u): %zu\n",
               s, promedios[s], umbral, alertas_s);
    }

    printf("Total de alertas: %zu\n", total_alertas);
    printf("Mapa de alertas (! = alerta, . = normal):\n");
    // TODO: Invoca mostrar_mapa_alertas(matriz, SENSORES, umbral)

    exit(EXIT_SUCCESS);
}

// 2. Definiciones
float calcular_promedio(const uint16_t muestras[], size_t n) {
    // TODO: Acumula en uint32_t y retorna el promedio (0.0f si n == 0)
    return 0.0f;
}

size_t contar_sobre_umbral(const uint16_t muestras[], size_t n, uint16_t umbral) {
    // TODO: Cuenta cuantos elementos cumplen muestras[i] > umbral
    return 0;
}

void mostrar_mapa_alertas(uint16_t matriz[][TOMAS], size_t filas, uint16_t umbral) {
    // TODO: Recorre filas x TOMAS e imprime "! " si matriz[f][c] > umbral o ". " en caso contrario
}
```

**Casos de prueba recomendados para `stdin`:**
* `500 520 610 590` / `480 650 700 510` / `600` (en líneas separadas o espacios):
  * `Sensor 0 -> Promedio: 555.00 | Alertas (> 600): 1`
  * `Sensor 1 -> Promedio: 585.00 | Alertas (> 600): 2`
  * `Total de alertas: 3`
  * Mapa: `. . ! .` y `. ! ! .`
* `100 200 300 400` / `400 300 200 100` / `400` $\rightarrow$ ambos sensores `Promedio: 250.00 | Alertas (> 400): 0`, `Total de alertas: 0`, mapa todo `.`.
* `4095 4095 4095 4095` / `2000 2048 3000 1024` / `2048` $\rightarrow$ Sensor 0 `4095.00` (4 alertas), Sensor 1 `2018.00` (1 alerta), `Total de alertas: 5`, mapa `! ! ! !` y `. . ! .`.
* `500 -10 600 700` $\rightarrow$ `Error: ingrese 8 lecturas ADC validas (0 a 4095).`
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
:open: false

:::{note} Instrucciones
**Normalización y empaquetado seguro de trama de telemetría UART**

Completa el código marcado con `TODO` para leer desde `stdin` el nombre de un sensor (primera línea) y una temperatura entera en °C (segunda línea), normalizar el identificador a mayúsculas, acotarlo a un buffer de tamaño fijo (`MAX_ID = 10`, máximo 9 caracteres visibles + `'\0'`) y construir una trama UART en un buffer corto (`MAX_TRAMA = 26`) para observar el truncado seguro:

1. **Definiciones (debajo de `main`):**
   * `limpiar_salto(char texto[])`:

     Recorre `texto` mientras `texto[i] != '\0'`. Si encuentra `'\n'` o `'\r'`, reemplázalo por `'\0'` y termina el ciclo (`break`).
   * `convertir_a_mayusculas(char texto[])`:

     Recorre `texto` hasta `'\0'`. Si `texto[i]` está en el rango ASCII `'a'..'z'`, conviértelo a `'A'..'Z'` restando `('a' - 'A')`.
   * `copiar_id_seguro(char destino[], size_t tam_destino, const char origen[])`:

     Si `tam_destino == 0`, retorna `0`. Copia con `strncpy(destino, origen, tam_destino - 1)`, asegura `destino[tam_destino - 1] = '\0';` y retorna `strlen(destino)`.
   * `construir_trama(char trama[], size_t tam_trama, const char id[], int temp_c)`:

     Usa `const char* estado = (temp_c > 40) ? "ALTA" : "OK";`, formatea con `snprintf(trama, tam_trama, "ID:%s|T:%dC|EST:%s", id, temp_c, estado)` y retorna el entero devuelto por `snprintf` (la longitud que habría necesitado sin truncar).

2. **Invocaciones dentro de `main(void)`:**
   * Llama a `limpiar_salto(entrada)` antes de comprobar si la cadena quedó vacía.
   * Llama a `convertir_a_mayusculas(entrada)`, luego guarda en `largo_id` el retorno de `copiar_id_seguro(id_final, sizeof(id_final), entrada)` y en `necesarios` el retorno de `construir_trama(trama, sizeof(trama), id_final, temp_c)`.

**Código base para el compilador en línea:**

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_ENTRADA 32
#define MAX_ID      10
#define MAX_TRAMA   26

// 1. Prototipos
void limpiar_salto(char texto[]);
void convertir_a_mayusculas(char texto[]);
size_t copiar_id_seguro(char destino[], size_t tam_destino, const char origen[]);
int construir_trama(char trama[], size_t tam_trama, const char id[], int temp_c);

int main(void) {
    char entrada[MAX_ENTRADA];
    char id_final[MAX_ID];
    char trama[MAX_TRAMA];
    int temp_c = 0;

    if (fgets(entrada, sizeof(entrada), stdin) == NULL) {
        printf("Error: ingrese un nombre de sensor y una temperatura.\n");
        exit(EXIT_FAILURE);
    }

    if (scanf("%d", &temp_c) != 1) {
        printf("Error: temperatura invalida.\n");
        exit(EXIT_FAILURE);
    }

    // TODO: Invoca limpiar_salto(entrada)
    if (strlen(entrada) == 0) {
        printf("Error: el nombre del sensor no puede estar vacio.\n");
        exit(EXIT_FAILURE);
    }

    // TODO: Invoca convertir_a_mayusculas(entrada)
    // TODO: Reemplaza 0 invocando copiar_id_seguro(id_final, sizeof(id_final), entrada)
    size_t largo_id = 0;
    id_final[0] = '\0';

    // TODO: Reemplaza 0 invocando construir_trama(trama, sizeof(trama), id_final, temp_c)
    int necesarios = 0;
    trama[0] = '\0';

    printf("ID ajustado (%zu/%zu): %s\n", largo_id, sizeof(id_final) - 1, id_final);
    printf("Trama: %s\n", trama);
    printf("strlen(trama) = %zu | sizeof(trama) = %zu\n", strlen(trama), sizeof(trama));

    if (necesarios >= (int)sizeof(trama)) {
        printf("Aviso: trama truncada (requeria %d caracteres + '\\0').\n", necesarios);
    }

    exit(EXIT_SUCCESS);
}

// 2. Definiciones
void limpiar_salto(char texto[]) {
    // TODO: Recorre texto hasta '\0'; si encuentra '\n' o '\r', reemplaza por '\0' y detente
}

void convertir_a_mayusculas(char texto[]) {
    // TODO: Recorre texto hasta '\0'; convierte letras 'a'..'z' a 'A'..'Z'
}

size_t copiar_id_seguro(char destino[], size_t tam_destino, const char origen[]) {
    // TODO: Si tam_destino == 0 retorna 0.
    //       Usa strncpy(destino, origen, tam_destino - 1), fuerza destino[tam_destino - 1] = '\0'
    //       y retorna strlen(destino).
    return 0;
}

int construir_trama(char trama[], size_t tam_trama, const char id[], int temp_c) {
    // TODO: Si temp_c > 40 estado = "ALTA", si no "OK".
    //       Formatea con snprintf(trama, tam_trama, "ID:%s|T:%dC|EST:%s", id, temp_c, estado)
    //       y retorna el valor devuelto por snprintf.
    return 0;
}
```

**Casos de prueba recomendados para `stdin`** *(usa dos líneas)*:
* `nodo_sur` y `27`:
  * `ID ajustado (8/9): NODO_SUR`
  * `Trama: ID:NODO_SUR|T:27C|EST:OK`
  * `strlen(trama) = 24 | sizeof(trama) = 26`
* `estacion_norte_01` y `48` *(demuestra truncado seguro en `strncpy` y `snprintf`)*:
  * `ID ajustado (9/9): ESTACION_`
  * `Trama: ID:ESTACION_|T:48C|EST:AL`
  * `strlen(trama) = 25 | sizeof(trama) = 26`
  * `Aviso: trama truncada (requeria 27 caracteres + '\0').`
* `lab2` y `40`:
  * `ID ajustado (4/9): LAB2`
  * `Trama: ID:LAB2|T:40C|EST:OK`
  * `strlen(trama) = 20 | sizeof(trama) = 26`
* Línea vacía seguida de `25` $\rightarrow$ `Error: el nombre del sensor no puede estar vacio.`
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