---
title: "Funciones y Modularización en C"
short_title: "Funciones"
label: "C-funciones"
---

# Anatomía de una Función en C

En el paradigma procedural, una **función** encapsula una subrutina con una responsabilidad única y bien definida: recibe datos de entrada (**parámetros**), ejecuta un procesamiento y opcionalmente entrega un resultado (**valor de retorno**). Si la función realiza una acción sin retornar ningún dato, su tipo de retorno se declara como `void` (procedimiento). Su estructura se muestra en la {numref}`Figura %s <funcion-arq>`.

Los parámetros son variables que están definidas dentro del contexto de la función, por lo tanto son variables locales a la función. El valor de retorno se guarda en una variable local a la función. Lo que se retorna es su valor.

```{figure} images/funcion-arq.png
:label: funcion-arq
:width: 100%
:align: center

Estructura de una función. Sus principales componentes son: parámetros, lógica y valor de retorno.
```

Para estructurar código legible y verificable se distinguen tres elementos:

1. **Prototipo (Declaración):** Informa al compilador el nombre de la función, el tipo de dato que retorna y los tipos de sus parámetros antes de ser invocada. Este elemento tiene relación con la etapa de **diseño** de una solución y con el paradigma de **programación Procedural**.
2. **Definición (Implementación):** Contiene el bloque de instrucciones `{ ... }` que ejecuta la lógica, la que está programada bajo un **paradigma Imperativo**.
3. **Invocación (Llamada):** Ejecuta la función desde `main()` o desde otra función entregando los **argumentos** concretos.

```c
#include <stdio.h>
#include <stdlib.h>

// 1. Prototipo
float resistencia_paralelo(float r1, float r2);

int main(void) {
    float res1 = 100.0f, res2 = 220.0f;

    // 3. Invocación
    float r_eq = resistencia_paralelo(res1, res2);

    printf("R1 = %.1f Ohm, R2 = %.1f Ohm -> R_eq = %.2f Ohm\n", res1, res2, r_eq);
    exit(EXIT_SUCCESS);
}

// 2. Definición
float resistencia_paralelo(float r1, float r2) {
    return (r1 * r2) / (r1 + r2);
}
```

---

# Paso por Valor vs. Paso por Referencia

Al invocar una función existen dos mecanismos para comunicar datos entre el llamador (*caller*) y la función invocada (*callee*):

```{mermaid}
flowchart LR
    subgraph Valor["Paso por Valor"]
        V1["Argumento en Caller<br/>(int a = 5)"] -->|Copia el dato| V2["Parámetro en Callee<br/>(int x = 5)"]
    end
    subgraph Ref["Paso por Referencia"]
        R1["Dirección en Caller<br/>(&a)"] -->|Copia la dirección| R2["Puntero en Callee<br/>(int* p)"]
        R2 -.->|Modifica original| R1
    end
```

* **Paso por valor:** Es el comportamiento por defecto en C. Se copia el valor del argumento hacia una variable local del *callee*; cualquier cambio interno **no afecta** a la variable original en el llamador.
* **Paso por referencia (mediante punteros):** Se entrega la dirección de memoria de la variable (`&var`) a un parámetro puntero (`tipo* ptr`), permitiendo modificar el dato original o retornar múltiples resultados desde una misma función (el manejo detallado de direcciones de memoria se profundiza en la sección **Memoria y punteros**).

## Ejemplo Comparativo

```c
#include <stdio.h>
#include <stdlib.h>

// Recibe una copia del valor: no modifica la variable original
void intentar_ajustar_valor(int voltaje) {
    voltaje = 5;
}

// Recibe la dirección de memoria: modifica directamente la variable original
void ajustar_por_referencia(int* ptr_voltaje) {
    *ptr_voltaje = 5;
}

int main(void) {
    int v_actual = 3;

    intentar_ajustar_valor(v_actual);
    printf("Tras paso por valor: %d V\n", v_actual);       // Sigue siendo 3 V

    ajustar_por_referencia(&v_actual);
    printf("Tras paso por referencia: %d V\n", v_actual);  // Cambia a 5 V

    exit(EXIT_SUCCESS);
}
```

::::::{tip} Protección de Entradas con `const`
Cuando pases datos por referencia que la función solo debe leer (sin modificarlos), califica el dato apuntado con `const` para que el compilador impida alteraciones accidentales:

