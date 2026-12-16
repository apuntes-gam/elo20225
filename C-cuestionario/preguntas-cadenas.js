/*
  TÓPICO: Cadenas (Strings) (50 preguntas) — ELO20225
  Para agregar una nueva pregunta a este tópico, pega un nuevo bloque { ... },
  al inicio de questions.push(...) y se integrará automáticamente al cuestionario.
*/
questions.push(
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char s[10] = "Hola";
    memmove(s + 1, s, 5);
    s[0] = '>';
    printf("%s", s);
    exit(EXIT_SUCCESS);
}
`,
    options: [">Hola", ">ola", "H>ola", "Error"],
    answer: 0,
    explanation: "memmove desplaza de forma segura regiones de memoria solapadas (incluyendo '\\0'), insertando '>' al inicio."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char dst[10];
    strcpy(dst, "OK");
    printf("%s", dst);
    exit(EXIT_SUCCESS);
}
`,
    options: ["OK", "dst", "0", "Error"],
    answer: 0,
    explanation: "strcpy copia la cadena \"OK\" junto con su terminador '\\0' dentro del arreglo dst."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char buf[10] = "12345";
    strncpy(buf, "AB", sizeof(buf) - 1);
    buf[sizeof(buf) - 1] = '\\0';
    printf("%s", buf);
    exit(EXIT_SUCCESS);
}
`,
    options: ["AB", "AB345", "12345AB", "Error"],
    answer: 0,
    explanation: "strncpy copia \"AB\" y rellena el resto del destino con '\\0', sobrescribiendo la cadena previa."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char s[] = "";
    printf("%zu %zu", strlen(s), sizeof(s));
    exit(EXIT_SUCCESS);
}
`,
    options: ["0 1", "0 0", "1 1", "1 0"],
    answer: 0,
    explanation: "La cadena vacía \"\" tiene longitud 0, pero ocupa 1 byte en memoria para almacenar '\\0'."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "Hello";
    s[0] = 'J';
    printf("%s", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Hello", "Jello", "Hjllo", "J"],
    answer: 1,
    explanation: "s es un arreglo de char, por lo que puede modificarse. s[0] es la primera letra, así que 'H' cambia a 'J' y la salida es Jello."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "hello";
    s[0] -= 32;
    printf("%s", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Hello", "hello", "HELLO", "Error de compilación"],
    answer: 0,
    practice: true,
    explanation: "El valor ASCII de 'h' es 104. Al restar 32 se obtiene 72, que corresponde a 'H'. Solo cambia la primera letra."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

#include <string.h>

int main() {
    char s1[] = "ab";
    char s2[] = "ab";
    printf("%d %d", s1 == s2, strcmp(s1, s2) == 0);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 1", "0 0", "1 0", "0 1"],
    answer: 3,
    practice: true,
    explanation: "s1 == s2 compara las direcciones de memoria de dos arreglos distintos, dando falso (0). strcmp compara el contenido textual, que es idéntico, dando verdadero (1)."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "ABCD";
    int n = 4;
    for (int i = 0; i < n / 2; i++) {
        char t = s[i];
        s[i] = s[n - 1 - i];
        s[n - 1 - i] = t;
    }
    printf("%s", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["DCBA", "ABCD", "BADC", "CDAB"],
    answer: 0,
    explanation: "Invierte la cadena in-situ intercambiando caracteres simétricos hasta la mitad."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char buf[10] = "Hola";
    memset(buf + 2, '*', 2);
    printf("%s", buf);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Ho**", "**la", "****", "Hola"],
    answer: 0,
    explanation: "memset escribe 2 asteriscos a partir de buf + 2, reemplazando 'l' y 'a' sin tocar el '\\0' en buf[4]."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char s[] = "12345abc";
    size_t n = strspn(s, "0123456789");
    printf("%zu", n);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "3", "8", "0"],
    answer: 0,
    explanation: "strspn cuenta la longitud del prefijo inicial compuesto exclusivamente por dígitos: 5."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "ababa";
    int c = 0;
    for (int i = 0; s[i + 1]; i++)
        if (s[i] == 'a' && s[i + 1] == 'b') c++;
    printf("%d", c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "1", "3", "0"],
    answer: 0,
    explanation: "Busca ocurrencias de la subcadena \"ab\" en \"ababa\" (índices 0 y 2): 2 veces."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char s[] = "X=10;Y=20";
    char *p = strchr(s, ';');
    *p = '\\0';
    printf("%s | %s", s, p + 1);
    exit(EXIT_SUCCESS);
}
`,
    options: ["X=10 | Y=20", "X=10;Y=20 | ", "X=10 | ", "Error"],
    answer: 0,
    explanation: "Reemplazar el delimitador ';' por '\\0' divide in-situ la cadena original en dos subcadenas independientes."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "abc";
    char *p = s;
    while (*p)
        printf("%c", *p++ + 1);
    exit(EXIT_SUCCESS);
}
`,
    options: ["abc", "cde", "bcd", "bc"],
    answer: 2,
    practice: true,
    explanation: "Se lee cada carácter y se suma 1 a su código ASCII: 'a' pasa a 'b', 'b' a 'c' y 'c' a 'd'. El bucle se detiene al llegar a '\\0'."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char s[] = "UART";
    printf("%zu", strlen(s));
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "5", "1", "0"],
    answer: 0,
    explanation: "strlen cuenta los caracteres visibles antes del terminador nulo '\\0': 4."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "  ESP32";
    char *p = s;
    while (*p == ' ') p++;
    printf("%s", p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["ESP32", "  ESP32", "32", "Error"],
    answer: 0,
    explanation: "Avanzar el puntero p mientras *p == ' ' omite los espacios iniciales (trim izquierdo)."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char a[] = "Hola";
    char b[] = "Hola";
    printf("%d", strcmp(a, b));
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "1", "-1", "4"],
    answer: 0,
    explanation: "strcmp retorna 0 cuando ambas cadenas son exactamente iguales carácter por carácter."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char a[10] = "LED_";
    strncat(a, "ON_OFF", 2);
    printf("%s", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["LED_ON", "LED_ON_OFF", "ONLED_", "Error"],
    answer: 0,
    explanation: "strncat concatena como máximo los primeros 2 caracteres (\"ON\") y añade '\\0'."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char *end;
    long v = strtol("1A_ok", &end, 16);
    printf("%ld %s", v, end);
    exit(EXIT_SUCCESS);
}
`,
    options: ["26 _ok", "1 A_ok", "0 1A_ok", "16 _ok"],
    answer: 0,
    explanation: "strtol convierte \"1A\" en base 16 (26) y deja 'end' apuntando al primer carácter no válido (\"_ok\")."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "AT\\r\\n";
    int n = 4;
    while (n > 0 && (s[n - 1] == '\\r' || s[n - 1] == '\\n')) {
        s[--n] = '\\0';
    }
    printf("%s:%d", s, n);
    exit(EXIT_SUCCESS);
}
`,
    options: ["AT:2", "AT:4", "AT\\r\\n:4", "AT:3"],
    answer: 0,
    explanation: "Elimina los caracteres de fin de línea CR/LF al final de una trama serial, dejando \"AT\" de longitud 2."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "Sensor";
    printf("%c", s[3]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["s", "n", "o", "e"],
    answer: 0,
    explanation: "Los índices comienzan en 0: s[0]='S', s[1]='e', s[2]='n', s[3]='s'."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char linea[] = "10,20,30";
    char *tok = strtok(linea, ",");
    tok = strtok(NULL, ",");
    printf("%s", tok);
    exit(EXIT_SUCCESS);
}
`,
    options: ["20", "10", "30", "10,20,30"],
    answer: 0,
    explanation: "La primera llamada a strtok extrae \"10\" y la segunda con NULL continúa desde la posición guardada extrayendo \"20\"."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <ctype.h>

int main() {
    char s[] = "A1b2C";
    int dig = 0;
    for (int i = 0; s[i]; i++)
        if (isdigit((unsigned char)s[i])) dig++;
    printf("%d", dig);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "3", "5", "0"],
    answer: 0,
    explanation: "isdigit de <ctype.h> detecta los caracteres '1' y '2', contando 2 dígitos."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = {'C', '2', '3', '\\0'};
    printf("%s", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["C23", "C", "Error de compilación", "C230"],
    answer: 0,
    explanation: "Un arreglo de char terminado explícitamente en '\\0' es una cadena válida en C."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "C Programming";
    int i, c = 0;
    for (i = 0; s[i]; i++)
        if (s[i] == 'm') c++;
    printf("%d", c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "1", "3", "0"],
    answer: 0,
    practice: true,
    explanation: "El ciclo avanza hasta encontrar el carácter nulo '\\0' (que evalúa a falso). La palabra Programming contiene la letra 'm' dos veces, así que c = 2."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "abc";
    printf("%c", *(s + sizeof(s) - 2));
    exit(EXIT_SUCCESS);
}
`,
    options: ["c", "b", "\\0", "a"],
    answer: 0,
    explanation: "sizeof(s) es 4 (incluye '\\0'), por lo que sizeof(s) - 2 = 2, accediendo al último carácter visible 'c'."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[6] = "Hola";
    s[4] = '!';
    s[5] = '\\0';
    printf("%s", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Hola!", "Hola", "Error", "Desbordamiento"],
    answer: 0,
    explanation: "Como el arreglo tiene 6 bytes, hay espacio suficiente para reemplazar '\\0' por '!' y poner '\\0' en s[5]."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char *dias[] = {"Lun", "Mar", "Mie"};
    printf("%s %c", dias[1], dias[2][1]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Mar i", "Lun a", "Mar M", "Mie r"],
    answer: 0,
    explanation: "dias[1] apunta a \"Mar\" y dias[2][1] es el segundo carácter de \"Mie\" ('i')."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char s[] = "Hi";
    printf("%d ", sizeof(s));
    printf("%d", strlen(s));
    exit(EXIT_SUCCESS);
}
`,
    options: ["2 3", "3 3", "2 2", "3 2"],
    answer: 3,
    explanation: "\"Hi\" se almacena como 'H', 'i' y '\\0'. sizeof cuenta los 3 bytes totales, mientras que strlen cuenta solo los caracteres antes de '\\0', que son 2."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char a[] = "ABCD";
    char b[] = "ABCE";
    printf("%d", memcmp(a, b, 3));
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "-1", "1", "3"],
    answer: 0,
    explanation: "memcmp compara los primeros 3 bytes ('A','B','C'), que son idénticos, retornando 0."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char s[] = "hola_mundo";
    size_t n = strcspn(s, "_");
    printf("%zu", n);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "5", "10", "1"],
    answer: 0,
    explanation: "strcspn devuelve la cantidad de caracteres antes de encontrar el delimitador '_': 4 (\"hola\")."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char hex[] = "0123456789ABCDEF";
    int n = 250;
    printf("%c%c", hex[n >> 4], hex[n & 0x0F]);
    exit(EXIT_SUCCESS);
}
`,
    options: ["FA", "AF", "25", "F0"],
    answer: 0,
    explanation: "Usa una tabla de búsqueda de caracteres para formatear el byte 250 (0xFA) a hexadecimal."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "Radar";
    int n = 5, pal = 1;
    for (int i = 0; i < n / 2; i++) {
        char c1 = s[i] | 32;
        char c2 = s[n - 1 - i] | 32;
        if (c1 != c2) pal = 0;
    }
    printf("%d", pal);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "0", "5", "Error"],
    answer: 0,
    explanation: "Aplicar '| 32' normaliza letras ASCII a minúsculas, verificando que \"Radar\" es palíndromo sin importar mayúsculas."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

#include <string.h>

int main() {
    char s[] = "Hello";
    printf("%d %d", (int)strlen(s), (int)sizeof(s));
    exit(EXIT_SUCCESS);
}
`,
    options: ["5 5", "6 6", "5 6", "6 5"],
    answer: 2,
    practice: true,
    explanation: "strlen cuenta los caracteres visibles sin el terminador nulo '\\0', dando 5. sizeof mide el arreglo completo incluyendo '\\0', dando 6."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

#include <string.h>

int main() {
    char s[20] = "abc";
    strcat(s, "de");
    printf("%s %d", s, (int)strlen(s));
    exit(EXIT_SUCCESS);
}
`,
    options: ["abcde 5", "abc 3", "abcde 20", "de 2"],
    answer: 0,
    practice: true,
    explanation: "strcat concatena \"de\" al final de \"abc\", formando \"abcde\". strlen cuenta los caracteres de la cadena (no el tamaño del arreglo), dando 5."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

#include <string.h>

int main() {
    char s[] = "Hello";
    s[2] = '\\0';
    printf("%s %d", s, (int)strlen(s));
    exit(EXIT_SUCCESS);
}
`,
    options: ["Hello 5", "He 2", "He 5", "Hel 3"],
    answer: 1,
    practice: true,
    explanation: "Colocar '\\0' en el índice 2 termina la cadena en esa posición. Tanto printf como strlen se detienen allí, mostrando en pantalla He y longitud 2."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

#include <string.h>

int main() {
    char s[10] = "Hi";
    printf("%d %d", (int)strlen(s), (int)sizeof(s));
    exit(EXIT_SUCCESS);
}
`,
    options: ["2 3", "10 10", "2 2", "2 10"],
    answer: 3,
    practice: true,
    explanation: "strlen cuenta los caracteres visibles de la cadena, que son 2. sizeof entrega el tamaño total reservado para el arreglo, que fue declarado de 10 bytes."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

#include <string.h>

int main() {
    char s[] = "abc\\0def";
    printf("%d", (int)strlen(s));
    exit(EXIT_SUCCESS);
}
`,
    options: ["7", "6", "3", "4"],
    answer: 2,
    practice: true,
    explanation: "strlen detiene su conteo al encontrar el primer carácter nulo '\\0'. Solo \"abc\" aparece antes de él, dando longitud 3."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "Hola";
    for (int i = 0; s[i]; i++) {
        if (s[i] >= 'a' && s[i] <= 'z') s[i] -= 32;
    }
    printf("%s", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["HOLA", "hola", "Hola", "hOLA"],
    answer: 0,
    explanation: "Convierte todas las letras minúsculas de la cadena a mayúsculas restando 32 a su código ASCII."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

#include <string.h>

int main() {
    char a[] = "abc";
    char b[] = "abd";
    printf("%d", strcmp(a, b) < 0);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "1", "-1", "2"],
    answer: 1,
    practice: true,
    explanation: "strcmp compara carácter por carácter. La primera diferencia está entre 'c' y 'd'; como 'c' es menor en ASCII, strcmp devuelve un número negativo y la comparación < 0 es verdadera (1)."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "12345";
    s[4] = '9';
    printf("%s", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["12349", "12395", "123459", "92345"],
    answer: 0,
    explanation: "El índice 4 corresponde al último dígito ('5'), reemplazándolo por '9'."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char s[] = "TEMP:25C";
    char *p = strchr(s, ':');
    printf("%s", p + 1);
    exit(EXIT_SUCCESS);
}
`,
    options: ["25C", ":25C", "TEMP", "25"],
    answer: 0,
    explanation: "strchr devuelve un puntero a la primera aparición de ':', por lo que p + 1 apunta a \"25C\"."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char s[] = "ERR_SENSOR_FAIL";
    char *p = strstr(s, "SENSOR");
    printf("%d", p != NULL);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "0", "Error", "-1"],
    answer: 0,
    explanation: "strstr busca una subcadena dentro de otra y retorna un puntero no nulo si la encuentra."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    printf("%d", strncmp("AT+RST", "AT+GMR", 3));
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "1", "-1", "3"],
    answer: 0,
    explanation: "strncmp compara solo los primeros 3 caracteres (\"AT+\" vs \"AT+\"), que son idénticos (0)."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "0x2A";
    int v = (int)strtol(s, NULL, 0);
    printf("%d", v);
    exit(EXIT_SUCCESS);
}
`,
    options: ["42", "0", "2", "Error"],
    answer: 0,
    explanation: "Con base 0, strtol detecta automáticamente el prefijo 0x y convierte 0x2A (2*16 + 10) = 42."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "abc";
    int n = 0;
    while (s[n] != '\\0') n++;
    printf("%d", n);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3", "4", "0", "2"],
    answer: 0,
    explanation: "Implementación manual de strlen contando caracteres hasta encontrar el terminador nulo '\\0'."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "1204";
    int acc = 0;
    for (int i = 0; s[i]; i++)
        acc = acc * 10 + (s[i] - '0');
    printf("%d", acc);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1204", "7", "4021", "124"],
    answer: 0,
    explanation: "Implementa la conversión manual de cadena decimal a entero mediante el método de Horner: 1204."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char s[] = "a,b,c";
    char *p = strrchr(s, ',');
    printf("%s", p + 1);
    exit(EXIT_SUCCESS);
}
`,
    options: ["c", "b,c", "a,b,c", "b"],
    answer: 0,
    explanation: "strrchr busca la ÚLTIMA aparición de ',' en la cadena, por lo que p + 1 apunta a \"c\"."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "UART";
    printf("%zu", sizeof(s));
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "4", "8", "1"],
    answer: 0,
    explanation: "sizeof mide el arreglo completo en memoria, incluyendo el carácter nulo '\\0' al final: 5 bytes."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int val = atoi("4096");
    printf("%d", val + 4);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4100", "40964", "0", "Error"],
    answer: 0,
    explanation: "atoi convierte una cadena numérica decimal en su entero equivalente (4096)."
  },
  {
    topic: "Cadenas (Strings)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char s[] = "ELO20225";
    s[3] = 0;
    printf("%s", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["ELO", "ELO020225", "ELO20225", "Error"],
    answer: 0,
    explanation: "El entero 0 es idéntico al carácter nulo '\\0' (ASCII 0), cortando la cadena en el índice 3."
  }
);
