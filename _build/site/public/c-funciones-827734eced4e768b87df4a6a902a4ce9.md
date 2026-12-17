---
title: "Funciones y Modularización en C"
short_title: "Funciones"
label: "C-funciones"
---

# Anatomía de una Función en C

En el paradigma procedural, una **función** encapsula una subrutina con una responsabilidad única y bien definida: recibe datos de entrada (**parámetros**), ejecuta un procesamiento y opcionalmente entrega un resultado (**valor de retorno**). Si la función realiza una acción sin retornar ningún dato, su tipo de retorno se declara como `void` (procedimiento).

Para estructurar código legible y verificable se distinguen tres elementos:

1. **Prototipo (Declaración):** Informa al compilador el nombre de la función, el tipo de dato que retorna y los tipos de sus parámetros antes de ser invocada.
2. **Definición (Implementación):** Contiene el bloque de instrucciones `{ ... }` que ejecuta la lógica.
3. **Invocación (Llamada):** Ejecuta la función desde `main()` u otra subrutina entregando los **argumentos** concretos.

```c
#include <stdio.h>

// 1. Prototipo
float resistencia_paralelo(float r1, float r2);

int main(void) {
    float res1 = 100.0f, res2 = 220.0f;

    // 3. Invocación
    float r_eq = resistencia_paralelo(res1, res2);

    printf("R1 = %.1f Ohm, R2 = %.1f Ohm -> R_eq = %.2f Ohm\n", res1, res2, r_eq);
    return 0;
}

// 2. Definición
float resistencia_paralelo(float r1, float r2) {
    return (r1 * r2) / (r1 + r2);
}
```

---

# Paso por Valor vs. Paso por Referencia

Al invocar una función existen dos mecanismos para comunicar datos entre el llamador (*caller*) y la función invocada (*callee*):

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

* **Paso por valor:** Es el comportamiento por defecto en C. Se copia el valor del argumento hacia una variable local del *callee*; cualquier cambio interno **no afecta** a la variable original en el llamador.
* **Paso por referencia (mediante punteros):** Se entrega la dirección de memoria de la variable (`&var`) a un parámetro puntero (`tipo* ptr`), permitiendo modificar el dato original o retornar múltiples resultados desde una misma función (el manejo detallado de direcciones de memoria se profundiza en la sección **Memoria y punteros**).

## Ejemplo Comparativo

```c
#include <stdio.h>

// Recibe una copia del valor: no modifica la variable original
void intentar_ajustar_valor(int voltaje) {
    voltaje = 5;
}

// Recibe la dirección de memoria: modifica directamente la variable original
void ajustar_por_referencia(int* ptr_voltaje) {
    *ptr_voltaje = 5;
}

int main(void) {
    int v_actual = 3;

    intentar_ajustar_valor(v_actual);
    printf("Tras paso por valor: %d V\n", v_actual);       // Sigue siendo 3 V

    ajustar_por_referencia(&v_actual);
    printf("Tras paso por referencia: %d V\n", v_actual);  // Cambia a 5 V

    return 0;
}
```

:::{tip} Protección de Entradas con `const`
Cuando pases datos por referencia que la función solo debe leer (sin modificarlos), califica el puntero con `const` para que el compilador impida alteraciones accidentales:

```c
void verificar_rango(const float* lectura, int* es_valido) {
    if (*lectura >= 0.0f && *lectura <= 3.3f) {
        *es_valido = 1;
    } else {
        *es_valido = 0;
    }
}
```
:::


# Cierre Funciones

::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-funciones.html
:width: 100%
:class: iframe-cuestionario-880px
:::

::::