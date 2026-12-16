/*
  TÓPICO: Punteros (50 preguntas) — ELO20225
  Para agregar una nueva pregunta a este tópico, pega un nuevo bloque { ... },
  al inicio de questions.push(...) y se integrará automáticamente al cuestionario.
*/
questions.push(
  {
    topic: "Punteros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10, y = 20;
    int * const p = &x;
    *p = 30;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["30", "10", "Error de compilación", "20"],
    answer: 0,
    explanation: "int * const p es un puntero constante a entero: p siempre apunta a x, pero sí permite modificar el valor *p."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[4] = {10, 20, 30, 40};
    int n = *(&a + 1) - a;
    printf("%d", n);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "3", "4", "16"],
    answer: 2,
    explanation: "&a es la dirección del arreglo completo, así que &a + 1 apunta justo después del último elemento. Al restar a se obtiene la cantidad de elementos: 4."
  },
  {
    topic: "Punteros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

void swap(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

int main() {
    int x = 5, y = 10;
    swap(&x, &y);
    printf("%d %d", x, y);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5 10", "10 5", "5 5", "10 10"],
    answer: 1,
    explanation: "Se pasan las direcciones de memoria de x e y, así que swap modifica las variables originales. x pasa a valer 10 e y pasa a valer 5."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {1, 2, 3, 4, 5};
    int *p = a, *q = a + 4;
    printf("%ld", q - p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "5", "16", "20"],
    answer: 0,
    practice: true,
    explanation: "La resta de dos punteros del mismo tipo entrega la cantidad de elementos entre ellos, no de bytes. q está 4 elementos después de p, así que el resultado es 4."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 1, b = 2, c = 3;
    int *p[3] = {&a, &b, &c};
    int **q = p;
    printf("%d", **(q + 2));
    exit(EXIT_SUCCESS);
}
`,
    options: ["3", "1", "2", "Error"],
    answer: 0,
    explanation: "q apunta al inicio del arreglo de punteros p; q + 2 apunta a &c y desreferenciar dos veces entrega 3."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

void asignar_cero(int **pp, int *cero) {
    *pp = cero;
}

int main() {
    int a = 5, b = 0;
    int *p = &a;
    asignar_cero(&p, &b);
    printf("%d", *p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "5", "Error", "Valor basura"],
    answer: 0,
    explanation: "Pasar la dirección de un puntero (int **pp) permite que una función modifique hacia dónde apunta el puntero original."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[2][2] = {{10, 20}, {30, 40}};
    printf("%d", **(a + 1));
    exit(EXIT_SUCCESS);
}
`,
    options: ["30", "20", "10", "40"],
    answer: 0,
    explanation: "a + 1 avanza una fila completa (2 enteros) hasta &a[1], y desreferenciar dos veces obtiene a[1][0] = 30."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    const int x = 10;
    const int * const p = &x;
    printf("%d", *p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "0", "Error de compilación", "Valor basura"],
    answer: 0,
    explanation: "const int * const p define un puntero constante hacia un entero constante (solo lectura en ambos niveles)."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 5;
    int *p = &x;
    int **q = &p;
    int ***r = &q;
    ***r = 88;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["88", "5", "0", "Error"],
    answer: 0,
    explanation: "Tres niveles de indirección (***r) recorren r -> q -> p -> x, modificando x directamente a 88."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

void change(int *p) {
    int y = 99;
    p = &y;
}

int main() {
    int x = 1;
    change(&x);
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["99", "0", "Valor basura", "1"],
    answer: 3,
    practice: true,
    explanation: "El puntero p dentro de change es una copia de la dirección recibida. Reasignar p para que apunte a y no altera a x (para cambiar x se requeriría *p = 99)."
  },
  {
    topic: "Punteros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 7;
    int *p1 = &a;
    int *p2 = p1;
    *p2 = 3;
    printf("%d", *p1);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3", "7", "0", "Error"],
    answer: 0,
    explanation: "p1 y p2 apuntan a la misma dirección de memoria (&a); modificar *p2 altera el valor visto por *p1."
  },
  {
    topic: "Punteros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 10, b = 20;
    int *p = &a, *q = &b;
    int **pp = &p;
    *pp = q;
    printf("%d", *p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20", "10", "0", "Error"],
    answer: 0,
    explanation: "pp apunta al puntero p; asignar *pp = q hace que p pase a apuntar a b (20)."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

int main() {
    uint32_t palabra = 0x01020304;
    uint8_t *bytes = (uint8_t *)&palabra;
    printf("%d", (bytes[0] == 4) || (bytes[0] == 1));
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "0", "Error de compilación", "4"],
    answer: 0,
    explanation: "Inspeccionar un entero de 32 bits mediante uint8_t * revela el orden de bytes en memoria (little-endian: 4, big-endian: 1)."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 5;
    int *p = &x;
    int **q = &p;
    **q = 12;
    printf("%d %d", x, *p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5 12", "12 5", "12 12", "5 5"],
    answer: 2,
    practice: true,
    explanation: "q apunta a p, y p apunta a x. **q accede directamente a x, modificándolo a 12. *p también lee x, por lo que ambos muestran en pantalla 12."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int v[] = {10, 20, 30};
    int *p = v;
    printf("%d ", ++*p);
    printf("%d", v[0]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["11 11", "20 10", "10 11", "20 20"],
    answer: 0,
    explanation: "++ y * tienen la misma precedencia y asocian de derecha a izquierda: ++(*p) incrementa el valor v[0] de 10 a 11."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[2][2] = {{1, 2}, {3, 4}};
    printf("%d", *(*a + 3));
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "3", "2", "1"],
    answer: 0,
    explanation: "*a decae a &a[0][0] (int *); avanzar 3 enteros en memoria contigua llega a a[1][1] = 4."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {1, 2, 3};
    int *p = a;
    int *q = p++;
    printf("%d %d", *p, *q);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 2", "2 2", "2 1", "1 1"],
    answer: 2,
    practice: true,
    explanation: "p++ entrega la dirección original de p (apuntando a a[0]) a q, y luego avanza p hacia a[1]. Así, *p es 2 y *q es 1."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char *s = "ABCD";
    printf("%c", *(s + 1) + 1);
    exit(EXIT_SUCCESS);
}
`,
    options: ["C", "B", "D", "67"],
    answer: 0,
    explanation: "*(s + 1) es 'B' (ASCII 66); sumarle 1 da 67, que %c imprime como 'C'."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int *p = &a[0][0];
    printf("%d %d", *(p + 4), *(*(a + 1) + 1));
    exit(EXIT_SUCCESS);
}
`,
    options: ["4 5", "5 4", "6 5", "5 5"],
    answer: 3,
    practice: true,
    explanation: "Un arreglo 2D se almacena por filas en memoria contigua: 1 2 3 4 5 6. *(p + 4) es el elemento en el desplazamiento 4 (que es 5), y *(*(a + 1) + 1) equivale a a[1][1] (que también es 5)."
  },
  {
    topic: "Punteros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int v[] = {10, 20, 30};
    int *p = v;
    printf("%d ", *++p);
    printf("%d", *p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20 20", "10 20", "11 11", "20 30"],
    answer: 0,
    explanation: "*++p incrementa primero el puntero p hacia v[1] y luego lo desreferencia (20)."
  },
  {
    topic: "Punteros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int v[] = {100, 200, 300};
    int *p = v;
    printf("%d", *(p + 2));
    exit(EXIT_SUCCESS);
}
`,
    options: ["300", "102", "200", "100"],
    answer: 0,
    explanation: "p + 2 avanza 2 elementos de tipo int desde la base del arreglo, apuntando a v[2] = 300."
  },
  {
    topic: "Punteros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int v[] = {5, 15, 25};
    int *p = &v[1];
    printf("%d", *p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["15", "5", "25", "1"],
    answer: 0,
    explanation: "&v[1] obtiene la dirección exacta del segundo elemento del arreglo (15)."
  },
  {
    topic: "Punteros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 4;
    int *p = &x;
    *p += 6;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "4", "6", "Error"],
    answer: 0,
    explanation: "*p += 6 suma 6 directamente al entero apuntado por p (x), dejándolo en 10."
  },
  {
    topic: "Punteros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *p = NULL;
    printf("%d", p == NULL);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "0", "Error", "Valor basura"],
    answer: 0,
    explanation: "NULL representa un puntero que no apunta a ninguna dirección válida de memoria."
  },
  {
    topic: "Punteros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *arr = calloc(3, sizeof(int));
    if (arr != NULL) {
        printf("%d %d", arr[0], arr[2]);
        free(arr);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["0 0", "Valores basura", "3 3", "Error"],
    answer: 0,
    explanation: "A diferencia de malloc, calloc reserva memoria dinámica en el heap e inicializa todos sus bytes en 0."
  },
  {
    topic: "Punteros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int v[] = {2, 4, 6, 8};
    int *p = v;
    printf("%d", p[2]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["6", "4", "2", "8"],
    answer: 0,
    explanation: "La indexación p[2] es azúcar sintáctico idéntico a *(p + 2), accediendo a v[2] = 6."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10, y = 20;
    int *p = &x;
    p = &y;
    *p += 5;
    printf("%d %d", x, y);
    exit(EXIT_SUCCESS);
}
`,
    options: ["15 20", "10 25", "15 25", "10 20"],
    answer: 1,
    practice: true,
    explanation: "p se reasigna para apuntar a y antes de sumar. Así, *p += 5 modifica y a 25, mientras que x permanece en 10."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *p = malloc(2 * sizeof(int));
    p[0] = 10; p[1] = 20;
    int *tmp = realloc(p, 4 * sizeof(int));
    if (tmp != NULL) {
        p = tmp;
        p[2] = 30;
        printf("%d %d", p[0], p[2]);
    }
    free(p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10 30", "0 30", "10 0", "Error"],
    answer: 0,
    explanation: "realloc redimensiona el bloque dinámico preservando los datos existentes (p[0] = 10) y ampliando espacio para p[2] = 30."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char *s = "Hello";
    printf("%c %c", *s, *(s + 4));
    exit(EXIT_SUCCESS);
}
`,
    options: ["H o", "e o", "H l", "o H"],
    answer: 0,
    practice: true,
    explanation: "*s accede al primer carácter ('H') y *(s + 4) accede al carácter en el índice 4 ('o')."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int v[] = {7, 14, 21};
    int *p = v + 3;
    printf("%d", *(p - 1));
    exit(EXIT_SUCCESS);
}
`,
    options: ["21", "14", "7", "Comportamiento indefinido"],
    answer: 0,
    explanation: "En C es válido calcular el puntero un elemento más allá del final (v + 3) y retroceder (p - 1) para leer v[2] = 21."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int v[] = {10, 20, 30, 40};
    int *p = v + 1;
    printf("%d", p[2]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["40", "30", "20", "10"],
    answer: 0,
    explanation: "p apunta a v[1]; p[2] equivale a *(p + 2) = *(v + 3) = v[3] = 40."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "XYZ";
    char *p = s;
    p[1] = '0';
    printf("%s", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["X0Z", "XYZ", "X", "Error"],
    answer: 0,
    explanation: "Como p apunta a un arreglo mutable en stack (char s[]), p[1] = '0' modifica la cadena a \"X0Z\"."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int v[] = {4, 8, 12};
    int *p = v;
    *p++ += 1;
    printf("%d %d", v[0], *p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5 8", "4 9", "5 4", "8 12"],
    answer: 0,
    explanation: "*p++ evalúa el lvalue v[0], le suma 1 (v[0] = 5) y avanza el puntero p hacia v[1] (8)."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {10, 20, 30, 40, 50};
    int *p = &a[1];
    int *q = &a[4];
    printf("%d %td", p < q, q - p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 3", "1 12", "0 3", "1 4"],
    answer: 0,
    explanation: "Dos punteros al mismo arreglo pueden compararse relacionalmente (p < q es 1) y restarse en unidades de elementos (4 - 1 = 3)."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[3] = {1, 2, 3};
    int *p = a;
    (*p)++;
    p++;
    printf("%d %d", a[0], *p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 2", "2 3", "3 2", "2 2"],
    answer: 3,
    practice: true,
    explanation: "(*p)++ incrementa el contenido de a[0] de 1 a 2. Luego p++ avanza el puntero hacia a[1], por lo que *p vale 2."
  },
  {
    topic: "Punteros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 25;
    int *p = &x;
    printf("%d", *p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["25", "Dirección de memoria", "0", "Error"],
    answer: 0,
    explanation: "El operador de desreferencia (*) obtiene el valor almacenado en la dirección apuntada por p: 25."
  },
  {
    topic: "Punteros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {10, 20, 30};
    int *p = a;
    printf("%d %d", *p + 1, *(p + 1));
    exit(EXIT_SUCCESS);
}
`,
    options: ["10 20", "11 30", "20 20", "11 20"],
    answer: 3,
    explanation: "*p + 1 significa (valor apuntado por p) + 1 = 10 + 1 = 11. *(p + 1) accede al elemento siguiente del arreglo = 20."
  },
  {
    topic: "Punteros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 50;
    void *vp = &x;
    int *ip = (int *)vp;
    printf("%d", *ip);
    exit(EXIT_SUCCESS);
}
`,
    options: ["50", "0", "Error de compilación", "Dirección"],
    answer: 0,
    explanation: "Un puntero genérico void * puede almacenar cualquier dirección, pero requiere convertirse a un tipo concreto antes de desreferenciar."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int m[2][3] = {{10, 20, 30}, {40, 50, 60}};
    int (*ptr)[3] = m;
    printf("%d", ptr[1][2]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["60", "30", "50", "40"],
    answer: 0,
    explanation: "int (*ptr)[3] es un puntero a un arreglo de 3 enteros (una fila completa de m), permitiendo indexar ptr[1][2] = 60."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {10, 20, 30, 40};
    int *p = a;
    p += 2;
    printf("%d %d", *p, p[-1]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["30 20", "30 40", "20 10", "30 30"],
    answer: 0,
    practice: true,
    explanation: "p += 2 desplaza el puntero hasta a[2], así que *p es 30. p[-1] equivale a *(p - 1), que corresponde a a[1] = 20."
  },
  {
    topic: "Punteros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 10, b = 20;
    int *p = &a;
    *p = b;
    printf("%d %d", a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20 20", "10 20", "10 10", "20 10"],
    answer: 0,
    explanation: "*p = b escribe el valor de b (20) en la variable apuntada por p (a)."
  },
  {
    topic: "Punteros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10, y = 20;
    const int *p = &x;
    p = &y;
    printf("%d", *p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20", "10", "Error de compilación", "0"],
    answer: 0,
    explanation: "const int *p es un puntero a entero constante: no permite modificar *p, pero sí permite cambiar a qué dirección apunta p."
  },
  {
    topic: "Punteros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int v[] = {1, 2, 3, 4};
    int s = 0;
    for (int *p = v; p < v + 4; p++) {
        s += *p;
    }
    printf("%d", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "6", "4", "15"],
    answer: 0,
    explanation: "Recorre el arreglo mediante aritmética de punteros desde v hasta el límite v + 4."
  },
  {
    topic: "Punteros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5, b = 8;
    int *arr[2] = {&a, &b};
    printf("%d", *arr[0] + *arr[1]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["13", "5", "8", "Error"],
    answer: 0,
    explanation: "arr es un arreglo de 2 punteros a int; desreferenciar ambos entrega 5 + 8 = 13."
  },
  {
    topic: "Punteros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10, y = 20;
    int * const p = &x;
    p = &y;
    printf("%d", *p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación", "20", "10", "0"],
    answer: 0,
    explanation: "Como el puntero 'p' es const, reasignar p = &y es ilegal y produce error de compilación."
  },
  {
    topic: "Punteros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 5;
    int *p = &x;
    *p = 10;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "10", "Dirección de memoria", "Error"],
    answer: 1,
    explanation: "p guarda la dirección de x, por lo que *p = 10 modifica directamente a x. x pasa a valer 10."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 10, b = 20;
    int *p = &a;
    int *q = &b;
    int t = *p; *p = *q; *q = t;
    printf("%d %d", a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20 10", "10 20", "20 20", "10 10"],
    answer: 0,
    explanation: "Intercambia los contenidos apuntados (*p y *q), modificando directamente 'a' y 'b'."
  },
  {
    topic: "Punteros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {5, 10, 15};
    int *p = a;
    *p++ = 20;
    printf("%d %d", a[0], *p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20 20", "5 10", "20 15", "20 10"],
    answer: 3,
    practice: true,
    explanation: "*p++ = 20 asigna 20 en la dirección actual de p (a[0]) y luego avanza el puntero p hacia a[1]. Así, a[0] = 20 y *p = 10."
  },
  {
    topic: "Punteros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *p = malloc(sizeof(int));
    if (p != NULL) {
        *p = 77;
        printf("%d", *p);
        free(p);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["77", "0", "Error de compilación", "Valor basura"],
    answer: 0,
    explanation: "malloc reserva memoria dinámica en el heap, *p escribe en ella y free(p) la libera al finalizar."
  },
  {
    topic: "Punteros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int v[] = {10, 20, 30, 40};
    int *p = &v[3];
    p -= 2;
    printf("%d", *p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20", "10", "30", "40"],
    answer: 0,
    explanation: "Retroceder 2 posiciones desde &v[3] sitúa el puntero en &v[1] = 20."
  }
);
