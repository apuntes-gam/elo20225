---
title: "Enumeraciones"
short_title: "Enumeraciones"
label: "C-enums"
---

Las enumeraciones reemplazan números mágicos por identificadores simbólicos enteros, mejorando la legibilidad y mantenibilidad del firmware. Por defecto, el primer elemento toma el valor `0` y cada siguiente incrementa en `1`.

```c
typedef enum {
    ADELANTE,   // 0
    ATRAS,      // 1
    DERECHA,    // 2
    IZQUIERDA   // 3
} estado_t;

estado_t estadoActual = ADELANTE;

if (estadoActual == ADELANTE) {
    // Lógica de avance del robot/motor
}
```

:::{note} Convención de tipos definidos en C
Por convención estándar en C, los tipos de datos definidos por el usuario mediante `typedef` o estructuras suelen llevar el sufijo `_t` (por ejemplo, `estado_t`, `uint8_t`, `size_t`).
:::
