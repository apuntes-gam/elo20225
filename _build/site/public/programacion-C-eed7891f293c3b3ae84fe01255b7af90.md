---
title: "Lenguaje de Programación C"
short_title: "Programación en C"

numbering:
  heading_1: true
  heading_2: true
  heading_3: true
---

## Origen, Características y Evolución

### Descripción General

El **lenguaje C** es un lenguaje de programación de propósito general, compilado, imperativo y procedural. Fue diseñado para ofrecer un equilibrio único entre la expresividad de un lenguaje de alto nivel (estructuras de control, funciones y tipos de datos estructurados) y el control directo sobre el hardware de bajo nivel (acceso explícito a direcciones de memoria, aritmética de punteros y manipulación a nivel de bits).

Gracias a su eficiencia, previsibilidad y cercanía con la arquitectura de computadores, C es el estándar de facto para el desarrollo de sistemas operativos, controladores (*drivers*), motores de bases de datos, compiladores y **firmware para sistemas embebidos y microcontroladores**.

:::::{tip} Características principales

::::{grid} 1 1 3 3

:::{card} Eficiencia
Compilación eficiente a código de máquina, con mínimo consumo de memoria RAM y CPU.
:::

:::{card} Portabilidad
Un mismo código fuente `.c` puede compilarse en Windows, Linux, macOS o microcontroladores.
:::

:::{card} Control de Hardware
Permite manipular direcciones de memoria (punteros) y bits individuales de registros físicos.
:::
::::

:::::

---

### Origen: ¿Dónde y por qué nació?

El lenguaje C nació entre **1969 y 1973** en los **Laboratorios Bell (AT&T)** en Estados Unidos, creado por **Dennis Ritchie** con contribuciones fundamentales de **Ken Thompson**. Su surgimiento estuvo directamente impulsado por el desarrollo del sistema operativo **UNIX**:

1. **Antecedentes ($\text{BCPL} \rightarrow \text{B} \rightarrow \text{C}$):** Ken Thompson había diseñado el lenguaje **B** (inspirado en BCPL) para programar las primeras versiones de UNIX en una minicomputadora PDP-7. Sin embargo, B carecía de un sistema de tipos (trataba todos los datos como una única palabra de máquina) y no lograba aprovechar las capacidades de la nueva arquitectura **PDP-11**, tales como el direccionamiento por bytes y el soporte de punto flotante.
2. **Reescritura del núcleo de UNIX:** Dennis Ritchie evolucionó el lenguaje B incorporando un sistema de tipos (`char`, `int`, `float`, estructuras y punteros), dando origen a **C**. En 1973, el núcleo (*kernel*) de UNIX fue reescrito casi en su totalidad en C, demostrando por primera vez que un sistema operativo completo podía desarrollarse en un lenguaje de alto nivel sin sacrificar rendimiento.

---

### ¿Qué problema solucionó?

Antes de la aparición de C, el software de sistema (sistemas operativos, firmware y controladores de hardware) se escribía casi exclusivamente en **lenguaje ensamblador** (*assembly*):

::::{grid} 1 1 2 2

:::{card} El Dilema Histórico
* **Lenguaje Ensamblador:** Ofrecía máximo rendimiento y acceso total a registros y memoria, pero era **no portable** (atado a un único procesador). Migrar un sistema operativo a otra máquina implicaba reescribirlo desde cero.
* **Lenguajes de Alto Nivel (FORTRAN, COBOL):** Eran portables, pero demasiado abstractos y carecían de mecanismos para manipular direcciones de memoria o registros físicos.
:::

:::{card} La Solución de C
C resolvió la tensión entre **eficiencia** y **portabilidad**. Permitió escribir código de bajo nivel con una traducción casi directa a instrucciones de máquina, pero independiente de la arquitectura. Para trasladar UNIX o cualquier aplicación a un nuevo procesador, bastaba con adaptar el compilador de C a dicha arquitectura y recompilar el código fuente.
:::
::::

---

### Características Principales

