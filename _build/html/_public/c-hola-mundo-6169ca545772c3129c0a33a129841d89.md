---
title: "Primer programa y operadores"
label: "C-hola-mundo"
short_title: "Primer programa y operadores"
---

# Primeros Pasos — Entrada y Salida Estándar

Para interactuar con el usuario por consola utilizamos dos funciones de `<stdio.h>`:
* `printf()`: Imprime datos formateados en pantalla.
* `scanf()`: Lee datos ingresados por teclado y los guarda en una variable. Requiere anteponer el operador de dirección `&` (*ampersand*) al nombre de la variable para indicarle en qué celda de memoria debe almacenar el dato.

## Ejemplo: Lectura y Cálculo de Área de un Rectángulo

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    float base, altura, area;

    printf("Base del rectangulo: ");
    scanf("%f", &base);
    printf("%f\n", base);

    printf("Altura del rectangulo: ");
    scanf("%f", &altura);
    printf("%f\n", altura);

    area = base * altura;

    printf("Area: %.2f [unidades cuadradas]\n", area);
    exit(EXIT_SUCCESS);
}
```

:::{note} Explicación paso a paso
* `scanf("%f", &base)`: Espera a que el usuario escriba un número decimal, lo convierte a formato `float` y lo deposita directamente en la dirección de memoria de `base` (`&base`).
* Sin el símbolo `&`, `scanf` interpretaría el contenido basura de `base` como una dirección de memoria, provocando un fallo crítico (*Segmentation Fault*).
:::
---

## Cierre Primeros Pasos

::::{tip} Práctica en línea
:class: dropdown

:::{note} Instrucciones
Copia el código anterior en el editor. Debes tener en consideración que la entrada de datos desde teclado es simulada: en la caja *Entrada estándar* ingresa los datos de entrada uno por línea. En este ejemplo, debido a que el código tiene dos peticiones desde teclado ("dos `scanf()`"), entonces debes escribir dos líneas, una por cada dato de entrada.
:::

:::{iframe} /C-compiler/base-page.html
:width: 100%
:class: c-compiler-frame-620px
:::

::::


::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-entrada-salida.html
:width: 100%
:class: iframe-cuestionario-880px
:::

::::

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

:::{important} Explicación paso a paso
* Cuando ambos operandos de `/` son enteros (`int`), C realiza una **división entera** truncando la parte decimal (`17 / 5 = 3`).
* El operador módulo `%` solo funciona con números enteros y es muy útil para verificar paridad (`n % 2 == 0`) o ciclos periódicos.
:::

## Cierre Operadores en C

::::{tip} Práctica en línea
:class: dropdown

:::{note} Instrucciones
Copia el código anterior en el editor. Debes tener en consideración que la entrada de datos desde teclado es simulada: en la caja *Entrada estándar* ingresa los datos de entrada uno por línea. En este ejemplo, debido a que el código tiene dos peticiones desde teclado ("dos `scanf()`"), entonces debes escribir dos líneas, una por cada dato de entrada.
:::

:::{iframe} /C-compiler/base-page.html
:width: 100%
:class: c-compiler-frame-620px
:::

::::

::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-operadores.html
:width: 100%
:class: iframe-cuestionario-880px
:::

::::

