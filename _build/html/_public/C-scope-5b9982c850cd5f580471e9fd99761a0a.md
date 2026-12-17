---
title: "Ámbito de variables"
short_title: "Ámbito de variables"
label: "C-scope"
---

En C, los bloques se delimitan con llaves `{ ... }` y determinan el **ámbito de visibilidad y tiempo de vida** de las variables:

1. **Variables Locales:** Declaradas dentro de una función o estructura de control (como `for (int i = 0; ...)`). Solo existen dentro de ese bloque y sus sub-bloques.
2. **Variables Globales:** Declaradas fuera de todas las funciones. Son accesibles desde cualquier punto del archivo.
3. **Sombreado (*Shadowing*):** Si un bloque declara una variable local con el mismo nombre que una global, **la variable local tiene prioridad** dentro de ese bloque y oculta temporalmente a la global.

```c
int i, j; // Variables globales

void prueba() {
    int i;    // Variable local a prueba(): oculta a la 'i' global
    i = 20;   // Modifica la 'i' local
    j = 12;   // Modifica la 'j' global (no existe 'j' local aquí)
}

int main() {
    int j;    // Variable local a main(): oculta a la 'j' global
    i = 23;   // Modifica la 'i' global
    j = 100;  // Modifica la 'j' local de main()
    prueba();
    // Aquí i global vale 23 y j local de main() sigue valiendo 100
    return 0;
}
```