```c
void verificar_rango(const float* lectura, int* es_valido) {
    // *lectura = 0.0f;  // Error de compilación: dato de solo lectura
    if (*lectura >= 0.0f && *lectura <= 3.3f) {
        *es_valido = 1;
    } else {
        *es_valido = 0;
    }
}
```

* **¿Qué protege exactamente?** `const float* lectura` se lee como *«`lectura` es un puntero a un `float` constante»*. Es un **contrato local**: no vuelve inmutable a la variable original en el *caller*, sino que garantiza que *esa función* no la modificará a través de ese puntero.
* **Compatibilidad con datos `const`:** Si en el *caller* declaraste una variable constante (por ejemplo, `const float v_max = 3.3f;`), el parámetro **debe** incluir `const` para aceptar su dirección sin errores ni advertencias (`discards 'const' qualifier`).
* **Combinaciones habituales con punteros:**

>| Declaración | ¿Cambia el dato (`*p`)? | ¿Cambia la dirección (`p`)? | Uso habitual |
>| :--- | :---: | :---: | :--- |
>| `const float* p` | No | Sí | **Parámetros de entrada** (el caso estándar) |
>| `float* const p` | Sí | No | Puntero fijo a un registro o dirección asignada |
>| `const float* const p` | No | No | Dirección fija a un dato de solo lectura |

