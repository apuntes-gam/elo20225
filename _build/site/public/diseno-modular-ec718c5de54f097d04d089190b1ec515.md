---
title: "Diseño Modular en la Solución de Problemas de Ingeniería"
short_title: "Diseño Modular"
---

## Introducción al Diseño Modular

En ingeniería —especialmente en el desarrollo de sistemas embebidos donde convergen hardware y software—, abordar un problema complejo mediante un único bloque monolítico de instrucciones conduce a sistemas rígidos, difíciles de depurar e imposibles de escalar.

:::{note} ¿Qué significa que un sistema pueda «escalar» en ingeniería de software y sistemas embebidos?
:class: dropdown

En el contexto de sistemas de software y hardware, **escalar** (escalabilidad) es la capacidad de una solución para **crecer en funcionalidad, volumen de datos o complejidad sin requerir reescribir su núcleo ni degradar su estabilidad**.

Cuando un sistema se diseña de forma monolítica y sin modularización (un «sistema rígido y difícil de depurar»), surgen tres problemas críticos al intentar hacerlo crecer:

1. **Efecto dominó ante cambios:** Agregar un nuevo sensor, protocolo o regla de negocio obliga a modificar múltiples partes del código existente, introduciendo regresiones y fallos inesperados.
2. **Acoplamiento de estado:** Al depender de variables globales o bloques extensos sin fronteras claras, resulta muy difícil aislar en qué punto exacto se corrompe un dato o falla la lógica.
3. **Imposibilidad de reutilización y pruebas aisladas:** No es posible probar o reemplazar un componente por separado; cualquier ajuste exige recompilar, desplegar y verificar el sistema completo.

Por el contrario, un **diseño modular** (con bajo acoplamiento y alta cohesividad) permite escalar el sistema simplemente **agregando nuevos módulos** o reemplazando implementaciones internas sin alterar las interfaces que ya funcionan.
:::


El **diseño modular** es una metodología sistemática que consiste en dividir un problema complejo en subproblemas más pequeños, manejables e independientes denominados **módulos** (o componentes). Para que una descomposición modular sea efectiva, cada módulo debe cumplir dos principios fundamentales de calidad:

* **Bajo Acoplamiento:** Los módulos deben tener el mínimo nivel de dependencia entre sí. Si se modifica la implementación interna de un módulo, el resto del sistema no debería verse afectado siempre que se mantenga su interfaz.
* **Alta Cohesividad:** Cada módulo debe enfocarse en realizar una única tarea bien definida y específica.

Para aplicar esta metodología de forma rigurosa, el proceso de diseño se estructura en **dos grandes etapas**:

1. **Organización:** Definir *qué* es lo que hay que resolver.
2. **Detalle:** Plantear *cómo* resolver cada parte del problema.

---

## Parte A: Organización — ¿Qué es lo que hay que resolver?

La etapa de **organización** corresponde a la vista macroscópica o arquitectónica del sistema. Su objetivo no es escribir código ni definir algoritmos línea por línea, sino delimitar el alcance del problema, identificar los subsistemas involucrados y establecer cómo interactúan entre ellos mediante sus entradas y salidas.

Esta fase se apoya en tres herramientas progresivas de abstracción:

### 1. Conceptualización del Problema

Antes de trazar cualquier esquema técnico, es indispensable comprender el dominio del problema y formularlo con precisión:

* **Definición del objetivo y restricciones:** Establecer qué debe lograr el sistema, bajo qué condiciones físicas o temporales opera (por ejemplo, límites de memoria en un microcontrolador, tiempos de muestreo o rangos de operación de un sensor) y qué criterios determinan que la solución es correcta.
* **Identificación de fronteras del sistema:** Distinguir qué elementos forman parte del sistema a diseñar y qué elementos pertenecen al entorno externo (fuentes de datos, usuarios, actuadores físicos).
* **Especificación de entradas y salidas:** Determinar qué información o señales ingresan al sistema y qué acciones o datos debe producir como resultado.

### 2. Diagramas de Arquitectura

Una vez conceptualizado el problema, el **diagrama de arquitectura** ofrece una visión de alto nivel de toda la solución. Muestra los subsistemas principales (tanto de hardware como de software), las capas tecnológicas y los canales de comunicación que los vinculan.

En un sistema ciberfísico o de IoT, por ejemplo, el diagrama de arquitectura permite visualizar la separación de responsabilidades entre la adquisición de datos en terreno, el procesamiento embebido, la actuación física y la interfaz de monitoreo:

```{mermaid}
flowchart LR
    subgraph Entorno["Entorno Físico"]
        S["Sensores<br/>(Entrada)"]
        A["Actuadores<br/>(Salida)"]
    end

    subgraph Embebido["Sistema Embebido (Firmware)"]
        MCU["Microcontrolador<br/>(Procesamiento y Control)"]
    end

    subgraph Host["Estación de Monitoreo (Software)"]
        UI["Interfaz Gráfica<br/>(Visualización y Comandos)"]
    end

    S -->|Señales eléctricas| MCU
    MCU -->|Señales PWM / Digitales| A
    MCU <-->|UART / WiFi| UI
```

