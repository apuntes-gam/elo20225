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
**Acondicionamiento de lectura ADC a voltaje y ciclo PWM:**

Partiendo de una lectura directa de 10 bits (`uint16_t lecturaAdc = 800;`, rango `0` a `1023`), completa las expresiones marcadas con `TODO` para observar en la salida los efectos de cada conversión de tipo:

1. **División entera vs. *casting* explícito:**
   * Calcula `voltajeSinCast` usando `(lecturaAdc / MAX_ADC) * VOLTAJE_REF` (sin *casting*) para verificar el resultado de la división entera.
   * Calcula `voltajeExacto` convirtiendo explícitamente `lecturaAdc` a `float` antes de dividir por `MAX_ADC`.
   * Asigna `voltajeExacto` a la variable `int voltajeEntero` para comprobar la pérdida silenciosa de la parte decimal por conversión implícita.
2. **Estrechamiento de rango (ADC de 10 bits a PWM de 8 bits):**
   * Convierte directamente `lecturaAdc` a `uint8_t` en `pwmSinEscalar` para observar el descarte de los bits más significativos (`800 = 0x0320` $\rightarrow$ conserva `0x20`).
   * Calcula `pwmCorrecto` escalando primero al rango `0`–`255` mediante `(lecturaAdc * 255UL) / MAX_ADC` y convirtiendo el resultado a `uint8_t`.
3. **Comparación entre `signed` y `unsigned`:**
   * Evalúa `compIncorrecta = (offsetSeguridad < lecturaSegura);` para comprobar qué ocurre cuando C convierte implícitamente `-5` (`int32_t`) a `uint32_t` (`4294967291`).
   * Corrige la comparación en `compCorrecta` aplicando un *casting* explícito `(int32_t)` sobre `lecturaSegura` (seguro porque su valor está acotado al rango `0`–`1023`).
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