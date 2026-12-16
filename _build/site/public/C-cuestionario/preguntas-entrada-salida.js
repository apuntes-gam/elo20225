/*
  TÓPICO: Entrada/Salida (50 preguntas) — ELO20225
  Para agregar una nueva pregunta a este tópico, pega un nuevo bloque { ... },
  al inicio de questions.push(...) y se integrará automáticamente al cuestionario.
*/
questions.push(
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%x", 255);
    exit(EXIT_SUCCESS);
}
`,
    options: ["ff", "FF", "255", "11111111"],
    answer: 0,
    explanation: "%x muestra en pantalla un entero en formato hexadecimal con letras minúsculas: 255 en base 16 es ff."
  },
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    puts("Hola");
    puts("C");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Hola y C en líneas separadas", "HolaC en la misma línea", "Hola C", "Error"],
    answer: 0,
    explanation: "A diferencia de printf, puts agrega automáticamente un salto de línea (\\n) al final de cada cadena."
  },
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%X", 26);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1A", "1a", "26", "32"],
    answer: 0,
    explanation: "%X muestra en pantalla un entero en hexadecimal con letras mayúsculas: 16 + 10 = 26 -> 1A."
  },
  {
    topic: "Entrada/Salida",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = printf("ABC");
    printf(" %d", n);
    exit(EXIT_SUCCESS);
}
`,
    options: ["ABC 3", "ABC 4", "3 ABC", "ABC 0"],
    answer: 0,
    explanation: "printf retorna el número de caracteres escritos exitosamente en pantalla (3 para \"ABC\"), sin contar el terminador nulo."
  },
  {
    topic: "Entrada/Salida",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%+d %+d", 5, -5);
    exit(EXIT_SUCCESS);
}
`,
    options: ["+5 -5", "5 -5", "+5 +-5", "5 5"],
    answer: 0,
    explanation: "La bandera '+' obliga a anteponer siempre el signo (+ o -) tanto en números positivos como negativos."
  },
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%04d", 7);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0007", "7000", "   7", "7"],
    answer: 0,
    explanation: "%04d reserva un ancho mínimo de 4 caracteres y rellena con ceros a la izquierda: 0007."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = snprintf(NULL, 0, "Sensor %d", 12);
    printf("%d", n);
    exit(EXIT_SUCCESS);
}
`,
    options: ["9", "0", "8", "Fallo de segmentación"],
    answer: 0,
    explanation: "En C99+, llamar a snprintf(NULL, 0, ...) calcula y retorna el tamaño exacto necesario (9 caracteres) sin escribir en memoria."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%g", 12.3400);
    exit(EXIT_SUCCESS);
}
`,
    options: ["12.34", "12.3400", "1.234e+01", "12"],
    answer: 0,
    explanation: "El especificador %g elimina automáticamente los ceros finales no significativos en números decimales: 12.34."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 0;
    printf("Hola%n Mundo", &n);
    printf(" (%d)", n);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Hola Mundo (4)", "Hola Mundo (10)", "Hola Mundo (0)", "Error de compilación"],
    answer: 0,
    explanation: "%n no imprime nada; guarda en la variable apuntada (&n) la cantidad de caracteres escritos hasta ese punto (4 para \"Hola\")."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char c1, c2;
    sscanf("A B", "%c %c", &c1, &c2);
    printf("[%c][%c]", c1, c2);
    exit(EXIT_SUCCESS);
}
`,
    options: ["[A][B]", "[A][ ]", "[A][\\0]", "Error"],
    answer: 0,
    explanation: "Un espacio en la cadena de formato de sscanf descarta cualquier cantidad de espacios en blanco antes de leer c2 ('B')."
  },
  {
    topic: "Entrada/Salida",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int dia = 0, mes = 0;
    sscanf("14/12", "%d/%d", &dia, &mes);
    printf("%d-%d", mes, dia);
    exit(EXIT_SUCCESS);
}
`,
    options: ["12-14", "14-12", "0-0", "Error"],
    answer: 0,
    explanation: "La barra '/' en la cadena de formato de sscanf exige y descarta el carácter '/' de entrada, asignando dia=14 y mes=12."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char texto[20];
    sscanf("Dato:45,Fin", "%[^,]", texto);
    printf("%s", texto);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Dato:45", "Dato:45,Fin", ",Fin", "Dato"],
    answer: 0,
    explanation: "%[^,] lee todos los caracteres hasta encontrar una coma ',', deteniéndose justo antes de ella."
  },
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("A\\tB");
    exit(EXIT_SUCCESS);
}
`,
    options: ["A\tB (separados por tabulación)", "A\\tB", "AB", "A B (un espacio)"],
    answer: 0,
    explanation: "\\t inserta una tabulación horizontal entre A y B."
  },
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a;
    scanf("%d", &a);
    printf("%d", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Muestra un número en pantalla", "Error de compilación", "Se cae el programa", "Muestra 0 en pantalla"],
    answer: 0,
    explanation: "scanf lee un número ingresado por el usuario y lo guarda en a. Luego printf muestra en pantalla ese mismo número."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%.0f", 2.5);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "3", "2.5", "0"],
    answer: 0,
    explanation: "printf usa redondeo al par más cercano (round-half-to-even) según IEEE 754: 2.5 redondeado a 0 decimales da 2."
  },
  {
    topic: "Entrada/Salida",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%#X", 15);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0XF", "0xf", "F", "15"],
    answer: 0,
    explanation: "La bandera '#' con %X antepone el prefijo 0X en mayúsculas: 0XF."
  },
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%5d", 12);
    exit(EXIT_SUCCESS);
}
`,
    options: ["   12 (3 espacios antes)", "12   (3 espacios después)", "00012", "12"],
    answer: 0,
    explanation: "%5d alinea a la derecha en un campo de 5 caracteres rellenando con espacios a la izquierda."
  },
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%-4d!", 9);
    exit(EXIT_SUCCESS);
}
`,
    options: ["9   !", "   9!", "0009!", "9!"],
    answer: 0,
    explanation: "El modificador '-' en %-4d alinea el número a la izquierda dentro de un campo de 4 espacios antes de mostrar '!'."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%.0d", 0);
    exit(EXIT_SUCCESS);
}
`,
    options: ["No muestra ningún carácter", "0", "0.0", "Error"],
    answer: 0,
    explanation: "Por estándar C, cuando el valor a imprimir es 0 y la precisión explícita es .0 (%.0d), printf no emite ningún carácter."
  },
  {
    topic: "Entrada/Salida",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    double pi = 3.141592;
    int dec = 3;
    printf("%.*f", dec, pi);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3.142", "3.141", "3.14", "3.141592"],
    answer: 0,
    explanation: "%.*f toma la cantidad de decimales desde el argumento entero dec (3) y redondea 3.141592 a 3.142."
  },
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%.2f", 3.14159);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3.14", "3.14159", "3.1", "3"],
    answer: 0,
    explanation: "%.2f redondea y muestra exactamente 2 cifras decimales: 3.14."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[10];
    sscanf("123456", "%3s", s);
    printf("%s", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["123", "123456", "456", "Error"],
    answer: 0,
    explanation: "%3s en sscanf lee como máximo 3 caracteres y agrega '\\0', evitando desbordamientos de buffer."
  },
  {
    topic: "Entrada/Salida",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char buf[16];
    snprintf(buf, sizeof(buf), "ADC:%d", 512);
    printf("%s", buf);
    exit(EXIT_SUCCESS);
}
`,
    options: ["ADC:512", "ADC:%d", "512", "Error"],
    answer: 0,
    explanation: "snprintf formatea el texto de forma segura dentro del arreglo buf respetando su capacidad máxima."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%.0f", 3.5);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "3", "3.5", "0"],
    answer: 0,
    explanation: "Con redondeo al par más cercano (round-half-to-even), 3.5 se redondea al entero par más próximo: 4."
  },
  {
    topic: "Entrada/Salida",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 0, y = 0;
    sscanf("100 200", "%*d %d", &y);
    printf("%d %d", x, y);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0 200", "100 200", "200 0", "0 0"],
    answer: 0,
    explanation: "El modificador '*' en %*d indica supresión de asignación: lee el primer entero (100) y lo descarta sin guardarlo."
  },
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%c", 65);
    exit(EXIT_SUCCESS);
}
`,
    options: ["A", "65", "a", "Error"],
    answer: 0,
    explanation: "%c interpreta el entero 65 como código ASCII, mostrando en pantalla el carácter 'A'."
  },
  {
    topic: "Entrada/Salida",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char buf[5];
    snprintf(buf, sizeof(buf), "ABCDEF");
    printf("%s", buf);
    exit(EXIT_SUCCESS);
}
`,
    options: ["ABCD", "ABCDE", "ABCDEF", "Desbordamiento de memoria"],
    answer: 0,
    explanation: "snprintf escribe como máximo sizeof(buf) - 1 caracteres (4) y garantiza el terminador '\\0' al final: ABCD."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char c1, c2;
    sscanf("A B", "%c%c", &c1, &c2);
    printf("[%c][%c]", c1, c2);
    exit(EXIT_SUCCESS);
}
`,
    options: ["[A][ ]", "[A][B]", "[A][\\0]", "Error"],
    answer: 0,
    explanation: "A diferencia de %d o %s, el especificador %c NO omite espacios en blanco, por lo que c2 captura el espacio ' '."
  },
  {
    topic: "Entrada/Salida",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%#x", 15);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0xf", "f", "0xF", "15"],
    answer: 0,
    explanation: "La bandera '#' con %x antepone automáticamente el prefijo hexadecimal 0x al resultado: 0xf."
  },
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%d", 42);
    exit(EXIT_SUCCESS);
}
`,
    options: ["42", "%d", "0", "Error de compilación"],
    answer: 0,
    explanation: "El especificador %d formatea e imprime un entero decimal con signo: 42."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char texto[10];
    sscanf("abc123", "%[a-z]", texto);
    printf("%s", texto);
    exit(EXIT_SUCCESS);
}
`,
    options: ["abc", "abc123", "123", "a"],
    answer: 0,
    explanation: "El conjunto de escaneo %[a-z] lee caracteres mientras pertenezcan al rango 'a'..'z' y se detiene al encontrar '1'."
  },
  {
    topic: "Entrada/Salida",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("% d|% d", 4, -4);
    exit(EXIT_SUCCESS);
}
`,
    options: [" 4|-4", "4|-4", " 4| -4", "+4|-4"],
    answer: 0,
    explanation: "La bandera de espacio ('% d') inserta un espacio en blanco delante de números positivos para alinearlos con los negativos."
  },
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("100%%");
    exit(EXIT_SUCCESS);
}
`,
    options: ["100%", "100%%", "100", "Error de compilación"],
    answer: 0,
    explanation: "Dentro de printf, %% es la secuencia de escape para mostrar en pantalla un signo de porcentaje literal (%)."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 1, b = 2;
    printf("%d", printf("%d", a + b));
    exit(EXIT_SUCCESS);
}
`,
    options: ["31", "3", "13", "32"],
    answer: 0,
    explanation: "El printf interno muestra '3' (1 carácter) y retorna 1. Luego el printf externo muestra '1'. Resultado en pantalla: 31."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10;
    printf("%d", printf("%d", x));
    exit(EXIT_SUCCESS);
}
`,
    options: ["102", "101", "10", "210"],
    answer: 0,
    explanation: "El printf interno muestra '10' (2 caracteres) y devuelve 2. El printf externo muestra ese 2 a continuación: 102."
  },
  {
    topic: "Entrada/Salida",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5, b = 9;
    int leidos = sscanf("10 abc", "%d %d", &a, &b);
    printf("%d %d %d", leidos, a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 10 9", "2 10 0", "0 5 9", "1 10 0"],
    answer: 0,
    explanation: "sscanf logra leer el primer entero (a = 10), falla al intentar leer \"abc\" como %d (dejando b intacta en 9) y retorna 1."
  },
  {
    topic: "Entrada/Salida",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int ancho = 4, val = 8;
    printf("%0*d", ancho, val);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0008", "0004", "   8", "Error"],
    answer: 0,
    explanation: "El asterisco '*' en %0*d toma el ancho dinámicamente desde el primer argumento entero (ancho = 4), produciendo 0008."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%.2d", 5);
    exit(EXIT_SUCCESS);
}
`,
    options: ["05", "5", "5.00", " 5"],
    answer: 0,
    explanation: "En enteros (%d), la precisión (.2) indica la cantidad mínima de dígitos, rellenando con ceros a la izquierda: 05."
  },
  {
    topic: "Entrada/Salida",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 0, b = 0;
    int leidos = sscanf("10 20", "%d %d", &a, &b);
    printf("%d:%d", leidos, a + b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2:30", "1:10", "0:0", "30:2"],
    answer: 0,
    explanation: "sscanf lee datos formateados desde una cadena y retorna la cantidad de ítems asignados exitosamente (2)."
  },
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    putchar('Z');
    putchar('!');
    exit(EXIT_SUCCESS);
}
`,
    options: ["Z!", "Z\n!", "90!", "Error"],
    answer: 0,
    explanation: "putchar escribe un único carácter en la salida estándar sin agregar salto de línea automático."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    unsigned int x = -1;
    printf("%d %u", (int)x, x > 0);
    exit(EXIT_SUCCESS);
}
`,
    options: ["-1 1", "-1 0", "1 1", "0 0"],
    answer: 0,
    explanation: "Al convertir -1 a unsigned int se obtiene el máximo entero sin signo (mayor que 0), mientras que (int)x recupera -1."
  },
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%.3s", "Microcontrolador");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Mic", "Microcontrolador", "dor", "Error"],
    answer: 0,
    explanation: "En cadenas (%s), la precisión .3 limita la cantidad máxima de caracteres mostrados en pantalla a los 3 primeros: Mic."
  },
  {
    topic: "Entrada/Salida",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("AB\\bC");
    exit(EXIT_SUCCESS);
}
`,
    options: ["AC", "ABC", "BC", "AB\\bC"],
    answer: 0,
    explanation: "\\b (retroceso/backspace) retrocede el cursor una posición, haciendo que 'C' sobrescriba a 'B': AC."
  },
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    unsigned int u = 300;
    printf("%u", u);
    exit(EXIT_SUCCESS);
}
`,
    options: ["300", "-300", "44", "Error"],
    answer: 0,
    explanation: "%u es el especificador estándar para enteros sin signo (unsigned int)."
  },
  {
    topic: "Entrada/Salida",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10, y = 20;
    printf("%d", x, y);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "20", "10 20", "Error de compilación"],
    answer: 0,
    explanation: "Si se pasan más argumentos que especificadores de formato, printf ignora los argumentos sobrantes y muestra 10."
  },
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%o", 9);
    exit(EXIT_SUCCESS);
}
`,
    options: ["11", "9", "10", "8"],
    answer: 0,
    explanation: "%o formatea el número en base octal (base 8): 9 en decimal equivale a 11 en octal."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("%2d", 12345);
    exit(EXIT_SUCCESS);
}
`,
    options: ["12345", "12", "45", "Error"],
    answer: 0,
    explanation: "El ancho mínimo (%2d) nunca trunca un número; si el valor tiene más dígitos, se muestra completo: 12345."
  },
  {
    topic: "Entrada/Salida",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("Hola\\rMundo");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Sobrescribe Hola con Mundo", "Hola\\rMundo", "Hola y Mundo en dos líneas", "HolaMundo"],
    answer: 0,
    explanation: "\\r (retorno de carro) mueve el cursor al inicio de la línea actual, haciendo que \"Mundo\" sobrescriba \"Hola\"."
  },
  {
    topic: "Entrada/Salida",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 0, b = 0;
    sscanf("12345", "%2d%3d", &a, &b);
    printf("%d + %d", a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["12 + 345", "12345 + 0", "123 + 45", "0 + 0"],
    answer: 0,
    explanation: "%2d lee los primeros 2 dígitos (12) y %3d lee los siguientes 3 dígitos (345)."
  },
  {
    topic: "Entrada/Salida",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int v = 12;
    printf("V = %d V", v);
    exit(EXIT_SUCCESS);
}
`,
    options: ["V = 12 V", "V = %d V", "12 = 12 12", "V = 12"],
    answer: 0,
    explanation: "El primer V es texto literal, %d se sustituye por el valor 12, y el último V es texto literal."
  }
);
