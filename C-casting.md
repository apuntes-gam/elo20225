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

:::{iframe} /C-compiler/base-page.html#code=int%20main()%20%7B%0A%20%20%20%20%2F%2F%20Ejemplo%20ectura%20directa%20de%2010%20bits%20(0%20a%201023)%0A%20%20%20%20uint16_t%20lecturaAdc%20%3D%20800%3B%20%0A%0A%20%20%20%20%2F%2F%201.%20Divisi%C3%B3n%20entera%20vs.%20casting%20expl%C3%ADcito%20a%20float%0A%20%20%20%20%2F%2F%20TODO%3A%20Calcula%20(lecturaAdc%20%2F%20MAX_ADC)%20*%20VOLTAJE_REF%0A%20%20%20%20float%20voltajeSinCast%20%3D%200.0f%3B%20%0A%20%20%20%20%2F%2F%20TODO%3A%20Repite%20usando%20casting%20expl%C3%ADcito%20(float)%0A%20%20%20%20float%20voltajeExacto%20%3D%200.0f%3B%20%20%0A%20%20%20%20%2F%2F%20TODO%3A%20Asigna%20voltajeExacto%20(truncamiento%20impl%C3%ADcito)%0A%20%20%20%20int%20voltajeEntero%20%3D%200%3B%20%20%20%20%20%20%20%0A%0A%20%20%20%20%2F%2F%202.%20Truncamiento%20de%20uint16_t%20a%20uint8_t%20vs.%20escalado%20previo%0A%20%20%20%20%2F%2F%20TODO%3A%20Convierte%20lecturaAdc%20directamente%20a%20uint8_t%0A%20%20%20%20uint8_t%20pwmSinEscalar%20%3D%200%3B%20%20%20%0A%20%20%20%20%2F%2F%20TODO%3A%20Escala%20al%20rango%200-255%20con%20255UL%20antes%20de%20convertir%0A%20%20%20%20uint8_t%20pwmCorrecto%20%3D%200%3B%20%20%20%20%20%0A%0A%20%20%20%20%2F%2F%203.%20Comparaci%C3%B3n%20entre%20tipo%20con%20signo%20y%20sin%20signo%0A%20%20%20%20int32_t%20offsetSeguridad%20%3D%20-5%3B%0A%20%20%20%20uint32_t%20lecturaSegura%20%3D%20lecturaAdc%3B%0A%20%20%20%20%0A%20%20%20%20%2F%2F%20TODO%3A%20Eval%C3%BAa%20(offsetSeguridad%20%3C%20lecturaSegura)%0A%20%20%20%20int%20compIncorrecta%20%3D%200%3B%20%20%20%20%0A%20%20%20%20%2F%2F%20TODO%3A%20Corrige%20aplicando%20(int32_t)%20a%20lecturaSegura%20%20%0A%20%20%20%20int%20compCorrecta%20%3D%200%3B%20%20%20%20%20%20%20%20%0A%0A%20%20%20%20printf(%22Voltaje%20sin%20cast%20%20%20%20%20%20%3A%20%25.2f%20V%5Cn%22%2C%20voltajeSinCast)%3B%0A%20%20%20%20printf(%22Voltaje%20con%20cast%20%20%20%20%20%20%3A%20%25.2f%20V%20%5Cn%22%2C%20voltajeExacto)%3B%0A%20%20%20%20printf(%22Voltaje%20truncado%20a%20int%3A%20%25d%20V%5Cn%22%2C%20voltajeEntero)%3B%0A%20%20%20%20printf(%22PWM%20sin%20escalar%3A%20%25u%5Cn%22%2C%20pwmSinEscalar)%3B%0A%20%20%20%20printf(%22PWM%20escalado%20%20%20%3A%20%25u%5Cn%22%2C%20pwmCorrecto)%3B%0A%20%20%20%20printf(%22%C2%BF-5%20%3C%20800%3F%20sin%20cast%3A%20%25d%5Cn%22%2C%20compIncorrecta)%3B%0A%20%20%20%20printf(%22%C2%BF-5%20%3C%20800%3F%20sin%20cast%3A%20%25d%5Cn%22%2C%20compCorrecta)%3B%0A%0A%20%20%20%20exit(EXIT_SUCCESS)%3B%0A%7D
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