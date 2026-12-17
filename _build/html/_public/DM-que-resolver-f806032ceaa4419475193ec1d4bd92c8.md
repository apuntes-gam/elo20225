---
title: "Qué es lo que hay que resolver"
short_title: "Etapa 1) Organización"
---

La etapa de **organización** corresponde a la vista macroscópica o la **arquitectura del sistema**. Su objetivo no es escribir código ni definir algoritmos línea por línea, sino delimitar el alcance del problema, identificar los subsistemas involucrados y establecer cómo interactúan entre ellos mediante sus entradas y salidas.

:::{tip} ¿Qué es la arquitectura de un sistema?
En ingeniería, y en particular en ingenería electrónica, la **arquitectura de un sistema** es su **plano estructural de alto nivel**. Define los bloques o subsistemas fundamentales que lo componen, las responsabilidades de cada uno y las interfaces o canales de comunicación mediante los cuales interactúan, **sin entrar todavía en el detalle de cómo están programados por dentro** (*caja negra*).

Para diseñarla en la etapa de **Organización**, se establecen tres elementos clave:

1. **Componentes principales:** Los módulos de hardware y software que conforman la solución (por ejemplo: *Módulo de Adquisición de Sensores*, *Controlador PWM*, *Interfaz Serial UART* y *Panel de Monitoreo*).
2. **Fronteras y responsabilidades:** Qué datos recibe cada bloque, qué transforma y qué entrega, garantizando **bajo acoplamiento** (independencia entre módulos) y **alta cohesividad** (una sola función clara por bloque).
3. **Interconexiones y protocolos:** Cómo fluyen los datos y señales entre módulos (llamadas a funciones, registros de memoria compartida, buses físicos como I2C/SPI o tramas seriales).
:::

Esta fase se apoya en tres herramientas progresivas de abstracción, culminando en la definición de los contratos de interfaz de cada bloque:

# Conceptualización del Problema

Antes de trazar cualquier esquema técnico, es indispensable comprender el dominio del problema y formularlo con precisión:

* **Definición del objetivo y restricciones:** Establecer qué debe lograr el sistema, bajo qué condiciones físicas o temporales opera (por ejemplo, límites de memoria en un microcontrolador, tiempos de muestreo o rangos de operación de un sensor) y qué criterios determinan que la solución es correcta.
* **Identificación de fronteras del sistema:** Distinguir qué elementos forman parte del sistema a diseñar y qué elementos pertenecen al entorno externo (fuentes de datos, usuarios, actuadores físicos).
* **Especificación de entradas y salidas:** Determinar qué información o señales ingresan al sistema y qué acciones o datos debe producir como resultado.

# Diagramas de Arquitectura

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


# Diagramas de Bloques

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

# Contratos de interfaz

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

