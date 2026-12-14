---
title: "Diseño modular en C"
short_title: "Diseño modular en C"
label: "C-diseno-modular"
---

## De la Arquitectura Modular a los Archivos `.h` y `.c`

Escribir todo el código dentro de un único archivo `main.c` funciona para ejercicios cortos, pero se vuelve difícil de mantener y depurar en proyectos de ingeniería o firmware real. Aplicando la metodología de **Diseño Modular** vista en el Capítulo 1, cada bloque funcional del sistema se divide en dos archivos complementarios:

1. **Archivo de Cabecera (`.h` — Contrato de Interfaz):** Declara únicamente **qué** ofrece el módulo (constantes públicas, macros y prototipos de funciones). Debe protegerse con **guardas de inclusión** (`#ifndef` / `#define` / `#endif`) para evitar que el preprocesador duplique declaraciones si la cabecera es incluida desde múltiples archivos.
2. **Archivo Fuente (`.c` — Implementación):** Incluye su propio `.h` (usando comillas dobles `#include "modulo.h"`) y define **cómo** funcionan esas rutinas. Las funciones auxiliares internas o variables de estado que no pertenecen al contrato público se marcan con `static` para mantenerlas privadas dentro del módulo.

---

## Caso Práctico: Sistema Modular de Control Térmico

Supongamos un controlador embebido dividido en tres responsabilidades cohesivas: adquirir y convertir la temperatura desde un sensor (`sensor_temp`), decidir si se activa un ventilador (`control_termico`) y coordinar el ciclo principal (`main`).

```text
control_termico/
├── include/
│   ├── sensor_temp.h       # Contrato de lectura y conversión del sensor
│   └── control_termico.h   # Contrato de lógica de umbral y ventilador
└── src/
    ├── sensor_temp.c       # Implementación del sensor (con rutina auxiliar privada)
    ├── control_termico.c   # Implementación de la regla de control
    └── main.c              # Orquestador del programa
```

::::{tab-set}
:::{tab-item} 1. Módulo Sensor (`.h` y `.c`)
**`include/sensor_temp.h`** (Contrato público):
```c
#ifndef SENSOR_TEMP_H
#define SENSOR_TEMP_H

#include <stdint.h>

// Convierte una lectura cruda de ADC (0..1023) a temperatura en grados Celsius
float sensor_leer_celsius(uint16_t lectura_adc);

#endif // SENSOR_TEMP_H
```

**`src/sensor_temp.c`** (Implementación con rutina auxiliar privada `static`):
```c
#include "sensor_temp.h"

// Función privada: solo visible dentro de sensor_temp.c
static float adc_a_voltaje(uint16_t adc) {
    return (adc * 3.3f) / 1023.0f;
}

// Función pública declarada en sensor_temp.h
float sensor_leer_celsius(uint16_t lectura_adc) {
    float voltaje = adc_a_voltaje(lectura_adc);
    // Sensor lineal tipo TMP36 (500 mV de offset a 0 °C, 10 mV/°C)
    return (voltaje - 0.5f) * 100.0f;
}
```
:::

:::{tab-item} 2. Módulo Control (`.h` y `.c`)
**`include/control_termico.h`** (Contrato público):
```c
#ifndef CONTROL_TERMICO_H
#define CONTROL_TERMICO_H

#include <stdbool.h>

#define TEMP_UMBRAL_MAX 30.0f

// Retorna true si la temperatura supera el umbral y debe encenderse el ventilador
bool evaluar_ventilador(float temperatura_actual);

#endif // CONTROL_TERMICO_H
```

**`src/control_termico.c`** (Implementación):
```c
#include "control_termico.h"

bool evaluar_ventilador(float temperatura_actual) {
    return temperatura_actual >= TEMP_UMBRAL_MAX;
}
```
:::

:::{tab-item} 3. Programa Principal (`main.c`)
**`src/main.c`** (Orquestador limpio que solo conoce las interfaces `.h`):
```c
#include <stdio.h>
#include <stdint.h>
#include "sensor_temp.h"
#include "control_termico.h"

int main(void) {
    // Simulación de 3 lecturas crecientes del conversor ADC
    for (uint16_t i = 0; i < 3; i++) {
        uint16_t adc_actual = 210 + (i * 50);
        float temp = sensor_leer_celsius(adc_actual);
        bool ventilador_on = evaluar_ventilador(temp);

        printf("Muestra %u | ADC: %u | Temp: %.1f C | Ventilador: %s\n",
               i + 1,
               adc_actual,
               temp,
               ventilador_on ? "ENCENDIDO" : "APAGADO");
    }
    return 0;
}
```
:::
::::

---

## Compilación y Enlazado de Múltiples Archivos

Cuando un proyecto se compone de varios archivos `.c`, cada unidad de compilación se traduce primero a su propio código objeto (`.o`) y luego el **enlazador (*linker*)** une todas las referencias para construir el ejecutable final:

```{mermaid}
flowchart LR
    M["src/main.c"] --> MO["main.o"]
    S["src/sensor_temp.c"] --> SO["sensor_temp.o"]
    C["src/control_termico.c"] --> CO["control_termico.o"]
    MO & SO & CO -->|Linker| BIN["Ejecutable / Firmware"]
```

En terminal con `gcc` (o automáticamente al compilar con **PlatformIO**), se pasan todos los archivos fuente `.c` al compilador indicando con `-Iinclude` la carpeta donde residen las cabeceras:

```bash
gcc -std=c17 -Wall -Wextra -Iinclude src/main.c src/sensor_temp.c src/control_termico.c -o control_termico
./control_termico
```

:::{warning} Error Común de Enlazado (*Multiple Definition*)
Nunca incluyas un archivo `.c` dentro de otro (`#include "sensor_temp.c"`), ni definas variables globales o cuerpos de funciones dentro de un archivo `.h`. Si dos archivos `.c` incluyen una definición concreta desde un `.h`, el *linker* arrojará un error de **definición múltiple** (`multiple definition of ...`). Los archivos `.h` solo contienen declaraciones y prototipos; los archivos `.c` contienen las definiciones.
:::
