---
title: "Conversión de Tipos de Datos"
short_title: "Conversión de Tipos de Datos"
label: "C-casting"
---

::::{tab-set}
:::{tab-item} Conversión Implícita (Coerción)
El compilador promueve automáticamente un tipo de menor rango/precisión a uno mayor siguiendo la jerarquía `char -> int -> float -> double` para evitar pérdida de información:

```c
int32_t a = 5;
float b = 2.5f;
float resultado = a + b; // 'a' se promueve implícitamente a 5.0f -> 7.5f

// Precaución: asignar de mayor a menor trunca datos sin aviso
float pi = 3.14159f;
int pi_entero = pi;      // Pierde decimales -> 3
```
:::

:::{tab-item} Conversión Explícita (Casting)
El programador fuerza la conversión anteponiendo `(tipo)` cuando necesita evitar divisiones enteras o truncamientos no deseados:

```c
int num = 5, den = 2;

float div1 = num / den;          // División entera -> 2.000000
float div2 = (float)num / den;   // Casting explícito -> 2.500000
```
:::
::::