/*
  TÓPICO: Funciones (50 preguntas) — ELO20225
  Para agregar una nueva pregunta a este tópico, pega un nuevo bloque { ... },
  al inicio de questions.push(...) y se integrará automáticamente al cuestionario.
*/
questions.push(
  {
    topic: "Funciones",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int sumar(int a, int b) {
    return a + b;
}

int main() {
    printf("%d", sumar(7, 8));
    exit(EXIT_SUCCESS);
}
`,
    options: ["15", "78", "0", "Error"],
    answer: 0,
    explanation: "sumar recibe 7 y 8 por valor y retorna su suma (15)."
  },
  {
    topic: "Funciones",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int cuadrado(int x);

int main() {
    printf("%d", cuadrado(5));
    exit(EXIT_SUCCESS);
}

int cuadrado(int x) {
    return x * x;
}
`,
    options: ["25", "10", "Error de compilación", "5"],
    answer: 0,
    explanation: "El prototipo antes de main() permite definir el cuerpo de la función después de main()."
  },
  {
    topic: "Funciones",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int clamp(int x, int min, int max) {
    if (x < min) return min;
    if (x > max) return max;
    return x;
}

int main() {
    printf("%d", clamp(150, 0, 100));
    exit(EXIT_SUCCESS);
}
`,
    options: ["100", "150", "0", "50"],
    answer: 0,
    explanation: "Como 150 > 100, la función retorna el límite superior 100."
  },
  {
    topic: "Funciones",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int f(double x) {
    return x;
}

int main() {
    printf("%d", f(4.9));
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "5", "4.9", "Error de compilación"],
    answer: 0,
    explanation: "Al retornar un double en una función declarada como int, el valor se convierte implícitamente a int truncando decimales (4)."
  },
  {
    topic: "Funciones",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

void divmod(int a, int b, int *coc, int *res) {
    *coc = a / b;
    *res = a % b;
}

int main() {
    int q, r;
    divmod(17, 5, &q, &r);
    printf("%d %d", q, r);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3 2", "2 3", "3 5", "17 5"],
    answer: 0,
    explanation: "Los parámetros de salida por puntero permiten que una función en C entregue múltiples resultados."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int filtrar(int muestra) {
    static int previo = 0;
    int promedio = (muestra + previo) / 2;
    previo = muestra;
    return promedio;
}

int main() {
    printf("%d ", filtrar(10));
    printf("%d", filtrar(20));
    exit(EXIT_SUCCESS);
}
`,
    options: ["5 15", "10 20", "5 10", "10 15"],
    answer: 0,
    explanation: "Primera llamada: (10+0)/2 = 5 (previo=10). Segunda llamada: (20+10)/2 = 15."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int f(int n) {
    if (n == 0) exit(EXIT_SUCCESS);
    return n % 10 + f(n / 10);
}

int main() {
    printf("%d", f(1234));
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "10", "24", "12"],
    answer: 1,
    practice: true,
    explanation: "La función extrae el último dígito y se llama recursivamente con el resto del número, sumando sus dígitos: 4 + 3 + 2 + 1 = 10."
  },
  {
    topic: "Funciones",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int factorial_iter(int n) {
    int r = 1;
    for (int i = 2; i <= n; i++) r *= i;
    return r;
}

int main() {
    printf("%d", factorial_iter(4));
    exit(EXIT_SUCCESS);
}
`,
    options: ["24", "12", "6", "120"],
    answer: 0,
    explanation: "Calcula 1 * 2 * 3 * 4 = 24 mediante un ciclo iterativo."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int *mayor_ptr(int *a, int *b) {
    return (*a > *b) ? a : b;
}

int main() {
    int x = 12, y = 25;
    int *p = mayor_ptr(&x, &y);
    *p = 99;
    printf("%d %d", x, y);
    exit(EXIT_SUCCESS);
}
`,
    options: ["12 99", "99 25", "12 25", "99 99"],
    answer: 0,
    explanation: "mayor_ptr retorna el puntero hacia la variable mayor (&y), permitiendo modificar y directamente a 99."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

void invertir(int a[], int n) {
    for (int i = 0; i < n / 2; i++) {
        int t = a[i];
        a[i] = a[n - 1 - i];
        a[n - 1 - i] = t;
    }
}

int main() {
    int v[] = {1, 2, 3, 4};
    invertir(v, 4);
    printf("%d %d", v[0], v[3]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4 1", "1 4", "3 2", "2 3"],
    answer: 0,
    explanation: "Intercambia extremos hacia el centro en el arreglo original, quedando {4, 3, 2, 1}."
  },
  {
    topic: "Funciones",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

void saludar(void) {
    printf("Hola");
}

int main() {
    saludar();
    exit(EXIT_SUCCESS);
}
`,
    options: ["Hola", "void", "0", "Error de compilación"],
    answer: 0,
    explanation: "Una función con retorno void ejecuta acciones sin devolver un valor."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int f(int x) {
    if (x > 0) return x;
}

int main() {
    printf("%d", f(5));
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "0", "Error de compilación", "Comportamiento indefinido siempre"],
    answer: 0,
    explanation: "Como la llamada f(5) toma la rama x > 0 que sí ejecuta return x, retorna 5 válidamente."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

void fill(int a[], int n) {
    int i;
    for (i = 0; i < n; i++)
        a[i] = i * 2;
}

int main() {
    int a[4] = {0};
    fill(a, 4);
    printf("%d", a[3]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["6", "0", "3", "8"],
    answer: 0,
    practice: true,
    explanation: "Un arreglo se pasa como puntero a su primer elemento, por lo que fill modifica el arreglo original. Almacena i * 2 en cada celda, quedando a[3] = 3 * 2 = 6."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

void desplazar_izq(int a[], int n) {
    int primero = a[0];
    for (int i = 0; i < n - 1; i++) a[i] = a[i + 1];
    a[n - 1] = primero;
}

int main() {
    int v[] = {10, 20, 30};
    desplazar_izq(v, 3);
    printf("%d %d %d", v[0], v[1], v[2]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20 30 10", "30 10 20", "10 20 30", "20 30 30"],
    answer: 0,
    explanation: "Realiza una rotación circular a la izquierda de un elemento: {20, 30, 10}."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%d", printf("Hi"));
    exit(EXIT_SUCCESS);
}
`,
    options: ["Hi", "2", "Hi2", "2Hi"],
    answer: 2,
    explanation: "El printf interno se ejecuta primero y muestra en pantalla Hi. printf retorna la cantidad de caracteres mostrados en pantalla, que es 2. El printf externo muestra en pantalla 2. Salida: Hi2."
  },
  {
    topic: "Funciones",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int valor_absoluto(int x) {
    return (x < 0) ? -x : x;
}

int main() {
    printf("%d %d", valor_absoluto(-12), valor_absoluto(7));
    exit(EXIT_SUCCESS);
}
`,
    options: ["12 7", "-12 7", "12 -7", "0 7"],
    answer: 0,
    explanation: "valor_absoluto(-12) retorna 12 y valor_absoluto(7) retorna 7."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int maximo(const int a[], int n) {
    int m = a[0];
    for (int i = 1; i < n; i++)
        if (a[i] > m) m = a[i];
    return m;
}

int main() {
    int v[] = {-10, -3, -25};
    printf("%d", maximo(v, 3));
    exit(EXIT_SUCCESS);
}
`,
    options: ["-3", "0", "-10", "-25"],
    answer: 0,
    explanation: "Inicializar 'm' con a[0] (-10) en lugar de 0 permite encontrar correctamente el máximo incluso cuando todos los elementos son negativos (-3)."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int contar_unos(unsigned int n) {
    int c = 0;
    while (n) {
        c += n & 1U;
        n >>= 1;
    }
    return c;
}

int main() {
    printf("%d", contar_unos(0x0F));
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "15", "8", "1"],
    answer: 0,
    explanation: "0x0F en binario es 00001111, por lo que contar_unos retorna 4."
  },
  {
    topic: "Funciones",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

char a_mayuscula(char c) {
    if (c >= 'a' && c <= 'z') return c - 32;
    return c;
}

int main() {
    printf("%c", a_mayuscula('d'));
    exit(EXIT_SUCCESS);
}
`,
    options: ["D", "d", "68", "100"],
    answer: 0,
    explanation: "'d' (ASCII 100) - 32 = 68 ('D')."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

void actualizar(int *a, const int *b) {
    *a += *b;
}

int main() {
    int x = 10, y = 4;
    actualizar(&x, &y);
    printf("%d %d", x, y);
    exit(EXIT_SUCCESS);
}
`,
    options: ["14 4", "10 14", "14 14", "10 4"],
    answer: 0,
    explanation: "El puntero 'a' es de lectura/escritura y 'b' es de solo lectura (const int *), sumando *b a *a."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int g = 10;

void f() {
    g += 5;
}

int main() {
    int g = 1;
    f();
    printf("%d", g);
    exit(EXIT_SUCCESS);
}
`,
    options: ["15", "6", "10", "1"],
    answer: 3,
    practice: true,
    explanation: "La variable g dentro de main es una variable local que oculta a la g global. La función f modifica la g global, mientras que la g local permanece en 1."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

void swap_bytes(unsigned short *w) {
    *w = (*w >> 8) | (*w << 8);
}

int main() {
    unsigned short val = 0x1234;
    swap_bytes(&val);
    printf("%X", val);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3412", "1234", "4321", "1200"],
    answer: 0,
    explanation: "Intercambia el byte alto (0x12) con el byte bajo (0x34) de un entero de 16 bits."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int sq(int x) {
    return x * x;
}

int main() {
    printf("%d", sq(sq(2)) + sq(3));
    exit(EXIT_SUCCESS);
}
`,
    options: ["13", "25", "16", "81"],
    answer: 1,
    practice: true,
    explanation: "sq(2) = 4, por lo que sq(sq(2)) = sq(4) = 16. Luego sq(3) = 9. La suma total es 16 + 9 = 25."
  },
  {
    topic: "Funciones",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

float promedio2(float a, float b) {
    return (a + b) / 2.0f;
}

int main() {
    printf("%.1f", promedio2(4.0f, 7.0f));
    exit(EXIT_SUCCESS);
}
`,
    options: ["5.5", "5.0", "11.0", "5"],
    answer: 0,
    explanation: "(4.0 + 7.0) / 2.0 = 5.5."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int a = 1;
int b = 2;

int f(int a) {
    return a + b;
}

int main() {
    int b = 10;
    printf("%d", f(5));
    exit(EXIT_SUCCESS);
}
`,
    options: ["7", "15", "3", "11"],
    answer: 0,
    explanation: "Dentro de f(5), el parámetro 'a' vale 5 y 'b' se resuelve léxicamente a la variable global b (2): 5 + 2 = 7."
  },
  {
    topic: "Funciones",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

void reiniciar(int *p) {
    if (p != NULL) *p = 0;
}

int main() {
    int x = 45;
    reiniciar(NULL);
    reiniciar(&x);
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "45", "Fallo de segmentación", "Error"],
    answer: 0,
    explanation: "Validar p != NULL antes de desreferenciar previene fallos si se recibe un puntero nulo."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int op_suma(int a, int b) { return a + b; }
int op_mult(int a, int b) { return a * b; }

int aplicar(int (*fn)(int, int), int x, int y) {
    return fn(x, y);
}

int main() {
    printf("%d %d", aplicar(op_suma, 3, 4), aplicar(op_mult, 3, 4));
    exit(EXIT_SUCCESS);
}
`,
    options: ["7 12", "12 7", "7 7", "12 12"],
    answer: 0,
    explanation: "Un puntero a función int (*fn)(int, int) permite pasar comportamiento como parámetro (callback)."
  },
  {
    topic: "Funciones",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int max2(int a, int b) {
    if (a > b) return a;
    return b;
}

int main() {
    printf("%d", max2(14, 9));
    exit(EXIT_SUCCESS);
}
`,
    options: ["14", "9", "23", "0"],
    answer: 0,
    explanation: "Como 14 > 9 es verdadero, el primer return finaliza la función inmediatamente entregando 14."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int count() {
    static int c = 0;
    c++;
    return c;
}

int main() {
    count();
    count();
    printf("%d", count());
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "2", "0", "3"],
    answer: 3,
    practice: true,
    explanation: "Una variable static se crea una sola vez y mantiene su valor entre llamadas. Pasa por 1, 2 y 3, retornando 3 en la tercera llamada."
  },
  {
    topic: "Funciones",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int buscar(const int a[], int n, int clave) {
    for (int i = 0; i < n; i++)
        if (a[i] == clave) return i;
    return -1;
}

int main() {
    int v[] = {10, 30, 50};
    printf("%d %d", buscar(v, 3, 30), buscar(v, 3, 99));
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 -1", "2 -1", "30 0", "0 -1"],
    answer: 0,
    explanation: "30 está en el índice 1 y 99 no existe en el arreglo (retorna -1)."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int suma_digitos(int n) {
    int s = 0;
    while (n > 0) {
        s += n % 10;
        n /= 10;
    }
    return s;
}

int main() {
    printf("%d", suma_digitos(suma_digitos(987)));
    exit(EXIT_SUCCESS);
}
`,
    options: ["6", "24", "9", "15"],
    answer: 0,
    explanation: "suma_digitos(987) = 9 + 8 + 7 = 24; luego suma_digitos(24) = 2 + 4 = 6."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

void ajustar(int *p, int delta) {
    *p = (*p + delta < 0) ? 0 : (*p + delta);
}

int main() {
    int nivel = 5;
    ajustar(&nivel, -8);
    printf("%d", nivel);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "-3", "5", "8"],
    answer: 0,
    explanation: "5 + (-8) = -3 < 0, por lo que la función satura *p a 0."
  },
  {
    topic: "Funciones",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int sumar_arreglo(const int arr[], int n) {
    int s = 0;
    for (int i = 0; i < n; i++) s += arr[i];
    return s;
}

int main() {
    int v[] = {2, 4, 6};
    printf("%d", sumar_arreglo(v, 3));
    exit(EXIT_SUCCESS);
}
`,
    options: ["12", "6", "3", "0"],
    answer: 0,
    explanation: "El calificador const en el parámetro protege el arreglo contra modificaciones accidentales dentro de la función."
  },
  {
    topic: "Funciones",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
void swap(int a, int b) {
    int t = a; a = b; b = t;
}
int main() {
    int x = 5, y = 10;
    swap(x, y);
    printf("%d %d", x, y);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10 5", "10 10", "5 10", "5 5"],
    answer: 2,
    explanation: "swap recibe copias de x e y (paso por valor). Solo intercambia las copias locales, por lo que x e y en main siguen valiendo 5 y 10."
  },
  {
    topic: "Funciones",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int potencia_int(int base, int exp) {
    int r = 1;
    for (int i = 0; i < exp; i++) r *= base;
    return r;
}

int main() {
    printf("%d", potencia_int(2, 4));
    exit(EXIT_SUCCESS);
}
`,
    options: ["16", "8", "6", "32"],
    answer: 0,
    explanation: "Multiplica 2 por sí mismo 4 veces de forma iterativa: 16."
  },
  {
    topic: "Funciones",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int f(int x) { return x + 1; }
int g(int x) { return x * 3; }

int main() {
    printf("%d", f(g(4)));
    exit(EXIT_SUCCESS);
}
`,
    options: ["13", "15", "12", "7"],
    answer: 0,
    explanation: "Primero se evalúa g(4) = 12 y ese resultado se pasa a f(12) = 13."
  },
  {
    topic: "Funciones",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

static int helper(int x) {
    return x + 5;
}

int api(int x) {
    return helper(x) * 2;
}

int main() {
    printf("%d", api(3));
    exit(EXIT_SUCCESS);
}
`,
    options: ["16", "11", "8", "Error de compilación"],
    answer: 0,
    explanation: "helper() es privada al archivo actual (static) y puede ser invocada por la función pública api(): (3 + 5) * 2 = 16."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int evaluar(int x) {
    return (x > 10) + (x > 20) + (x > 30);
}

int main() {
    printf("%d", evaluar(25));
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "3", "1", "0"],
    answer: 0,
    explanation: "Para x = 25, (25 > 10) es 1, (25 > 20) es 1 y (25 > 30) es 0; la suma es 2."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int paso(int x) {
    printf("%d", x);
    return x;
}

int main() {
    if (paso(1) || paso(2)) {
        printf("X");
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["1X", "12X", "2X", "12"],
    answer: 0,
    explanation: "paso(1) imprime 1 y retorna 1 (verdadero); el cortocircuito de || impide llamar a paso(2)."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int f(int x) {
    printf("%d ", x);
    return x;
}

int main() {
    if (f(0) && f(1))
        printf("A");
    else
        printf("B");
    exit(EXIT_SUCCESS);
}
`,
    options: ["0 1 B", "0 1 A", "0 B", "B"],
    answer: 2,
    practice: true,
    explanation: "f(0) muestra en pantalla 0 y retorna 0 (falso). Con &&, el lado derecho f(1) no se evalúa por cortocircuito y se ejecuta el else mostrando en pantalla B."
  },
  {
    topic: "Funciones",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

void duplicar_ref(int *p) {
    *p *= 2;
}

int main() {
    int v = 9;
    duplicar_ref(&v);
    printf("%d", v);
    exit(EXIT_SUCCESS);
}
`,
    options: ["18", "9", "0", "Error"],
    answer: 0,
    explanation: "Al recibir la dirección &v mediante un puntero, *p *= 2 modifica directamente la variable original."
  },
  {
    topic: "Funciones",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int doble(int x) {
    return x * 2;
}

int main() {
    int n = 6;
    printf("%d", doble(n));
    exit(EXIT_SUCCESS);
}
`,
    options: ["12", "6", "36", "0"],
    answer: 0,
    explanation: "doble(6) retorna 6 * 2 = 12."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

void inc(int x) {
    x++;
}

int main() {
    int a = 5;
    inc(a);
    printf("%d", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["6", "0", "5", "4"],
    answer: 2,
    practice: true,
    explanation: "C pasa los argumentos por valor. La función recibe una copia de a, por lo que incrementar x dentro de inc no modifica a en main."
  },
  {
    topic: "Funciones",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int siguiente_id(void) {
    static int id = 100;
    return id++;
}

int main() {
    printf("%d %d", siguiente_id(), siguiente_id());
    exit(EXIT_SUCCESS);
}
`,
    options: ["100 101", "101 102", "100 100", "0 1"],
    answer: 0,
    explanation: "id++ devuelve el valor actual (100) en la primera llamada y luego lo incrementa para la siguiente (101)."
  },
  {
    topic: "Funciones",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int es_cero(int n) {
    return n == 0;
}

int main() {
    printf("%d %d", es_cero(0), es_cero(5));
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 0", "0 1", "0 5", "1 1"],
    answer: 0,
    explanation: "La expresión relacional n == 0 devuelve 1 cuando n es 0 y 0 en caso contrario."
  },
  {
    topic: "Funciones",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

void imprimir_si_pos(int x) {
    if (x <= 0) return;
    printf("%d", x);
}

int main() {
    imprimir_si_pos(-3);
    imprimir_si_pos(8);
    exit(EXIT_SUCCESS);
}
`,
    options: ["8", "-38", "-3", "No muestra nada"],
    answer: 0,
    explanation: "En funciones void, un 'return;' temprano finaliza la ejecución antes de llegar al printf."
  },
  {
    topic: "Funciones",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int contar_pares(const int a[], int n) {
    int c = 0;
    for (int i = 0; i < n; i++)
        if (a[i] % 2 == 0) c++;
    return c;
}

int main() {
    int datos[] = {1, 2, 3, 4, 6};
    printf("%d", contar_pares(datos, 5));
    exit(EXIT_SUCCESS);
}
`,
    options: ["3", "2", "5", "12"],
    answer: 0,
    explanation: "Los elementos pares en {1, 2, 3, 4, 6} son 2, 4 y 6 (3 elementos)."
  },
  {
    topic: "Funciones",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

void agregar(int x) {
    x += 10;
}

int main() {
    int a = 5;
    agregar(a);
    printf("%d", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "15", "10", "0"],
    answer: 0,
    explanation: "En C los argumentos escalares se pasan por valor: modificar el parámetro x no afecta a 'a' en main."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int paso(int x) {
    printf("%d", x);
    return x;
}

int main() {
    if (paso(1) && paso(0)) {
        printf("A");
    } else {
        printf("B");
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["10B", "10A", "1B", "0B"],
    answer: 0,
    explanation: "paso(1) es verdadero (imprime 1), por lo que evalúa paso(0) (imprime 0 y retorna falso), entrando al else (imprime B)."
  },
  {
    topic: "Funciones",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int mcd_iter(int a, int b) {
    while (b != 0) {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}

int main() {
    printf("%d", mcd_iter(24, 36));
    exit(EXIT_SUCCESS);
}
`,
    options: ["12", "6", "24", "4"],
    answer: 0,
    explanation: "Algoritmo de Euclides iterativo: (24,36) -> (36,24) -> (24,12) -> (12,0), retorna 12."
  }
);