* **Casos de uso recomendados:**
  * **Arreglos y *buffers* de solo lectura:** evita que funciones de análisis (promedio, máximo, CRC) alteren las muestras originales: `float calcular_promedio(const uint16_t* muestras, size_t n);`.
  * **Cadenas de texto (`const char*`):** permite pasar literales como `"Hola Mundo"` de forma segura sin riesgo de modificar memoria de solo lectura: `void enviar_mensaje_uart(const char* texto);`.

  ::::{note} ¿Por qué usar `const char*` para cadenas de texto?
  :class: dropdown
  :open: false

    En C, declarar un parámetro de cadena como `const char*` marca la diferencia entre un error que ocurre recién al ejecutar el programa y uno que el compilador detiene a tiempo. Para entenderlo, conviene seguir qué pasa en memoria desde que escribes un literal como `"Error"` hasta que la función lo recibe.
    
    #### 1. ¿Dónde vive un literal como `"Error"`?
    
    Cuando escribes un literal de texto directamente entre comillas, como `"Error"`, el programa suele guardarlo en una zona de **memoria de solo lectura**:
    
    * En un computador (Linux, Windows, macOS), normalmente va a la sección `.rodata` (*read-only data*).
    * En un microcontrolador, suele permanecer en la memoria **Flash** (no en la RAM), porque es un dato fijo que no cambia.
    
    Los 6 bytes (`'E'`, `'r'`, `'r'`, `'o'`, `'r'`, `'\0'`) existen durante toda la ejecución del programa y no deben modificarse.
    
    :::{warning} Comportamiento indefinido al modificar literales
    Intentar alterar un literal de texto produce **comportamiento indefinido** en el estándar C:
    
    * En un PC, lo habitual es que el sistema operativo cierre el programa con un *Segmentation Fault* (`SIGSEGV`).
    * En un sistema embebido, la escritura suele ignorarse o disparar una excepción de hardware (por ejemplo, un *HardFault*).
    :::
    
    #### 2. `char*` vs. `const char*`
    
    ::::{tab-set}
    :::{tab-item} Sin `const` (`char*`) — trampa en C
    Por compatibilidad histórica con código antiguo, en C el literal `"Error"` no lleva `const` implícito en su tipo (a diferencia de C++). Por defecto, el compilador acepta pasarlo a un parámetro `char*` sin error:
    
    ```c
    #include <stdio.h>
    #include <stdlib.h>
    
    // Su firma permite modificar lo que reciba
    void imprimir_ajustado(char* texto) {
        texto[0] = 'e';        // El compilador lo acepta sin error
        printf("%s\n", texto);
    }
    
    int main(void) {
        imprimir_ajustado("Error"); // Compila, pero suele fallar al ejecutarse
        exit(EXIT_SUCCESS);
    }
    ```
    
    El intento de escribir `'e'` sobre memoria de solo lectura solo aparece **en tiempo de ejecución** (en un microcontrolador suele ser difícil de depurar).
    :::
    
    :::{tab-item} Con `const` (`const char*`) — recomendado
    Al declarar el parámetro como `const char*`, el compilador bloquea modificaciones accidentales antes de ejecutar, deja explícito el contrato de solo lectura y sigue aceptando tanto literales como arreglos modificables (`char[]`):
    
    ```c
    #include <stdio.h>
    #include <stdlib.h>
    
    void enviar_mensaje(const char* texto) {
        // texto[0] = 'e';     // Error de compilación: protegido por const
        printf("%s\n", texto);
    }
    
    int main(void) {
        char buffer[] = "Aviso";  // Copia en RAM/stack: sí es modificable
        buffer[0] = 'a';          // Válido
    
        enviar_mensaje("Error");  // Válido: literal de solo lectura
        enviar_mensaje(buffer);   // Válido: arreglo normal pasado en modo solo lectura
        exit(EXIT_SUCCESS);
    }
    ```
    :::
    ::::
    
    :::{tip} Diagnóstico adicional en el compilador
    En GCC o Clang puedes pedir advertencias sobre estos casos activando la bandera `-Wwrite-strings`, ya que no viene incluida dentro de `-Wall`.
    :::
    
    #### 3. Comparación rápida en memoria
    
    :::{table} Diferencias entre declaraciones habituales de texto en C
    :align: center
    
    | Declaración | Qué almacena | ¿Se puede modificar `p[0]`? | Qué suele ocurrir si intentas modificarlo |
    | :--- | :--- | :---: | :--- |
    | `char* p = "Error";` | Puntero directo al literal (solo lectura) | No (comportamiento indefinido) | Compila por defecto, pero suele fallar al ejecutar (*segfault* o fallo de bus) |
    | `const char* p = "Error";` | Puntero directo al literal (solo lectura) | No (bloqueado) | **Error de compilación** (forma segura y recomendada) |
    | `char p[] = "Error";` | Copia los 6 bytes a un arreglo local en RAM/*stack* | Sí | Modifica la copia local sin tocar el literal |
    :::
    
    :::{note} Idea clave
    En cualquier función que solo lea texto (imprimir, medir longitud, comparar o enviar por UART), declarar el parámetro como `const char*` obliga al compilador a detectar escrituras accidentales sobre literales como `"Error"` y comunica claramente que la cadena no será alterada.
    :::


  ::::

  * **Estructuras (`struct`) grandes por puntero:** evita copiar toda la estructura en el *stack* manteniendo la seguridad de solo lectura: `float calcular_control_pid(const ConfigPID* cfg, float error);`.
  * **Separar entradas y salidas en la firma:** todo puntero con `const` es entrada pura; todo puntero sin `const` indica una posible salida o modificación (como `int* es_valido`).
::::::

---

# Cierre Funciones

::::{tip} Práctica en línea
:class: dropdown

:::{note} Instrucciones
**Divisor de tensión con protección de rango (0,0 V a 3,3 V)**

Completa las funciones e invocaciones marcadas con `TODO` para calcular el voltaje de salida de un divisor resistivo ($V_{\text{out}} = V_{\text{in}} \cdot \frac{R_2}{R_1 + R_2}$) a partir de `v_in`, `r1` y `r2` leídos desde `stdin`, y luego intentar limitarlo al rango seguro `[0.0, 3.3]` V:

1. **Prototipos (ya declarados antes de `main`):**
   * Revisa la firma de las tres funciones e identifica qué parámetros se pasan por valor, cuáles por referencia y cuál usa `const` para solo lectura.

2. **Definiciones (debajo de `main`):**
   * `calcular_vout(float v_in, float r1, float r2)`:
     Calcula y retorna `(v_in * r2) / (r1 + r2)`.
   * `intentar_limitar_valor(float v_out, float v_max)`:
     Si `v_out > v_max`, asígnale `v_max`; si `v_out < 0.0f`, asígnale `0.0f`. Al final muestra `"[Dentro de valor] v_out local = %.2f V\n", v_out` para comprobar que el cambio solo afecta a la copia local.
   * `limitar_y_reportar(const float* v_max, float* v_out, int* fue_limitado)`:
     Usando los valores apuntados (`*v_max`, `*v_out`), si `*v_out > *v_max` fija `*v_out = *v_max` y `*fue_limitado = 1`; si `*v_out < 0.0f` fija `*v_out = 0.0f` y `*fue_limitado = 1`; en caso contrario fija `*fue_limitado = 0`. *(Prueba temporalmente escribir `*v_max = 5.0f;` para verificar que `const` impide compilar).*

3. **Invocaciones dentro de `main(void)`:**
   * Llama a `calcular_vout(v_in, r1, r2)` y guarda el resultado en `v_out`.
   * Llama a `intentar_limitar_valor(v_out, v_max)` antes del primer reporte para confirmar que `v_out` no cambia en `main`.
   * Llama a `limitar_y_reportar(&v_max, &v_out, &fue_limitado)` pasando las direcciones con `&` y verifica que ambas variables se actualizan en `main`.

**Código base para el compilador en línea:**

```c
#include <stdio.h>
#include <stdlib.h>

//////////////////////////////////
// 1. Prototipos (declaraciones)
float calcular_vout(float v_in, float r1, float r2);
void intentar_limitar_valor(float v_out, float v_max);
void limitar_y_reportar(const float* v_max, float* v_out, int* fue_limitado);

int main(void) {
    float v_in = 0.0f;
    float r1 = 0.0f;
    float r2 = 0.0f;
    const float v_max = 3.3f;
    int fue_limitado = 0;

    int leidos = scanf("%f %f %f", &v_in, &r1, &r2);
    if (leidos != 3 || r1 < 0.0f || r2 < 0.0f || (r1 + r2) == 0.0f) {
        printf("Error: ingrese V_in y resistencias validas (R1 + R2 > 0).\n");
        return 1;
    }

    /////////////////////////////////////////////////////////////
    // 3. Invocaciones
    // TODO: Reemplaza 0.0f invocando calcular_vout(v_in, r1, r2)
    float v_out = 0.0f;
    printf("V_out calculado (divisor): %.2f V\n", v_out);

    // TODO: Invoca intentar_limitar_valor(v_out, v_max)
    printf("Tras paso por valor (main): %.2f V\n", v_out);

    // TODO: Invoca limitar_y_reportar pasando direcciones (&)
    printf("Tras paso por referencia (main): %.2f V | Limitado: %d\n",
           v_out, fue_limitado);

    exit(EXIT_SUCCESS);
}

/////////////////////////////////////
// 2. Definiciones (implementaciones)
float calcular_vout(float v_in, float r1, float r2) {
    // TODO: Retorna el voltaje de salida del divisor: (v_in * r2) / (r1 + r2)
    return 0.0f;
}

void intentar_limitar_valor(float v_out, float v_max) {
    // TODO: Limita v_out al rango [0.0f, v_max] (solo copia local)
    //       e imprime: printf("[Dentro de valor] v_out local = %.2f V\n", v_out);
}

void limitar_y_reportar(const float* v_max, float* v_out, int* fue_limitado) {
    // TODO: Limita *v_out al rango [0.0f, *v_max] y actualiza *fue_limitado (1 o 0).
    //       Opcional: intenta escribir *v_max = 5.0f; para observar el error de const.
}
```

**Casos de prueba recomendados para `stdin`:**
* `5.0 1000 2200` $\rightarrow$ `V_out calculado: 3.44 V`, `[Dentro de valor] v_out local = 3.30 V`, `Tras paso por valor: 3.44 V`, `Tras paso por referencia: 3.30 V | Limitado: 1`.
* `5.0 1000 1000` $\rightarrow$ `V_out calculado: 2.50 V`, `[Dentro de valor] v_out local = 2.50 V`, `Tras paso por valor: 2.50 V`, `Tras paso por referencia: 2.50 V | Limitado: 0`.
* `-5.0 1000 1000` $\rightarrow$ `V_out calculado: -2.50 V`, `[Dentro de valor] v_out local = 0.00 V`, `Tras paso por valor: -2.50 V`, `Tras paso por referencia: 0.00 V | Limitado: 1`.
:::

:::{iframe} /C-compiler/base-page.html
:width: 100%
:class: c-compiler-frame-620px
:::

::::

::::{tip} Ejercicios
:class: dropdown
:open: false

:::{iframe} /C-cuestionario/cierre-funciones.html
:width: 100%
:class: iframe-cuestionario-880px
:::

::::