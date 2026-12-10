---
title: "Definiciones"
short_title: "Introducción"
---

# Definiciones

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

