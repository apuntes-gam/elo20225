/*
  TÓPICO: Variables (50 preguntas) — ELO20225
  Para agregar una nueva pregunta a este tópico, pega un nuevo bloque { ... },
  al inicio de questions.push(...) y se integrará automáticamente al cuestionario.
*/
questions.push(
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    const int MAX = 100;
    printf("%d", MAX - 25);
    exit(EXIT_SUCCESS);
}
`,
    options: ["75", "100", "Error de compilación", "25"],
    answer: 0,
    explanation: "MAX es una constante de solo lectura válida que puede leerse en expresiones aritméticas: 100 - 25 = 75."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int g;

int main() {
    printf("%d", g);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "Valor basura", "Error de compilación", "-1"],
    answer: 0,
    explanation: "Toda variable global no inicializada explícitamente se inicializa automáticamente en 0 en el segmento BSS."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    register int contador = 5;
    contador++;
    printf("%d", contador);
    exit(EXIT_SUCCESS);
}
`,
    options: ["6", "5", "Error de compilación", "0"],
    answer: 0,
    explanation: "register sugiere al compilador mantener la variable en un registro de CPU para acceso rápido."
  },
  {
    topic: "Variables",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    const int a = 5;
    int b = a;
    b++;
    printf("%d %d", a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5 6", "6 6", "5 5", "Error de compilación"],
    answer: 0,
    explanation: "Copiar el valor de una constante 'a' en una variable normal 'b' es válido; 'b' es mutable mientras 'a' permanece en 5."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int _valor1 = 15;
    printf("%d", _valor1);
    exit(EXIT_SUCCESS);
}
`,
    options: ["15", "Error de compilación", "0", "1"],
    answer: 0,
    explanation: "En C, los nombres de variables pueden comenzar con una letra o con guion bajo (_)."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    auto int x = 12;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["12", "Error de compilación", "0", "Valor basura"],
    answer: 0,
    explanation: "auto es el especificador de almacenamiento por defecto para variables locales en bloques."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int 2valor = 10;
    printf("%d", 2valor);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación", "10", "2", "0"],
    answer: 0,
    explanation: "Un identificador en C nunca puede comenzar con un dígito numérico; produce un error de sintaxis al compilar."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 3, b = 4;
    int c = a + b;
    a = 10;
    printf("%d", c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["7", "14", "10", "3"],
    answer: 0,
    explanation: "c guarda el valor calculado al momento de la asignación (3 + 4 = 7); cambiar 'a' posteriormente no altera 'c'."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5;
    int A = 10;
    printf("%d", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "10", "Error de compilación", "15"],
    answer: 0,
    explanation: "C distingue mayúsculas de minúsculas, así que a y A son dos variables distintas. printf muestra en pantalla a, que vale 5."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 4, b = 7;
    int t = a;
    a = b;
    b = t;
    printf("%d %d", a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["7 4", "4 7", "7 7", "4 4"],
    answer: 0,
    explanation: "El uso de una variable temporal 't' permite intercambiar los valores de dos variables sin perder datos."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    const int X = 10;
    X = 20;
    printf("%d", X);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación", "20", "10", "0"],
    answer: 0,
    explanation: "Una variable calificada con const no puede modificarse después de su inicialización; el compilador rechaza X = 20."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int Int = 4;
    int INT = 6;
    printf("%d", Int + INT);
    exit(EXIT_SUCCESS);
}
`,
    options: ["6", "Error de compilación", "10", "4"],
    answer: 2,
    explanation: "C distingue entre mayúsculas y minúsculas (case-sensitive). Int e INT son dos nombres de variables distintos (y no son palabras reservadas). 4 + 6 = 10."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10;
    x = 25;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["25", "10", "35", "Error de compilación"],
    answer: 0,
    explanation: "La asignación sobrescribe el valor previo (10) de la variable mutable x con el nuevo valor 25."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 4, b = 9, c = 2;
    printf("%d", a + b - c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["11", "15", "7", "Error de compilación"],
    answer: 0,
    explanation: "Se pueden declarar e inicializar múltiples variables del mismo tipo separadas por comas en una sola sentencia."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x;
    x = 18;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["18", "0", "Valor basura", "Error de compilación"],
    answer: 0,
    explanation: "Una variable local puede declararse primero y recibir su valor inicial antes de ser leída por printf."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int total_alumnos = 32;
    printf("%d", total_alumnos);
    exit(EXIT_SUCCESS);
}
`,
    options: ["32", "0", "Error de compilación", "total_alumnos"],
    answer: 0,
    explanation: "El guion bajo (_) es válido en cualquier posición de un identificador en C (estilo snake_case)."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int valor-max = 50;
    printf("%d", valor-max);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación", "50", "0", "-50"],
    answer: 0,
    explanation: "El guion medio (-) se interpreta como operador de resta, por lo que no puede formar parte del nombre de una variable."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 6;
    int y = x;
    x = 20;
    printf("%d %d", x, y);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20 6", "20 20", "6 6", "6 20"],
    answer: 0,
    explanation: "int y = x copia el valor que tenía x en ese instante (6); modificar x después no altera y."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 3;
    x = x + 7;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "3", "7", "Error de compilación"],
    answer: 0,
    explanation: "En x = x + 7 primero se evalúa el lado derecho (3 + 7 = 10) y luego el resultado se almacena en x."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 1, b = 2;
    a = b;
    b = a;
    printf("%d %d", a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2 2", "2 1", "1 2", "1 1"],
    answer: 0,
    explanation: "Sin una variable auxiliar, a = b sobrescribe el 1 original de a con 2, por lo que luego b = a deja ambas en 2."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int while = 10;
    printf("%d", while);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación", "10", "0", "1"],
    answer: 0,
    explanation: "'while' es una palabra reservada (keyword) del lenguaje C y no puede usarse como identificador de variable."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int const K = 40;
    printf("%d", K + 5);
    exit(EXIT_SUCCESS);
}
`,
    options: ["45", "40", "Error de compilación", "5"],
    answer: 0,
    explanation: "'int const K' y 'const int K' son equivalentes en C: definen una constante entera de solo lectura con valor 40."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 8, b = 3;
    int suma = a + b, resta = a - b;
    printf("%d %d", suma, resta);
    exit(EXIT_SUCCESS);
}
`,
    options: ["11 5", "5 11", "8 3", "Error de compilación"],
    answer: 0,
    explanation: "Es válido inicializar variables usando expresiones que dependan de variables previamente declaradas."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 0;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "Valor basura", "Error de compilación", "1"],
    answer: 0,
    explanation: "Inicializar explícitamente una variable local con = 0 garantiza que su contenido sea 0 y evita basura de memoria."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int mi variable = 5;
    printf("%d", mi variable);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación", "5", "0", "Valor basura"],
    answer: 0,
    explanation: "Los identificadores en C no pueden contener espacios en blanco; debe usarse guion bajo (mi_variable) o camelCase."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int v1 = 10, v2 = 20, v3 = 30;
    printf("%d", v2);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20", "10", "30", "Error de compilación"],
    answer: 0,
    explanation: "Los dígitos numéricos sí están permitidos en nombres de variables siempre que no estén en el primer carácter."
  },
  {
    topic: "Variables",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 12;
    int b = a * 2;
    printf("%d", b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["24", "12", "14", "0"],
    answer: 0,
    explanation: "b se inicializa con el resultado de evaluar a * 2 = 24."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 10, b = 20;
    a = a + b;
    b = a - b;
    a = a - b;
    printf("%d %d", a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20 10", "10 20", "30 10", "20 30"],
    answer: 0,
    explanation: "Intercambio aritmético sin variable temporal: a pasa a 30, b pasa a 30 - 20 = 10, y a pasa a 30 - 10 = 20."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5, b = 10, c = 15;
    int tmp = a;
    a = b;
    b = c;
    c = tmp;
    printf("%d %d %d", a, b, c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10 15 5", "15 5 10", "5 10 15", "10 15 10"],
    answer: 0,
    explanation: "Rotación circular a la izquierda de tres variables usando una variable auxiliar tmp."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 4;
    int x = 9;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación (redeclaración)", "9", "4", "0"],
    answer: 0,
    explanation: "Declarar dos veces una variable con el mismo nombre dentro del mismo bloque produce un error de redefinición."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    const int X;
    printf("%d", X);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Valor basura / indeterminado", "0", "Error de compilación", "-1"],
    answer: 0,
    explanation: "En C (a diferencia de C++), una constante local sin inicializar compila con advertencia y contiene un valor indeterminado."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 10;
    10 = a;
    printf("%d", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación (lvalue requerido)", "10", "0", "Comportamiento indefinido"],
    answer: 0,
    explanation: "El lado izquierdo de una asignación (=) debe ser una variable modificable (lvalue), nunca una constante literal."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 2, y = x + 3, z = y * 2;
    printf("%d %d %d", x, y, z);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2 5 10", "2 3 6", "Error de compilación", "2 5 6"],
    answer: 0,
    explanation: "Las declaraciones en lista se evalúan estrictamente de izquierda a derecha, por lo que y puede usar x y z puede usar y."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a, b, c;
    a = b = c = 7;
    printf("%d %d %d", a, b, c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["7 7 7", "0 0 7", "Error de compilación", "Valores basura"],
    answer: 0,
    explanation: "La asignación múltiple encadenada asigna el valor 7 a c, luego a b y finalmente a a."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5;
    int b = 10;
    int c = (a = 8) + b;
    printf("%d %d", a, c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["8 18", "5 18", "8 15", "5 15"],
    answer: 0,
    explanation: "La expresión de asignación (a = 8) actualiza a a 8 y entrega el valor 8 a la suma: 8 + 10 = 18."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    const int BASE = 100;
    int offset = 15;
    int dir = BASE + offset;
    offset = 30;
    printf("%d", dir);
    exit(EXIT_SUCCESS);
}
`,
    options: ["115", "130", "100", "30"],
    answer: 0,
    explanation: "dir almacena el valor numérico 115 calculado al momento de su inicialización; cambios posteriores en offset no la recalculan."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 3;
    printf("%zu", sizeof(x));
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "3", "1", "8"],
    answer: 0,
    explanation: "sizeof(x) consulta el tamaño en memoria reservado para la variable x (4 bytes para int estándar), no el valor 3 guardado en ella."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int g1, g2 = 5;