### 3. Diagramas de Bloques

El **diagrama de bloques** descompone cada subsistema de la arquitectura en **módulos funcionales** específicos. Cada bloque representa una unidad lógica con entradas definidas, una transformación interna (encapsulada como una "caja negra" en esta etapa) y salidas concretas.

El diagrama de bloques responde estrictamente al **qué hace cada módulo** y **qué datos fluyen entre ellos**, permitiendo asignar responsabilidades claras y definir contratos de interfaz (por ejemplo, prototipos de funciones en C) antes de implementar su lógica:

```{mermaid}
flowchart LR
    IN(["Datos Crudos<br/>del Sensor"]) --> M1["<b>Módulo 1:</b><br/>Adquisición y Filtrado"]
    M1 -->|Dato calibrado| M2["<b>Módulo 2:</b><br/>Lógica de Control"]
    M2 -->|Señal de control| M3["<b>Módulo 3:</b><br/>Generador PWM"]
    M2 -->|Telemetría| M4["<b>Módulo 4:</b><br/>Comunicación Serial"]
    M3 --> OUT(["Actuación<br/>sobre Motor"])
```

---

## Parte B: Detalle — ¿Cómo resolver el problema?

Una vez que la organización está definida y sabemos exactamente qué módulos necesitamos y cómo se comunican, pasamos a la etapa de **detalle**. Aquí descendemos al nivel microscópico o algorítmico para especificar **cómo opera internamente cada bloque**.

Esta fase se vincula directamente con el paradigma de **programación imperativa**, donde la solución se expresa como una secuencia ordenada y precisa de instrucciones que modifican el estado del sistema.

### Definición del Detalle mediante Diagramas de Flujo

El **diagrama de flujo** es la herramienta estándar para diseñar y validar el algoritmo interno de un módulo antes de traducirlo a un lenguaje de programación (como C o C++). Permite representar gráficamente el flujo de control paso a paso utilizando simbología estandarizada:

* **Óvalo (Inicio / Fin):** Marca el punto de entrada al módulo (recepción de parámetros) y su punto de salida (retorno de resultados).
* **Rectángulo (Proceso):** Representa una operación secuencial o asignación de estado (cálculos matemáticos, lectura/escritura de registros, llamada a subrutinas).
* **Rombo (Decisión):** Evalúa una condición lógica (`Sí` / `No` o `Verdadero` / `Falso`) que bifurca el camino de ejecución (`if / else`).
* **Flechas (Flujo de control):** Indican el orden exacto de ejecución y permiten construir ciclos iterativos (`for`, `while`).

#### Ejemplo: Detalle Interno del Módulo de Lógica de Control

Tomando el **Módulo 2 (Lógica de Control)** del diagrama de bloques anterior, su diagrama de flujo especifica exactamente cómo transformar la distancia medida en una acción sobre el motor:

```{mermaid}
flowchart TD
    Start(["Inicio: leer distancia d"]) --> CheckErr{"¿d es válida?<br/>(d > 0)"}
    CheckErr -- No --> SafeStop["Fijar PWM = 0<br/>Registrar código de error"]
    CheckErr -- Sí --> CheckDist{"¿d < umbralCritico?"}
    CheckDist -- Sí --> Evade["Reducir PWM al mínimo<br/>Activar alerta de proximidad"]
    CheckDist -- No --> Normal["Calcular PWM proporcional<br/>Estado = NORMAL"]
    SafeStop --> Send["Enviar estado a<br/>Módulo de Comunicación"]
    Evade --> Send
    Normal --> Send
    Send --> End(["Fin: retornar PWM"])
```

---

## Síntesis: De la Metodología al Código

La separación entre **Organización** y **Detalle** evita el error habitual de comenzar a programar sin comprender la estructura del sistema. La siguiente tabla resume cómo se articulan ambas etapas en la ingeniería de software y sistemas embebidos:

| Dimensión | Parte A: Organización | Parte B: Detalle |
| :--- | :--- | :--- |
| **Pregunta guía** | *¿Qué* hay que resolver? | *¿Cómo* se resuelve cada parte? |
| **Nivel de abstracción** | Macroscópico (Arquitectura y módulos). | Microscópico (Algoritmos e instrucciones). |
| **Artefactos principales** | Conceptualización, Diagramas de Arquitectura y Diagramas de Bloques. | Diagramas de Flujo y Pseudocódigo. |
| **Enfoque de programación** | **Procedural / Modular:** Definición de interfaces, parámetros y tipos de retorno. | **Imperativo:** Secuencias, condicionales (`if/else`), bucles (`for/while`) y gestión de variables. |
| **Beneficio en ingeniería** | Permite dividir el trabajo en equipo, aislar fallas y reutilizar componentes. | Garantiza una lógica libre de ambigüedades antes de escribir una sola línea de código. |