* **Acceso directo a memoria mediante punteros:** Permite leer y escribir direcciones físicas o virtuales de memoria, gestionar estructuras dinámicas y comunicarse directamente con registros mapeados en memoria (*MMIO*) de periféricos y microcontroladores.
* **Minimalismo y ejecución *Bare-Metal*:** El núcleo del lenguaje es sumamente compacto. Funcionalidades como entrada/salida (`stdio.h`), gestión de memoria dinámica (`stdlib.h`) o manejo de cadenas (`string.h`) residen en bibliotecas estándar opcionales, permitiendo ejecutar código en microcontroladores **sin sistema operativo**.
* **Tipado estático con flexibilidad:** Exige declarar el tipo de cada variable (`int`, `char`, `float`, `struct`, `enum`), pero otorga libertad mediante conversiones explícitas (*casting*) y operadores bit a bit (`&`, `|`, `^`, `~`, `<<`, `>>`).
* **Gestión transparente de memoria:** El programador controla explícitamente el ciclo de vida y ubicación de los datos (memoria estática, pila o *stack*, y memoria dinámica o *heap*), sin recolección de basura (*garbage collector*) que introduzca pausas o latencias impredecibles en tiempo real.
* **Preprocesador integrado:** Mediante directivas como `#include`, `#define` e `#ifdef`, habilita la compilación condicional para múltiples plataformas de hardware desde una misma base de código.

---

### Evolución Histórica y Estándares

A lo largo de más de cinco décadas, C ha evolucionado mediante estándares internacionales ISO/IEC que han mejorado su portabilidad, seguridad y expresividad sin romper la compatibilidad con el código legado:

| Estándar | Año | Hitos y Aportes Principales |
| :--- | :--- | :--- |
| **K&R C** | 1978 | Publicación del libro *The C Programming Language* por Brian Kernighan y Dennis Ritchie; actuó como especificación informal durante una década. |
| **ANSI C (C89 / C90)** | 1989–1990 | Primera estandarización oficial (`ANSI X3.159-1989` e `ISO/IEC 9899:1990`). Introdujo prototipos de funciones, el calificador `const` y consolidó la biblioteca estándar. |
| **C99** | 1999 | Incorporó tipos enteros de ancho exacto (`<stdint.h>` como `uint8_t`, `int32_t`), comentarios de una línea `//`, declaración de variables en cualquier punto del bloque (ej. `for (int i = 0; ...)`), funciones `inline` y arreglos de longitud variable (VLA). |
| **C11** | 2011 | Añadió soporte nativo para concurrencia y modelo de memoria multihilo (`<threads.h>`, `<stdatomic.h>`), aserciones estáticas (`_Static_assert`) y selección genérica (`_Generic`). |
| **C17 (C18)** | 2018 | Revisión técnica enfocada en corregir defectos y clarificar ambigüedades de C11 sin introducir nueva sintaxis. |
| **C23** | 2024 | Modernizó el lenguaje incorporando `constexpr`, `nullptr`, el tipo booleano nativo `bool` (sin requerir `<stdbool.h>`), literales binarios (`0b1010`), la directiva `#embed` para incrustar recursos binarios y mejoras en seguridad de tipos. |

:::{note} Legado e Influencia en Lenguajes Modernos
Además de mantenerse vigente en sistemas operativos (Linux, Windows, macOS) y sistemas embebidos, C estableció la sintaxis base (llaves `{}`, punto y coma `;`, operadores y estructuras de control) de gran parte de los lenguajes contemporáneos, incluyendo **C++**, **Java**, **C#**, **Objective-C**, **JavaScript**, **Go** y **Rust**.
:::

---

## Fundamentos de Programación y Ciclo de Compilación

### Fundamentos Teóricos

Un computador no entiende texto en español ni instrucciones en C directamente; únicamente ejecuta **código binario (lenguaje de máquina)**. Para transformar nuestro código en un programa ejecutable se atraviesa el siguiente flujo:

```{mermaid}
flowchart LR
    SRC["<b>Código Fuente</b><br/>(programa.c)"] --> PRE["<b>Preprocesador</b><br/>(Directivas #)"]
    PRE --> COMP["<b>Compilador</b><br/>(Código Assembler)"]
    COMP --> ASM["<b>Ensamblador</b><br/>(Código Objeto .o)"]
    ASM --> LINK["<b>Enlazador (Linker)</b><br/>(Bibliotecas estándar)"]
    LINK --> EXE["<b>Ejecutable</b><br/>(Binario listo)"]
```

### Ejemplo: Estructura Mínima de un Programa en C

```c
#include <stdio.h>

// Punto de entrada obligatorio de todo programa en C
int main() {
    printf("Hola, Ingenieria Electronica!\n");
    return 0;
}
```

