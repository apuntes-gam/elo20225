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
Cuando un proyecto se divide en múltiples archivos fuente `.c` y cabeceras `.h` (ver Sección **Funciones y Modularización**), el modificador `static` aplicado a nivel de archivo será la herramienta principal para mantener privadas las variables internas de un módulo, respetando el principio de **ocultamiento de datos**.
:::


# Cierre de Ámbitos de Variables

::::{tip} Práctica en línea
:class: dropdown

:::{note} Instrucciones
**Contador de eventos con persistencia local y control de ámbito**

Implementa la función `registrarEvento(int delta)` para acumular cambios positivos sin utilizar variables globales mutables:

1. Declara dentro de `registrarEvento` una variable local persistente (`static int totalEventos = 0;`) que conserve su valor entre llamadas.
2. Declara una variable local automática (`int pasoActual = delta;`) que se reinicie en cada invocación.
3. Si `pasoActual > 0`, suma `pasoActual` a `totalEventos` e imprime `Delta: <pasoActual> | Acumulado: <totalEventos>\n`. Si `pasoActual <= 0`, omite la suma e imprime `Delta <pasoActual> ignorado (debe ser positivo)\n`.
4. Observa cómo la variable local `totalEventos` declarada en `main()` permanece independiente del estado interno de `registrarEvento`.
:::

:::{iframe} /C-compiler/base-page.html#code=%23include%20%3Cstdio.h%3E%0A%23include%20%3Cstdlib.h%3E%0A%0Avoid%20registrarEvento%28int%20delta%29%20%7B%0A%20%20%20%20%2F%2F%20TODO%3A%20Declara%20%27totalEventos%27%20con%20persistencia%20entre%20llamadas%20%28static%29%0A%20%20%20%20%2F%2F%20TODO%3A%20Declara%20%27pasoActual%27%20con%20tiempo%20de%20vida%20autom%C3%A1tico%0A%0A%20%20%20%20%2F%2F%20TODO%3A%20Si%20pasoActual%20%3E%200%2C%20actualiza%20el%20acumulado%20e%20imprime%3A%0A%20%20%20%20%2F%2F%20%20%20%20%20%20%20printf%28%22Delta%3A%20%25d%20%7C%20Acumulado%3A%20%25d%5Cn%22%2C%20pasoActual%2C%20totalEventos%29%3B%0A%20%20%20%20%2F%2F%20%20%20%20%20%20%20En%20caso%20contrario%2C%20imprime%3A%0A%20%20%20%20%2F%2F%20%20%20%20%20%20%20printf%28%22Delta%20%25d%20ignorado%20%28debe%20ser%20positivo%29%5Cn%22%2C%20pasoActual%29%3B%0A%7D%0A%0Aint%20main%28%29%20%7B%0A%20%20%20%20int%20totalEventos%20%3D%20999%3B%20%2F%2F%20%C3%81mbito%20local%20a%20main%28%29%0A%0A%20%20%20%20registrarEvento%283%29%3B%0A%20%20%20%20registrarEvento%28-2%29%3B%0A%20%20%20%20registrarEvento%285%29%3B%0A%0A%20%20%20%20printf%28%22Variable%20local%20%27totalEventos%27%20en%20main%28%29%3A%20%25d%5Cn%22%2C%20totalEventos%29%3B%0A%0A%20%20%20%20exit%28EXIT_SUCCESS%29%3B%0A%7D
:width: 100%
:class: c-compiler-frame-620px
:::

::::

::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-ambito.html
:width: 100%
:class: iframe-cuestionario-880px
:::

::::