---
title: "Funciones"
short_title: "Funciones"
---

# Funciones y Paso de Argumentos

Una función encapsula una subrutina imperativa que recibe parámetros (variables locales al *callee*) y opcionalmente retorna un resultado al *caller*. Si no retorna valor, su tipo de retorno es `void` (procedimiento).

# Paso por Valor vs. Paso por Referencia

```{mermaid}
flowchart LR
    subgraph Valor["Paso por Valor"]
        V1["Argumento en Caller<br/>(int a = 5)"] -->|Copia el dato| V2["Parámetro en Callee<br/>(int x = 5)"]
    end
    subgraph Ref["Paso por Referencia"]
        R1["Dirección en Caller<br/>(`&a`)"] -->|Copia la dirección| R2["Puntero en Callee<br/>(int* p)"]
        R2 -.->|Modifica original| R1
    end
```

* **Paso por valor:** Se copia el contenido del argumento. Duplica memoria y los cambios dentro de la función **no afectan** a la variable original del *caller*.
* **Paso por referencia:** Se pasa la dirección de memoria (`&var`) a un parámetro puntero (`tipo* ptr`), permitiendo modificar directamente la variable del *caller*.

:::{tip} Patrón Recomendado para Entradas y Salidas por Referencia
Para proteger los parámetros de entrada contra modificaciones accidentales y devolver resultados mediante punteros de salida, utiliza el calificador `const` en las entradas:

```c
void calcularEstadisticas(const double* entrada, int n, double* salidaPromedio) {
    double suma = 0.0;
    for (int i = 0; i < n; i++) {
        suma += entrada[i];
    }
    *salidaPromedio = suma / n;
}
```
:::
