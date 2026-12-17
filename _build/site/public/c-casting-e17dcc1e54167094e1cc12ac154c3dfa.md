---
title: "Conversión de Tipos de Datos"
short_title: "Conversión de tipos de datos"
label: "C-casting"
---

# Mecanismos de Conversión en C

Al evaluar expresiones aritméticas o asignar valores entre variables de distinta naturaleza, el lenguaje C necesita que los operandos compartan un mismo tipo de dato en memoria. Esta transformación puede ocurrir de forma automática o controlada explícitamente por el programador:

::::{tab-set}
:::{tab-item} Conversión Implícita (Coerción)
El compilador promueve automáticamente un tipo de menor rango o precisión a uno mayor siguiendo la jerarquía `char -> int -> float -> double` para evitar pérdida de información durante una operación:

```c
#include <stdint.h>

int32_t a = 5;
float b = 2.5f;
float resultado = a + b; // 'a' se promueve implícitamente a 5.0f -> 7.5f

// Precaución: asignar de mayor a menor trunca datos sin aviso
float pi = 3.14159f;
int pi_entero = pi;      // Pierde la parte decimal -> 3
```
:::

:::{tab-item} Conversión Explícita (Casting)
El programador fuerza la conversión anteponiendo `(tipo)` antes de la expresión. Es indispensable para evitar divisiones enteras o adaptar tipos en funciones y registros de hardware:

```c
int num = 5, den = 2;

float div1 = num / den;          // División entera -> 2.000000
float div2 = (float)num / den;   // Casting explícito -> 2.500000
```
:::
::::

---

# Riesgos de Pérdida de Datos en Sistemas Embebidos

:::{warning} Truncamiento, Desbordamiento (*Overflow*) y Signo
Cuando se convierte un tipo de mayor capacidad hacia uno más estrecho (por ejemplo, de `uint16_t` a `uint8_t` al procesar lecturas de un conversor ADC), se descartan los bits más significativos. Asimismo, mezclar tipos con signo (`signed`) y sin signo (`unsigned`) puede alterar el resultado de comparaciones lógicas:

```c
#include <stdio.h>
#include <stdint.h>

int main() {
    uint16_t lectura_adc = 1020;             // Valor de 10 bits (0 a 1023)
    uint8_t pwm_duty = (uint8_t)lectura_adc; // Desbordamiento: conserva solo los 8 bits bajos (252)

    // Forma correcta: escalar el rango antes de convertir el tipo
    uint8_t pwm_correcto = (uint8_t)((lectura_adc * 255UL) / 1023UL);

    printf("ADC original: %u | Sin escalar: %u | Escalado correcto: %u\n",
           lectura_adc, pwm_duty, pwm_correcto);
    return 0;
}
```
:::

# Cierre de Conversión de Tipos de Datos

::::{tip} Práctica en línea
:class: dropdown
:::{note} Instrucciones
Aca van las intrucciones
:::

:::{iframe} /C-compiler/base-page.html
:width: 100%
:class: c-compiler-frame-620px
:::

::::


::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-tipos-datos.html
:width: 100%
:class: iframe-cuestionario-880px
:::

::::