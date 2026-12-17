---
title: "Estructuras de control de flujo"
short_title: "Control de flujo"
label: "C-control-flujo"
---

# Control de flujo

## Condicionales: `if`, `else if`, `else`

Las estructuras condicionales permiten que el programa tome decisiones y ejecute distintos bloques de instrucciones dependiendo de si una condición lógica se cumple (distinta de cero) o no (igual a cero).

### Ejemplo: Sistema de Alerta de Temperatura

```c
#include <stdio.h>
#include <stdlib.h>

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

    exit(EXIT_SUCCESS);
}
```

:::{note} Explicación paso a paso
1. El programa evalúa las condiciones de arriba hacia abajo.
2. En cuanto encuentra la **primera condición verdadera**, ejecuta su bloque `{ ... }` y salta automáticamente al final de toda la estructura `if-else`, ignorando las ramas restantes.
3. El bloque `else` final actúa como caso por defecto si ninguna condición anterior fue verdadera.
:::

---

## Selección Múltiple (`switch`)

La sentencia `switch` evalúa una expresión entera o de tipo carácter (`int` o `char`) y salta directamente a la etiqueta `case` que coincida con su valor. Resulta mucho más legible que múltiples `if-else if` cuando se construyen menús de opciones o máquinas de estado.

### Ejemplo: Menú de Control de un Actuador

```c
#include <stdio.h>
#include <stdlib.h>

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

    exit(EXIT_SUCCESS);
}
```

:::{note} Explicación paso a paso
* `break;`: Es indispensable al final de cada caso para salir del `switch`. Si se omite, ocurre el efecto *fall-through* y se ejecutarán también las instrucciones de los casos inferiores (lo cual aprovechamos intencionalmente para agrupar `'A'` mayúscula y `'a'` minúscula).
* `default:`: Se ejecuta si el valor de `comando` no coincide con ningún `case`.
:::

---

## Cierre Estructuras Condicionales

::::{tip} Práctica en línea
:class: dropdown

:::{note} Instrucciones
**Controlador de modo y alerta térmica de un motor**

Lee desde `stdin` una letra correspondiente al modo de operación (`modo`) y una temperatura en °C (`temperatura`), y completa el programa siguiendo dos etapas:

1. **Selección del modo con `switch`:**  
   Acepta mayúsculas y minúsculas agrupando los casos con *fall-through* y cerrando cada bloque con `break;`:
   * `'N'` / `'n'`: define `umbralAlerta = 75.0f;` e imprime `Modo seleccionado: NORMAL (umbral: 75.0 C)`.
   * `'E'` / `'e'`: define `umbralAlerta = 65.0f;` e imprime `Modo seleccionado: ECO (umbral: 65.0 C)`.
   * `'T'` / `'t'`: define `umbralAlerta = 90.0f;` e imprime `Modo seleccionado: TURBO (umbral: 90.0 C)`.
   * `default`: imprime `Error: Modo '<modo>' no reconocido.` y asigna `modoValido = 0;` para omitir la evaluación térmica.

2. **Clasificación de temperatura con `if / else if / else`:**  
   Solo si `modoValido` es distinto de cero, evalúa `temperatura` de arriba hacia abajo:
   * `< 0.0f`: `ALERTA: Riesgo de congelamiento.`
   * `<= umbralAlerta`: `ESTADO NORMAL: Operacion segura.`
   * `<= 100.0f`: `PRECAUCION: Ventilador auxiliar activado.`
   * Mayor que `100.0f`: `PELIGRO CRITICO: Apagando sistema.`

**Casos de prueba recomendados para `stdin`:**
* `e` y `70.5` $\rightarrow$ `Modo seleccionado: ECO (umbral: 65.0 C)` / `PRECAUCION: Ventilador auxiliar activado.`
* `T` y `85` $\rightarrow$ `Modo seleccionado: TURBO (umbral: 90.0 C)` / `ESTADO NORMAL: Operacion segura.`
* `n` y `-5` $\rightarrow$ `Modo seleccionado: NORMAL (umbral: 75.0 C)` / `ALERTA: Riesgo de congelamiento.`
* `x` y `50` $\rightarrow$ `Error: Modo 'x' no reconocido.`
* `N` y `105` $\rightarrow$ `Modo seleccionado: NORMAL (umbral: 75.0 C)` / `PELIGRO CRITICO: Apagando sistema.`
:::

