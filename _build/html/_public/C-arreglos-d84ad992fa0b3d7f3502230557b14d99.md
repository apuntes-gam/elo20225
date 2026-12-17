---
title: "Arreglos"
short_title: "Arreglos"
label: "C-arreglos"
---

Un **arreglo** (*array*) es una estructura que almacena $N$ elementos homogéneos (todos del mismo tipo de dato) en posiciones **contiguas** de memoria, indexados desde `0` hasta `N - 1`.

```c
int16_t A[150];                      // Reserva 150 * 2 = 300 bytes contiguos
double voltajes[3] = {3.4, 4.8, 1.2}; // Reserva 3 * 8 = 24 bytes contiguos
int C[] = {3, 10, 78, 70};           // Tamaño inferido automáticamente (4 enteros)
```

:::{warning} Strings en C
En C **no existe** un tipo de dato nativo `string`. Una cadena de texto es un arreglo de `char` terminado obligatoriamente por el carácter nulo `'\0'`:

```c
char msg[] = "Hola Mundo";
// strlen(msg) -> 10 (cantidad de caracteres visibles)
// sizeof(msg) -> 11 Bytes (incluye el terminador '\0' al final)
```
:::