#### Explicación paso a paso
1. `#include <stdio.h>`: Directiva del preprocesador que inserta la biblioteca estándar de entrada y salida (*Standard Input/Output*), necesaria para usar `printf`.
2. `int main() { ... }`: Función principal donde comienza la ejecución del programa. Las llaves `{}` delimitan su bloque de código.
3. `printf("...\n");`: Envía una cadena de texto a la consola. El carácter de escape `\n` produce un salto de línea. Toda sentencia en C termina obligatoriamente con punto y coma (`;`).
4. `return 0;`: Indica al sistema operativo que el programa finalizó correctamente sin errores.

---

## Variables y Constantes

### Fundamentos Teóricos

* **Variable:** Espacio reservado en la memoria RAM identificado por un nombre simbólico cuyo valor puede cambiar durante la ejecución. En C es obligatorio declarar su tipo de dato antes de usarla.
* **Constante:** Identificador cuyo valor permanece inmutable durante todo el programa.

| Tipo de Dato | Descripción | Tamaño Típico | Especificador `printf`/`scanf` |
| :--- | :--- | :---: | :---: |
| `int` | Número entero con signo | 4 bytes | `%d` o `%i` |
| `float` | Número decimal (precisión simple) | 4 bytes | `%f` |
| `double` | Número decimal (doble precisión) | 8 bytes | `%lf` |
| `char` | Un único carácter ASCII | 1 byte | `%c` |

### Ejemplo: Declaración de Variables y Constantes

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

    return 0;
}
```

#### Explicación paso a paso
* `#define PI 3.14159`: Antes de compilar, el preprocesador reemplaza textualmente cada aparición de `PI` por `3.14159` (no ocupa memoria RAM).
* `const int VOLTAJE_NOMINAL = 5;`: Crea una variable entera de solo lectura; si intentas modificarla después, el compilador marcará un error.
* `%.2f`: El modificador `.2` indica a `printf` que muestre exactamente 2 cifras decimales.

---

## Entornos de Desarrollo (IDEs) y Compiladores

Para desarrollar en C se requiere un **compilador** (como **GCC / MinGW** en Windows, **GCC** en Linux o **Clang** en macOS) y un **editor o IDE** (como **Visual Studio Code**, **Code::Blocks** o **Dev-C++**).

:::{tip} Flujo de trabajo en terminal con GCC
Si escribes tu código en un archivo llamado `main.c`, puedes compilarlo y ejecutarlo manualmente desde la terminal mediante:
```bash
gcc main.c -o programa
./programa
```
:::

---

## Primeros Pasos — Entrada y Salida Estándar

### Fundamentos Teóricos

Para interactuar con el usuario por consola utilizamos dos funciones de `<stdio.h>`:
* `printf()`: Imprime datos formateados en pantalla.
* `scanf()`: Lee datos ingresados por teclado y los guarda en una variable. Requiere anteponer el operador de dirección `&` (*ampersand*) al nombre de la variable para indicarle en qué celda de memoria debe almacenar el dato.

### Ejemplo: Lectura y Cálculo de Área de un Rectángulo

```c
#include <stdio.h>

int main() {
    float base, altura, area;

    printf("Ingrese la base del rectangulo: ");
    scanf("%f", &base);

    printf("Ingrese la altura del rectangulo: ");
    scanf("%f", &altura);

    area = base * altura;

    printf("El area resultante es: %.2f unidades cuadradas\n", area);
    return 0;
}
```

#### Explicación paso a paso
* `scanf("%f", &base);`: Espera a que el usuario escriba un número decimal, lo convierte a formato `float` y lo deposita directamente en la dirección de memoria de `base` (`&base`).
* Sin el símbolo `&`, `scanf` interpretaría el contenido basura de `base` como una dirección de memoria, provocando un fallo crítico (*Segmentation Fault*).

---

## Operadores en C

### Fundamentos Teóricos

Los operadores permiten construir expresiones matemáticas, comparaciones y evaluaciones lógicas:

::::{tab-set}
:::{tab-item} Aritméticos y Asignación
* **Básicos:** `+` (suma), `-` (resta), `*` (multiplicación), `/` (división), `%` (módulo o residuo entero).
* **Asignación compuesta:** `x += 5` equivale a `x = x + 5` (aplica también para `-=`, `*=`, `/=`, `%=`).
* **Incremento/Decremento:** `i++` (post-incremento) y `++i` (pre-incremento).
:::

