---
title: "Ámbito de Variables y Clases de Almacenamiento"
short_title: "Ámbito de variables"
label: "C-scope"
---

## Ámbito (*Scope*), Tiempo de Vida y Sombreado (*Shadowing*)

En C, los bloques delimitados por llaves `{ ... }` determinan tanto el **ámbito de visibilidad** en el código fuente como el **tiempo de vida** de las variables en la memoria RAM:

1. **Variables Locales:** Declaradas dentro de una función o estructura de control (como `for (int i = 0; ...)`). Solo existen dentro de ese bloque y sus sub-bloques, almacenándose temporalmente en la pila (*stack*).
2. **Variables Globales:** Declaradas fuera de todas las funciones. Permanecen en memoria durante toda la ejecución del programa y son accesibles desde cualquier punto del archivo.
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

:::{warning} Criterio de Ingeniería sobre Variables Globales y Sombreado
En firmware embebido y software modular, evita usar variables globales mutables para comunicar funciones entre sí; prefiere siempre el **paso de parámetros y valores de retorno**. Asimismo, evita reutilizar nombres de variables globales en ámbitos locales (*shadowing*), ya que dificulta la lectura y depuración del código.
:::

---

## Clases de Almacenamiento (*Storage Classes*)

Las clases de almacenamiento permiten controlar explícitamente tanto la visibilidad en el código como la persistencia en memoria RAM:

| Especificador | Ámbito (Visibilidad) | Tiempo de Vida en RAM | Uso Principal |
| :--- | :--- | :--- | :--- |
| **`auto`** | Local al bloque `{ ... }` | Temporal (se destruye al salir del bloque) | Clase por defecto de toda variable local; rara vez se escribe explícitamente. |
| **`static` (local)** | Local a la función | Permanente (toda la ejecución) | Conserva el estado interno de una función entre llamadas sucesivas sin exponer una variable global. |
| **`static` (global)** | Privado al archivo `.c` actual | Permanente (toda la ejecución) | **Encapsulamiento modular:** oculta variables o funciones auxiliares internas para que otros `.c` no puedan acceder a ellas. |
| **`extern`** | Global entre múltiples archivos `.c` | Permanente (toda la ejecución) | Declara que una variable global está definida en otro archivo fuente del proyecto. |

### Ejemplo 1: Estado Persistente Local con `static`

```c
#include <stdio.h>

void registrarLecturaSensor() {
    static int numeroLecturas = 0; // Se inicializa UNA sola vez en RAM estática
    int temporal = 0;              // Variable automática: se reinicia en cada llamada

    numeroLecturas++;
    temporal++;

    printf("Lectura #%d (temporal = %d)\n", numeroLecturas, temporal);
}

int main() {
    registrarLecturaSensor(); // Imprime: Lectura #1 (temporal = 1)
    registrarLecturaSensor(); // Imprime: Lectura #2 (temporal = 1)
    registrarLecturaSensor(); // Imprime: Lectura #3 (temporal = 1)
    return 0;
}
```

### Ejemplo 2: Encapsulamiento Privado en un Módulo `.c`

Complementando la separación entre interfaz (`.h`) e implementación (`.c`), el calificador `static` a nivel de archivo permite ocultar funciones auxiliares que no pertenecen al contrato público:

```c
// sensor.c
#include "sensor.h"

// Variable y función privadas: inaccesibles desde main.c u otros módulos
static uint16_t ultima_calibracion = 1023;

static uint16_t filtrar_ruido(uint16_t crudo) {
    return (crudo > ultima_calibracion) ? ultima_calibracion : crudo;
}

// Función pública declarada en sensor.h
uint16_t adc_a_milivoltios(uint16_t lectura_adc) {
    uint16_t limpio = filtrar_ruido(lectura_adc);
    return (uint16_t)((limpio * 5000UL) / ultima_calibracion);
}
```