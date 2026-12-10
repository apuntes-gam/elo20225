---
title: "Diseño Modular en la Solución de Problemas de Ingeniería"
short_title: "Diseño Modular"
---

# Introducción al Diseño Modular

En ingeniería —especialmente en el desarrollo de sistemas embebidos donde convergen hardware y software—, abordar un problema complejo mediante un único bloque monolítico de instrucciones conduce a sistemas rígidos, difíciles de depurar e imposibles de escalar.

:::{note} «Sistema escalable» ¿Qué significa?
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

# Parte A: Organización — ¿Qué es lo que hay que resolver?

La etapa de **organización** corresponde a la vista macroscópica o la **arquitectura del sistema**. Su objetivo no es escribir código ni definir algoritmos línea por línea, sino delimitar el alcance del problema, identificar los subsistemas involucrados y establecer cómo interactúan entre ellos mediante sus entradas y salidas.

:::{tip} ¿Qué es la arquitectura de un sistema?
En ingeniería, y en particular en ingenería electrónica, la **arquitectura de un sistema** es su **plano estructural de alto nivel**. Define los bloques o subsistemas fundamentales que lo componen, las responsabilidades de cada uno y las interfaces o canales de comunicación mediante los cuales interactúan, **sin entrar todavía en el detalle de cómo están programados por dentro** (*caja negra*).

Para diseñarla en la etapa de **Organización**, se establecen tres elementos clave:

1. **Componentes principales:** Los módulos de hardware y software que conforman la solución (por ejemplo: *Módulo de Adquisición de Sensores*, *Controlador PWM*, *Interfaz Serial UART* y *Panel de Monitoreo*).
2. **Fronteras y responsabilidades:** Qué datos recibe cada bloque, qué transforma y qué entrega, garantizando **bajo acoplamiento** (independencia entre módulos) y **alta cohesividad** (una sola función clara por bloque).
3. **Interconexiones y protocolos:** Cómo fluyen los datos y señales entre módulos (llamadas a funciones, registros de memoria compartida, buses físicos como I2C/SPI o tramas seriales).
:::

Esta fase se apoya en tres herramientas progresivas de abstracción, culminando en la definición de los contratos de interfaz de cada bloque:

## Conceptualización del Problema

Antes de trazar cualquier esquema técnico, es indispensable comprender el dominio del problema y formularlo con precisión:

* **Definición del objetivo y restricciones:** Establecer qué debe lograr el sistema, bajo qué condiciones físicas o temporales opera (por ejemplo, límites de memoria en un microcontrolador, tiempos de muestreo o rangos de operación de un sensor) y qué criterios determinan que la solución es correcta.
* **Identificación de fronteras del sistema:** Distinguir qué elementos forman parte del sistema a diseñar y qué elementos pertenecen al entorno externo (fuentes de datos, usuarios, actuadores físicos).
* **Especificación de entradas y salidas:** Determinar qué información o señales ingresan al sistema y qué acciones o datos debe producir como resultado.

## Diagramas de Arquitectura

Una vez conceptualizado el problema, el **diagrama de arquitectura** ofrece una visión de alto nivel de toda la solución. Muestra los subsistemas principales (tanto de hardware como de software), las capas tecnológicas y los canales de comunicación que los vinculan.

En un sistema IoT, por ejemplo, el diagrama de arquitectura permite visualizar la separación de responsabilidades entre la adquisición de datos en terreno, el procesamiento embebido, la actuación física y la interfaz de monitoreo (ver {numref}`Figura %s <fig-diag-flujo>`):

    
:::{figure}
:label: fig-diag-flujo
:align: center

```{mermaid}
%%{init: {'themeVariables': { 'fontSize': '12px' }, 'flowchart': { 'nodeSpacing': 10, 'rankSpacing': 30 }}}%%
flowchart TD
    subgraph Entorno["Entorno Físico"]
        SEN["Sensores<br/>(Distancia / Temp)"]
        ACT["Actuadores<br/>(Motor DC + Puente H)"]
    end

    subgraph MCU["Microcontrolador"]
        ADQ["Módulo de<br/>Adquisición"]
        CTL["Módulo de<br/>Control (PWM)"]
        COM["Módulo de<br/>Comunicación"]
        ADQ -->|Lecturas| CTL
        ADQ <-->|Telemetría| COM
        CTL <-->|Consignas| COM
    end

    subgraph Host["Computador Anfitrión"]
        UI["Panel de Control<br/>(Dashboard)"]
    end

    SEN -->|Señales Eléctricas| ADQ
    CTL -->|Señales Digitales| ACT
    COM <-->|WiFi| UI
```

Ejemplo de Diagrama de Arquitectura

:::


## Diagramas de Bloques

El **diagrama de bloques** descompone cada subsistema de la arquitectura en **módulos funcionales** específicos. Cada bloque representa una unidad lógica con entradas definidas, una transformación interna (encapsulada como una "caja negra" en esta etapa) y salidas concretas.

El diagrama de bloques responde estrictamente al **qué hace cada módulo** y **qué datos fluyen entre ellos**, permitiendo asignar responsabilidades claras y definir contratos de interfaz (por ejemplo, prototipos de funciones en C) antes de implementar su lógica (ver {numref}`Figura %s <fig-diag-bloques>`).

:::{figure}
:label: fig-diag-bloques
:align: center

```{mermaid}
flowchart LR
    IN(["Datos Crudos<br/>del Sensor"]) --> M1["<b>Módulo 1:</b><br/>Adquisición y Filtrado"]
    M1 -->|Dato calibrado| M2["<b>Módulo 2:</b><br/>Lógica de Control"]
    M2 -->|Señal de control| M3["<b>Módulo 3:</b><br/>Generador PWM"]
    M2 -->|Telemetría| M4["<b>Módulo 4:</b><br/>Comunicación Serial"]
    M3 --> OUT(["Actuación<br/>sobre Motor"])
```

