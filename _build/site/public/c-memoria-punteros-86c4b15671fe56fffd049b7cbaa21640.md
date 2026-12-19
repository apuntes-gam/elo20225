---
title: "Memoria y punteros"
short_title: "Memoria y punteros"
label: "C-memoria-punteros"
---

# Organización de la Memoria y Mapas de Memoria

De acuerdo con el modelo de Von Neumann, toda memoria principal es un arreglo lineal de bytes donde cada celda (**registro de memoria**) almacena **1 byte (8 bits)** y posee una dirección única (usualmente expresada en hexadecimal, `0x...`). La {numref}`Figura %s <mem-ejempo01>` muestra un posible mapa de memoria para la instrucción `double a0=10.0`. 

```{figure} images/mem-ejempo01.png
:label:mem-ejempo01
:width: 60%
:align: center

Mapa de memoria para una variable del tipo `double`.
```

El nombre de un variable (por ejemplo, `a0`) representa una dirección de memoria (por ejemplo `0x00000008`). Esta dirección de memoria es la dirección base donde comienzan los datos de la variable. Como la variable es un `double`, entonces el dato (`10.0`) se codifica en 8 Bytes. La dirección de memoria de la variable `a0` se escribe `&a0`.



---

# Direcciones de Memoria y Punteros

Toda variable almacenada en memoria posee una dirección base. C tiene dos operadores fundamentales para trabajar con direcciones:

* **Operador de dirección (`&`):** Obtiene la dirección de memoria donde comienza una variable (se imprime con el especificador `%p` en `printf`).
* **Operador de indirección / desreferencia (`*`):** Declara una variable **puntero** (que almacena una dirección de memoria) o accede/modifica el contenido almacenado en dicha dirección.

Por ejemplo, si se quiero almacenar el valor $10.0$ en una variable, se puede escribir:

```c
double a0 = 10.0;
```

El nombre de la variable (`a0`) es una etiqueta que representa en realidad una dirección de memoria. A partir de esta dirección, se almacena un dato de 8 Bytes, que es el tamaño del tipo de datos `double`.

```c
double a0 = 10.0;
double* ptr_a0 = &a0; // ptr_a0 guarda la dirección de memoria de a0

printf("Dirección de a0: %p\n", ptr_a0);
printf("Valor apuntado:  %f\n", *ptr_a0); // Lee 10.0

*ptr_a0 = 45.6; // Modifica indirectamente el contenido de a0 a 45.6
```


# Relación entre Arreglos y Punteros

El nombre de un arreglo equivale a la dirección de memoria de su primer elemento (`voltajes == &voltajes[0]`):

```c
double voltajes[3] = {3.4, 4.8, 1.2};
double* ptr_test = &voltajes[1]; // Apunta al segundo elemento (4.8)
*ptr_test = 666.0;               // Equivalente a voltajes[1] = 666.0
```


# Cierre Memoria y Punteros

::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-punteros.html
:width: 100%
:class: iframe-auto
:::

::::