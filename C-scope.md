---
title: "Ámbito de Variables y Clases de Almacenamiento"
short_title: "Ámbito de variables"
label: "C-scope"
---

# Ámbito (*Scope*) y Sombreado (*Shadowing*)

Una vez que sabemos declarar variables y constantes en memoria, el siguiente paso es comprender **dónde son visibles** dentro del código fuente (**ámbito** o *scope*) y **durante cuánto tiempo permanecen reservadas en RAM** (**tiempo de vida** o *lifetime*).

En C, los bloques delimitados por llaves `{ ... }` (como el cuerpo de `main()` o un sub-bloque interno) determinan estas reglas:

1. **Variables Locales:** Declaradas dentro de un bloque `{ ... }` o función. Solo existen y son accesibles dentro de ese bloque y sus sub-bloques, almacenándose temporalmente en la pila (*stack*).
2. **Variables Globales:** Declaradas fuera de todas las funciones. Permanecen en memoria durante toda la ejecución del programa y son accesibles desde cualquier punto del archivo.
3. **Sombreado (*Shadowing*):** Si un bloque declara una variable local con el mismo nombre que una global, **la variable local tiene prioridad** dentro de ese bloque y oculta temporalmente a la global.

```c
#include <stdio.h>

int i, j; // Variables globales: visibles en todo el archivo

void prueba() {
    int i;    // Variable local a prueba(): oculta a la 'i' global (shadowing)
    i = 20;   // Modifica la 'i' local
    j = 12;   // Modifica la 'j' global (no existe 'j' local aquí)
}

int main() {
    int j;    // Variable local a main(): oculta a la 'j' global
    i = 23;   // Modifica la 'i' global
    j = 100;  // Modifica la 'j' local de main()

    prueba();

    // Aquí 'i' global sigue valiendo 23 y 'j' local de main() sigue valiendo 100
    printf("i global = %d | j local de main = %d\n", i, j);
    return 0;
}
```

:::{warning} Criterio de Ingeniería sobre Variables Globales y Sombreado
En firmware embebido y software modular, evita usar variables globales mutables para comunicar distintas partes del programa entre sí; más adelante veremos cómo pasar datos de forma segura mediante parámetros de funciones. Asimismo, evita reutilizar nombres de variables globales en ámbitos locales (*shadowing*), ya que dificulta la lectura y depuración del código.
:::

---

# Clases de Almacenamiento (*Storage Classes*)

Las clases de almacenamiento permiten controlar explícitamente tanto la visibilidad en el código como la persistencia en memoria RAM:

| Especificador | Ámbito (Visibilidad) | Tiempo de Vida en RAM | Uso Principal |
| :--- | :--- | :--- | :--- |
| **`auto`** | Local al bloque `{ ... }` | Temporal (se destruye al salir del bloque) | Clase por defecto de toda variable local; rara vez se escribe explícitamente. |
| **`static` (local)** | Local al bloque / función | Permanente (toda la ejecución) | Conserva el estado interno de una variable local entre ejecuciones sucesivas sin exponer una variable global. |
| **`static` (global)** | Privado al archivo `.c` actual | Permanente (toda la ejecución) | **Encapsulamiento modular:** oculta variables o rutinas auxiliares internas para que otros archivos `.c` no puedan acceder a ellas. |
| **`extern`** | Global entre múltiples archivos `.c` | Permanente (toda la ejecución) | Declara que una variable global está definida en otro archivo fuente del proyecto. |

## Ejemplo: Estado Persistente Local con `static`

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

:::{tip} Conexión con el Diseño Modular (`.h` / `.c`)
Cuando dividamos un proyecto en múltiples archivos fuente `.c` y cabeceras `.h` (en la sección de **Funciones y Modularización**), el modificador `static` aplicado a nivel de archivo será nuestra herramienta principal para mantener privadas las variables internas de un módulo, respetando el principio de **ocultamiento de información**.
:::


# Cierre de Ámbitos de Variables

::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-ambito.html
:width: 100%
:class: iframe-auto
:::

::::