:::{tab-item} Relacionales y Lógicos
* **Relacionales (devuelven `1` si es verdadero, `0` si es falso):** `==` (igual a), `!=` (distinto de), `>` (mayor), `<` (menor), `>=` (mayor o igual), `<=` (menor o igual).
* **Lógicos:** `&&` (AND lógico), `||` (OR lógico), `!` (NOT lógico).
:::
::::

### Ejemplo: Operadores Aritméticos, Módulo y Lógicos

```c
#include <stdio.h>

int main() {
    int a = 17, b = 5;
    int cociente = a / b;   // División entera: descarta decimales -> 3
    int residuo = a % b;    // Resto de dividir 17 entre 5 -> 2

    int contador = 10;
    contador += 5;          // Ahora contador vale 15
    contador++;             // Ahora contador vale 16

    int enRango = (contador >= 10) && (contador <= 20); // Verdadero (1)

    printf("17 / 5 = %d con residuo %d\n", cociente, residuo);
    printf("Contador final: %d | ¿En rango [10,20]?: %d\n", contador, enRango);

    return 0;
}
```

#### Explicación paso a paso
* Cuando ambos operandos de `/` son enteros (`int`), C realiza una **división entera** truncando la parte decimal (`17 / 5 = 3`).
* El operador módulo `%` solo funciona con números enteros y es sumamente útil para verificar paridad (`n % 2 == 0`) o ciclos periódicos.

---

## Estructuras Condicionales (`if`, `else if`, `else`)

### Fundamentos Teóricos

Las estructuras condicionales permiten que el programa tome decisiones y ejecute distintos bloques de instrucciones dependiendo de si una condición lógica se cumple (distinta de cero) o no (igual a cero).

### Ejemplo: Sistema de Alerta de Temperatura

```c
#include <stdio.h>

int main() {
    float temperatura;

    printf("Ingrese temperatura del motor (°C): ");
    scanf("%f", &temperatura);

    if (temperatura < 0.0f) {
        printf("ALERTA: Riesgo de congelamiento.\n");
    } else if (temperatura <= 75.0f) {
        printf("ESTADO NORMAL: Temperatura optima de operacion.\n");
    } else if (temperatura <= 95.0f) {
        printf("PRECAUCION: Encendiendo ventilador auxiliar.\n");
    } else {
        printf("PELIGRO CRITICO: Apagando motor por sobrecalentamiento.\n");
    }

    return 0;
}
```

#### Explicación paso a paso
1. El programa evalúa las condiciones de arriba hacia abajo.
2. En cuanto encuentra la **primera condición verdadera**, ejecuta su bloque `{ ... }` y salta automáticamente al final de toda la estructura `if-else`, ignorando las ramas restantes.
3. El bloque `else` final actúa como caso por defecto si ninguna condición anterior fue verdadera.

---

## Bucles y Ciclos Repetitivos (`while`, `do-while`, `for`)

### Fundamentos Teóricos

Los bucles permiten repetir un bloque de código múltiples veces sin duplicar instrucciones:

* **`while`:** Evalúa la condición **antes** de entrar al ciclo. Puede ejecutarse $0$ o más veces.
* **`do-while`:** Ejecuta el bloque **al menos una vez** y evalúa la condición al final (ideal para validar entradas de usuario o menús).
* **`for`:** Compacta inicialización, condición de parada y actualización en una sola línea; se usa cuando se conoce de antemano el número de iteraciones.

### Ejemplo Comparativo de los Tres Ciclos

::::{tab-set}
:::{tab-item} Ciclo `for`
```c
#include <stdio.h>

int main() {
    int suma = 0;
    // Suma los números del 1 al 10
    for (int i = 1; i <= 10; i++) {
        suma += i;
    }
    printf("La suma de 1 a 10 es: %d\n", suma);
    return 0;
}
```
:::

:::{tab-item} Ciclo `while`
```c
#include <stdio.h>

int main() {
    int bateria = 100;
    while (bateria > 20) {
        printf("Operando... Bateria al %d%%\n", bateria);
        bateria -= 25;
    }
    printf("Bateria baja (%d%%). Deteniendo sistema.\n", bateria);
    return 0;
}
```
:::

:::{tab-item} Ciclo `do-while`
```c
#include <stdio.h>

int main() {
    int voltaje;
    do {
        printf("Ingrese un voltaje positivo (V): ");
        scanf("%d", &voltaje);
    } while (voltaje <= 0); // Repite si el dato es inválido

    printf("Voltaje valido aceptado: %d V\n", voltaje);
    return 0;
}
```
:::
::::