Ejemplo de diagrama de bloques 
:::
---

## Contratos de interfaz

Para cerrar la etapa de **Organización**, cada bloque debe formalizarse mediante un **contrato de interfaz**. Este contrato establece *qué* recibe, *qué* entrega y *qué* garantiza el módulo al resto del sistema sin revelar todavía su lógica interna, permitiendo que distintos desarrolladores trabajen en paralelo sobre módulos independientes.

Tomando como caso de estudio el **Módulo 2 (Lógica de Control)** de la {numref}`Figura %s <fig-diag-bloques>`, su especificación de interfaz se define de la siguiente manera:

::::{card}
:header: **Contrato de Interfaz — Módulo 2: Lógica de Control**

* **Responsabilidad única (Cohesividad):** Traducir una medición de distancia calibrada en una consigna de potencia (`PWM`) segura para el motor y reportar el estado operativo del sistema.
* **Entradas (Parámetros):**
  * `distancia` (`float`): Distancia medida al obstáculo más cercano, expresada en centímetros ($\text{cm}$), provista por el Módulo 1.
  * `umbral_critico` (`float`): Distancia mínima de seguridad permitida ($\text{cm}$).
* **Salidas (Valor de retorno y efectos hacia otros módulos):**
  * **Retorno principal (`uint8_t`):** Ciclo de trabajo (*duty cycle*) calculado para el generador PWM en el rango $[0, 100]\,\%$, destinado al Módulo 3.
  * **Salida de telemetría:** Notificación del estado actual (`NORMAL`, `ALERTA_PROXIMIDAD` o `ERROR_SENSOR`) enviada al Módulo 4.
* **Precondiciones y garantías (Postcondiciones):**
  * El módulo no lee directamente pines de hardware ni manipula registros del temporizador PWM.
  * Ante cualquier lectura fuera de rango válido ($d \le 0$), el contrato garantiza una salida segura ($\text{PWM} = 0\,\%$) para proteger la integridad física del actuador.

**Representación del contrato en un lenguaje específico:**

```c
/**
 * @brief Calcula la consigna de potencia PWM para el motor según la distancia al obstáculo.
 *
 * @details Responsabilidad: Traducir una medición de distancia calibrada en un ciclo
 *          de trabajo (duty cycle) seguro para el actuador y notificar el estado operativo
 *          al módulo de comunicación. No accede directamente a registros ni pines de hardware.
 *
 * @param[in] distancia      Distancia medida al obstáculo más cercano [cm] 
 *                           (provista por Módulo 1).
 * @param[in] umbral_critico Distancia mínima de seguridad permitida [cm].
 *
 * @return uint8_t Ciclo de trabajo PWM calculado en el rango 
 *         [0, 100] % (destinado a Módulo 3).
 *
 * @pre  Los módulos de Adquisición y Comunicación deben estar inicializados.
 * @post Si distancia <= 0 (lectura inválida), retorna 0 % para garantizar 
 *       parada segura y reporta estado ERROR_SENSOR al Módulo 4.
 */
uint8_t control_calcular_pwm(float distancia, float umbral_critico);


```
::::

# Parte B: Detalle — ¿Cómo resolver el problema?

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

## Características de un Algoritmo bien diseñado

1. **Preciso:** Cada paso debe indicar exactamente qué acción realizar sin dar lugar a interpretaciones dobles.
2. **Definido:** Si se ejecuta dos veces con los mismos datos de entrada, debe producir exactamente el mismo resultado.
3. **Finito:** Debe tener un inicio y un final claro (no puede quedarse en un ciclo infinito no deseado).

Esta fase se vincula directamente con el paradigma de **programación imperativa**, donde la solución se expresa como una secuencia ordenada y precisa de instrucciones que modifican el estado del sistema.

## Representación de Algoritmos

Para diseñar la lógica antes de programar se emplean dos herramientas clásicas:

::::{grid} 1 1 2 2

:::{card} Pseudocódigo
Es una descripción textual de alto nivel que mezcla lenguaje natural con estructuras propias de la programación (como `Inicio`, `Leer`, `Si...Entonces`, `Fin`), permitiendo concentrarse en la lógica sin preocuparse por los puntos y comas o reglas estrictas del compilador.
:::

:::{card} Diagrama de Flujo
Es la representación gráfica de un algoritmo mediante símbolos estandarizados (óvalos para inicio/fin, rectángulos para procesos, rombos para decisiones) unidos por flechas que indican la secuencia de ejecución.
:::
::::

## Definición del Detalle mediante Diagramas de Flujo

El **diagrama de flujo** es la herramienta estándar para diseñar y validar el algoritmo interno de un módulo antes de traducirlo a un lenguaje de programación (como C o C++). Permite representar gráficamente el flujo de control paso a paso utilizando simbología estandarizada:

* **Óvalo (Inicio / Fin):** Marca el punto de entrada al módulo (recepción de parámetros) y su punto de salida (retorno de resultados).
* **Rectángulo (Proceso):** Representa una operación secuencial o asignación de estado (cálculos matemáticos, lectura/escritura de registros, llamada a subrutinas).
* **Rombo (Decisión):** Evalúa una condición lógica (`Sí` / `No` o `Verdadero` / `Falso`) que bifurca el camino de ejecución (`if / else`).
* **Flechas (Flujo de control):** Indican el orden exacto de ejecución y permiten construir ciclos iterativos (`for`, `while`).

### Ejemplo: Detalle Interno del Módulo de Lógica de Control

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