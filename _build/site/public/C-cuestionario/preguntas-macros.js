/*
  TÓPICO: Macros (50 preguntas) — ELO20225
  Para agregar una nueva pregunta a este tópico, pega un nuevo bloque { ... },
  al inicio de questions.push(...) y se integrará automáticamente al cuestionario.
*/
questions.push(
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define MIN(a, b) ((a) < (b) ? (a) : (b))

int main() {
    int x = 12, y = 7;
    printf("%d", MIN(x, y));
    exit(EXIT_SUCCESS);
}
`,
    options: ["12", "7", "1", "0"],
    answer: 1,
    explanation: "Con variables simples sin efectos secundarios, MIN(x, y) evalúa ((12) < (7) ? (12) : (7)) y retorna el menor valor: 7."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define SET_BIT(reg, b) ((reg) |= (1U << (b)))

int main() {
    unsigned int reg = 0;
    SET_BIT(reg, 2);
    printf("%u", reg);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "2", "1", "8"],
    answer: 0,
    explanation: "SET_BIT(reg, 2) activa el bit 2 (1 << 2 = 4) mediante OR bit a bit, práctica habitual en registros de hardware."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define RESTA(a, b) ((a) - (b))

int main() {
    printf("%d", RESTA(10, 3 + 2));
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "9", "10", "7"],
    answer: 0,
    explanation: "Los paréntesis alrededor de (b) aseguran que 3 + 2 se evalúe como 5 antes de restar: 10 - 5 = 5."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define PIN_LED 13

int main() {
    int pin = PIN_LED;
    printf("%d", pin);
    exit(EXIT_SUCCESS);
}
`,
    options: ["13", "0", "PIN_LED", "Error de compilación"],
    answer: 0,
    explanation: "El preprocesador sustituye PIN_LED por 13 antes de compilar."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define ES_POSITIVO(x) ((x) > 0)

int main() {
    printf("%d %d", ES_POSITIVO(5), ES_POSITIVO(-2));
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 0", "5 -2", "1 1", "0 1"],
    answer: 0,
    explanation: "ES_POSITIVO(5) evalúa a 1 (verdadero) y ES_POSITIVO(-2) evalúa a 0 (falso)."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define ABS(x) ((x) < 0 ? -(x) : (x))

int main() {
    int a = -15;
    printf("%d", ABS(a));
    exit(EXIT_SUCCESS);
}
`,
    options: ["-15", "15", "0", "Error de compilación"],
    answer: 1,
    explanation: "ABS(-15) evalúa ((-15) < 0 ? -(-15) : (-15)), retornando el valor absoluto 15."
  },
  {
    topic: "Macros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define CUADRADO(x) ((x) * (x))

int main() {
    int a = 4;
    printf("%d", CUADRADO(a + 1));
    exit(EXIT_SUCCESS);
}
`,
    options: ["25", "9", "16", "17"],
    answer: 0,
    explanation: "Al pasar una expresión sin efectos secundarios (a + 1), la macro bien parentizada calcula ((4 + 1) * (4 + 1)) = 25."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define MODO_DEBUG 1

int main() {
#if MODO_DEBUG
    printf("Debug ON");
#else
    printf("Debug OFF");
#endif
    exit(EXIT_SUCCESS);
}
`,
    options: ["Debug ON", "Debug OFF", "Debug ONDebug OFF", "Error de compilación"],
    answer: 0,
    explanation: "La directiva #if evalúa MODO_DEBUG en tiempo de preprocesamiento; como es 1, solo compila printf(\"Debug ON\")."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define TRIPLE(x) ((x) * 3)

int main() {
    printf("%d", TRIPLE(2 + 1));
    exit(EXIT_SUCCESS);
}
`,
    options: ["9", "5", "7", "6"],
    answer: 0,
    explanation: "Gracias a los paréntesis en ((x) * 3), TRIPLE(2 + 1) evalúa ((2 + 1) * 3) = 9."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define ARRAY_LEN(arr) (sizeof(arr) / sizeof((arr)[0]))

int main() {
    int datos[] = {10, 20, 30, 40, 50};
    printf("%zu", ARRAY_LEN(datos));
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "20", "4", "1"],
    answer: 0,
    explanation: "ARRAY_LEN divide el total de bytes del arreglo (20) entre el tamaño de un elemento (4), obteniendo 5."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define READ_BIT(reg, b) (((reg) >> (b)) & 1U)

int main() {
    unsigned int reg = 6; // 0b110
    printf("%u %u", READ_BIT(reg, 0), READ_BIT(reg, 1));
    exit(EXIT_SUCCESS);
}
`,
    options: ["0 1", "1 0", "1 1", "0 0"],
    answer: 0,
    explanation: "En 6 (0b110), el bit 0 es 0 y el bit 1 es 1."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define SEGUNDOS_POR_MIN 60

int main() {
    int mins = 3;
    printf("%d", mins * SEGUNDOS_POR_MIN);
    exit(EXIT_SUCCESS);
}
`,
    options: ["180", "63", "60", "3"],
    answer: 0,
    explanation: "SEGUNDOS_POR_MIN se reemplaza por 60, resultando 3 * 60 = 180."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define TOGGLE_BIT(reg, b) ((reg) ^= (1U << (b)))

int main() {
    unsigned int reg = 5; // 0b101
    TOGGLE_BIT(reg, 0);
    printf("%u", reg);
    exit(EXIT_SUCCESS);
}
`,
    options: ["4", "5", "6", "1"],
    answer: 0,
    explanation: "XOR con (1 << 0) invierte el bit 0 de 0b101, convirtiéndolo en 0b100 = 4."
  },
  {
    topic: "Macros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define OFFSET_US 100
#define PERIODO_US (OFFSET_US * 5)

int main() {
    printf("%d", PERIODO_US / 2);
    exit(EXIT_SUCCESS);
}
`,
    options: ["250", "500", "100", "50"],
    answer: 0,
    explanation: "PERIODO_US se expande con paréntesis a (100 * 5) = 500, y al dividir por 2 da 250."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define MAX_MUESTRAS 10

int main() {
    int n = MAX_MUESTRAS * 2;
    printf("%d", n);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "20", "12", "Error de compilación"],
    answer: 1,
    explanation: "El preprocesador reemplaza MAX_MUESTRAS por 10 antes de compilar, por lo que n = 10 * 2 = 20."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define A_STR(x) #x

int main() {
    printf("%s", A_STR(ELO20225));
    exit(EXIT_SUCCESS);
}
`,
    options: ["ELO20225", "x", "Error de compilación", "0"],
    answer: 0,
    explanation: "El operador '#' del preprocesador (stringizing) convierte el argumento token ELO20225 en una cadena literal."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define VOLTAJE_REF 5
#define ADC_MAX 1023

int main() {
    int lectura = ADC_MAX;
    int v = (lectura * VOLTAJE_REF) / ADC_MAX;
    printf("%d", v);
    exit(EXIT_SUCCESS);
}
`,
    options: ["1023", "1", "5", "0"],
    answer: 2,
    explanation: "Al sustituir las constantes simbólicas definidas con #define, resulta (1023 * 5) / 1023 = 5."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define DOBLE(x) ((x) * 2)

int main() {
    printf("%d", DOBLE(3 + 4));
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "11", "14", "24"],
    answer: 2,
    explanation: "Gracias a los paréntesis en ((x) * 2), DOBLE(3 + 4) se expande a ((3 + 4) * 2) = 7 * 2 = 14."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define C_A_KELVIN(c) ((c) + 273)

int main() {
    printf("%d", C_A_KELVIN(25));
    exit(EXIT_SUCCESS);
}
`,
    options: ["298", "248", "273", "25"],
    answer: 0,
    explanation: "C_A_KELVIN(25) sustituye c por 25 y calcula ((25) + 273) = 298."
  },
  {
    topic: "Macros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define MASK_RANGO(inicio, ancho) (((1U << (ancho)) - 1U) << (inicio))

int main() {
    printf("%u", MASK_RANGO(1, 3));
    exit(EXIT_SUCCESS);
}
`,
    options: ["14", "7", "8", "6"],
    answer: 0,
    explanation: "(1 << 3) - 1 crea 3 bits en 1 (0b111 = 7) y al desplazar 1 bit a la izquierda produce 0b1110 = 14."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define CLAMP(x, lo, hi) ((x) < (lo) ? (lo) : ((x) > (hi) ? (hi) : (x)))

int main() {
    printf("%d %d", CLAMP(-5, 0, 100), CLAMP(120, 0, 100));
    exit(EXIT_SUCCESS);
}
`,
    options: ["0 100", "-5 120", "0 0", "100 0"],
    answer: 0,
    explanation: "CLAMP satura los valores fuera de [0, 100] a sus extremos inferior (0) y superior (100)."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define BAUD_RATE 115200L

int main() {
    printf("%ld", BAUD_RATE);
    exit(EXIT_SUCCESS);
}
`,
    options: ["115200", "0", "Error de compilación", "115"],
    answer: 0,
    explanation: "El sufijo L asegura que la constante 115200 tenga tipo long, evitando desbordamientos en microcontroladores de 16 bits."
  },
  {
    topic: "Macros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define UNIR_BYTES(hi, lo) ((((hi) & 0xFFU) << 8) | ((lo) & 0xFFU))

int main() {
    printf("%X", UNIR_BYTES(0xAB, 0xCD));
    exit(EXIT_SUCCESS);
}
`,
    options: ["ABCD", "CDAB", "AB", "178"],
    answer: 0,
    explanation: "Combina dos bytes de 8 bits en una palabra de 16 bits: (0xAB << 8) | 0xCD = 0xABCD."
  },
  {
    topic: "Macros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define ES_POTENCIA_DE_2(x) (((x) > 0) && (((x) & ((x) - 1)) == 0))

int main() {
    printf("%d %d", ES_POTENCIA_DE_2(16), ES_POTENCIA_DE_2(12));
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 0", "0 1", "1 1", "0 0"],
    answer: 0,
    explanation: "16 (0b10000) cumple x & (x - 1) == 0 (retorna 1), mientras que 12 (0b1100) no es potencia de 2 (retorna 0)."
  },
  {
    topic: "Macros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define BYTE_BAJO(w) ((w) & 0xFFU)
#define BYTE_ALTO(w) (((w) >> 8) & 0xFFU)

int main() {
    unsigned int palabra = 0x1234;
    printf("%X %X", BYTE_ALTO(palabra), BYTE_BAJO(palabra));
    exit(EXIT_SUCCESS);
}
`,
    options: ["12 34", "34 12", "1 2", "1234 0"],
    answer: 0,
    explanation: "BYTE_ALTO desplaza 8 bits a la derecha (0x12) y BYTE_BAJO enmascara los 8 bits inferiores (0x34)."
  },
  {
    topic: "Macros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define DIV_REDONDEO(n, d) (((n) + ((d) / 2)) / (d))

int main() {
    printf("%d %d", DIV_REDONDEO(7, 2), DIV_REDONDEO(8, 3));
    exit(EXIT_SUCCESS);
}
`,
    options: ["4 3", "3 2", "3 3", "4 2"],
    answer: 0,
    explanation: "DIV_REDONDEO implementa división entera con redondeo al más cercano: (7+1)/2 = 4 y (8+1)/3 = 3."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define SUMA(a, b) ((a) + (b))

int main() {
    printf("%d", SUMA(4, 6) * 2);
    exit(EXIT_SUCCESS);
}
`,
    options: ["16", "14", "20", "10"],
    answer: 2,
    explanation: "Los paréntesis externos en ((a) + (b)) aseguran que primero se sume 4 + 6 = 10 y luego se multiplique por 2, dando 20."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define LIMITE 10
#undef LIMITE
#define LIMITE 25

int main() {
    printf("%d", LIMITE);
    exit(EXIT_SUCCESS);
}
`,
    options: ["10", "25", "0", "Error de compilación"],
    answer: 1,
    explanation: "#undef elimina la definición previa de LIMITE, permitiendo redefinirlo limpiamente como 25 sin advertencias del compilador."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define ES_PAR(n) (((n) % 2) == 0)

int main() {
    if (ES_PAR(8))
        printf("Par");
    else
        printf("Impar");
    exit(EXIT_SUCCESS);
}
`,
    options: ["Par", "Impar", "1", "Error de compilación"],
    answer: 0,
    explanation: "ES_PAR(8) evalúa (((8) % 2) == 0), que es verdadero (1), por lo que muestra en pantalla Par."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>

int main() {
#ifndef BUFFER_SIZE
#define BUFFER_SIZE 64
#endif
    printf("%d", BUFFER_SIZE);
    exit(EXIT_SUCCESS);
}
`,
    options: ["64", "0", "Error de compilación", "BUFFER_SIZE"],
    answer: 0,
    explanation: "#ifndef define un valor por defecto (64) únicamente si BUFFER_SIZE no fue definido previamente."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define ANCHO 8
#define ALTO 4
#define AREA (ANCHO * ALTO)

int main() {
    printf("%d", AREA);
    exit(EXIT_SUCCESS);
}
`,
    options: ["32", "12", "84", "Error"],
    answer: 0,
    explanation: "Una macro puede referenciar otras macros definidas previamente: AREA se expande a (8 * 4) = 32."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define CUADRADO(x) ((x) * (x))

int main() {
    int r = CUADRADO(2 + 3);
    printf("%d", r);
    exit(EXIT_SUCCESS);
}
`,
    options: ["11", "25", "10", "13"],
    answer: 1,
    explanation: "Como el parámetro x está protegido con paréntesis, CUADRADO(2 + 3) se expande correctamente a ((2 + 3) * (2 + 3)) = 5 * 5 = 25."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define SALUDO "Hola ELO20225"

int main() {
    printf("%s", SALUDO);
    exit(EXIT_SUCCESS);
}
`,
    options: ["Hola ELO20225", "SALUDO", "Error de compilación", "0"],
    answer: 0,
    explanation: "Las macros también pueden representar cadenas literales que se sustituyen antes de compilar."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define VERSION 2

int main() {
#if VERSION == 1
    printf("V1");
#elif VERSION == 2
    printf("V2");
#else
    printf("Otra");
#endif
    exit(EXIT_SUCCESS);
}
`,
    options: ["V2", "V1", "Otra", "Error"],
    answer: 0,
    explanation: "#elif permite seleccionar bloques de compilación condicional según el valor de VERSION."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define SWAP_INT(a, b) do { int tmp = (a); (a) = (b); (b) = tmp; } while (0)

int main() {
    int x = 3, y = 9;
    if (1)
        SWAP_INT(x, y);
    printf("%d %d", x, y);
    exit(EXIT_SUCCESS);
}
`,
    options: ["9 3", "3 9", "9 9", "Error de compilación"],
    answer: 0,
    explanation: "Envolver una macro multi-sentencia en do { ... } while (0) permite usarla de forma segura dentro de un if sin llaves."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define PROMEDIO(a, b) (((a) + (b)) / 2)

int main() {
    printf("%d", PROMEDIO(10, 20));
    exit(EXIT_SUCCESS);
}
`,
    options: ["15", "20", "30", "10"],
    answer: 0,
    explanation: "PROMEDIO(10, 20) se expande a (((10) + (20)) / 2) = 30 / 2 = 15."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define BUFFER_SIZE 128
#ifndef BUFFER_SIZE
#define BUFFER_SIZE 64
#endif

int main() {
    printf("%d", BUFFER_SIZE);
    exit(EXIT_SUCCESS);
}
`,
    options: ["128", "64", "192", "Error de compilación"],
    answer: 0,
    explanation: "Como BUFFER_SIZE ya valía 128, #ifndef resulta falso y conserva 128."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define EN_RANGO(x, min, max) (((x) >= (min)) && ((x) <= (max)))

int main() {
    printf("%d %d", EN_RANGO(15, 10, 20), EN_RANGO(25, 10, 20));
    exit(EXIT_SUCCESS);
}
`,
    options: ["1 0", "0 1", "1 1", "0 0"],
    answer: 0,
    explanation: "15 está dentro de [10, 20] (1) y 25 está fuera (0)."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define ES_IMPAR(n) (((n) % 2) != 0)

int main() {
    printf("%d", ES_IMPAR(7));
    exit(EXIT_SUCCESS);
}
`,
    options: ["1", "0", "7", "Error"],
    answer: 0,
    explanation: "7 % 2 es 1, que es distinto de 0, por lo que ES_IMPAR(7) devuelve 1."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define UNIR(a, b) a##b

int main() {
    int sensor1 = 99;
    printf("%d", UNIR(sensor, 1));
    exit(EXIT_SUCCESS);
}
`,
    options: ["99", "sensor1", "1", "Error de compilación"],
    answer: 0,
    explanation: "El operador '##' (token pasting) concatena los tokens sensor y 1 formando el identificador sensor1."
  },
  {
    topic: "Macros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define DEC_A_BCD(d) ((((d) / 10) << 4) | ((d) % 10))

int main() {
    printf("%X", DEC_A_BCD(45));
    exit(EXIT_SUCCESS);
}
`,
    options: ["45", "2D", "54", "9"],
    answer: 0,
    explanation: "DEC_A_BCD empaqueta decenas en el nibble alto y unidades en el nibble bajo: 45 decimal pasa a 0x45 en BCD."
  },
  {
    topic: "Macros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define BCD_A_DEC(b) ((((b) >> 4) * 10) + ((b) & 0x0F))

int main() {
    printf("%d", BCD_A_DEC(0x58));
    exit(EXIT_SUCCESS);
}
`,
    options: ["58", "88", "13", "50"],
    answer: 0,
    explanation: "BCD_A_DEC extrae el nibble alto (5 * 10 = 50) y suma el nibble bajo (8), convirtiendo 0x58 BCD a 58 decimal."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define CUBO(x) ((x) * (x) * (x))

int main() {
    printf("%d", CUBO(1 + 2));
    exit(EXIT_SUCCESS);
}
`,
    options: ["27", "7", "9", "15"],
    answer: 0,
    explanation: "Los paréntesis en ((x) * (x) * (x)) garantizan que CUBO(1 + 2) calcule 3 * 3 * 3 = 27."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define BIT_MASK(bit) (1U << (bit))

int main() {
    unsigned int mask = BIT_MASK(3);
    printf("%u", mask);
    exit(EXIT_SUCCESS);
}
`,
    options: ["3", "4", "8", "16"],
    answer: 2,
    explanation: "BIT_MASK(3) desplaza el bit 1 tres posiciones a la izquierda (1 << 3 = 8), patrón estándar en sistemas embebidos para configurar registros."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define SENSOR_ACTIVO

int main() {
#ifdef SENSOR_ACTIVO
    printf("Activo");
#else
    printf("Inactivo");
#endif
    exit(EXIT_SUCCESS);
}
`,
    options: ["Activo", "Inactivo", "Error de compilación", "No muestra nada"],
    answer: 0,
    explanation: "#ifdef verifica si el identificador SENSOR_ACTIVO fue definido con #define, sin importar su valor."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define CLEAR_BIT(reg, b) ((reg) &= ~(1U << (b)))

int main() {
    unsigned int reg = 7; // 0b111
    CLEAR_BIT(reg, 1);
    printf("%u", reg);
    exit(EXIT_SUCCESS);
}
`,
    options: ["5", "6", "3", "7"],
    answer: 0,
    explanation: "CLEAR_BIT(reg, 1) apaga el bit 1 (valor 2) de 7 (0b111), dejando 0b101 = 5."
  },
  {
    topic: "Macros",
    level: "Fácil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define MAX(a, b) ((a) > (b) ? (a) : (b))

int main() {
    int a = 8, b = 15;
    printf("%d", MAX(a, b));
    exit(EXIT_SUCCESS);
}
`,
    options: ["15", "8", "1", "0"],
    answer: 0,
    explanation: "Con variables simples sin efectos secundarios, MAX(8, 15) evalúa ((8) > (15) ? (8) : (15)) = 15."
  },
  {
    topic: "Macros",
    level: "Medio",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define MV_A_VOLT(mv) ((mv) / 1000.0)

int main() {
    printf("%.2f", MV_A_VOLT(3300));
    exit(EXIT_SUCCESS);
}
`,
    options: ["3.30", "3.00", "3300.00", "0.33"],
    answer: 0,
    explanation: "Dividir entre 1000.0 fuerza división en punto flotante, convirtiendo 3300 mV en 3.30 V."
  },
  {
    topic: "Macros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define LIMPIAR_Y_SETEAR(reg, mask, val) ((reg) = (((reg) & ~(mask)) | ((val) & (mask))))

int main() {
    unsigned int reg = 0xF0;
    LIMPIAR_Y_SETEAR(reg, 0x0F, 0x0A);
    printf("%X", reg);
    exit(EXIT_SUCCESS);
}
`,
    options: ["FA", "F0", "A", "FF"],
    answer: 0,
    explanation: "Limpia los 4 bits inferiores con ~(0x0F) y escribe 0x0A sin alterar los 4 bits superiores: 0xFA."
  },
  {
    topic: "Macros",
    level: "Difícil",
    code: `
#include <stdio.h>
#include <stdlib.h>
#define MAX_VAL(a, b) ((a) > (b) ? (a) : (b))
#define MAX3(a, b, c) MAX_VAL(MAX_VAL((a), (b)), (c))

int main() {
    printf("%d", MAX3(4, 19, 11));
    exit(EXIT_SUCCESS);
}
`,
    options: ["19", "11", "4", "Error"],
    answer: 0,
    explanation: "MAX3 compone llamadas a MAX_VAL para obtener el máximo de tres valores: 19."
  }
);
