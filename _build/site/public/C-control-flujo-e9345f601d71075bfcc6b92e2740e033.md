---
title: "Primer programa"
short_title: "Primer programa"
---

# Primeros Pasos — Entrada y Salida Estándar

Para interactuar con el usuario por consola utilizamos dos funciones de `<stdio.h>`:
* `printf()`: Imprime datos formateados en pantalla.
* `scanf()`: Lee datos ingresados por teclado y los guarda en una variable. Requiere anteponer el operador de dirección `&` (*ampersand*) al nombre de la variable para indicarle en qué celda de memoria debe almacenar el dato.

## Ejemplo: Lectura y Cálculo de Área de un Rectángulo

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

### Explicación paso a paso
* `scanf("%f", &base);`: Espera a que el usuario escriba un número decimal, lo convierte a formato `float` y lo deposita directamente en la dirección de memoria de `base` (`&base`).
* Sin el símbolo `&`, `scanf` interpretaría el contenido basura de `base` como una dirección de memoria, provocando un fallo crítico (*Segmentation Fault*).

---

# Operadores en C

## Fundamentos Teóricos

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

## Ejemplo: Operadores Aritméticos, Módulo y Lógicos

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

### Explicación paso a paso
* Cuando ambos operandos de `/` son enteros (`int`), C realiza una **división entera** truncando la parte decimal (`17 / 5 = 3`).
* El operador módulo `%` solo funciona con números enteros y es sumamente útil para verificar paridad (`n % 2 == 0`) o ciclos periódicos.

---

# Estructuras Condicionales (`if`, `else if`, `else`)

## Fundamentos Teóricos

Las estructuras condicionales permiten que el programa tome decisiones y ejecute distintos bloques de instrucciones dependiendo de si una condición lógica se cumple (distinta de cero) o no (igual a cero).

## Ejemplo: Sistema de Alerta de Temperatura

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

### Explicación paso a paso
1. El programa evalúa las condiciones de arriba hacia abajo.
2. En cuanto encuentra la **primera condición verdadera**, ejecuta su bloque `{ ... }` y salta automáticamente al final de toda la estructura `if-else`, ignorando las ramas restantes.
3. El bloque `else` final actúa como caso por defecto si ninguna condición anterior fue verdadera.

---

# Bucles y Ciclos Repetitivos (`while`, `do-while`, `for`)

## Fundamentos Teóricos

Los bucles permiten repetir un bloque de código múltiples veces sin duplicar instrucciones:

* **`while`:** Evalúa la condición **antes** de entrar al ciclo. Puede ejecutarse $0$ o más veces.
* **`do-while`:** Ejecuta el bloque **al menos una vez** y evalúa la condición al final (ideal para validar entradas de usuario o menús).
* **`for`:** Compacta inicialización, condición de parada y actualización en una sola línea; se usa cuando se conoce de antemano el número de iteraciones.

## Ejemplo Comparativo de los Tres Ciclos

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

### Explicación paso a paso
* En el bucle `for`, `int i = 1` se ejecuta una única vez al inicio; luego se verifica `i <= 10`, se ejecuta el cuerpo y finalmente se ejecuta `i++` antes de la siguiente vuelta.
* En el bucle `do-while`, observa que lleva un punto y coma (`;`) al final de `while (voltaje <= 0);`.

---

# Selección Múltiple (`switch`)

## Fundamentos Teóricos

La sentencia `switch` evalúa una expresión entera o de tipo carácter (`int` o `char`) y salta directamente a la etiqueta `case` que coincida con su valor. Es mucho más legible que múltiples `if-else if` cuando se construyen menús de opciones o máquinas de estado.

## Ejemplo: Menú de Control de un Actuador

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

### Explicación paso a paso
* `break;`: Es indispensable al final de cada caso para salir del `switch`. Si se omite, ocurre el efecto *fall-through* y se ejecutarán también las instrucciones de los casos inferiores (lo cual aprovechamos intencionalmente para agrupar `'A'` mayúscula y `'a'` minúscula).
* `default:`: Se ejecuta si el valor de `comando` no coincide con ningún `case`.

---

# Funciones y Modularización

## Fundamentos Teóricos

Una **función** es un bloque de código independiente y reutilizable que realiza una tarea específica. Puede recibir datos de entrada (**parámetros**) y devolver un resultado (**valor de retorno**). Si no devuelve ningún resultado, su tipo de retorno se declara como `void`.

