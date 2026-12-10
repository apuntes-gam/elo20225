---
title: "Cómo resolver el problema"
short_title: "Etapa 2) Detalle"
---

Una vez que la organización está definida y sabemos exactamente qué módulos necesitamos y cómo se comunican, pasamos a la etapa de **detalle**. Aquí descendemos al nivel que permite especificar **cómo opera internamente cada bloque**. Esta especificación de pasos de cómo implementar un bloque a través de un programa se le conoce como **Algoritmo**. Una vez que se tiene el Algoritmo, se puede traducir a una secuencia de instrucciones particulares de un lenguaje específico, que se llama **Programa**.

:::{important} Definiciones
* **Algoritmo:** Es una secuencia finita, ordenada y sin ambigüedades de pasos lógicos diseñados para resolver un problema específico o realizar una tarea.
  
* **Programa:** Es la traducción de un algoritmo a un lenguaje de programación (como C) para que una computadora pueda interpretarlo y ejecutarlo.
:::


El proceso o fujo que hay que seguir para resolver un problema de implementación basado en software, se muestra en la {numref}`Figura %s <flujo-resolver>`.

:::{figure}
:label: flujo-resolver
:align: center
```{mermaid}
flowchart LR
    P["<b>Problema</b><br/>Necesidad a resolver"] --> A["<b>Algoritmo</b><br/>Pasos lógicos ordenados"]
    A --> C["<b>Código Fuente en C</b><br/>Instrucciones escritas"]
    C --> E["<b>Programa Ejecutable</b><br/>Solución automatizada"]
```

Pasos a seguir para implementar soluciones basadas en software.
:::

# Características de un Algoritmo bien diseñado

1. **Preciso:** Cada paso debe indicar exactamente qué acción realizar sin dar lugar a interpretaciones dobles.
2. **Definido:** Si se ejecuta dos veces con los mismos datos de entrada, debe producir exactamente el mismo resultado.
3. **Finito:** Debe tener un inicio y un final claro (no puede quedarse en un ciclo infinito no deseado).

Esta fase se vincula directamente con el paradigma de **programación imperativa**, donde la solución se expresa como una secuencia ordenada y precisa de instrucciones que modifican el estado del sistema.

# Representación de Algoritmos

Para diseñar la lógica antes de programar se emplean dos herramientas clásicas:

::::{grid} 1 1 2 2

:::{card} Pseudocódigo
Es una descripción textual de alto nivel que mezcla lenguaje natural con estructuras propias de la programación (como `Inicio`, `Leer`, `Si...Entonces`, `Fin`), permitiendo concentrarse en la lógica sin preocuparse por los puntos y comas o reglas estrictas del compilador.
:::

:::{card} Diagrama de Flujo
Es la representación gráfica de un algoritmo mediante símbolos estandarizados (óvalos para inicio/fin, rectángulos para procesos, rombos para decisiones) unidos por flechas que indican la secuencia de ejecución.
:::
::::

# Definición del Detalle mediante Diagramas de Flujo

El **diagrama de flujo** es la herramienta estándar para diseñar y validar el algoritmo interno de un módulo antes de traducirlo a un lenguaje de programación (como C o C++). Permite representar gráficamente el flujo de control paso a paso utilizando simbología estandarizada:

* **Óvalo (Inicio / Fin):** Marca el punto de entrada al módulo (recepción de parámetros) y su punto de salida (retorno de resultados).
* **Rectángulo (Proceso):** Representa una operación secuencial o asignación de estado (cálculos matemáticos, lectura/escritura de registros, llamada a subrutinas).
* **Rombo (Decisión):** Evalúa una condición lógica (`Sí` / `No` o `Verdadero` / `Falso`) que bifurca el camino de ejecución (`if / else`).
* **Flechas (Flujo de control):** Indican el orden exacto de ejecución y permiten construir ciclos iterativos (`for`, `while`).

## Ejemplo: Detalle Interno del Módulo de Lógica de Control

Para cumplir con el **contrato de interfaz** establecido en la Parte A para la función `control_calcular_pwm`, el algoritmo interno debe validar la lectura recibida, evaluar el umbral de seguridad y calcular el porcentaje de actuación correspondiente. La {numref}`Figura %s <flujo-modulo-2>` muestra el diagrama de flujo que especifica esta transformación paso a paso:

:::{figure}
:label: flujo-modulo-2
:align: center
```{mermaid}
:class: w-75 mx-auto

%%{init: {'themeVariables': { 'fontSize': '12px' }, 'flowchart': {'curve': 'line', 'nodeSpacing': 10, 'rankSpacing': 35 }}}%%
flowchart TD
    Start(["Inicio: leer distancia d"]) --> CheckErr{"¿d es válida?<br/>(d > 0)"}
    
    CheckErr -- No --> SafeStop["Fijar PWM = 0<br/>Registrar código de error"]
    CheckErr -- Sí --> CheckDist{"¿d < umbralCritico?"}
    
    CheckDist -- Sí --> Evade["Reducir PWM al mínimo<br/>Activar alerta de proximidad"]
    CheckDist -- No --> Normal["Calcular PWM proporcional<br/>Estado = NORMAL"]
    
    SafeStop --- J(( ))
    Evade --- J
    Normal --- J
    
    J --> Send["Enviar estado a<br/>Módulo de Comunicación"]
    Send --> End(["Fin: retornar PWM"])

    style J width:7px,height:7px,fill:#333,stroke:#333,stroke-width:1px
```


Ejemplo de descripción de algoritmo a través de un Diagrama de Flujo
:::

---

# Síntesis: De la Metodología al Código

La separación entre **Organización** y **Detalle** evita el error habitual de comenzar a programar sin comprender la estructura del sistema. La siguiente tabla resume cómo se articulan ambas etapas en la ingeniería de software y sistemas embebidos:

| Dimensión | Parte A: Organización | Parte B: Detalle |
| :--- | :--- | :--- |
| **Pregunta guía** | *¿Qué* hay que resolver? | *¿Cómo* se resuelve cada parte? |
| **Nivel de abstracción** | Macroscópico (Arquitectura y módulos). | Microscópico (Algoritmos e instrucciones). |
| **Artefactos principales** | Conceptualización, Diagramas de Arquitectura y Diagramas de Bloques. | Diagramas de Flujo y Pseudocódigo. |
| **Enfoque de programación** | **Procedural / Modular:** Definición de interfaces, parámetros y tipos de retorno. | **Imperativo:** Secuencias, condicionales (`if/else`), bucles (`for/while`) y gestión de variables. |
| **Beneficio en ingeniería** | Permite dividir el trabajo en equipo, aislar fallas y reutilizar componentes. | Garantiza una lógica libre de ambigüedades antes de escribir una sola línea de código. |