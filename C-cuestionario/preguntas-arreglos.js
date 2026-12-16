/*
  TÓPICO: Arreglos (50 preguntas) — ELO20225
  Para agregar una nueva pregunta a este tópico, pega un nuevo bloque { ... },
  al inicio de questions.push(...) y se integrará automáticamente al cuestionario.
*/
questions.push(
  {
    topic: "Arreglos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {5, 10, 15, 20};
    int b[4];
    for (int i = 0; i < 4; i++) b[i] = a[3 - i];
    printf("%d %d", b[0], b[3]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20 5", "5 20", "15 10", "20 20"],
    answer: 0,
    explanation: "b recibe los elementos de 'a' en orden invertido: {20, 15, 10, 5}."
  },
  {
    topic: "Arreglos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int m[3][2] = {{1}, {2}, {3}};
    printf("%d %d %d", m[0][1], m[1][0], m[2][1]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0 2 0", "1 2 3", "Valores basura", "0 0 3"],
    answer: 0,
    explanation: "En cada fila parcialmente inicializada, las columnas restantes se inicializan automáticamente en 0."
  },
  {
    topic: "Arreglos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int m[2][2] = {{1, 2}, {3, 4}};
    printf("%d", m[1][0]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3", "2", "1", "4"],
    answer: 0,
    explanation: "En un arreglo 2D, el primer índice es la fila (1) y el segundo la columna (0): elemento 3."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    int s = 0;
    for (int i = 0; i < 3; i++) s += a[i][1];
    printf("%d", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["15", "6", "24", "12"],
    answer: 0,
    explanation: "Suma los elementos de la columna índice 1: a[0][1] + a[1][1] + a[2][1] = 2 + 5 + 8 = 15."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {1, 2, 3};
    int b[] = {4, 5, 6};
    int prod = 0;
    for (int i = 0; i < 3; i++) prod += a[i] * b[i];
    printf("%d", prod);
    exit(EXIT_SUCCESS);
}
`,
    options: ["32", "21", "15", "28"],
    answer: 0,
    explanation: "Producto punto (escalar) de dos vectores: (1*4) + (2*5) + (3*6) = 4 + 10 + 18 = 32."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char a[] = {'A', 'B', 'C'};
    int i, s = 0;
    for (i = 0; i < 3; i++)
        s += a[i] - 'A';
    printf("%d", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["198", "3", "6", "0"],
    answer: 1,
    practice: true,
    explanation: "Restar 'A' calcula la distancia respecto a la primera letra en ASCII: 0 para 'A', 1 para 'B' y 2 para 'C'. La suma es 0 + 1 + 2 = 3."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {1, 2, 3, 4};
    int i, n = 0;
    for (i = 3; i >= 0; i--)
        n = n * 10 + a[i];
    printf("%d", n);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1234", "4321", "10", "4320"],
    answer: 1,
    practice: true,
    explanation: "El bucle recorre el arreglo desde el último índice hasta el primero construyendo el número invertido: 4, 43, 432, 4321."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[4] = {0};
    int i;
    for (i = 0; i < 4; i++)
        a[i] = i * i;
    printf("%d", a[3] - a[1] * a[2]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "9", "5", "-1"],
    answer: 2,
    practice: true,
    explanation: "El arreglo queda con {0, 1, 4, 9}. La multiplicación tiene precedencia sobre la resta: 9 - (1 * 4) = 5."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int buf[4] = {0};
    int head = 0;
    for (int v = 10; v <= 50; v += 10) {
        buf[head] = v;
        head = (head + 1) % 4;
    }
    printf("%d %d", buf[0], buf[1]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["50 20", "10 20", "50 40", "40 50"],
    answer: 0,
    explanation: "Buffer circular de tamaño 4: los valores 10, 20, 30, 40 llenan buf[0..3] y el quinto valor (50) sobrescribe buf[0]."
  },
  {
    topic: "Arreglos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
    printf("%d", m[0][2] + m[1][2]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["9", "7", "5", "11"],
    answer: 0,
    explanation: "m[0][2] es 3 y m[1][2] es 6; su suma es 9."
  },
  {
    topic: "Arreglos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int hist[4] = {0};
    int datos[] = {1, 3, 1, 0, 1};
    for (int i = 0; i < 5; i++) hist[datos[i]]++;
    printf("%d %d", hist[1], hist[2]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3 0", "1 2", "3 1", "0 3"],
    answer: 0,
    explanation: "Construye un histograma de frecuencias: el valor 1 aparece 3 veces y el 2 aparece 0 veces."
  },
  {
    topic: "Arreglos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[3] = {1};
    printf("%d %d %d",
           a[0], a[1], a[2]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 0 0", "1 1 1", "1 basura basura", "Error"],
    answer: 0,
    explanation: "Solo se indica a[0] (1). Cuando un arreglo se inicializa parcialmente, los elementos restantes se rellenan con 0."
  },
  {
    topic: "Arreglos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[4] = {10, 20, 30, 40};
    printf("%d", a[4 - 2]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["30", "20", "40", "10"],
    answer: 0,
    explanation: "La expresión de índice 4 - 2 se evalúa a 2, accediendo a a[2] = 30."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {4, 3, 2, 1};
    int i, t;
    for (i = 0; i < 3; i++) {
        if (a[i] > a[i + 1]) {
            t = a[i];
            a[i] = a[i + 1];
            a[i + 1] = t;
        }
    }
    printf("%d %d %d %d", a[0], a[1], a[2], a[3]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 2 3 4", "3 2 1 4", "3 4 2 1", "1 4 3 2"],
    answer: 1,
    practice: true,
    explanation: "Corresponde a una sola pasada del ordenamiento burbuja (bubble sort). El valor mayor (4) avanza hasta el final paso a paso: 3 4 2 1, luego 3 2 4 1 y finalmente 3 2 1 4."
  },
  {
    topic: "Arreglos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {10, 20, 30, 40};
    int prom_movil[3];
    for (int i = 0; i < 3; i++)
        prom_movil[i] = (a[i] + a[i + 1]) / 2;
    printf("%d %d", prom_movil[0], prom_movil[2]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["15 35", "15 25", "20 30", "10 40"],
    answer: 0,
    explanation: "Calcula un filtro de promedio móvil de 2 muestras: (10+20)/2 = 15 y (30+40)/2 = 35."
  },
  {
    topic: "Arreglos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    double v[3] = {1.5, 2.5, 3.5};
    printf("%zu", sizeof(v));
    exit(EXIT_SUCCESS);
}
`,
    options: ["24", "12", "3", "8"],
    answer: 0,
    explanation: "3 elementos de tipo double (8 bytes cada uno) ocupan 3 * 8 = 24 bytes contiguos."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {10, 20, 30, 40};
    int n = 4, idx_borrar = 1;
    for (int i = idx_borrar; i < n - 1; i++) a[i] = a[i + 1];
    n--;
    printf("%d %d", a[1], n);
    exit(EXIT_SUCCESS);
}
`,
    options: ["30 3", "20 3", "40 3", "30 4"],
    answer: 0,
    explanation: "Elimina el elemento en índice 1 desplazando hacia la izquierda, dejando {10, 30, 40} con n = 3."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int v[] = {10, 20, 30, 40, 50};
    int izq = 0, der = 4, busq = 40, pos = -1;
    while (izq <= der) {
        int med = (izq + der) / 2;
        if (v[med] == busq) { pos = med; break; }
        if (v[med] < busq) izq = med + 1;
        else der = med - 1;
    }
    printf("%d", pos);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3", "4", "2", "-1"],
    answer: 0,
    explanation: "Búsqueda binaria sobre arreglo ordenado: encuentra 40 en el índice 3."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
    printf("%d", m[0][4]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "4", "0", "Error de compilación"],
    answer: 0,
    explanation: "Dado el almacenamiento contiguo por filas en memoria, 4 elementos después de m[0][0] está m[1][1] = 5 (aunque debe evitarse por superar el límite de columna)."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[2][2] = {{1, 2}, {3, 4}};
    int b[2][2] = {{5, 6}, {7, 8}};
    int c01 = a[0][0]*b[0][1] + a[0][1]*b[1][1];
    printf("%d", c01);
    exit(EXIT_SUCCESS);
}
`,
    options: ["22", "19", "43", "50"],
    answer: 0,
    explanation: "Calcula la celda (0,1) del producto matricial A * B: (1 * 6) + (2 * 8) = 6 + 16 = 22."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {4, 7, 2, 9, 5};
    int impares[5], k = 0;
    for (int i = 0; i < 5; i++)
        if (a[i] % 2 != 0) impares[k++] = a[i];
    printf("%d %d", k, impares[1]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3 9", "3 7", "2 9", "3 5"],
    answer: 0,
    explanation: "Filtra los impares hacia otro arreglo: impares = {7, 9, 5} con k = 3, por lo que impares[1] = 9."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {2, 4, 6, 8};
    int pref[4];
    pref[0] = a[0];
    for (int i = 1; i < 4; i++) pref[i] = pref[i - 1] + a[i];
    printf("%d", pref[3] - pref[1]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["14", "12", "20", "8"],
    answer: 0,
    explanation: "Arreglo de sumas prefijas: pref = {2, 6, 12, 20}, y pref[3] - pref[1] = 20 - 6 = 14 (suma de a[2..3])."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    int i, s = 0;
    for (i = 0; i < 3; i++)
        s += a[i][i] + a[i][2 - i];
    printf("%d", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["15", "25", "45", "30"],
    answer: 3,
    practice: true,
    explanation: "a[i][i] recorre la diagonal principal: 1 + 5 + 9 = 15. a[i][2 - i] recorre la diagonal secundaria: 3 + 5 + 7 = 15. El elemento central 5 se suma dos veces, dando 30."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {3, 1, 4, 1, 5};
    int i = 0, s = 0;
    while (a[i] != 5)
        s += a[i++];
    printf("%d", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["14", "8", "9", "5"],
    answer: 2,
    practice: true,
    explanation: "El bucle suma los elementos hasta encontrar el 5, sin incluir el 5. Por lo tanto s = 3 + 1 + 4 + 1 = 9."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int t[3][2];
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 3; j++)
            t[j][i] = m[i][j];
    printf("%d %d", t[2][0], t[1][1]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3 5", "6 5", "3 4", "2 5"],
    answer: 0,
    explanation: "Calcula la matriz transpuesta: t[2][0] = m[0][2] = 3 y t[1][1] = m[1][1] = 5."
  },
  {
    topic: "Arreglos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int m[2][3] = {1, 2, 3, 4, 5, 6};
    printf("%d", m[1][1]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "2", "4", "6"],
    answer: 0,
    explanation: "En C, los arreglos 2D se almacenan en orden por filas (row-major): fila 0 = {1,2,3}, fila 1 = {4,5,6}, por lo que m[1][1] = 5."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int m[2][2] = {{2, 3}, {4, 5}};
    int det = m[0][0] * m[1][1] - m[0][1] * m[1][0];
    printf("%d", det);
    exit(EXIT_SUCCESS);
}
`,
    options: ["-2", "2", "22", "-22"],
    answer: 0,
    explanation: "Determinante de matriz 2x2: (2 * 5) - (3 * 4) = 10 - 12 = -2."
  },
  {
    topic: "Arreglos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[4] = {0};
    printf("%d %d", a[0], a[3]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0 0", "Valores basura", "0 4", "Error"],
    answer: 0,
    explanation: "Inicializar con {0} rellena todas las posiciones del arreglo con ceros."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int m[3][3] = {0};
    for (int i = 0; i < 3; i++) m[i][i] = 1;
    printf("%d %d", m[1][1], m[1][2]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 0", "1 1", "0 1", "0 0"],
    answer: 0,
    explanation: "Construye una matriz identidad de 3x3: la diagonal principal vale 1 y el resto 0."
  },
  {
    topic: "Arreglos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int v[] = {10, 20, 30, 40};
    printf("%zu", sizeof(v) / sizeof(v[0]));
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "16", "1", "40"],
    answer: 0,
    explanation: "Dividir el tamaño total en bytes del arreglo entre el tamaño de un elemento entrega su longitud: 4."
  },
  {
    topic: "Arreglos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

void tam(int a[10]) {
    printf("%d", a[0]);
}

int main() {
    int v[10] = {7};
    tam(v);
    exit(EXIT_SUCCESS);
}
`,
    options: ["7", "10", "0", "Error"],
    answer: 0,
    explanation: "Cuando un arreglo se pasa a una función, decae a un puntero a su primer elemento (&v[0]), permitiendo leer v[0] = 7."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {1, 2, 3, 2, 1};
    int sim = 1;
    for (int i = 0; i < 2; i++)
        if (a[i] != a[4 - i]) sim = 0;
    printf("%d", sim);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "0", "2", "4"],
    answer: 0,
    explanation: "Verifica si el arreglo es capicúa/simétrico comparando extremos: a[0]==a[4] y a[1]==a[3], ambos verdaderos (1)."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {1, 1, 2, 3, 3, 3, 4};
    int unicos = 1;
    for (int i = 1; i < 7; i++)
        if (a[i] != a[i - 1]) unicos++;
    printf("%d", unicos);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "7", "3", "5"],
    answer: 0,
    explanation: "Cuenta elementos distintos en un arreglo ordenado comparando con el anterior: {1, 2, 3, 4} -> 4."
  },
  {
    topic: "Arreglos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {2, 4, 6};
    int s = 0;
    for (int i = 0; i < 3; i++) s += a[i];
    printf("%d", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["12", "6", "246", "0"],
    answer: 0,
    explanation: "Los índices válidos de un arreglo de 3 elementos van de 0 a 2: 2 + 4 + 6 = 12."
  },
  {
    topic: "Arreglos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[4] = {1, 2, 3, 4};
    int b[4] = {1, 2, 3, 4};
    printf("%d", a == b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "1", "Error de compilación", "4"],
    answer: 0,
    explanation: "Comparar a == b compara las direcciones base de dos arreglos distintos en memoria, lo cual siempre es falso (0)."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {5, 1, 4, 2};
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3 - i; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
            }
        }
    }
    printf("%d %d", a[0], a[3]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 5", "5 1", "1 4", "2 5"],
    answer: 0,
    explanation: "Ordenamiento burbuja completo: el arreglo queda ordenado como {1, 2, 4, 5}."
  },
  {
    topic: "Arreglos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {3, 8, 2, 9, 4};
    int pos_max = 0;
    for (int i = 1; i < 5; i++)
        if (a[i] > a[pos_max]) pos_max = i;
    printf("%d", pos_max);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3", "9", "1", "4"],
    answer: 0,
    explanation: "El valor máximo (9) se encuentra en el índice 3."
  },
  {
    topic: "Arreglos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int m[][3] = {{1, 2, 3}, {4, 5, 6}};
    printf("%zu", sizeof(m) / sizeof(m[0]));
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "3", "6", "24"],
    answer: 0,
    explanation: "En un arreglo 2D se puede omitir la primera dimensión (filas); el compilador infiere 2 filas de 3 columnas."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[3] = {10, 20, 30};
    printf("%d", *(a + 2) - *a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20", "30", "10", "2"],
    answer: 0,
    explanation: "El nombre del arreglo 'a' decae a &a[0]; *(a + 2) es a[2] (30) y *a es a[0] (10): 30 - 10 = 20."
  },
  {
    topic: "Arreglos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[5] = {1, 2};
    printf("%d", a[4]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "2", "Valor basura", "Error"],
    answer: 0,
    explanation: "Si un arreglo se inicializa parcialmente, los elementos restantes toman el valor 0. Por lo tanto a[2], a[3] y a[4] valen 0."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[5] = {10, 20, 30, 40, 50};
    int i;
    for (i = 4; i > 0; i--)
        a[i] = a[i - 1];
    printf("%d %d %d", a[0], a[1], a[4]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10 20 50", "10 10 50", "20 10 40", "10 10 40"],
    answer: 3,
    practice: true,
    explanation: "Cada elemento se desplaza una posición a la derecha desde el final: el arreglo queda 10, 10, 20, 30, 40. Así, a[0] = 10, a[1] = 10 y a[4] = 40."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[5] = {1, 2};
    printf("%d %d %d", a[1], a[2], a[4]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2 2 2", "Valores basura", "2 0 0", "1 2 0"],
    answer: 2,
    practice: true,
    explanation: "Cuando un arreglo se inicializa parcialmente, los elementos restantes se rellenan con 0. Así, a[1] = 2, mientras que a[2] y a[4] valen 0."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    uint8_t lookup[4] = {0x3F, 0x06, 0x5B, 0x4F};
    printf("%X", lookup[2]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5B", "6", "4F", "3F"],
    answer: 0,
    explanation: "Tabla de búsqueda (LUT) típica para display 7 segmentos: el índice 2 entrega el patrón 0x5B."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {1, 2, 3};
    printf("%d", 2[a] + a[2]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "6", "4", "Error de compilación"],
    answer: 1,
    practice: true,
    explanation: "En C, a[i] equivale a *(a + i), que es conmutativo con *(i + a) = i[a]. Así, 2[a] es a[2] = 3, y 3 + 3 = 6."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {1, 2, 3, 4, 5, 6};
    printf("%d", a[a[a[1]]]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "4", "3", "5"],
    answer: 1,
    practice: true,
    explanation: "Se evalúa desde adentro hacia afuera: a[1] = 2, luego a[2] = 3 y finalmente a[3] = 4."
  },
  {
    topic: "Arreglos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int v[3] = {5, 10, 15};
    v[1] = v[0] + v[2];
    printf("%d", v[1]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20", "10", "15", "5"],
    answer: 0,
    explanation: "v[1] pasa a valer v[0] + v[2] = 5 + 15 = 20."
  },
  {
    topic: "Arreglos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[] = {2, 3, 2, 5, 2};
    int c = 0;
    for (int i = 0; i < 5; i++)
        if (a[i] == 2) c++;
    printf("%d", c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3", "2", "5", "6"],
    answer: 0,
    explanation: "El número 2 aparece 3 veces en el arreglo (índices 0, 2 y 4)."
  },
  {
    topic: "Arreglos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[5] = {[2] = 9, [4] = 7};
    printf("%d %d %d", a[0], a[2], a[4]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0 9 7", "9 7 0", "Valores basura", "Error de compilación"],
    answer: 0,
    explanation: "Los inicializadores designados (C99+) asignan índices específicos y rellenan con 0 los demás elementos."
  },
  {
    topic: "Arreglos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a[5] = {10, 20, 30, 40};
    int n = 4, pos = 2, val = 99;
    for (int i = n; i > pos; i--) a[i] = a[i - 1];
    a[pos] = val;
    printf("%d %d", a[2], a[3]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["99 30", "99 40", "30 99", "20 99"],
    answer: 0,
    explanation: "Inserta 99 en el índice 2 desplazando hacia la derecha, quedando {10, 20, 99, 30, 40}."
  },
  {
    topic: "Arreglos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int m[2][2] = {{1, 2}, {3, 4}};
    int s = 0;
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++)
            s += m[i][j];
    printf("%d", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "4", "7", "6"],
    answer: 0,
    explanation: "Recorre todas las filas y columnas de la matriz sumando 1 + 2 + 3 + 4 = 10."
  }
);