## Ejemplo: Función para Calcular Resistencia Equivalente en Paralelo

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

### Explicación paso a paso
1. **Prototipo:** Informa al compilador el nombre de la función, el tipo de dato que retorna (`float`) y los tipos de sus parámetros antes de que sea invocada dentro de `main()`.
2. **Paso por valor:** Al llamar a `resistenciaParalelo(res1, res2)`, se copian los valores `100.0` y `220.0` en los parámetros locales `r1` y `r2`.
3. `return resultado;`: Devuelve el valor calculado al punto donde se invocó la función y libera las variables locales de la función.

---

# Recursividad (*Recursion*)

## Fundamentos Teóricos

La **recursividad** ocurre cuando una función se invoca a sí misma para resolver un problema dividiéndolo en una versión más pequeña del mismo problema. Toda función recursiva exige dos elementos:
1. **Caso base:** Condición que detiene las llamadas recursivas y retorna un resultado directo.
2. **Caso recursivo:** Llamada a la misma función modificando el argumento para acercarse al caso base.

## Ejemplo: Cálculo Recursivo del Factorial ($n!$)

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

### Explicación paso a paso
* Al llamar a `factorial(5)`, la ejecución apila las llamadas pendientes: $5 \times \text{factorial}(4) \rightarrow 4 \times \text{factorial}(3) \rightarrow 3 \times \text{factorial}(2) \rightarrow 2 \times \text{factorial}(1)$.
* Cuando llega a `n == 1`, se activa el caso base retornando `1`, y las llamadas se resuelven en cascada inversa: $2 \times 1 = 2 \rightarrow 3 \times 2 = 6 \rightarrow 4 \times 6 = 24 \rightarrow 5 \times 24 = 120$.

---

# Clases de Almacenamiento (*Storage Classes*)

## Fundamentos Teóricos

Las clases de almacenamiento determinan el **ámbito (visibilidad)**, el **tiempo de vida** y la **ubicación en memoria** de las variables:

* `auto`: Clase por defecto de toda variable local; se crea al entrar al bloque y se destruye al salir.
* `static`: Si se aplica a una variable local, **conserva su valor entre llamadas sucesivas** a la función (se almacena en el segmento de datos estáticos en lugar del *stack*). Si se aplica a una variable global o función, restringe su visibilidad únicamente al archivo `.c` actual.
* `extern`: Indica que una variable global está definida en otro archivo fuente del proyecto.
* `register`: Sugiere al compilador alojar una variable local de uso muy frecuente directamente en un registro interno de la CPU.

## Ejemplo: Contador de Invocaciones con `static`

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

### Explicación paso a paso
* Aunque `numeroLecturas` está declarada dentro de `registrarLecturaSensor()`, gracias al modificador `static` no se destruye cuando la función termina, recordando cuántas veces ha sido llamada.

---

# Arreglos Unidimensionales (*Arrays*)

## Fundamentos Teóricos

Un **arreglo** es una colección finita de elementos del **mismo tipo de dato** almacenados en posiciones **contiguas de memoria**. En C, los índices siempre comienzan en `0` y llegan hasta `N - 1`, donde `N` es el tamaño del arreglo.

## Ejemplo: Almacenamiento y Promedio de Muestras de un Sensor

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

### Explicación paso a paso
* `float voltajes[5]` reserva $5 \times 4 = 20\text{ bytes}$ consecutivos en memoria.
* El primer elemento es `voltajes[0]` (`3.30f`) y el último es `voltajes[4]` (`3.32f`). Acceder a `voltajes[5]` provocaría leer memoria fuera de los límites del arreglo.

---

# Matrices (Arreglos Bidimensionales)

## Fundamentos Teóricos

Una **matriz** organiza los datos en dos dimensiones: **filas** y **columnas** (`tipo nombre[FILAS][COLUMNAS];`). Para recorrerla completamente se utilizan dos ciclos `for` anidados: el ciclo externo controla el índice de fila (`i`) y el ciclo interno controla el índice de columna (`j`).

## Ejemplo: Matriz de 2 Filas por 3 Columnas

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

### Explicación paso a paso
1. Cuando `i = 0`, el bucle interno recorre `j = 0, 1, 2`, imprimiendo `10 20 30`.
2. Al finalizar el bucle interno, `printf("\n")` baja el cursor a la siguiente línea.
3. Luego `i` pasa a `1` y el bucle interno imprime `40 50 60`, visualizando la estructura tabular en consola.