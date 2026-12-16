/*
  TÓPICO: Tipos de datos (50 preguntas) — ELO20225
  Para agregar una nueva pregunta a este tópico, pega un nuevo bloque { ... },
  al inicio de questions.push(...) y se integrará automáticamente al cuestionario.
*/
questions.push(
  {
    topic: "Tipos de datos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    double x = 9 / 2;
    printf("%.1f", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4.0", "4.5", "4", "5.0"],
    answer: 0,
    explanation: "Ambos operandos de 9 / 2 son int, por lo que primero ocurre división entera (= 4) y luego se convierte a 4.0."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%d", 0x1F + 010);
    exit(EXIT_SUCCESS);
}
`,
    options: ["41", "25", "39", "49"],
    answer: 2,
    practice: true,
    explanation: "0x1F está en hexadecimal y vale 31. Un número que comienza con 0 está en octal, así que 010 vale 8. La suma es 31 + 8 = 39."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%d", sizeof('A'));
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "4", "1", "8"],
    answer: 1,
    explanation: "En C, una constante de carácter como 'A' tiene tipo int, por lo que sizeof('A') equivale a sizeof(int), que es 4 bytes en arquitecturas de 32/64 bits (en C++ sería 1)."
  },
  {
    topic: "Tipos de datos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

int main() {
    uint8_t x = 2;
    x -= 5;
    printf("%u", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["253", "-3", "0", "255"],
    answer: 0,
    explanation: "En aritmética sin signo de 8 bits (módulo 256), 2 - 5 envuelve hacia arriba: 256 - 3 = 253."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

int main() {
    int8_t x = -128;
    uint8_t y = (uint8_t)x;
    printf("%u", y);
    exit(EXIT_SUCCESS);
}
`,
    options: ["128", "0", "255", "127"],
    answer: 0,
    explanation: "En complemento a dos, -128 en 8 bits tiene patrón binario 10000000, que interpretado sin signo equivale a 128."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

int main() {
    uint8_t a = 200, b = 100;
    printf("%d", (a + b) > 255);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "0", "44", "Error"],
    answer: 0,
    explanation: "Por promoción entera (integer promotion), a y b de tipo uint8_t se promueven a int antes de sumar, dando 300 > 255 (1)."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%d", (int)(sizeof(char) + sizeof(short)));
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "4", "3", "1"],
    answer: 2,
    practice: true,
    explanation: "sizeof(char) siempre es 1 byte y sizeof(short) es 2 bytes en compiladores estándar. La suma es 3."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    long long y = 1000000LL * 1000000;
    printf("%lld", y);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1000000000", "1000000", "1000000000000", "-727379968"],
    answer: 2,
    practice: true,
    explanation: "El sufijo LL fuerza a que la multiplicación se realice en 64 bits (long long), evitando desbordamiento. 1000000 * 1000000 = 1000000000000."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    double x = 0.0 / 0.0;
    printf("%d", x == x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "1", "Error de compilación", "Se cae el programa"],
    answer: 0,
    explanation: "0.0 / 0.0 produce NaN (Not a Number). Según el estándar IEEE 754, NaN nunca es igual a ningún valor, ni siquiera a sí mismo."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    float a = 1e20f;
    float b = (a + 1.0f) - a;
    printf("%.1f", b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0.0", "1.0", "100.0", "Error"],
    answer: 0,
    explanation: "Debido a la precisión finita de float (24 bits de mantisa), sumar 1.0 a 10^20 se pierde por absorción de punto flotante."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 5;
    float y = x / 2.0;
    printf("%.2f %d", y, (int)y);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2.50 2", "2.00 2", "2.50 3", "3.00 3"],
    answer: 0,
    practice: true,
    explanation: "x / 2.0 realiza una división en punto flotante dando y = 2.50. El casting (int)y trunca los decimales sin redondear, entregando 2."
  },
  {
    topic: "Tipos de datos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char d = '7';
    printf("%d", d - '0');
    exit(EXIT_SUCCESS);
}
`,
    options: ["7", "55", "48", "0"],
    answer: 0,
    explanation: "Restar '0' (ASCII 48) a un carácter dígito ('7', ASCII 55) convierte el carácter en su valor numérico entero (7)."
  },
  {
    topic: "Tipos de datos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char c = '0';
    printf("%d", c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["48", "0", "30", "65"],
    answer: 0,
    explanation: "El carácter '0' tiene código ASCII 48 (0x30), distinto del valor numérico 0."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    signed char a = -1;
    unsigned char b = 1;
    printf("%d", a < b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "0", "-1", "Error"],
    answer: 0,
    explanation: "Tanto signed char como unsigned char se promueven a int con signo en sistemas de 32/64 bits, por lo que -1 < 1 es verdadero (1)."
  },
  {
    topic: "Tipos de datos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 7, b = 2;
    float r = a / b;
    printf("%.1f", r);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3.5", "3.0", "3", "4.0"],
    answer: 1,
    explanation: "a y b son int, así que a / b es una división entera = 3. Guardar 3 en un float produce 3.0, y %.1f muestra en pantalla 3.0."
  },
  {
    topic: "Tipos de datos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5, b = 2;
    float r = (float)a / b;
    printf("%.1f", r);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2.5", "2.0", "2", "3.0"],
    answer: 0,
    explanation: "El casting explícito (float)a convierte 'a' en 5.0 antes de dividir, evitando el truncamiento de la división entera."
  },
  {
    topic: "Tipos de datos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

int main() {
    printf("%zu", sizeof(uint64_t));
    exit(EXIT_SUCCESS);
}
`,
    options: ["8", "4", "16", "2"],
    answer: 0,
    explanation: "uint64_t representa un entero sin signo de 64 bits exactos (8 bytes)."
  },
  {
    topic: "Tipos de datos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int bin = 0b1010;
    printf("%d", bin);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "1010", "12", "8"],
    answer: 0,
    explanation: "El prefijo 0b (estándar en C23 y soportado por GCC/Clang) representa un literal binario: 8 + 2 = 10."
  },
  {
    topic: "Tipos de datos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10;
    printf("%zu", sizeof(x++));
    printf(" %d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4 10", "4 11", "8 10", "8 11"],
    answer: 0,
    explanation: "sizeof se evalúa en tiempo de compilación observando solo el tipo de la expresión; el operador x++ nunca llega a ejecutarse."
  },
  {
    topic: "Tipos de datos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

int main() {
    bool listo = true;
    printf("%d", listo);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "true", "0", "Error de compilación"],
    answer: 0,
    explanation: "Con <stdbool.h>, true se expande al entero 1 y false a 0."
  },
  {
    topic: "Tipos de datos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 66;
    char b = 'B';
    if (a == b)
        printf("C is Fun");
    else
        printf("C is Tricky");
    exit(EXIT_SUCCESS);
}
`,
    options: ["C is Fun", "C is Tricky", "Error de compilación", "No muestra nada en pantalla"],
    answer: 0,
    explanation: "'B' se almacena como su valor ASCII 66. a también vale 66, así que son iguales: C is Fun."
  },
  {
    topic: "Tipos de datos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int hex = 0x10;
    printf("%d", hex);
    exit(EXIT_SUCCESS);
}
`,
    options: ["16", "10", "8", "2"],
    answer: 0,
    explanation: "El prefijo 0x indica base hexadecimal (base 16): 1 * 16 + 0 = 16."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char c = 127;
    c++;
    printf("%d", c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["128", "-128", "0", "127"],
    answer: 1,
    explanation: "En la mayoría de compiladores (como GCC en x86), char tiene signo con rango de -128 a 127. Al sumar 1 a 127 ocurre desbordamiento hacia -128."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char c = '9';
    int n = c - '0' + 1;
    printf("%c", n + '0');
    exit(EXIT_SUCCESS);
}
`,
    options: [":", "10", "0", "9"],
    answer: 0,
    explanation: "n = 9 + 1 = 10. En ASCII, '0' (48) + 10 = 58, que corresponde al carácter ':'."
  },
  {
    topic: "Tipos de datos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

int main() {
    int16_t a = 300;
    uint8_t b = (uint8_t)a;
    printf("%u", b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["44", "300", "255", "0"],
    answer: 0,
    explanation: "Al truncar 300 (0x012C) a 8 bits sin signo se conservan solo los 8 bits inferiores: 0x2C = 44 (300 mod 256)."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%.1f", 5 / 2 * 2.0);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5.0", "5", "4", "4.0"],
    answer: 3,
    practice: true,
    explanation: "5 / 2 es división entera y resulta en 2. Luego 2 * 2.0 se promueve a double dando 4.0, que %.1f muestra en pantalla con un decimal."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%d", (int)3.99 + (int)-3.99);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "1", "-1", "3"],
    answer: 0,
    practice: true,
    explanation: "El casting de punto flotante a int trunca la parte decimal hacia cero. (int)3.99 = 3 y (int)-3.99 = -3, por lo que su suma es 0."
  },
  {
    topic: "Tipos de datos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

int main() {
    printf("%zu", sizeof(int32_t));
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "2", "8", "1"],
    answer: 0,
    explanation: "int32_t ocupa exactamente 32 bits (4 bytes) en cualquier arquitectura."
  },
  {
    topic: "Tipos de datos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

int main() {
    uint8_t x = 250;
    x += 10;
    printf("%u", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "260", "255", "0"],
    answer: 0,
    explanation: "uint8_t tiene rango [0, 255]. 250 + 10 = 260, y 260 mod 256 = 4 (desbordamiento aritmético definido para tipos sin signo)."
  },
  {
    topic: "Tipos de datos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%zu", sizeof(3.14f));
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "8", "2", "16"],
    answer: 0,
    explanation: "El sufijo 'f' indica un literal de tipo float (precisión simple IEEE 754), que ocupa 4 bytes."
  },
  {
    topic: "Tipos de datos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5;
    float b = 5.0;
    if (a == b)
        printf("Equal");
    else
        printf("Not Equal");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Equal", "Not Equal", "Error de compilación", "Valor basura"],
    answer: 0,
    explanation: "Para realizar la comparación, a se convierte implícitamente a float 5.0. Como 5.0 == 5.0 es verdadero, se muestra en pantalla Equal."
  },
  {
    topic: "Tipos de datos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%zu", sizeof(3.14));
    exit(EXIT_SUCCESS);
}
`,
    options: ["8", "4", "16", "2"],
    answer: 0,
    explanation: "Un literal decimal sin sufijo en C tiene por defecto tipo double (doble precisión), que ocupa 8 bytes."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    unsigned char c = 255;
    c++;
    printf("%d", c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["256", "255", "0", "-1"],
    answer: 2,
    practice: true,
    explanation: "Un unsigned char de 8 bits representa valores de 0 a 255. Al sumar 1 a 255 desborda y vuelve a 0."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char c = 'a';
    c += 2;
    printf("%c %d", c, c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["c 99", "a 99", "c 97", "99 c"],
    answer: 0,
    practice: true,
    explanation: "El código ASCII de 'a' es 97. Al sumar 2 se obtiene 99, que es 'c'. %c muestra en pantalla el carácter 'c' y %d su código numérico 99."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    float f = 0.1;
    printf("%d", f == 0.1);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "1", "0.1", "Error de compilación"],
    answer: 0,
    practice: true,
    explanation: "f es float y 0.1 es double. El valor 0.1 en float tiene menos bits de precisión, así que al compararlo con el double 0.1 no son iguales. El resultado es 0."
  },
  {
    topic: "Tipos de datos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

int main() {
    bool b = 42;
    printf("%d", b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "42", "0", "Error"],
    answer: 0,
    explanation: "Al asignar cualquier valor distinto de cero a una variable de tipo bool (_Bool), se normaliza exactamente a 1."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    if (sizeof(int) > -1)
        printf("Yes");
    else
        printf("No");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Yes", "Error de compilación", "No", "No muestra nada en pantalla"],
    answer: 2,
    explanation: "sizeof devuelve un tipo sin signo (size_t). Al compararlo con -1, -1 se convierte a sin signo transformándose en un número enorme. 4 > número enorme es falso, así que muestra en pantalla No."
  },
  {
    topic: "Tipos de datos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    double d = 7.89;
    int i = (int)d;
    printf("%d", i);
    exit(EXIT_SUCCESS);
}
`,
    options: ["7", "8", "7.89", "0"],
    answer: 0,
    explanation: "Convertir un punto flotante a entero descarta la parte fraccionaria (truncamiento hacia cero), sin redondear."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%zu", sizeof("A"));
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "1", "4", "8"],
    answer: 0,
    explanation: "Una cadena literal \"A\" es un arreglo de 2 caracteres: {'A', '\\0'}, por lo que ocupa 2 bytes (a diferencia de 'A' que es int)."
  },
  {
    topic: "Tipos de datos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char c = 'x';
    printf("%c", c - 32);
    exit(EXIT_SUCCESS);
}
`,
    options: ["x", "88", "X", "120"],
    answer: 2,
    explanation: "'x' vale 120 en ASCII. 120 - 32 = 88, que corresponde a 'X'. %c lo muestra en pantalla como carácter: X."
  },
  {
    topic: "Tipos de datos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    if (0.1 + 0.2 == 0.3)
        printf("Equal");
    else
        printf("Not Equal");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Equal", "Not Equal", "Error de compilación", "No muestra nada en pantalla"],
    answer: 1,
    explanation: "Los números decimales en punto flotante no son exactos. 0.1 + 0.2 resulta en 0.30000000000000004, que no es exactamente igual a 0.3. Salida: Not Equal."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

int main() {
    uint8_t a = 200, b = 100;
    uint8_t c = a + b;
    printf("%d", c > 255);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "1", "44", "Error"],
    answer: 0,
    explanation: "Al almacenar el resultado en uint8_t c, el valor se trunca a 44, y 44 > 255 es falso (0)."
  },
  {
    topic: "Tipos de datos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

int main() {
    printf("%zu", sizeof(uint16_t));
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "1", "4", "8"],
    answer: 0,
    explanation: "uint16_t de <stdint.h> garantiza un tamaño exacto de 16 bits, es decir, 2 bytes."
  },
  {
    topic: "Tipos de datos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    double x = 9.0 / 2;
    printf("%.1f", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4.5", "4.0", "5.0", "4"],
    answer: 0,
    explanation: "Como 9.0 es double, el 2 se promueve a double antes de dividir, dando 4.5."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = -1;
    unsigned int b = 1;
    printf("%d", a < b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "1", "-1", "Error"],
    answer: 0,
    explanation: "Al comparar int con unsigned int del mismo rango, el int (-1) se convierte a unsigned int (4294967295), que no es menor que 1."
  },
  {
    topic: "Tipos de datos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%d", 010);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "8", "0", "Error"],
    answer: 1,
    explanation: "Un literal entero que comienza con 0 se interpreta en base octal (base 8). 010 en octal equivale a 8 en decimal."
  },
  {
    topic: "Tipos de datos",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 'A' + 1;
    printf("%d %c", x, x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["66 B", "65 A", "66 66", "A B"],
    answer: 0,
    practice: true,
    explanation: "El valor ASCII de 'A' es 65, por lo que x = 66. %d muestra en pantalla el entero 66 y %c muestra en pantalla el carácter correspondiente, que es 'B'."
  },
  {
    topic: "Tipos de datos",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char a = 'a';
    char A = 'A';
    printf("%d", a - A);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error", "32", "0", "1"],
    answer: 1,
    explanation: "Los caracteres se almacenan como códigos numéricos ASCII. 'a' = 97 y 'A' = 65, así que 97 - 65 = 32."
  },
  {
    topic: "Tipos de datos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5, b = 2;
    float r = (float)(a / b);
    printf("%.1f", r);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2.0", "2.5", "2", "3.0"],
    answer: 0,
    explanation: "Los paréntesis fuerzan que a / b se evalúe primero como división entera (= 2) y recién después se convierta a 2.0."
  },
  {
    topic: "Tipos de datos",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    float f = 0.1;
    if (f == 0.1)
        printf("Equal");
    else
        printf("Not Equal");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error", "Equal", "Not Equal", "0.1"],
    answer: 2,
    explanation: "0.1 no tiene representación binaria exacta. f es float (menor precisión) mientras que el literal 0.1 es double (mayor precisión), por lo que sus valores difieren ligeramente: Not Equal."
  }
);
