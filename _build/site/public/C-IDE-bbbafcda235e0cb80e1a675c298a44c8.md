---
title: "Entorno de Desarrollo y Herramientas"
short_title: "Entorno de desarrollo"
label: "C-IDE"
---

# Herramientas de Desarrollo en C

Para escribir, compilar, depurar y gestionar código en lenguaje C de manera profesional se articulan tres componentes fundamentales: un **editor/IDE moderno**, una **cadena de herramientas de compilación (*toolchain*)** y un **sistema de control de versiones**.

::::{grid} 1 1 3 3

:::{card} 1. Editor / IDE
**Visual Studio Code (VS Code)** con las extensiones *C/C++* (IntelliSense y depuración) y **PlatformIO IDE** para gestión de proyectos embebidos.
:::

:::{card} 2. Compilador (Toolchain)
**GCC** (*GNU Compiler Collection*, en Linux y Windows vía MinGW-w64) o **Clang** (macOS) para compilación nativa; y **ARM GCC (`arm-none-eabi-gcc`)** para compilación cruzada hacia Arduino UNO R4 WiFi.
:::

:::{card} 3. Control de Versiones
**Git** para registrar la evolución del código fuente, trabajar por ramas y respaldar proyectos en repositorios remotos.
:::
::::

---

# Flujo de Trabajo: Compilación Nativa vs. Embebida

## A. Compilación Nativa en el Computador Anfitrión (Terminal / VS Code)

Cuando probamos algoritmos, lógica pura o estructuras de datos en nuestro propio computador, utilizamos el compilador nativo desde la terminal integrada de VS Code:

::::{tab-set}
:::{tab-item} Un único archivo (`main.c`)
Para programas sencillos contenidos en un solo archivo fuente:

```bash
# Compilar activando advertencias recomendadas (-Wall -Wextra) y estándar C17
gcc -std=c17 -Wall -Wextra main.c -o programa

# Ejecutar el binario resultante (Linux / macOS)
./programa

# En Windows (PowerShell / CMD)
.\programa.exe
```
:::

:::{tab-item} Proyecto Modular (`.h` + múltiples `.c`)
Cuando aplicamos **Diseño Modular** (Capítulo 1), cada módulo separa su interfaz (`.h`) de su implementación (`.c`). Para construir el ejecutable se compilan todos los archivos fuente `.c` juntos:

```bash
# Compilar el programa principal junto con el módulo de sensores
gcc -std=c17 -Wall -Wextra src/main.c src/sensor.c -Iinclude -o sistema_monitoreo
./sistema_monitoreo
```
* **`-Iinclude`:** Indica al preprocesador dónde buscar los archivos de cabecera (`.h`).
* **`-Wall -Wextra`:** Activa advertencias del compilador para detectar variables sin usar, conversiones peligrosas o errores lógicos antes de ejecutar.
:::
::::

## B. Compilación Cruzada hacia Microcontroladores (VS Code + PlatformIO)

Para desplegar firmware en hardware real —como **Arduino UNO** (AVR) o **Arduino UNO R4 WiFi** (Renesas RA4M1 / Arm Cortex-M4)—, **PlatformIO** automatiza la selección del compilador cruzado, las bibliotecas del fabricante y la carga por puerto USB/Serial mediante el archivo de configuración `platformio.ini`:

```ini
[env:uno_r4_wifi]
platform = renesas-ra
board = uno_r4_wifi
framework = arduino
monitor_speed = 115200
```

---

# Organización Estándar de un Proyecto C

Mantener una estructura ordenada desde el inicio facilita tanto la compilación nativa como la migración hacia proyectos embebidos en PlatformIO:

```text
mi_proyecto_c/
├── include/          # Archivos de cabecera (.h): contratos, prototipos y constantes
│   └── sensor.h
├── src/              # Archivos fuente (.c): implementación de funciones y main()
│   ├── main.c
│   └── sensor.c
├── platformio.ini    # Configuración de placa y toolchain (si aplica a hardware)
└── .gitignore        # Excluye binarios compilados (.o, .exe, .build/) de Git
```

:::{tip} Buenas prácticas al configurar tu entorno
* **No subas ejecutables a Git:** Configura un archivo `.gitignore` para rastrear únicamente archivos de texto fuente (`.c`, `.h`, `.md`, `platformio.ini`) y evitar conflictos con binarios compilados.
  
* **Trata las advertencias como errores:** Acostúmbrate a leer cada *warning* de `gcc`; en lenguaje C, muchas advertencias señalan accesos inválidos a memoria o desbordamientos de tipo que provocarán fallos en tiempo de ejecución.
:::


::::{dropdown} Ejemplo de archivo `.gitignore` recomendado

Crea un archivo llamado `.gitignore` en la raíz de tu proyecto para evitar que los ejecutables compilados, archivos temporales de PlatformIO y configuraciones locales del sistema operativo ensucien el historial de Git:

```gitignore
# --- Archivos objeto y binarios compilados en C/C++ ---
*.o
*.obj
*.out
*.exe
*.bin
*.elf
*.hex
*.map
*.d

# --- Carpetas de compilación local ---
build/
bin/
obj/

# --- PlatformIO (proyectos embebidos) ---
.pio/
.pioenvs/
.piolibdeps/

# --- Visual Studio Code (configuración local de usuario) ---
# Nota: Se suele versionar tasks.json o launch.json si son compartidos,
# pero se ignoran archivos temporales de IntelliSense
.vscode/*.suo
.vscode/*.user
.vscode/ipch/

# --- Archivos temporales de sistemas operativos ---
# macOS
.DS_Store
# Windows
Thumbs.db
Desktop.ini
# Linux
*~
```
::::