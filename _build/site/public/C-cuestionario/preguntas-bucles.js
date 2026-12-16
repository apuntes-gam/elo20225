/*
  TÓPICO: Bucles (50 preguntas) — ELO20225
  Para agregar una nueva pregunta a este tópico, pega un nuevo bloque { ... },
  al inicio de questions.push(...) y se integrará automáticamente al cuestionario.
*/
questions.push(
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    unsigned int i;
    for (i = 3; i >= 0; i--) {
        printf("%u ", i);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["Bucle infinito", "3 2 1 0", "3 2 1", "Error de compilación"],
    answer: 0,
    explanation: "Un unsigned int nunca puede ser negativo, así que i >= 0 siempre es verdadero. Después de 0, i-- desborda (wrap-around) al valor máximo (4294967295) y el ciclo nunca termina."
  },
  {
    topic: "Bucles",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 123, suma = 0;
    while (n > 0) {
        suma += n % 10;
        n /= 10;
    }
    printf("%d", suma);
    exit(EXIT_SUCCESS);
}
`,
    options: ["6", "123", "3", "1"],
    answer: 0,
    explanation: "n % 10 obtiene cada dígito desde la derecha: 3 + 2 + 1 = 6."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 1;
    while (x < 16) {
        x *= 2;
    }
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["16", "8", "32", "15"],
    answer: 0,
    explanation: "x pasa por 1 -> 2 -> 4 -> 8 -> 16; al valer 16 la condición x < 16 es falsa."
  },
  {
    topic: "Bucles",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 0;
    do {
        if (i == 2) {
            i++;
            continue;
        }
        printf("%d", i);
        i++;
    } while (i < 4);
    exit(EXIT_SUCCESS);
}
`,
    options: ["013", "0123", "01", "Bucle infinito"],
    answer: 0,
    explanation: "En do-while, continue salta directamente a evaluar la condición while (i < 4), omitiendo imprimir el 2."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    heading: "¿Cuántas veces se muestra en pantalla Hello?",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    for (int i = 1; i <= 10; i = i + 2) {
        printf("Hello\\n");
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["4 veces", "5 veces", "6 veces", "10 veces"],
    answer: 1,
    explanation: "i toma los valores 1, 3, 5, 7, 9. Son 5 valores, por lo que Hello se muestra en pantalla 5 veces."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int s = 0;
    for (int i = 1; i <= 4; i++) {
        s += i;
    }
    printf("%d", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "6", "4", "15"],
    answer: 0,
    explanation: "Suma los enteros de 1 a 4 inclusive: 1 + 2 + 3 + 4 = 10."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int s = 0;
    for (int i = 0; i < 4; i++) {
        s += 1 << i;
    }
    printf("%d", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["15", "16", "7", "8"],
    answer: 0,
    explanation: "Suma las potencias de 2 desde 2^0 hasta 2^3: 1 + 2 + 4 + 8 = 15 (0b1111)."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 0;
    while (++i < 4) {
        printf("%d ", i);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 2 3 ", "0 1 2 3 ", "1 2 3 4 ", "0 1 2 "],
    answer: 0,
    explanation: "++i incrementa antes de comparar: 1 < 4 (imprime 1), 2 < 4 (2), 3 < 4 (3), 4 < 4 (falso)."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 5, f = 1;
    do {
        f *= n;
    } while (--n > 2);
    printf("%d", f);
    exit(EXIT_SUCCESS);
}
`,
    options: ["120", "20", "24", "60"],
    answer: 3,
    practice: true,
    explanation: "El cuerpo ejecuta primero con n = 5 (f = 5). Luego --n da 4 > 2 (f = 20). Luego n = 3 > 2 (f = 60). Al llegar a n = 2 la condición es falsa y termina con f = 60."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 10;
    while (i > 0) {
        i /= 3;
        printf("%d ", i);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["3 1", "3 1 0", "10 3 1 0", "3 2 1 0"],
    answer: 1,
    practice: true,
    explanation: "División entera: 10 / 3 = 3, luego 3 / 3 = 1 y finalmente 1 / 3 = 0. Cada valor se muestra en pantalla tras dividir y el bucle termina cuando i llega a 0."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 5;
    do {
        printf("%d", i);
    } while (i-- > 5);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "54", "4", "Bucle infinito"],
    answer: 0,
    explanation: "Imprime 5; luego i-- > 5 evalúa 5 > 5 (falso) y decrementa i a 4, terminando el ciclo."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    for (int i = 0; i < 6; i++) {
        if (i == 3) break;
        printf("%d", i);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["012", "0123", "01245", "012345"],
    answer: 0,
    explanation: "Cuando i vale 3, break interrumpe el ciclo inmediatamente antes de imprimir."
  },
  {
    topic: "Bucles",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 1, b = 1, c;
    for (int i = 0; i < 3; i++) {
        c = a + b;
        a = b;
        b = c;
    }
    printf("%d", b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "3", "8", "2"],
    answer: 0,
    explanation: "Genera términos de Fibonacci: (1,1) -> 2 -> 3 -> 5."
  },
  {
    topic: "Bucles",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 10;
    for (; i > 7; i--) {
        printf("%d", i);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["1098", "10987", "987", "Error de compilación"],
    answer: 0,
    explanation: "La sección de inicialización del for puede omitirse si la variable ya fue inicializada antes."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i, j;
    for (i = 0; i < 3; i++) {
        for (j = 0; j < 3; j++) {
            if (j == i) break;
            printf("%d%d ", i, j);
        }
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["01 02 12", "10 20 21", "00 01 02", "10 20 21 22"],
    answer: 1,
    practice: true,
    explanation: "break solo detiene el bucle interno. Para i = 0 corta de inmediato. Para i = 1 muestra en pantalla 10 y corta en j = 1. Para i = 2 muestra en pantalla 20 y 21 y corta en j = 2."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 0;
    while (i < 3) {
        printf("%d", i);
        i++;
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["012", "123", "0123", "000"],
    answer: 0,
    explanation: "Imprime 0, 1 y 2; cuando i alcanza 3, i < 3 es falso y el ciclo termina."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i, x = 0;
    for (i = 1; i <= 100; i *= 2)
        x++;
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["6", "8", "7", "50"],
    answer: 2,
    practice: true,
    explanation: "i toma los valores 1, 2, 4, 8, 16, 32, 64 (7 valores en total). El siguiente valor 128 supera 100 y detiene el ciclo."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 5;
    while (i--)
        printf("%d ", i);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5 4 3 2 1", "4 3 2 1", "5 4 3 2 1 0", "4 3 2 1 0"],
    answer: 3,
    explanation: "i-- evalúa el valor anterior y luego decrementa i. Las evaluaciones del 5 al 1 son verdaderas y muestran en pantalla 4 3 2 1 0. Cuando evalúa 0, el ciclo termina."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i, j, c = 0;
    for (i = 0; i < 4; i++)
        for (j = i; j < 4; j++)
            c++;
    printf("%d", c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["16", "6", "12", "10"],
    answer: 3,
    practice: true,
    explanation: "El bucle interno parte desde j = i: ejecuta 4 veces para i=0, 3 para i=1, 2 para i=2 y 1 para i=3. Total: 4 + 3 + 2 + 1 = 10."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 1;
    while (i <= 3)
        printf("%d ", i);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 2 3", "1 2", "Error", "1 1 1 1 ..."],
    answer: 3,
    explanation: "i nunca se incrementa dentro del ciclo, así que i <= 3 siempre es verdadero. Muestra en pantalla 1 indefinidamente (bucle infinito)."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i;
    for (i = 0; i < 5; i++) {
        if (i == 2) continue;
        if (i == 4) break;
        printf("%d ", i);
    }
    printf("%d", i);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0 1 3 5", "0 1 2 3 4", "0 1 3 4", "0 1 3"],
    answer: 2,
    practice: true,
    explanation: "i = 2 se salta con continue. Cuando i llega a 4, break detiene el ciclo antes de mostrar en pantalla, dejando i = 4. Muestra 0 en pantalla 1 3 dentro del bucle y luego 4 al salir."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 0;
    for (; i < 3; printf("%d ", i), i++);
    printf("%d", i);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 2 3 3", "0 1 2 2", "0 1 2", "0 1 2 3"],
    answer: 3,
    practice: true,
    explanation: "El cuerpo del ciclo está vacío por el punto y coma. La tercera cláusula del for se ejecuta tras cada iteración, mostrando en pantalla 0, 1, 2 e incrementando i. Al finalizar, i vale 3 y se muestra en pantalla al final."
  },
  {
    topic: "Bucles",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int c = 0;
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 2; j++) {
            c++;
        }
    }
    printf("%d", c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["6", "5", "3", "2"],
    answer: 0,
    explanation: "Un ciclo externo de 3 iteraciones por uno interno de 2 iteraciones ejecuta el cuerpo 3 * 2 = 6 veces."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i;
    for (i = 0; i < 3; i++);
    printf("%d", i);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3", "0", "2", "Error"],
    answer: 0,
    explanation: "Hay un punto y coma después del for, así que el cuerpo está vacío. El ciclo avanza hasta que i llega a 3, y luego printf muestra en pantalla 3."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 10, bits = 0;
    for (; n; n >>= 1) {
        bits += n & 1;
    }
    printf("%d", bits);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "4", "10", "1"],
    answer: 0,
    explanation: "Cuenta los bits en 1 de 10 (0b1010) desplazando a la derecha hasta que n sea 0: 2 bits."
  },
  {
    topic: "Bucles",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 0;
    while (1) {
        i++;
        if (i == 4) break;
    }
    printf("%d", i);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "3", "Bucle infinito", "0"],
    answer: 0,
    explanation: "while(1) crea un ciclo infinito controlado internamente mediante la condición de salida if (i == 4) break;."
  },
  {
    topic: "Bucles",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 4, y = 0;
    while (x >= 0) {
        if (x == y)
            break;
        else
            printf("%d %d ", x, y);
        x--;
        y++;
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["4 0 3 1 2 2", "4 0", "3 1", "4 0 3 1"],
    answer: 3,
    explanation: "Iteración 1: x=4, y=0, muestra en pantalla 4 0. Iteración 2: x=3, y=1, muestra en pantalla 3 1. Iteración 3: x=2, y=2, son iguales, así que break detiene el ciclo. Salida: 4 0 3 1."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    for (int i = 3; i > 0; i--) {
        printf("%d ", i);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["3 2 1 ", "3 2 1 0 ", "2 1 0 ", "1 2 3 "],
    answer: 0,
    explanation: "El ciclo decrece desde 3 hasta 1; cuando i llega a 0 la condición i > 0 es falsa."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i;
    for (i = 0; i < 5; i++);
    printf("%d", i);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "5", "0", "Error"],
    answer: 1,
    explanation: "Hay un punto y coma después del for, por lo que el cuerpo del ciclo está vacío. El bucle avanza hasta que i vale 5, y luego printf muestra en pantalla 5."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 0, s = 0;
    while (i++ < 4)
        s += i;
    printf("%d %d", i, s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4 10", "5 10", "5 6", "4 6"],
    answer: 1,
    practice: true,
    explanation: "La condición i++ < 4 compara primero e incrementa después, así que dentro del bucle i vale 1, 2, 3, 4 (s = 10). En la última comparación 4 < 4 es falso, pero i igualmente incrementa a 5."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 5;
    do {
        printf("%d", i);
    } while (i < 5);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "55", "5", "56"],
    answer: 2,
    explanation: "Un ciclo do-while siempre se ejecuta al menos una vez. Muestra en pantalla 5, luego 5 < 5 es falso y termina."
  },
  {
    topic: "Bucles",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 1234, r = 0;
    while (n > 0) {
        r = r * 10 + n % 10;
        n = n / 10;
    }
    printf("%d", r);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1234", "10", "4321", "4"],
    answer: 2,
    explanation: "n % 10 extrae el último dígito y n / 10 lo elimina. Cada dígito se agrega a r en orden inverso, transformando 1234 en 4321."
  },
  {
    topic: "Bucles",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 4;
    while (i--)
        printf("%d ", i);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4 3 2 1", "3 2 1", "4 3 2 1 0", "3 2 1 0"],
    answer: 3,
    explanation: "i-- evalúa el valor anterior y luego decrementa i. Las evaluaciones 4, 3, 2, 1 son verdaderas y muestran en pantalla 3, 2, 1, 0. Al evaluar 0 el ciclo se detiene."
  },
  {
    topic: "Bucles",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 3;
    while (i--);
    printf("%d", i);
    exit(EXIT_SUCCESS);
}
`,
    options: ["0", "-1", "3", "Bucle infinito"],
    answer: 1,
    explanation: "El cuerpo del ciclo está vacío por el punto y coma. Cuando la condición evalúa 0 el bucle termina, pero i-- igualmente decrementa una vez más, dejando i en -1."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 0;
    for (int i = 0; i < 5; i++) {
        x += (i & 1);
    }
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "3", "5", "10"],
    answer: 0,
    explanation: "(i & 1) vale 1 para impares (1, 3) y 0 para pares (0, 2, 4), sumando 2."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i, j, k = 0;
    for (i = 0, j = 10; i < j; i += 2, j -= 2)
        k++;
    printf("%d %d %d", i, j, k);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5 5 3", "6 4 3", "6 4 2", "4 6 2"],
    answer: 1,
    practice: true,
    explanation: "Los pares (i, j) evaluados son (0, 10), (2, 8) y (4, 6), todos cumpliendo i < j (k = 3). Luego i = 6 y j = 4, donde 6 < 4 es falso."
  },
  {
    topic: "Bucles",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 456, digitos = 0;
    while (n != 0) {
        n /= 10;
        digitos++;
    }
    printf("%d", digitos);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3", "4", "6", "0"],
    answer: 0,
    explanation: "Dividir sucesivamente entre 10 elimina un dígito por iteración: 456 -> 45 -> 4 -> 0 (3 pasos)."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int c = 0;
    for (int i = 0; i < 10; i += 2) {
        c++;
    }
    printf("%d", c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "10", "4", "6"],
    answer: 0,
    explanation: "i toma los valores pares 0, 2, 4, 6, 8: se ejecuta 5 veces."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i = 0;
    do {
        i++;
    } while (i < 4);
    printf("%d", i);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "3", "5", "0"],
    answer: 0,
    explanation: "El bucle incrementa i hasta que i < 4 deja de cumplirse, lo que ocurre cuando i = 4."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 5, product = 1;
    for (int i = 1; i < n; i++) {
        product = product * i;
    }
    printf("%d", product);
    exit(EXIT_SUCCESS);
}
`,
    options: ["120", "6", "24", "0"],
    answer: 2,
    explanation: "La condición es i < n, así que i toma los valores 1, 2, 3, 4 (no 5). product = 1 * 2 * 3 * 4 = 24."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i;
    for (i = 0; i < 5; i++) {
        if (i == 2) continue;
        printf("%d", i);
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["01234", "013", "0134", "0124"],
    answer: 2,
    explanation: "continue omite el resto del cuerpo del ciclo en esa iteración. Así que el 2 no se muestra en pantalla y la salida es 0134."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 1;
    for (int i = 0; i < 3; i++) {
        switch (i) {
            case 0: x += 2; break;
            case 1: x *= 3; break;
            case 2: x -= 1; break;
        }
    }
    printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["8", "9", "6", "5"],
    answer: 0,
    explanation: "break dentro de switch solo sale del switch, no del ciclo for: x = 1 -> 3 -> 9 -> 8."
  },
  {
    topic: "Bucles",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int p = 1;
    for (int i = 0; i < 4; i++) {
        p <<= 1;
    }
    printf("%d", p);
    exit(EXIT_SUCCESS);
}
`,
    options: ["16", "8", "4", "32"],
    answer: 0,
    explanation: "Desplazar 1 bit a la izquierda 4 veces equivale a 1 * 2^4 = 16."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int c = 0;
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= 3; j++) {
            if (i + j == 4) continue;
            c++;
        }
    }
    printf("%d", c);
    exit(EXIT_SUCCESS);
}
`,
    options: ["6", "9", "7", "8"],
    answer: 0,
    explanation: "De las 9 combinaciones, se omiten las 3 donde i + j == 4: (1,3), (2,2) y (3,1), quedando 6."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 12, b = 18;
    while (a != b) {
        if (a > b) a -= b;
        else b -= a;
    }
    printf("%d", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["6", "12", "18", "3"],
    answer: 0,
    explanation: "Algoritmo de Euclides por restas sucesivas para el MCD: (12,18) -> (12,6) -> (6,6)."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int i, sum = 0;
    for (i = 0; i < 10; i++) {
        if (i % 3) continue;
        sum += i;
    }
    printf("%d", sum);
    exit(EXIT_SUCCESS);
}
`,
    options: ["45", "27", "12", "18"],
    answer: 3,
    practice: true,
    explanation: "i % 3 es distinto de cero para los números no divisibles por 3, por lo que se omiten. Solo se suman los múltiplos de 3: 0 + 3 + 6 + 9 = 18."
  },
  {
    topic: "Bucles",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int j;

int main() {
    while (j <= 10) {
        printf("%d ", j);
        j = j + 1;
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 2 3 ... 10", "Valores basura", "Error de compilación", "0 1 2 ... 10"],
    answer: 3,
    explanation: "j es una variable global, y las variables globales se inicializan automáticamente en 0. Por lo tanto, el ciclo muestra en pantalla 0 1 2 ... 10."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    heading: "¿Cuántas veces se muestra en pantalla Hello?",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    for (int i = 1; i <= 10; i = i + 3) {
        printf("Hello\\n");
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["3 veces", "4 veces", "5 veces", "10 veces"],
    answer: 1,
    explanation: "i toma los valores 1, 4, 7, 10. Son 4 valores, por lo que Hello se muestra en pantalla 4 veces."
  },
  {
    topic: "Bucles",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int s = 0;
    for (int i = 1; i <= 5; i++) {
        if (i % 2 == 0) continue;
        s += i;
    }
    printf("%d", s);
    exit(EXIT_SUCCESS);
}
`,
    options: ["9", "15", "6", "5"],
    answer: 0,
    explanation: "continue omite los números pares (2 y 4), sumando solo los impares: 1 + 3 + 5 = 9."
  },
  {
    topic: "Bucles",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int k = 0;
    for (int i = 10; i > 0; i /= 2) {
        k++;
    }
    printf("%d", k);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "5", "3", "10"],
    answer: 0,
    explanation: "i toma los valores 10, 5, 2, 1 y luego 1/2 = 0 detiene el bucle (4 iteraciones)."
  }
);