#### Explicación paso a paso
* En el bucle `for`, `int i = 1` se ejecuta una única vez al inicio; luego se verifica `i <= 10`, se ejecuta el cuerpo y finalmente se ejecuta `i++` antes de la siguiente vuelta.
* En el bucle `do-while`, observa que lleva un punto y coma (`;`) al final de `while (voltaje <= 0);`.

---

## Selección Múltiple (`switch`)

### Fundamentos Teóricos

La sentencia `switch` evalúa una expresión entera o de tipo carácter (`int` o `char`) y salta directamente a la etiqueta `case` que coincida con su valor. Es mucho más legible que múltiples `if-else if` cuando se construyen menús de opciones o máquinas de estado.

### Ejemplo: Menú de Control de un Actuador

```c
#include <stdio.h>

int main() {
    char comando;

    printf("Seleccione comando [A: Avanzar | R: Retroceder | P: Parar]: ");
    scanf(" %c", &comando); // El espacio antes de %c ignora saltos de línea previos

    switch (comando) {
        case 'A':
        case 'a':
            printf("Motor girando hacia ADELANTE.\n");
            break;
        case 'R':
        case 'r':
            printf("Motor girando en REVERSA.\n");
            break;
        case 'P':
        case 'p':
            printf("Motor DETENIDO.\n");
            break;
        default:
            printf("Error: Comando '%c' no reconocido.\n", comando);
            break;
    }

    return 0;
}
```

#### Explicación paso a paso
* `break;`: Es indispensable al final de cada caso para salir del `switch`. Si se omite, ocurre el efecto *fall-through* y se ejecutarán también las instrucciones de los casos inferiores (lo cual aprovechamos intencionalmente para agrupar `'A'` mayúscula y `'a'` minúscula).
* `default:`: Se ejecuta si el valor de `comando` no coincide con ningún `case`.

---

## Funciones y Modularización

### Fundamentos Teóricos

Una **función** es un bloque de código independiente y reutilizable que realiza una tarea específica. Puede recibir datos de entrada (**parámetros**) y devolver un resultado (**valor de retorno**). Si no devuelve ningún resultado, su tipo de retorno se declara como `void`.

### Ejemplo: Función para Calcular Resistencia Equivalente en Paralelo

```c
#include <stdio.h>

// 1. Prototipo de la función (declara su firma antes de main)
float resistenciaParalelo(float r1, float r2);

int main() {
    float res1 = 100.0f, res2 = 220.0f;

    // 2. Llamada (invocación) a la función pasando argumentos
    float rEq = resistenciaParalelo(res1, res2);

    printf("R1 = %.1f Ohm, R2 = %.1f Ohm -> R_eq = %.2f Ohm\n", res1, res2, rEq);
    return 0;
}

// 3. Definición (implementación) de la función
float resistenciaParalelo(float r1, float r2) {
    float resultado = (r1 * r2) / (r1 + r2);
    return resultado;
}
```

#### Explicación paso a paso
1. **Prototipo:** Informa al compilador el nombre de la función, el tipo de dato que retorna (`float`) y los tipos de sus parámetros antes de que sea invocada dentro de `main()`.
2. **Paso por valor:** Al llamar a `resistenciaParalelo(res1, res2)`, se copian los valores `100.0` y `220.0` en los parámetros locales `r1` y `r2`.
3. `return resultado;`: Devuelve el valor calculado al punto donde se invocó la función y libera las variables locales de la función.

---

## Recursividad (*Recursion*)

### Fundamentos Teóricos

La **recursividad** ocurre cuando una función se invoca a sí misma para resolver un problema dividiéndolo en una versión más pequeña del mismo problema. Toda función recursiva exige dos elementos:
1. **Caso base:** Condición que detiene las llamadas recursivas y retorna un resultado directo.
2. **Caso recursivo:** Llamada a la misma función modificando el argumento para acercarse al caso base.

### Ejemplo: Cálculo Recursivo del Factorial ($n!$)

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

#### Explicación paso a paso
* Al llamar a `factorial(5)`, la ejecución apila las llamadas pendientes: $5 \times \text{factorial}(4) \rightarrow 4 \times \text{factorial}(3) \rightarrow 3 \times \text{factorial}(2) \rightarrow 2 \times \text{factorial}(1)$.
* Cuando llega a `n == 1`, se activa el caso base retornando `1`, y las llamadas se resuelven en cascada inversa: $2 \times 1 = 2 \rightarrow 3 \times 2 = 6 \rightarrow 4 \times 6 = 24 \rightarrow 5 \times 24 = 120$.