:::{iframe} /C-compiler/base-page.html#code=%23include%20%3Cstdio.h%3E%0A%23include%20%3Cstdlib.h%3E%0A%0Aint%20main()%20%7B%0A%20%20%20%20char%20modo%3B%0A%20%20%20%20float%20temperatura%3B%0A%20%20%20%20float%20umbralAlerta%20%3D%200.0f%3B%0A%20%20%20%20int%20modoValido%20%3D%201%3B%0A%0A%20%20%20%20%2F%2F%20Espacio%20antes%20de%20%25c%20para%20omitir%20saltos%20de%20l%C3%ADnea%20previos%0A%20%20%20%20scanf(%22%20%25c%22%2C%20%26modo)%3B%0A%20%20%20%20%20%20%0A%20%20%20%20scanf(%22%25f%22%2C%20%26temperatura)%3B%0A%0A%20%20%20%20%2F%2F%201.%20TODO%3A%20Implementa%20switch%20(modo)%20con%20casos%20%0A%20%20%20%20%2F%2F%20%20%20%20%20%20%20%20%20%20'N'%2F'n'%2C%20'E'%2F'e'%2C%20'T'%2F't'%20y%20default.%0A%20%20%20%20%2F%2F%20%20%20%20%20%20%20%20%20%20Recuerda%20usar%20break%3B%20y%20poner%20%0A%20%20%20%20%2F%2F%20%20%20%20%20%20%20%20%20%20modoValido%20%3D%200%20en%20default.%0A%0A%20%20%20%20%2F%2F%202.%20TODO%3A%20Si%20modoValido%20es%20verdadero%2C%20eval%C3%BAa%20%0A%20%20%20%20%2F%2F%20%20%20%20%20%20%20%20%20%20temperatura%20con%20if%20%2F%20else%20if%20%2F%20else%0A%20%20%20%20%2F%2F%20%20%20%20%20%20%20%20%20%20usando%20umbralAlerta%20como%20l%C3%ADmite%20de%20%0A%20%20%20%20%2F%2F%20%20%20%20%20%20%20%20%20%20operaci%C3%B3n%20segura.%0A%0A%20%20%20%20exit(EXIT_SUCCESS)%3B%0A%7D&stdin=e%0A70.5
:width: 100%
:class: c-compiler-frame-620px
:::

::::


::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-condicionales.html
:width: 100%
:class: iframe-cuestionario-880px
:::

::::

---

# Bucles y Ciclos Repetitivos (`while`, `do-while`, `for`)

Los bucles permiten repetir un bloque de código múltiples veces sin duplicar instrucciones:

* **`while`:** Evalúa la condición **antes** de entrar al ciclo. Puede ejecutarse $0$ o más veces.
* **`do-while`:** Ejecuta el bloque **al menos una vez** y evalúa la condición al final (ideal para validar entradas de usuario o menús).
* **`for`:** Compacta inicialización, condición de parada y actualización en una sola línea; se usa cuando se conoce de antemano el número de iteraciones.

## Ejemplo Comparativo de los Tres Ciclos

::::{tab-set}
:::{tab-item} Ciclo `for`
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int suma = 0;
    // Suma los números del 1 al 10
    for (int i = 1; i <= 10; i++) {
        suma += i;
    }
    printf("La suma de 1 a 10 es: %d\n", suma);
    exit(EXIT_SUCCESS);
}
```
:::

:::{tab-item} Ciclo `while`
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int bateria = 100;
    while (bateria > 20) {
        printf("Operando... Bateria al %d%%\n", bateria);
        bateria -= 25;
    }
    printf("Bateria baja (%d%%). Deteniendo sistema.\n", bateria);
    exit(EXIT_SUCCESS);
}
```
:::

