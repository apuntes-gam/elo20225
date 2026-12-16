---
title: "Primer programa y operadores"
label: "C-hola-mundo"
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

:::{note} Explicación paso a paso
* `scanf("%f", &base)`: Espera a que el usuario escriba un número decimal, lo convierte a formato `float` y lo deposita directamente en la dirección de memoria de `base` (`&base`).
* Sin el símbolo `&`, `scanf` interpretaría el contenido basura de `base` como una dirección de memoria, provocando un fallo crítico (*Segmentation Fault*).
:::
---

## Cierre Primeros Pasos

::::{tip} Desafíos rápidos para probar en el editor
1. **Modificar el rango:** Cambia la condición `i < 5` por `i <= 10` y observa cómo cambia la salida sin modificar la estructura del programa.
2. **Simular lectura de sensor:** Reemplaza el cálculo lineal por una conversión a voltaje (por ejemplo, `float voltaje = (valor_adc * 5.0) / 1023.0;` como en un conversor ADC de 10 bits) y muestra su valor usando el especificador `%.2f`.
3. **Explorar el flujo de compilación:** Introduce deliberadamente un error de sintaxis (por ejemplo, omite un `;`) para observar cómo el **Compilador** detiene el proceso antes de generar el binario ejecutable.


```{card}
:::{iframe} /C-compiler/base-page.html#code=%23include%20%3Cstdio.h%3E%0A%23include%20%3Cstdlib.h%3E%0A%0Aint%20main%28%29%20%7B%0A%20%20%20%20printf%28%22Iniciando%20muestreo%20de%20sensor...%5Cn%22%29%3B%0A%0A%20%20%20%20for%20%28int%20i%20%3D%200%3B%20i%20%3C%205%3B%20i%2B%2B%29%20%7B%0A%20%20%20%20%20%20%20%20int%20valor_adc%20%3D%20i%20%2A%20250%3B%0A%20%20%20%20%20%20%20%20printf%28%22Muestra%20%25d%3A%20ADC%20%3D%20%25d%5Cn%22%2C%20i%2C%20valor_adc%29%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20printf%28%22Muestreo%20finalizado.%5Cn%22%29%3B%0A%20%20%20%20exit%28EXIT_SUCCESS%29%3B%0A%7D
:width: 100%
:class: c-compiler-frame
:::
```
::::



::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-entrada-salida.html
:width: 100%
:class: iframe-auto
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

### Explicación paso a paso
* Cuando ambos operandos de `/` son enteros (`int`), C realiza una **división entera** truncando la parte decimal (`17 / 5 = 3`).
* El operador módulo `%` solo funciona con números enteros y es muy útil para verificar paridad (`n % 2 == 0`) o ciclos periódicos.


## Cierre Operadores en C

::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-operadores.html
:width: 100%
:class: iframe-auto
:::

::::