---

## Clases de Almacenamiento (*Storage Classes*)

### Fundamentos Teóricos

Las clases de almacenamiento determinan el **ámbito (visibilidad)**, el **tiempo de vida** y la **ubicación en memoria** de las variables:

* `auto`: Clase por defecto de toda variable local; se crea al entrar al bloque y se destruye al salir.
* `static`: Si se aplica a una variable local, **conserva su valor entre llamadas sucesivas** a la función (se almacena en el segmento de datos estáticos en lugar del *stack*). Si se aplica a una variable global o función, restringe su visibilidad únicamente al archivo `.c` actual.
* `extern`: Indica que una variable global está definida en otro archivo fuente del proyecto.
* `register`: Sugiere al compilador alojar una variable local de uso muy frecuente directamente en un registro interno de la CPU.

### Ejemplo: Contador de Invocaciones con `static`

```c
#include <stdio.h>

void registrarLecturaSensor() {
    static int numeroLecturas = 0; // Se inicializa UNA sola vez en todo el programa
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

#### Explicación paso a paso
* Aunque `numeroLecturas` está declarada dentro de `registrarLecturaSensor()`, gracias al modificador `static` no se destruye cuando la función termina, recordando cuántas veces ha sido llamada.

---

## Arreglos Unidimensionales (*Arrays*)

### Fundamentos Teóricos

Un **arreglo** es una colección finita de elementos del **mismo tipo de dato** almacenados en posiciones **contiguas de memoria**. En C, los índices siempre comienzan en `0` y llegan hasta `N - 1`, donde `N` es el tamaño del arreglo.

### Ejemplo: Almacenamiento y Promedio de Muestras de un Sensor

```c
#include <stdio.h>

#define NUM_MUESTRAS 5

int main() {
    float voltajes[NUM_MUESTRAS] = {3.30f, 3.28f, 3.31f, 3.29f, 3.32f};
    float suma = 0.0f;

    for (int i = 0; i < NUM_MUESTRAS; i++) {
        printf("Muestra [%d]: %.2f V\n", i, voltajes[i]);
        suma += voltajes[i];
    }

    float promedio = suma / NUM_MUESTRAS;
    printf("Voltaje promedio: %.3f V\n", promedio);

    return 0;
}
```

#### Explicación paso a paso
* `float voltajes[5]` reserva $5 \times 4 = 20\text{ bytes}$ consecutivos en memoria.
* El primer elemento es `voltajes[0]` (`3.30f`) y el último es `voltajes[4]` (`3.32f`). Acceder a `voltajes[5]` provocaría leer memoria fuera de los límites del arreglo.

---

## Matrices (Arreglos Bidimensionales)

### Fundamentos Teóricos

Una **matriz** organiza los datos en dos dimensiones: **filas** y **columnas** (`tipo nombre[FILAS][COLUMNAS];`). Para recorrerla completamente se utilizan dos ciclos `for` anidados: el ciclo externo controla el índice de fila (`i`) y el ciclo interno controla el índice de columna (`j`).

### Ejemplo: Matriz de 2 Filas por 3 Columnas

```c
#include <stdio.h>

#define FILAS 2
#define COLUMNAS 3

int main() {
    int matriz[FILAS][COLUMNAS] = {
        {10, 20, 30}, // Fila 0
        {40, 50, 60}  // Fila 1
    };

    printf("Contenido de la matriz (%dx%d):\n", FILAS, COLUMNAS);

    for (int i = 0; i < FILAS; i++) {
        for (int j = 0; j < COLUMNAS; j++) {
            printf("%4d ", matriz[i][j]); // %4d alinea cada número a 4 espacios
        }
        printf("\n"); // Salto de línea al terminar cada fila
    }

    return 0;
}
```

#### Explicación paso a paso
1. Cuando `i = 0`, el bucle interno recorre `j = 0, 1, 2`, imprimiendo `10 20 30`.
2. Al finalizar el bucle interno, `printf("\n")` baja el cursor a la siguiente línea.
3. Luego `i` pasa a `1` y el bucle interno imprime `40 50 60`, visualizando la estructura tabular en consola.