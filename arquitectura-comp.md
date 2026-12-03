---
title: "Sistemas de Cómputo Actuales"
short_title: "Computadores Actuales"

numbering:
  heading_1: true
  heading_2: true
  heading_3: true
---

## Estructura de un Sistema Computacional

La {numref}`Figura %s <modelo-01>` muestra un modelo de un sistema de cómputo general. En términos generales, estos sistemas se organizan en capas lógicas: a) los programas que los usuarios ejecutan, b) el **Kernel (Sistema Operativo)** y c) el **Hardware** (CPU con jerarquía de caché `L1`, `MLC`, `LLC`, memoria principal y periféricos de Entrada/Salida).

```{figure} images/modelo-01.png
:label:modelo-01
:width: 80%
:align: center
```

Todo sistema computacional se estructura como una jerarquía de capas de abstracción desde la física hasta el software:

1. **Software** (Programas o aplicaciones de usuario)
2. **Sistema Operativo** (Drivers, sistema de archivos, gestión de procesos y operaciones de E/S)
3. **Arquitectura (ISA)** (Conjunto de instrucciones en lenguaje de máquina: *Intel i7, AMD Ryzen Zen 3, Apple M4, Xtensa LX6, ATmega328P*)
4. **Microarquitectura** (Implementación física del procesador)
5. **Circuitos digitales combinacionales y secuenciales** (ALU, registros, flip-flops)
6. **Componentes digitales** (Compuertas lógicas)
7. **Circuitos análogos**
8. **Componentes electrónicos** (Transistores, resistencias, diodos)
9. **Física**

