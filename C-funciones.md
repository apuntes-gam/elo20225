---
title: "Funciones y Modularización en C"
short_title: "Funciones"
label: "C-funciones"
---

## Anatomía de una Función en C

En el paradigma procedural, una **función** encapsula una subrutina que resuelve una tarea específica, recibe datos de entrada (**parámetros**) y opcionalmente devuelve un resultado (**valor de retorno**). Si la función ejecuta una acción sin retornar un valor, su tipo de retorno se declara como `void` (procedimiento).

Para estructurar correctamente un programa en C se distinguen tres elementos:

1. **Prototipo (Declaración):** Indica al compilador el nombre de la función, el tipo de dato que retorna y los tipos de sus parámetros antes de ser utilizada.
2. **Definición (Implementación):** Contiene el bloque de instrucciones `{ ... }` que ejecuta la lógica de la función.
3. **Invocación (Llamada):** Ejecuta la función desde `main()` u otra función pasando los **argumentos** concretos.

```c
#include <stdio.h>

// 1. Prototipo de la función
float resistenciaParalelo(float r1, float r2);

int main() {
    float res1 = 100.0f, res2 = 220.0f;

    // 3. Invocación pasando argumentos
    float rEq = resistenciaParalelo(res1, res2);

    printf("R1 = %.1f Ohm, R2 = %.1f Ohm -> R_eq = %.2f Ohm\n", res1, res2, rEq);
    return 0;
}

// 2. Definición (implementación)
float resistenciaParalelo(float r1, float r2) {
    return (r1 * r2) / (r1 + r2);
}
```

---

## Paso por Valor vs. Paso por Referencia

Cuando se invoca una función, existen dos mecanismos para transferir datos entre el llamador (*caller*) y la función invocada (*callee*):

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

* **Paso por valor:** Es el comportamiento por defecto en C. Se copia el contenido del argumento hacia una variable local del *callee*; cualquier modificación interna **no altera** la variable original del *caller*.
* **Paso por referencia (mediante punteros):** Se entrega la dirección de memoria de la variable (`&var`) a un parámetro puntero (`tipo* ptr`), permitiendo modificar directamente el dato original o retornar múltiples resultados desde una misma función (la aritmética interna de punteros se profundiza en la sección **4.11 Memoria y punteros**).

:::{tip} Patrón Recomendado para Entradas y Salidas por Referencia
Para proteger los arreglos o datos de entrada contra modificaciones accidentales y devolver resultados mediante punteros de salida, utiliza el calificador `const` en los parámetros de solo lectura:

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

## Materialización del Diseño Modular: Archivos `.h` y `.c`

En proyectos reales de ingeniería —como el firmware de un sistema embebido—, las funciones no se escriben todas dentro de `main.c`. Siguiendo la fase de **Organización** del **Diseño Modular** (Capítulo 1), cada módulo se divide en dos archivos:

::::{tab-set}
:::{tab-item} Contrato de Interfaz (`sensor.h`)
Declara únicamente qué ofrece el módulo (constantes públicas y prototipos), protegido por guardas de inclusión (`#ifndef` / `#define` / `#endif`) para evitar definiciones duplicadas:

```c
#ifndef SENSOR_H
#define SENSOR_H

#include <stdint.h>

// Convierte una lectura cruda de ADC (10 bits) a voltaje en mV
uint16_t adc_a_milivoltios(uint16_t lectura_adc);

#endif // SENSOR_H
```
:::

:::{tab-item} Implementación (`sensor.c`)
Incluye su propia cabecera y contiene el código privado que resuelve el cálculo:

```c
#include "sensor.h"

uint16_t adc_a_milivoltios(uint16_t lectura_adc) {
    return (uint16_t)((lectura_adc * 5000UL) / 1023UL);
}
```
:::

:::{tab-item} Programa Principal (`main.c`)
Importa el contrato `"sensor.h"` (con comillas dobles para archivos locales del proyecto) y utiliza la función sin necesitar conocer su implementación interna:

```c
#include <stdio.h>
#include "sensor.h"

int main() {
    uint16_t raw = 512;
    uint16_t mv = adc_a_milivoltios(raw);
    printf("Lectura ADC: %u -> Voltaje: %u mV\n", raw, mv);
    return 0;
}
```
:::
::::

---

## Recursividad (*Recursion*)

Una función es **recursiva** cuando se invoca a sí misma para descomponer un problema en subproblemas idénticos de menor tamaño. Toda función recursiva exige definir dos elementos para evitar desbordar la pila de llamadas (*Stack Overflow*):

1. **Caso base:** Condición de término que retorna un resultado directo sin volver a llamarse.
2. **Caso recursivo:** Invocación a sí misma acercando los argumentos hacia el caso base.

```c
#include <stdio.h>

unsigned long long factorial(int n) {
    if (n <= 1) {
        return 1; // Caso base: 0! = 1 y 1! = 1
    }
    return n * factorial(n - 1); // Caso recursivo
}

int main() {
    int numero = 5;
    printf("El factorial de %d es: %llu\n", numero, factorial(numero));
    return 0;
}
```