:::{tab-item} Ciclo `do-while`
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int voltaje;
    do {
        printf("Ingrese un voltaje positivo (V): ");
        scanf("%d", &voltaje);
    } while (voltaje <= 0); // Repite si el dato es inválido

    printf("Voltaje valido aceptado: %d V\n", voltaje);
    exit(EXIT_SUCCESS);
}
```
:::
::::

:::{note} Explicación paso a paso
* En el bucle `for`, `int i = 1` se ejecuta una única vez al inicio; luego se verifica `i <= 10`, se ejecuta el cuerpo y finalmente se ejecuta `i++` antes de la siguiente vuelta.
* En el bucle `do-while`, observa que lleva un punto y coma (`;`) al final de `while (voltaje <= 0);`.
:::

## Cierre Ciclos Repetitivos

::::{tip} Práctica en línea
:class: dropdown

:::{note} Instrucciones
**Monitor de muestreo y autonomía de batería de un nodo sensor**

Completa las tres etapas marcadas con `TODO` usando datos ingresados por `stdin`:

1. **Validación con `do-while`:**  
   Lee la cantidad de muestras `n` y repite la lectura mientras `n < 1 || n > 10`. Si el valor leído está fuera de rango, imprime `Cantidad invalida (<n>). Debe estar entre 1 y 10.` antes de pedir el siguiente dato. *(Recuerda el punto y coma `;` al cierre de `while (...);`)*.

2. **Acumulación con `for`:**  
   Lee exactamente `n` valores enteros de consumo de batería por ciclo (en porcentaje) y súmalos en `totalConsumo`. El código base ya calcula el promedio con conversión explícita a `float` y la descarga entera por ciclo (`descarga = totalConsumo / n`).

3. **Descarga con `while`:**  
   Partiendo de `bateria = 100`, mientras `bateria > 20`:
   * Incrementa `ciclos` en `1`.
   * Imprime `Ciclo <ciclos>: Bateria al <bateria>%` (recuerda `%%` para mostrar el símbolo `%`).
   * Descuenta `descarga` a `bateria`.

Al terminar, prueba cambiar `int bateria = 100;` por `int bateria = 15;` para verificar que el ciclo `while` se ejecuta $0$ veces.
:::

:::{iframe} /C-compiler/base-page.html#code=%23include%20%3Cstdio.h%3E%0A%23include%20%3Cstdlib.h%3E%0A%0Aint%20main()%20%7B%0A%20%20%20%20int%20n%20%3D%200%3B%0A%20%20%20%20int%20totalConsumo%20%3D%200%3B%0A%20%20%20%20int%20bateria%20%3D%20100%3B%0A%20%20%20%20int%20ciclos%20%3D%200%3B%0A%0A%20%20%20%20%2F%2F%201.%20TODO%20(do-while)%3A%20Valida%20que%20'n'%20est%C3%A9%20en%20el%20rango%20%5B1%2C%2010%5D.%0A%20%20%20%20do%20%7B%0A%20%20%20%20%20%20%20%20int%20leidos%20%3D%20scanf(%22%25d%22%2C%20%26n)%3B%0A%20%20%20%20%20%20%20%20if%20(leidos%20!%3D%201)%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%2F%2F%20Evita%20bucle%20infinito%20si%20stdin%20se%20agota%0A%20%20%20%20%20%20%20%20%20%20%20%20exit(EXIT_FAILURE)%3B%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20%2F%2F%20TODO%3A%20Si%20n%20%3C%201%20o%20n%20%3E%2010%2C%20muestra%3A%0A%20%20%20%20%20%20%20%20%2F%2F%20%20%20%20%20%20%20%22Cantidad%20invalida%2C%20ebe%20estar%20entre%201%20y%2010%22%0A%20%20%20%20%7D%20while%20(0)%3B%20%0A%20%20%20%20%2F%2F%20TODO%3A%20Reemplaza%200%20por%20la%20condici%C3%B3n%20para%20repetir%0A%0A%20%20%20%20%2F%2F%202.%20TODO%20(for)%3A%20Lee%20'n'%20consumos%20enteros%20%0A%20%20%20%20%2F%2F%20%20%20%20%20%20%20%20%20y%20acum%C3%BAlalos%20en%20totalConsumo.%0A%20%20%20%20for%20(int%20i%20%3D%201%3B%20i%20%3C%3D%20n%3B%20i%2B%2B)%20%7B%0A%20%20%20%20%20%20%20%20int%20consumo%20%3D%200%3B%0A%20%20%20%20%20%20%20%20if%20(scanf(%22%25d%22%2C%20%26consumo)%20!%3D%201)%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20exit(EXIT_FAILURE)%3B%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20%2F%2F%20TODO%3A%20Suma%20consumo%20en%20totalConsumo%0A%20%20%20%20%7D%0A%0A%20%20%20%20float%20promedio%20%3D%20(float)totalConsumo%20%2F%20n%3B%0A%20%20%20%20int%20descarga%20%3D%20totalConsumo%20%2F%20n%3B%0A%20%20%20%20printf(%22Muestras%20validas%20%20%3A%20%25d%5Cn%22%2C%20n)%3B%0A%20%20%20%20printf(%22%20%20%20%20%20%20%20%20%20Total%20%20%20%20%3A%20%25d%25%25%5Cn%22%2C%20totalConsumo)%3B%0A%20%20%20%20printf(%22Promedio%20por%20ciclo%3A%20%25.2f%25%25%5Cn%22%2C%20promedio)%3B%0A%0A%20%20%20%20%2F%2F%203.%20TODO%20(while)%3A%20Simula%20la%20descarga%20%0A%20%20%20%20%2F%2F%20%20%20%20%20%20%20%20%20mientras%20bateria%20%3E%2020.%0A%20%20%20%20if%20(descarga%20%3E%200)%20%7B%0A%20%20%20%20%20%20%20%20%2F%2F%20TODO%3A%20Implementa%20el%20ciclo%20while%20%0A%20%20%20%20%20%20%20%20%2F%2F%20%20%20%20%20%20%20incrementando%20ciclos%2C%20imprimiendo%0A%20%20%20%20%20%20%20%20%2F%2F%20%20%20%20%20%20%20%22Ciclo%20%25d%3A%20Bateria%20al%20%25d%25%25%5Cn%22%20y%20descontando%20descarga.%0A%20%20%20%20%20%20%20%20printf(%22Bateria%20baja%20(%25d%25%25)%5Cn%22%2C%20bateria)%3B%0A%20%20%20%20%20%20%20%20printf(%22Ciclos%20completados%3A%20%25d%5Cn%22%2C%20ciclos)%3B%0A%20%20%20%20%7D%20else%20%7B%0A%20%20%20%20%20%20%20%20printf(%22Descarga%20nula%3A%20no%20se%20simula%20el%20agotamiento%20de%20bateria.%5Cn%22)%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20exit(EXIT_SUCCESS)%3B%0A%7D&stdin=0%0A-3%0A3%0A20%0A25%0A30
:width: 100%
:class: c-compiler-frame-620px
:::

::::


::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-bucles.html
:width: 100%
:class: iframe-cuestionario-880px
:::

::::