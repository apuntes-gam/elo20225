/*
  TÓPICO: Condicionales (If-Else / Switch) (50 preguntas) — ELO20225
  Para agregar una nueva pregunta a este tópico, pega un nuevo bloque { ... },
  al inicio de questions.push(...) y se integrará automáticamente al cuestionario.
*/
questions.push(
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 2, b = 3, c = 4;
    if (a < b < c)
        printf("Si");
    else
        printf("No");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Si", "No", "Error de compilación", "No muestra nada"],
    answer: 0,
    explanation: "a < b se evalúa a 1 (verdadero), y luego 1 < 4 también es verdadero, mostrando Si."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5, b = 10;
    if (a == 5)
        a = 10;
    if (a == 10)
        b = 20;
    printf("%d %d", a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10 20", "10 10", "5 20", "5 10"],
    answer: 0,
    explanation: "Son dos if secuenciales: el primero cambia 'a' a 10 y el segundo evalúa la nueva 'a' cambiando 'b' a 20."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 0, b = 0;
    if (++a || ++b)
        printf("%d %d", a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 0", "1 1", "0 1", "0 0"],
    answer: 0,
    explanation: "++a incrementa 'a' a 1 (verdadero) y el cortocircuito de || evita ejecutar ++b."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5, b = 10;
    if (a == 5)
        a = 10;
    else if (a == 10)
        b = 20;
    printf("%d %d", a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10 10", "10 20", "5 20", "5 10"],
    answer: 0,
    explanation: "Al ser else if, la segunda rama es mutuamente excluyente con la primera y no se ejecuta."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 2, y = 2;
    switch (x) {
        case y: printf("Igual"); break;
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación", "Igual", "No muestra nada", "2"],
    answer: 0,
    explanation: "Las etiquetas case exigen expresiones constantes conocidas en tiempo de compilación; una variable 'y' no es válida."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 3;
    switch (x + 1) {
        case 3: printf("Tres"); break;
        case 4: printf("Cuatro"); break;
        default: printf("Otro");
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["Cuatro", "Tres", "Otro", "Error de compilación"],
    answer: 0,
    explanation: "La expresión del switch (x + 1) se evalúa a 4, coincidiendo con case 4."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5;
    if (a = 10) {
        printf("Yes");
    } else {
        printf("No");
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["Yes", "No", "Error de compilación", "Comportamiento indefinido"],
    answer: 0,
    explanation: "a = 10 es una asignación, no una comparación. a pasa a valer 10, que es distinto de cero (verdadero), así que se muestra en pantalla Yes."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 1, b = 2, c = 3;
    if (a == 1)
        if (b == 3)
            printf("1");
        else if (c == 3)
            printf("2");
    else
        printf("3");
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "3", "1", "23"],
    answer: 0,
    explanation: "b == 3 es falso, pero el else if interno evalúa c == 3 (verdadero), mostrando 2."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 2;
    switch (x) {
        case 1:
        case 2:
        case 3:
            printf("Bajo");
            break;
        default:
            printf("Alto");
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["Bajo", "Alto", "No muestra nada", "Error de compilación"],
    answer: 0,
    explanation: "Apilar etiquetas case sin break permite agrupar múltiples valores hacia un mismo bloque de código."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 5;
    if (x > 10);
        printf("Hello");
    exit(EXIT_SUCCESS);
}
`,
    options: ["No muestra nada en pantalla", "Hello", "Error de compilación", "Valor basura"],
    answer: 1,
    explanation: "El punto y coma después de if (x > 10) cierra el if con una instrucción vacía. printf(\"Hello\") queda fuera y siempre se ejecuta."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 4;
    switch (x & 1) {
        case 0: printf("Par"); break;
        case 1: printf("Impar"); break;
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["Par", "Impar", "0", "4"],
    answer: 0,
    explanation: "La máscara x & 1 aísla el bit menos significativo (0 para números pares), entrando a case 0."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int c = 2;
    switch (c) {
        case 1: printf("A");
        case 2: printf("B");
        case 3: printf("C"); break;
        case 4: printf("D");
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["BC", "B", "BCD", "ABCD"],
    answer: 0,
    explanation: "Entra en case 2, cae en cascada hacia case 3 y allí se detiene gracias al break: BC."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 12;
    if (x < 5 || x > 10)
        printf("Fuera");
    else
        printf("Dentro");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Fuera", "Dentro", "Error", "No muestra nada"],
    answer: 0,
    explanation: "12 > 10 es verdadero, por lo que la disyunción || se cumple y muestra Fuera."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 4, b = 7;
    if (a < b && b < 10)
        printf("OK");
    else
        printf("FAIL");
    exit(EXIT_SUCCESS);
}
`,
    options: ["OK", "FAIL", "OKFAIL", "Error"],
    answer: 0,
    explanation: "Ambas condiciones (4 < 7 y 7 < 10) son verdaderas, por lo que && resulta verdadero."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5, b = 3, c = 2;
    if (a > b > c)
        printf("Si");
    else
        printf("No");
    exit(EXIT_SUCCESS);
}
`,
    options: ["No", "Si", "Error de compilación", "No muestra nada"],
    answer: 0,
    explanation: "(5 > 3) vale 1, y luego 1 > 2 es falso (0), por lo que ejecuta la rama else."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 4;
    if (!(x % 2))
        printf("Par");
    else
        printf("Impar");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Par", "Impar", "0", "Error"],
    answer: 0,
    explanation: "4 % 2 es 0 (falso), y negarlo con ! produce 1 (verdadero), mostrando Par."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 2;
    switch (x) {
        case 1: printf("One"); break;
        case 2: printf("Two"); break;
        case 1: printf("Uno"); break;
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["Two", "One", "Error de compilación", "TwoUno"],
    answer: 2,
    explanation: "Dos etiquetas case no pueden tener el mismo valor. case 1 está repetido, por lo que el compilador arroja un error de valor de caso duplicado ('duplicate case value')."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 1;
    switch (x) {
        case 1: {
            int y = 5;
            printf("%d", y * 2);
            break;
        }
        case 2:
            printf("0");
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "0", "5", "Error de compilación"],
    answer: 0,
    explanation: "Con llaves { } dentro del case 1 se define un ámbito local válido para 'y'."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10;
    if ((x -= 10))
        printf("No cero");
    else
        printf("Cero");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Cero", "No cero", "10", "Error"],
    answer: 0,
    explanation: "La asignación compuesta x -= 10 deja x = 0 y evalúa a 0 (falso), ejecutando el else."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    if (-1 && 0.5) printf("A");
    if (!-1 || 0) printf("B");
    printf("C");
    exit(EXIT_SUCCESS);
}
`,
    options: ["ABC", "AC", "C", "A"],
    answer: 1,
    practice: true,
    explanation: "En C, todo valor distinto de cero es verdadero. -1 y 0.5 son verdaderos, así que muestra en pantalla A. !-1 es 0 y 0 || 0 es 0, omitiendo B. C siempre se muestra en pantalla."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int temp = 35;
    if (temp > 30)
        printf("Ventilador ON");
    else
        printf("Ventilador OFF");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Ventilador ON", "Ventilador OFF", "Error", "No muestra nada"],
    answer: 0,
    explanation: "35 > 30 es verdadero, ejecutando la primera rama del condicional."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = -5;
    if (x)
        printf("Verdadero");
    else
        printf("Falso");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Verdadero", "Falso", "-5", "Error"],
    answer: 0,
    explanation: "En C, cualquier número distinto de cero (incluidos los negativos) se evalúa como verdadero."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 7;
    if (x > 20)
        printf("Hello");
    else
        printf("World");
    exit(EXIT_SUCCESS);
}
`,
    options: ["World", "Hello", "HelloWorld", "Error de compilación"],
    answer: 0,
    explanation: "7 > 20 es falso, por lo que se ejecuta la rama else y muestra en pantalla World."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 5;
    if (x = 0)
        printf("Like ");
    else
        printf("Follow");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Follow", "Like", "Error", "Like Follow"],
    answer: 0,
    explanation: "x = 0 es una asignación, no una comparación. Asigna 0 a x, y 0 equivale a falso, por lo que la rama else muestra en pantalla Follow."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 0;
    if (x)
        printf("Si");
    else
        printf("No");
    exit(EXIT_SUCCESS);
}
`,
    options: ["No", "Si", "0", "Error"],
    answer: 0,
    explanation: "En C, el valor 0 se evalúa como falso en una condición."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5, b = 5;
    if (a == b) {
        int a = 10;
        printf("%d ", a);
    }
    printf("%d", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10 10", "5 5", "5 10", "10 5"],
    answer: 3,
    practice: true,
    explanation: "La variable a declarada dentro de las llaves es local a ese bloque y oculta temporalmente a la externa. Muestra en pantalla 10 adentro, y al salir la a externa sigue valiendo 5."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int op = 3;
    switch (op) {
        case 1: printf("Uno"); break;
        case 2: printf("Dos"); break;
        default: printf("Otro"); break;
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["Otro", "Uno", "Dos", "No muestra nada"],
    answer: 0,
    explanation: "Como op = 3 no coincide con case 1 ni case 2, se ejecuta la etiqueta default."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    float x = 2.0;
    switch (x) {
        case 2: printf("Dos"); break;
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error de compilación", "Dos", "No muestra nada", "0"],
    answer: 0,
    explanation: "La expresión de control de un switch en C debe ser de tipo entero (int, char, enum); no admite float ni double."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int nota = 55;
    if (nota >= 70)
        printf("A");
    else if (nota >= 50)
        printf("B");
    else
        printf("C");
    exit(EXIT_SUCCESS);
}
`,
    options: ["B", "A", "C", "BC"],
    answer: 0,
    explanation: "55 >= 70 es falso, pero 55 >= 50 es verdadero, entrando en la rama else if."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    char cmd = 'S';
    switch (cmd) {
        case 'S': printf("Start"); break;
        case 'P': printf("Stop"); break;
        default: printf("Err");
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["Start", "Stop", "Err", "Error de compilación"],
    answer: 0,
    explanation: "En C, switch acepta expresiones de tipo entero, incluyendo char ('S')."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 1;
    switch (x) {
        int a = 5;
        case 1:
            printf("%d", a);
            break;
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["Valor basura / indeterminado", "5", "0", "Error de compilación"],
    answer: 0,
    explanation: "Dentro de un switch, las declaraciones antes del primer case reservan espacio pero su inicialización (= 5) es saltada por el salto al case."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 2;
    switch (n) {
        case 1: printf("One ");
        case 2: printf("Two ");
        case 3: printf("Three ");
        default: printf("Done");
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["Two", "Two Three", "Two Three Done", "Done"],
    answer: 2,
    explanation: "No hay sentencias break, así que al coincidir case 2 se ejecutan en cascada (fall-through) todos los casos siguientes. Salida: Two Three Done."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 15;
    if (n % 3 == 0)
        printf("Fizz");
    if (n % 5 == 0)
        printf("Buzz");
    else
        printf("%d", n);
    exit(EXIT_SUCCESS);
}
`,
    options: ["FizzBuzz", "Fizz15", "FizzBuzz15", "15"],
    answer: 0,
    practice: true,
    explanation: "15 es divisible por 3, mostrando en pantalla Fizz. El segundo if es independiente: 15 también es divisible por 5, por lo que muestra en pantalla Buzz y omite el else."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 2;
    switch (x) {
        case 1: printf("1"); break;
        if (0) {
            case 2: printf("2"); break;
        }
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "No muestra nada", "Error de compilación", "1"],
    answer: 0,
    explanation: "En C, switch realiza un salto directo a la etiqueta case 2 incluso si está anidada dentro de un bloque if(0) (base del dispositivo de Duff)."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 5;
    if (x == 3);
        printf("A");
    printf("B");
    exit(EXIT_SUCCESS);
}
`,
    options: ["AB", "B", "A", "No muestra nada en pantalla"],
    answer: 0,
    practice: true,
    explanation: "El punto y coma justo después del if hace que su cuerpo sea vacío. Por lo tanto printf(\"A\") siempre se ejecuta, seguido de printf(\"B\")."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 0, b = 1;
    if (a)
        if (b) printf("1");
    else printf("2");
    printf("3");
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "2", "23", "3"],
    answer: 3,
    explanation: "else siempre se asocia al if más cercano, que es if (b), no if (a). Como a vale 0, todo el bloque interno se omite y solo se muestra en pantalla 3."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 5;
    if (x = 10)
        printf("%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Error", "5", "0", "10"],
    answer: 3,
    explanation: "x = 10 es asignación, no comparación. x pasa a valer 10, que es distinto de cero (verdadero), por lo que printf muestra en pantalla 10."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 0;
    if (x = 0)
        printf("A");
    else
        printf("B");
    exit(EXIT_SUCCESS);
}
`,
    options: ["A", "B", "AB", "Error de compilación"],
    answer: 1,
    practice: true,
    explanation: "x = 0 es una asignación, no una comparación. El resultado de la asignación es 0 (falso), por lo que se ejecuta la rama else y muestra en pantalla B."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 2, b = 3;
    if (a > b)
        printf("A");
        printf("B");
    exit(EXIT_SUCCESS);
}
`,
    options: ["B", "AB", "A", "No muestra nada"],
    answer: 0,
    explanation: "Sin llaves { }, solo la primera sentencia (printf(\"A\")) pertenece al if; printf(\"B\") siempre se ejecuta."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 5;
    switch (x) {
        default: printf("Def ");
        case 1: printf("Uno"); break;
    }
    exit(EXIT_SUCCESS);
}
`,
    options: ["Def Uno", "Def ", "Uno", "Error de compilación"],
    answer: 0,
    explanation: "default puede ubicarse antes de un case; como no tiene break, continúa ejecutando case 1 (fall-through)."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10;
    if (x > 5 && x < 15) printf("A");
    if (x > 8) printf("B");
    else printf("C");
    printf("D");
    exit(EXIT_SUCCESS);
}
`,
    options: ["ABD", "AB", "ABCD", "AD"],
    answer: 0,
    practice: true,
    explanation: "Son dos sentencias if independientes. La primera es verdadera y muestra en pantalla A. La segunda también es verdadera y muestra en pantalla B, omitiendo su else (C). Al final se muestra en pantalla D."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 1, b = 0;
    if (a)
        if (b)
            printf("A");
        else
            printf("B");
    exit(EXIT_SUCCESS);
}
`,
    options: ["A", "AB", "B", "No muestra nada en pantalla"],
    answer: 2,
    practice: true,
    explanation: "Un else siempre pertenece al if más cercano (if (b)). Como a es verdadero y b es falso, se ejecuta la rama else y muestra en pantalla B."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 5;
    if (x > 3)
        if (x > 10) printf("Big ");
        else printf("Medium ");
    printf("End");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Big End", "End", "Medium End", "Medium"],
    answer: 2,
    practice: true,
    explanation: "x > 3 es verdadero, evaluando el if interno. Como x > 10 es falso, su else muestra en pantalla Medium. El último printf está fuera del condicional y siempre muestra en pantalla End."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 10, b = 20;
    if (a > 5)
        if (b < 15)
            printf("1");
        else
            printf("2");
    else
        printf("3");
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "1", "3", "23"],
    answer: 0,
    explanation: "a > 5 es verdadero y b < 15 es falso, por lo que se ejecuta el else interno mostrando 2."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 15;
    if (x > 10)
        printf("A");
    else;
        printf("B");
    exit(EXIT_SUCCESS);
}
`,
    options: ["AB", "A", "B", "Error de compilación"],
    answer: 0,
    explanation: "El punto y coma después de else crea una sentencia vacía. Así que printf(\"B\") no pertenece al else y siempre se ejecuta. x > 10 es verdadero (muestra en pantalla A) y luego muestra en pantalla B: AB."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 0, b = 0;
    if (a++ && ++b)
        printf("V");
    printf("%d %d", a, b);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 0", "V1 0", "0 0", "1 1"],
    answer: 0,
    explanation: "a++ entrega 0 (falso), incrementa 'a' a 1, y el cortocircuito de && omite ++b y el cuerpo del if."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 5;
    if (x > 10);
        printf("A");
    else
        printf("B");
    exit(EXIT_SUCCESS);
}
`,
    options: ["B", "Error de compilación", "A", "AB"],
    answer: 1,
    explanation: "El punto y coma después de if (x > 10) cierra el if. printf(\"A\") queda como una sentencia independiente, por lo que else queda huérfano sin if asociado y produce un error de compilación."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5;
    if (a > 3 || a++ < 2)
        printf("%d", a);
    exit(EXIT_SUCCESS);
}
`,
    options: ["6", "4", "No muestra nada en pantalla", "5"],
    answer: 3,
    practice: true,
    explanation: "|| aplica evaluación en cortocircuito: como a > 3 ya es verdadero, a++ < 2 no se evalúa y a permanece en 5."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int a = 5;
    printf("%d", a > 3 ? a < 10 ? 1 : 2 : 3);
    exit(EXIT_SUCCESS);
}
`,
    options: ["2", "1", "3", "5"],
    answer: 1,
    practice: true,
    explanation: "a > 3 es verdadero, por lo que se evalúa el operador ternario interno a < 10 ? 1 : 2. Como a < 10 es verdadero, el resultado es 1."
  },
  {
    topic: "Condicionales (If-Else / Switch)",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 0;
    if (x++ ? 1 : 0)
        printf("A:%d", x);
    else
        printf("B:%d", x);
    exit(EXIT_SUCCESS);
}
`,
    options: ["B:1", "A:1", "B:0", "A:0"],
    answer: 0,
    explanation: "x++ entrega 0 (falso) al operador ternario y luego incrementa x a 1, por lo que entra al else con x = 1."
  }
);
