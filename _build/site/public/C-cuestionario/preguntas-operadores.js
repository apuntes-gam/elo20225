/*
  TÓPICO: Operadores (50 preguntas) — ELO20225
  Para agregar una nueva pregunta a este tópico, pega un nuevo bloque { ... },
  al inicio de questions.push(...) y se integrará automáticamente al cuestionario.
*/
questions.push(
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5, b = 10;
    int x = (a++, b++, a + b);
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["17", "16", "15", "11"],
    answer: 0,
    explanation: "El operador coma evalúa cada expresión de izquierda a derecha y devuelve la última. Tras a++ y b++, a = 6 y b = 11, por lo que x = 17."
  },
  {
    topic: "Operadores",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 12;
    printf("%d", a >> 2);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3", "6", "48", "24"],
    answer: 0,
    explanation: "Desplazar 2 bits a la derecha equivale a dividir por 2^2 = 4: 12 / 4 = 3."
  },
  {
    topic: "Operadores",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5;
    int b = a++ + 2;
    printf("%d %d", a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5 7", "6 8", "6 7", "5 8"],
    answer: 2,
    explanation: "a++ es post-incremento: primero se usa el valor anterior 5, así que b = 5 + 2 = 7. Luego, a pasa a valer 6. Por lo tanto, la salida es 6 7."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 3, b = 4;
    printf("%d", a > b ? a : b > 5 ? 10 : 20);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20", "3", "10", "4"],
    answer: 0,
    practice: true,
    explanation: "a > b es falso, así que se evalúa la expresión tras los primeros dos puntos: (b > 5 ? 10 : 20). Como b = 4 no es mayor que 5, el resultado es 20."
  },
  {
    topic: "Operadores",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 1, b = 5;
    if (a++ || b++)
        printf("Yes ");
    printf("%d %d", a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Yes 2 5", "Yes 2 6", "2 5", "Yes 1 5"],
    answer: 0,
    explanation: "|| se detiene en cuanto el lado izquierdo es verdadero (evaluación en cortocircuito). a++ entrega 1 (verdadero), por lo que b++ nunca se ejecuta. a pasa a 2 y b sigue en 5."
  },
  {
    topic: "Operadores",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%d", 17 % 5);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "3", "5", "0"],
    answer: 0,
    explanation: "El operador módulo (%) entrega el resto de la división entera: 17 = 3 * 5 + 2."
  },
  {
    topic: "Operadores",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 12;
    printf("%d", x & 1);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "1", "12", "2"],
    answer: 0,
    explanation: "Hacer AND con 1 extrae el bit menos significativo (LSB): como 12 es par, su bit 0 es 0."
  },
  {
    topic: "Operadores",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 10, b = 20;
    int m = (a > b) ? a : b;
    printf("%d", m);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20", "10", "0", "1"],
    answer: 0,
    explanation: "Como 10 > 20 es falso, el operador ternario (? :) selecciona la segunda expresión: b = 20."
  },
  {
    topic: "Operadores",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 2, b = 3, c = 4;
    a = b = c;
    printf("%d %d %d", a, b, c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4 4 4", "2 3 4", "4 3 4", "Error"],
    answer: 0,
    explanation: "El operador de asignación (=) es asociativo por la derecha: primero b = 4 y luego a = 4."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10;
    if (x > 5 > 3)
        printf("Yes");
    else
        printf("No");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Yes", "No", "Error", "No muestra nada en pantalla"],
    answer: 1,
    explanation: "Se evalúa como (x > 5) > 3. x > 5 es verdadero, lo que vale 1. Luego 1 > 3 es falso, por lo que muestra en pantalla No."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 1, b = 2, c = 3;
    int r = a + b << c;
    printf("%d", r);
    exit(EXIT_SUCCESS);
}
`,
    options: ["24", "17", "9", "11"],
    answer: 0,
    explanation: "La suma (+) tiene mayor precedencia que el desplazamiento (<<): (1 + 2) << 3 = 3 << 3 = 24."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 10, b = 20, c;
    c = (a, b);
    printf("%d", c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20", "10", "30", "Error de compilación"],
    answer: 0,
    practice: true,
    explanation: "El operador coma evalúa el operando izquierdo, descarta su valor y devuelve el operando derecho. Así, (a, b) vale b y c = 20."
  },
  {
    topic: "Operadores",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 4, b = 4;
    printf("%d %d", a == b, a != b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 0", "0 1", "4 0", "1 1"],
    answer: 0,
    explanation: "a == b es verdadero (1) y a != b es falso (0)."
  },
  {
    topic: "Operadores",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 3;
    printf("%d", a << 3);
    exit(EXIT_SUCCESS);
}
`,
    options: ["24", "9", "6", "12"],
    answer: 0,
    explanation: "Desplazar 3 bits a la izquierda equivale a multiplicar por 2^3 = 8: 3 * 8 = 24."
  },
  {
    topic: "Operadores",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5, b = 2;
    printf("%d", a---b);
    printf(" %d", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3 4", "2 4", "3 5", "Error"],
    answer: 0,
    explanation: "a---b se interpreta como (a--) - b. a-- usa primero el 5, así que 5 - 2 = 3. Después a pasa a valer 4."
  },
  {
    topic: "Operadores",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%d", 1 / 2 * 4);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "0", "0.5", "4"],
    answer: 1,
    explanation: "/ y * se evalúan de izquierda a derecha. 1 / 2 es división entera = 0, y 0 * 4 = 0."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%d", 10 / 3 * 3 + 10 % 3);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "9", "11", "1"],
    answer: 0,
    practice: true,
    explanation: "/, * y % tienen la misma precedencia y se evalúan de izquierda a derecha. 10 / 3 = 3, luego 3 * 3 = 9, y 10 % 3 = 1. Finalmente 9 + 1 = 10."
  },
  {
    topic: "Operadores",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10;
    x %= 3;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "3", "0", "10"],
    answer: 0,
    explanation: "x %= 3 equivale a x = x % 3; el resto de dividir 10 entre 3 es 1."
  },
  {
    topic: "Operadores",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10 + 5 * 2 - 4 / 2;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["13", "28", "18", "16"],
    answer: 2,
    explanation: "* y / se evalúan antes que + y -. Así que 5 * 2 = 10 y 4 / 2 = 2. Luego 10 + 10 - 2 = 18."
  },
  {
    topic: "Operadores",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%d", 5 && 3);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "3", "1", "0"],
    answer: 2,
    explanation: "&& solo devuelve 1 (verdadero) o 0 (falso). Tanto 5 como 3 son distintos de cero, por lo que el resultado es 1."
  },
  {
    topic: "Operadores",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5;
    printf("%d", a++);
    printf("%d", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["55", "56", "65", "66"],
    answer: 1,
    explanation: "a++ muestra en pantalla el valor anterior 5 y luego a pasa a valer 6. El segundo printf muestra en pantalla 6. Salida: 56."
  },
  {
    topic: "Operadores",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 4, b = 2;
    a ^= b;
    b ^= a;
    a ^= b;
    printf("%d %d", a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2 4", "4 2", "6 6", "0 0"],
    answer: 0,
    explanation: "El intercambio mediante XOR (XOR swap) permuta los valores de a y b sin usar una variable auxiliar."
  },
  {
    topic: "Operadores",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 0, b = 5;
    if (a++ && b++) {
        b = 100;
    }
    printf("%d %d", a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0 5", "1 6", "1 5", "1 100"],
    answer: 2,
    explanation: "&& se detiene en cuanto el lado izquierdo es falso (cortocircuito). a++ entrega 0 (falso), por lo que ni b++ ni el cuerpo del if se ejecutan. a pasa a 1 y b queda en 5."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 4, y, z;
    y = --x;
    z = x-- + y;
    y = z-- - x;
    printf("%d %d %d", x, y, z);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3 4 5", "2 4 5", "2 4 6", "2 3 6"],
    answer: 1,
    explanation: "y = --x: x=3, y=3. z = x-- + y: z = 3 + 3 = 6, luego x=2. y = z-- - x: y = 6 - 2 = 4, luego z=5. Salida: 2 4 5."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 8, b = 4, c = 2;
    printf("%d", a / b / c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "4", "0", "16"],
    answer: 0,
    explanation: "La división tiene asociatividad de izquierda a derecha: (8 / 4) / 2 = 2 / 2 = 1."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 0;
    printf("%d", ~a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["-1", "1", "0", "255"],
    answer: 0,
    explanation: "En complemento a dos, invertir todos los bits de 0 (0x00000000) produce 0xFFFFFFFF, que equivale a -1."
  },
  {
    topic: "Operadores",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 5, y = 0;
    printf("%d %d", !x, !y);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5 0", "0 1", "-5 1", "0 0"],
    answer: 1,
    explanation: "! convierte cualquier valor distinto de cero en 0 y el 0 en 1. !5 = 0 y !0 = 1."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 1;
    printf("%d", !!x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "0", "-1", "2"],
    answer: 0,
    explanation: "El doble operador lógico !! normaliza cualquier entero distinto de cero a exactamente 1 (y 0 a 0)."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = (1, 2, 3);
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["6", "3", "1", "2"],
    answer: 1,
    explanation: "El operador coma evalúa de izquierda a derecha y entrega el valor de la última expresión. Por lo tanto x = 3."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5, b = 3;
    printf("%d", a & b | a ^ b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["6", "7", "1", "5"],
    answer: 1,
    practice: true,
    explanation: "La precedencia de operadores es primero &, luego ^ y finalmente |. Por lo tanto equivale a (5 & 3) | (5 ^ 3) = 1 | 6 = 7."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 7;
    printf("%d %d", x >> 1, x << 2);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3 14", "3 28", "14 28", "3 21"],
    answer: 1,
    practice: true,
    explanation: "Desplazar 1 bit a la derecha divide por 2 (7 >> 1 = 3). Desplazar 2 bits a la izquierda multiplica por 4 (7 << 2 = 28)."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 0;
    if (x = 5 > 3)
        printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "0", "No muestra nada en pantalla", "1"],
    answer: 3,
    practice: true,
    explanation: "> tiene mayor precedencia que =, así que se evalúa como x = (5 > 3). 5 > 3 es verdadero (1), asignando 1 a x e mostrando en pantalla 1."
  },
  {
    topic: "Operadores",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5, b = 3;
    printf("%d", a ^ b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["6", "7", "1", "2"],
    answer: 0,
    explanation: "XOR bit a bit: 5 (0101) ^ 3 (0011) = 0110 = 6 (bits distintos dan 1)."
  },
  {
    topic: "Operadores",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 8;
    int y = ++x;
    printf("%d %d", x, y);
    exit(EXIT_SUCCESS);
}
`,
    options: ["9 9", "9 8", "8 9", "8 8"],
    answer: 0,
    explanation: "++x es pre-incremento: primero incrementa x a 9 y luego asigna ese nuevo valor (9) a y."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 5;
    int y = x++ + ++x;
    printf("%d", y);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "11", "12", "Comportamiento indefinido"],
    answer: 3,
    explanation: "x se modifica dos veces en una misma expresión sin punto de secuencia. Según el estándar de C esto es comportamiento indefinido (undefined behavior)."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 6;
    x ^= x << 1;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["12", "10", "6", "18"],
    answer: 1,
    practice: true,
    explanation: "x << 1 es 12 (1100 en binario) y 6 es 0110. El XOR bit a bit entre 0110 y 1100 es 1010, que equivale a 10."
  },
  {
    topic: "Operadores",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 6, b = 3;
    printf("%d %d", a & b, a && b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 1", "2 2", "2 1", "3 1"],
    answer: 2,
    explanation: "& opera bit a bit: 6 = 110, 3 = 011, así que 6 & 3 = 010 = 2. && es lógico: ambos son distintos de cero, por lo que devuelve 1."
  },
  {
    topic: "Operadores",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5, b = 5;
    printf("%d", (a == 5) ^ (b == 5));
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "1", "5", "10"],
    answer: 0,
    explanation: "Ambos lados valen 1; 1 ^ 1 = 0 (XOR lógico entre dos condiciones verdaderas)."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 3, b = 4;
    printf("%d", a+++b);
    printf(" %d", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["7 4", "8 4", "7 3", "Error"],
    answer: 0,
    explanation: "a+++b se analiza léxicamente como (a++) + b. a++ usa primero el 3, así que 3 + 4 = 7. Luego a pasa a valer 4."
  },
  {
    topic: "Operadores",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5, b = 3;
    printf("%d", a | b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["7", "1", "6", "15"],
    answer: 0,
    explanation: "OR bit a bit: 5 (0101) | 3 (0011) = 0111 = 7."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 5;
    printf("%d %d %d", i++, i++, i++);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5 6 7", "7 6 5", "5 5 5", "Comportamiento indefinido"],
    answer: 3,
    explanation: "i se modifica tres veces en la misma sentencia sin un punto de secuencia entre ellas. El estándar de C define esto como comportamiento indefinido (undefined behavior), variando según el compilador."
  },
  {
    topic: "Operadores",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5;
    printf("%d", a++ * 2);
    exit(EXIT_SUCCESS);
}
`,
    options: ["12", "10", "11", "Error"],
    answer: 1,
    explanation: "a++ usa primero el valor anterior 5 y luego incrementa a. Por lo tanto, 5 * 2 = 10."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10;
    int y = (x += 5, x * 2);
    printf("%d %d", x, y);
    exit(EXIT_SUCCESS);
}
`,
    options: ["15 30", "15 20", "10 20", "15 15"],
    answer: 0,
    explanation: "El operador coma ejecuta x += 5 (x = 15) antes del punto de secuencia, y luego evalúa x * 2 = 30."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 1;
    printf("%d", !a + !!a + ~a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "-2", "-1", "2"],
    answer: 2,
    practice: true,
    explanation: "!1 es 0, !!1 es 1, y ~1 invierte todos los bits en complemento a dos dando -2. Así, 0 + 1 + (-2) = -1."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 13, c = 0;
    while (n) {
        n = n & (n - 1);
        c++;
    }
    printf("%d", c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "3", "4", "13"],
    answer: 1,
    explanation: "La operación n & (n - 1) apaga el bit en 1 menos significativo en cada paso. 13 en binario es 1101, que tiene tres bits en 1, por lo que el ciclo se ejecuta 3 veces."
  },
  {
    topic: "Operadores",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10;
    x += 5;
    x *= 2;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["30", "20", "25", "15"],
    answer: 0,
    explanation: "x += 5 deja x = 15, y luego x *= 2 multiplica 15 * 2 = 30."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = -7;
    printf("%d %d", a / 2, a % 2);
    exit(EXIT_SUCCESS);
}
`,
    options: ["-4 1", "-3 1", "-3 -1", "-4 -1"],
    answer: 2,
    practice: true,
    explanation: "En C, la división entera trunca hacia cero, así que -7 / 2 = -3. El resto (%) conserva el signo del dividendo, por lo que -7 % 2 = -1."
  },
  {
    topic: "Operadores",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    unsigned int a = 1;
    printf("%d", a - 2 > 0);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "0", "-1", "Error de compilación"],
    answer: 0,
    practice: true,
    explanation: "a es unsigned, por lo que a - 2 no da -1 sino que desborda a un entero positivo muy grande (4294967295), que es mayor que 0. El resultado es 1."
  },
  {
    topic: "Operadores",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 3, b = 4;
    printf("%d", a+ ++b);
    printf(" %d", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["7 3", "8 3", "8 4", "Error"],
    answer: 1,
    explanation: "++b incrementa b a 5 primero, por lo que a + b = 3 + 5 = 8. a no cambia, así que el segundo printf muestra en pantalla 3."
  },
  {
    topic: "Operadores",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%d", -7 / 2);
    exit(EXIT_SUCCESS);
}
`,
    options: ["-3", "-4", "-3.5", "3"],
    answer: 0,
    explanation: "La división entera trunca la parte decimal hacia cero. -7 / 2 = -3.5, que al truncarse queda en -3."
  }
);