int main() {
    printf("%d %d", g1, g2);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0 5", "5 5", "Valores basura", "Error de compilación"],
    answer: 0,
    explanation: "Las variables globales sin inicializador explícito (g1) parten en 0, mientras que g2 conserva su inicializador 5."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 10;
    int *p = &a;
    printf("%d", p != NULL);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "0", "10", "Error de compilación"],
    answer: 0,
    explanation: "Toda variable almacenada en memoria (que no sea register) posee una dirección válida accesible mediante el operador &."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 50;
    {
        printf("%d", x);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["50", "0", "Error de compilación", "Valor basura"],
    answer: 0,
    explanation: "Una variable declarada en main() es accesible dentro de cualquier bloque compuesto hijo mientras no sea ocultada."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 1, b = 2, c = 3;
    a += b += c;
    printf("%d %d %d", a, b, c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["6 5 3", "4 5 3", "6 2 3", "3 5 3"],
    answer: 0,
    explanation: "La asignación compuesta asocia de derecha a izquierda: b pasa a 2 + 3 = 5, y luego a pasa a 1 + 5 = 6."
  },
  {
    topic: "Variables",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int _ = 42;
    printf("%d", _);
    exit(EXIT_SUCCESS);
}
`,
    options: ["42", "Error de compilación", "0", "1"],
    answer: 0,
    explanation: "Un único guion bajo (_) es un identificador de variable completamente válido en el estándar C."
  },
  {
    topic: "Variables",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    register int r = 10;
    int *p = &r;
    printf("%d", *p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación", "10", "0", "Valor basura"],
    answer: 0,
    explanation: "En C estándar está prohibido aplicar el operador de dirección (&) a una variable declarada como register."
  },
  {
    topic: "Variables",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10;
    const int *p = &x;
    x = 25;
    printf("%d", *p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["25", "10", "Error de compilación", "0"],
    answer: 0,
    explanation: "const int *p impide modificar x a través de *p, pero la variable original x sigue siendo mutable directamente (25)."
  },
  {
    topic: "Variables",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int a = 5;
int b = a;

int main() {
    printf("%d", b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación", "5", "0", "Valor basura"],
    answer: 0,
    explanation: "En C, las variables con duración estática (globales) solo pueden inicializarse con expresiones constantes, no con otras variables."
  },
  {
    topic: "Variables",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 2, b = 3;
    int c = (a = b, b = 10, a + b);
    printf("%d %d %d", a, b, c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3 10 13", "2 10 12", "10 10 20", "3 3 6"],
    answer: 0,
    explanation: "Primero a toma el valor de b (3), luego b pasa a 10 y finalmente se evalúa a + b = 3 + 10 = 13."
  },
  {
    topic: "Variables",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 5;
    int y = (x = 2) + (x = 4);
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Comportamiento indefinido", "Siempre 4", "Siempre 2", "Error de compilación"],
    answer: 0,
    explanation: "Modificar la misma variable x dos veces sin punto de secuencia entre ambas asignaciones produce comportamiento indefinido en C."
  },
  {
    topic: "Variables",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    volatile int flag = 1;
    flag += 2;
    printf("%d", flag);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3", "1", "Error de compilación", "0"],
    answer: 0,
    explanation: "volatile indica al compilador que lea y escriba siempre en memoria sin optimizar accesos (vital en registros de hardware e interrupciones)."
  },
  {
    topic: "Variables",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 1, b = 2, c = 3;
    (a > b ? a : b) = 99;
    printf("%d %d", a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación", "1 99", "99 2", "1 2"],
    answer: 0,
    explanation: "En C (a diferencia de C++), el resultado del operador ternario (? :) es un rvalue, por lo que no puede recibir una asignación."
  },
  {
    topic: "Variables",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10;
    int *p = &x;
    *(int *)&x = 44;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["44", "10", "Error de compilación", "0"],
    answer: 0,
    explanation: "Desreferenciar la dirección de la variable x permite escribir directamente en su celda de memoria, actualizándola a 44."
  }
);
