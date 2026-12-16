/*
  TÓPICO: Ámbito (50 preguntas) — ELO20225
  Nota: Para el cierre de Ámbito, cierre-ambito.html carga tanto preguntas-variables.js
  como preguntas-ambito.js (100 preguntas combinadas en total).
  Para agregar una nueva pregunta a este tópico, pega un nuevo bloque { ... },
  al inicio de questions.push(...) y se integrará automáticamente al cuestionario.
*/
questions.push(
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

static int secreto = 77;

int main() {
    printf("%d", secreto);
    exit(EXIT_SUCCESS);
}
`,
    options: ["77", "0", "Error de compilación", "Valor basura"],
    answer: 0,
    explanation: "static a nivel de archivo (enlace interno) hace que la variable sea visible en todo este archivo .c, pero privada respecto a otros archivos."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 2;
    {
        int b = a + 3;
        a = b * 2;
    }
    printf("%d", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "2", "5", "Error de compilación"],
    answer: 0,
    explanation: "b lee la variable externa 'a' (2 + 3 = 5) y luego modifica la misma 'a' externa a 10 antes de que 'b' salga de ámbito."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 20;
    {
        extern int x;
        printf("%d", x);
    }
    exit(EXIT_SUCCESS);
}

int x = 99;
`,
    options: ["99", "20", "0", "Error de compilación"],
    answer: 0,
    explanation: "extern dentro de un bloque interno ignora la variable local del bloque superior y enlaza con la variable global x (99)."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

void reset_o_inc(int reset) {
    static int v = 0;
    if (reset) v = 0;
    else v++;
    printf("%d ", v);
}

int main() {
    reset_o_inc(0);
    reset_o_inc(0);
    reset_o_inc(1);
    reset_o_inc(0);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 2 0 1", "1 2 3 4", "0 0 0 0", "1 1 0 1"],
    answer: 0,
    explanation: "v mantiene su estado interno entre llamadas y puede reiniciarse explícitamente mediante un parámetro de control."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 3;
    {
        int y = x;
        int x = 10;
        printf("%d %d", x, y);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["10 3", "10 10", "3 3", "Error de compilación"],
    answer: 0,
    explanation: "y se inicializa antes de que se declare la nueva 'x' interna, por lo que toma el valor 3 de la 'x' externa."
  },
  {
    topic: "Ámbito",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int x = 1;

void cambiar() {
    x = 9;
}

int main() {
    cambiar();
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["9", "1", "0", "Error"],
    answer: 0,
    explanation: "Al no existir una variable local 'x' en cambiar(), la asignación modifica directamente la variable global 'x'."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int acumular(int v) {
    static int total = 0;
    total += v;
    return total;
}

int main() {
    acumular(4);
    printf("%d", acumular(6));
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "6", "4", "0"],
    answer: 0,
    explanation: "La variable estática total conserva el 4 de la primera llamada y le suma 6 en la segunda, retornando 10."
  },
  {
    topic: "Ámbito",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 5;
    {
        int y = 8;
        printf("%d", x + y);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["13", "5", "8", "Error de compilación"],
    answer: 0,
    explanation: "Las variables declaradas en un bloque externo (x) son visibles dentro de sus sub-bloques internos { ... }."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 0;
    for (int i = 5; i < 6; i++) {
        int i = 99;
        printf("%d ", i);
    }
    printf("%d", i);
    exit(EXIT_SUCCESS);
}
`,
    options: ["99 0", "5 0", "99 6", "5 6"],
    answer: 0,
    explanation: "El cuerpo del for abre un nuevo ámbito interno donde int i = 99 oculta tanto a la variable del encabezado (5) como a la de main (0)."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10;
    {
        x = 25;
    }
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["25", "10", "0", "Error"],
    answer: 0,
    explanation: "Dentro del bloque interno no se declara una nueva variable (no hay 'int'), por lo que x = 25 modifica la x externa."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 1, b = 2;
    {
        int a = b, b = a;
        printf("%d %d", a, b);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["2 2", "2 1", "1 2", "Error de compilación"],
    answer: 0,
    explanation: "En int a = b, b = a;, la primera declaración inicializa la 'a' interna con la 'b' externa (2), y luego 'b' interna toma esa 'a' interna (2)."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 7;
    {
        int a = a + 1;
    }
    printf("%d", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["7", "8", "Comportamiento indefinido al imprimir", "Error de compilación"],
    answer: 0,
    explanation: "Aunque la 'a' interna tiene comportamiento indefinido al leerse a sí misma, la 'a' externa sigue intacta en 7 y es la única que se imprime."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    for (int i = 0; i < 3; i++) {
        int temp = i * 2;
        if (i == 2) printf("%d", temp);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "2", "0", "Error"],
    answer: 0,
    explanation: "temp se crea y destruye en cada iteración del ciclo; en la iteración i = 2 vale 4."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10;
    for (int x = 1; x <= 2; x++) {
        printf("%d ", x);
    }
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 2 10", "1 2 3", "10 10 10", "1 2 2"],
    answer: 0,
    explanation: "La variable de control 'x' del ciclo for oculta a la 'x' de main solo durante la ejecución del bucle."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int k = 5;

void mostrar() {
    printf("%d ", k);
}

int main() {
    int k = 99;
    mostrar();
    printf("%d", k);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5 99", "99 99", "5 5", "99 5"],
    answer: 0,
    explanation: "mostrar() ve la variable global k (5), mientras que main() ve su propia variable local k (99)."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

void pulso() {
    static int n = 10;
    printf("%d ", n);
    n += 5;
}

int main() {
    pulso();
    pulso();
    exit(EXIT_SUCCESS);
}
`,
    options: ["10 15", "10 10", "15 20", "0 5"],
    answer: 0,
    explanation: "static int n = 10 se inicializa una única vez y conserva su estado modificado entre llamadas sucesivas."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    heading: "¿Cuál es el error?",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 5;
    int product = 1;
    for (int i = 1; i <= n; i++) {
        product = product * i;
    }
    printf("%d %d", product, i);
    exit(EXIT_SUCCESS);
}
`,
    options: ["i está fuera de ámbito (scope)", "product no está inicializado", "Falta un punto y coma", "No hay error"],
    answer: 0,
    explanation: "i se declara dentro del ciclo for, por lo que solo existe dentro de ese bloque. Usar i en printf después del ciclo produce un error: 'i' no declarada."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 1;
    switch (x) {
        case 1: {
            int y = 10;
            printf("%d", y);
            break;
        }
        case 2:
            printf("2");
            break;
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "2", "Error de compilación", "0"],
    answer: 0,
    explanation: "En C, declarar una variable justo después de una etiqueta case requiere abrir un bloque { ... }."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int a = 10;

void f1() { a += 5; }
void f2() { int a = 20; a += 5; }

int main() {
    f1();
    f2();
    printf("%d", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["15", "25", "10", "20"],
    answer: 0,
    explanation: "f1() modifica la global 'a' (10 -> 15), mientras f2() modifica solo su propia copia local."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int x = 5;

int main() {
    int x = x;
    printf("%d", x == 5);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Comportamiento indefinido (usa x local sin inicializar)", "Siempre imprime 1", "Error de compilación", "Siempre imprime 0"],
    answer: 0,
    explanation: "En C, el ámbito de la nueva variable local 'x' comienza justo antes del '=', por lo que int x = x se inicializa con su propio valor indeterminado."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

void demo(int x) {
    int x = 10;
    printf("%d", x);
}

int main() {
    demo(5);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación (redefinición de x)", "10", "5", "0"],
    answer: 0,
    explanation: "En C, los parámetros de una función pertenecen al mismo ámbito que el bloque principal de la función, por lo que redeclarar 'x' falla al compilar."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int x = 10;

int main() {
    extern int x;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "0", "Error de compilación", "Valor basura"],
    answer: 0,
    explanation: "extern int x dentro de main() enlaza explícitamente con la variable global x definida a nivel de archivo (10)."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

void counter() {
    static int count = 0;
    count++;
    printf("%d ", count);
}

int main() {
    counter(); counter(); counter();
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 1 1", "0 1 2", "1 2 3", "Error de compilación"],
    answer: 2,
    explanation: "Una variable static conserva su valor entre llamadas a la función y se inicializa en 0 una sola vez. Por eso count muestra en pantalla 1 2 3."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 1;
    {
        int a = 2;
        {
            int a = 3;
            printf("%d ", a);
        }
        printf("%d ", a);
    }
    printf("%d", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3 2 1", "1 2 3", "3 3 3", "1 1 1"],
    answer: 0,
    explanation: "Cada bloque anidado puede declarar su propia variable local 'a', ocultando temporalmente la del nivel superior."
  },
  {
    topic: "Ámbito",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    {
        int oculta = 9;
    }
    printf("%d", oculta);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación", "9", "0", "Valor basura"],
    answer: 0,
    explanation: "oculta tiene ámbito local al bloque interno { ... } y deja de existir al cerrarse la llave."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 1;
    while (i <= 2) {
        static int s = 0;
        s += i;
        i++;
        if (i == 3) printf("%d", s);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["3", "2", "1", "0"],
    answer: 0,
    explanation: "Una variable static declarada dentro de un bucle mantiene su almacenamiento único a través de todas las iteraciones: 0 + 1 + 2 = 3."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int v = 50;

int main() {
    int v = 10;
    printf("%d", v);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "50", "60", "Error de compilación"],
    answer: 0,
    explanation: "La variable local 'v' oculta (shadowing) a la global 'v' dentro de main(), por lo que se imprime 10."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5;
    if (a > 0)
        int b = 10;
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación", "Compila sin errores", "b vale 10", "b vale 0"],
    answer: 0,
    explanation: "En C estándar, una declaración (int b = 10;) no puede ser el único cuerpo de un if sin llaves { }."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int f() {
    static int x = 5;
    return x--;
}

int main() {
    printf("%d %d", f(), f());
    exit(EXIT_SUCCESS);
}
`,
    options: ["Orden de evaluación no especificado (5 4 o 4 5)", "Siempre 5 4", "Siempre 5 5", "Error de compilación"],
    answer: 0,
    explanation: "En C, el orden en que se evalúan los argumentos de una función (f() y f()) no está especificado por el estándar."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int g = 1;

void paso() {
    static int g = 10;
    g++;
    printf("%d ", g);
}

int main() {
    paso();
    paso();
    printf("%d", g);
    exit(EXIT_SUCCESS);
}
`,
    options: ["11 12 1", "2 3 1", "11 12 12", "11 11 1"],
    answer: 0,
    explanation: "La variable local estática 'g' dentro de paso() oculta a la global 'g' (que permanece en 1) y persiste entre llamadas."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    static int arr[3];
    printf("%d %d", arr[0], arr[2]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0 0", "Valores basura", "Error de compilación", "3 3"],
    answer: 0,
    explanation: "Un arreglo local con clase de almacenamiento static se aloja en memoria estática y se inicializa completamente en ceros."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int f(int a) {
    static int b = 2;
    b += a;
    return b;
}

int main() {
    printf("%d", f(3) + f(4));
    exit(EXIT_SUCCESS);
}
`,
    options: ["14", "11", "9", "7"],
    answer: 0,
    explanation: "Primera llamada: b = 2 + 3 = 5. Segunda llamada: b = 5 + 4 = 9. La suma de ambos retornos es 5 + 9 = 14."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10;
    if (1) {
        int x = 20;
    }
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20", "30", "10", "Error"],
    answer: 2,
    explanation: "La variable interna int x = 20 oculta (shadowing) a la externa solo dentro del bloque { }. Al salir del bloque, la x externa sigue valiendo 10."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int a = 3;

int leer() {
    return a;
}

int main() {
    int a = 8;
    printf("%d", leer());
    exit(EXIT_SUCCESS);
}
`,
    options: ["3", "8", "11", "0"],
    answer: 0,
    explanation: "C utiliza ámbito léxico (estático), no dinámico: leer() accede a la 'a' visible donde fue definida (3), no en main()."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 100;
    for (int i = 0; i < 2; i++) {
    }
    printf("%d", i);
    exit(EXIT_SUCCESS);
}
`,
    options: ["100", "2", "1", "0"],
    answer: 0,
    explanation: "La variable 'i' declarada en el encabezado del for tiene ámbito limitado al bucle; al salir, 'i' sigue siendo 100."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

void estado() {
    static int s;
    s++;
    printf("%d ", s);
}

int main() {
    estado();
    estado();
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 2", "Valor basura", "0 1", "Error de compilación"],
    answer: 0,
    explanation: "Las variables locales static sin inicializador explícito se inicializan automáticamente en 0."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

extern int dato_externo;

int main() {
    printf("%d", dato_externo);
    exit(EXIT_SUCCESS);
}

int dato_externo = 33;
`,
    options: ["33", "0", "Error de compilación", "Valor basura"],
    answer: 0,
    explanation: "extern declara que dato_externo existe en algún lugar del programa; al definirse más abajo en el mismo archivo como 33, el enlazador resuelve la referencia."
  },
  {
    topic: "Ámbito",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int global_x = 42;

int main() {
    printf("%d", global_x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["42", "0", "Valor basura", "Error de compilación"],
    answer: 0,
    explanation: "global_x se declara fuera de main, por lo que tiene ámbito global y es visible dentro de main."
  },
  {
    topic: "Ámbito",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int total = 10;

void sumar5() {
    total += 5;
}

int main() {
    sumar5();
    sumar5();
    printf("%d", total);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20", "10", "15", "Error de compilación"],
    answer: 0,
    explanation: "total tiene ámbito de archivo (global) y duración estática, acumulando las modificaciones de ambas llamadas."
  },
  {
    topic: "Ámbito",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

void funcion() {
    int local = 99;
}

int main() {
    funcion();
    printf("%d", local);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación", "99", "0", "Valor basura"],
    answer: 0,
    explanation: "La variable 'local' tiene ámbito de bloque limitado a funcion() y no es visible desde main()."
  },
  {
    topic: "Ámbito",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 1;
    {
        int x = 2;
        printf("%d ", x);
    }
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2 1", "1 2", "2 2", "1 1"],
    answer: 0,
    explanation: "Dentro del bloque interno se lee la variable interna (2); al cerrarse la llave vuelve a ser visible la externa (1)."
  },
  {
    topic: "Ámbito",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    if (1) {
        int msg = 7;
        printf("%d", msg);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["7", "0", "Error de compilación", "Valor basura"],
    answer: 0,
    explanation: "El cuerpo entre llaves de un if constituye un bloque válido donde pueden declararse y usarse variables locales."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

void f() {
    int x = 10;
    x++;
    printf("%d ", x);
}

int main() {
    f();
    f();
    exit(EXIT_SUCCESS);
}
`,
    options: ["11 11", "11 12", "10 11", "10 10"],
    answer: 0,
    explanation: "Sin la palabra clave static, 'x' tiene duración automática: se crea y destruye en cada llamada reiniciándose en 10."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int m = 4;

int doble_m() {
    int m = 10;
    return m * 2;
}

int main() {
    printf("%d %d", doble_m(), m);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20 4", "8 4", "20 10", "8 10"],
    answer: 0,
    explanation: "doble_m() usa su propia variable local m (10), dejando intacta la variable global m (4)."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 100;
    while (x > 99) {
        int x = 5;
        printf("%d", x);
        break;
    }
    printf(" %d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5 100", "5 5", "100 100", "Bucle infinito"],
    answer: 0,
    explanation: "La declaración int x = 5 dentro del cuerpo del while oculta a la x externa solo dentro de esa iteración."
  },
  {
    topic: "Ámbito",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    for (int i = 0; i < 2; i++) {
        int k = 10;
        k += i;
        if (i == 1) printf("%d", k);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["11", "10", "1", "Error de compilación"],
    answer: 0,
    explanation: "La variable automática k se reinicializa en 10 al comenzar cada iteración del bucle; en i = 1 vale 10 + 1 = 11."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int *obtener_ptr() {
    static int val = 55;
    return &val;
}

int main() {
    int *p = obtener_ptr();
    *p += 5;
    printf("%d", *obtener_ptr());
    exit(EXIT_SUCCESS);
}
`,
    options: ["60", "55", "Comportamiento indefinido", "Error de compilación"],
    answer: 0,
    explanation: "Como val es static, su dirección de memoria sigue siendo válida tras retornar de la función (a diferencia de una variable automática)."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 10;
    {
        int a = 20;
        {
            extern int a;
            printf("%d", a);
        }
    }
    exit(EXIT_SUCCESS);
}

int a = 30;
`,
    options: ["30", "20", "10", "Error de compilación"],
    answer: 0,
    explanation: "extern ignora todas las variables locales de bloques envolventes y enlaza directamente con la variable de enlace externo a = 30."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

void registro(int n) {
    static int ultimo;
    if (n > 0) ultimo = n;
    else printf("%d", ultimo);
}

int main() {
    registro(42);
    registro(0);
    exit(EXIT_SUCCESS);
}
`,
    options: ["42", "0", "Valor basura", "Error de compilación"],
    answer: 0,
    explanation: "La variable estática 'ultimo' retiene el valor 42 guardado en la primera invocación cuando se consulta en la segunda."
  },
  {
    topic: "Ámbito",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 1;
    for (int x = 2; x < 3; x++) {
        printf("%d ", x);
    }
    {
        int x = 3;
        printf("%d ", x);
    }
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2 3 1", "2 3 3", "1 2 3", "2 2 1"],
    answer: 0,
    explanation: "El ciclo for y el bloque compuesto { } tienen ámbitos hermanos disjuntos; al terminar ambos, prevalece la x original (1)."
  }
);
