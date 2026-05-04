# Contenido base — App "De Chatbot a Agente"

Este documento es el **corazón pedagógico** de la app. Todo el código posterior consumirá esta información desde archivos JSON. Cierra aquí la redacción antes de programar.

---

## 1. Los cuatro conceptos

Cada concepto se define con siete campos: **definición simple**, **qué lo caracteriza**, **qué NO es**, **ejemplo real**, **nivel de autonomía**, **nivel de intervención humana** y **analogía fácil**.

### 1.1 Chatbot

- **Definición simple:** sistema conversacional que responde preguntas y mantiene diálogo con el usuario, pero no ejecuta tareas complejas ni decide por su cuenta.
- **Qué lo caracteriza:** conversa, responde en texto, usa patrones o información preexistente, vive en una sesión de chat.
- **Qué NO es:** no ejecuta acciones en sistemas externos, no planifica, no persigue metas propias, no aprende a lo largo de la interacción.
- **Ejemplo real:** bot de WhatsApp de una tienda que responde horarios, precios y preguntas frecuentes.
- **Nivel de autonomía:** ninguna.
- **Nivel de intervención humana:** alta — el usuario dirige cada turno.
- **Analogía:** un recepcionista que responde preguntas detrás de un mostrador, pero no puede moverse de ahí.

### 1.2 Asistente inteligente

- **Definición simple:** sistema que ayuda al usuario a ejecutar tareas bajo su dirección — sugiere, redacta, resume, organiza — mientras el control lo mantiene la persona.
- **Qué lo caracteriza:** co-pilota al humano, entrega resultados que la persona revisa y decide si usar.
- **Qué NO es:** no actúa por iniciativa propia ni persigue metas sin instrucción directa; no decide qué hacer con su salida.
- **Ejemplo real:** Copilot sugiriendo completar una función mientras escribes código; tú aceptas o rechazas cada sugerencia.
- **Nivel de autonomía:** baja.
- **Nivel de intervención humana:** media-alta — el humano valida casi cada paso.
- **Analogía:** un asistente ejecutivo al que le encargas tareas una por una y le apruebas el resultado.

### 1.3 Workflow con IA

- **Definición simple:** proceso automatizado con pasos predefinidos, donde la IA ejecuta una o varias etapas dentro de un flujo diseñado previamente por un humano.
- **Qué lo caracteriza:** secuencia fija, disparadores automáticos, la IA es un componente de un pipeline más amplio.
- **Qué NO es:** no decide la ruta — la ruta ya está diseñada. No improvisa ante situaciones nuevas.
- **Ejemplo real:** sistema que recibe correos con facturas, la IA extrae los datos, y automáticamente los registra en una base de datos.
- **Nivel de autonomía:** media, pero dentro de un guion fijo.
- **Nivel de intervención humana:** baja — solo en la configuración inicial.
- **Analogía:** una línea de ensamblaje donde una estación usa IA, pero el recorrido de principio a fin ya fue diseñado.

### 1.4 Agente con autonomía

- **Definición simple:** sistema que recibe una meta y decide por sí mismo qué pasos tomar, qué herramientas usar y cómo ajustar el plan según los resultados, dentro de límites definidos.
- **Qué lo caracteriza:** planifica, actúa, observa resultados, corrige e itera. Usa herramientas externas por iniciativa.
- **Qué NO es:** no sigue un guion fijo ni espera instrucciones paso a paso; no se limita a responder.
- **Ejemplo real:** agente al que le pides "organízame un viaje a Lima para el próximo mes por menos de $800", y busca vuelos, compara precios, reserva y envía confirmación.
- **Nivel de autonomía:** alta.
- **Nivel de intervención humana:** mínima — el humano define límites y supervisa resultados.
- **Analogía:** un colaborador al que le das un objetivo y confías en que decide cómo lograrlo.

---

## 2. Matriz comparativa

Seis criterios × cuatro conceptos.

| Criterio | Chatbot | Asistente inteligente | Workflow con IA | Agente con autonomía |
|---|---|---|---|---|
| **Autonomía** | Ninguna | Baja | Media (dentro del flujo) | Alta |
| **Uso de herramientas** | No usa | Limitado, bajo pedido | Sí, predefinidas por diseño | Sí, decide cuáles usar |
| **Planificación** | No planifica | No planifica; solo responde | Planificación fija, hecha por humano | Dinámica, propia del sistema |
| **Intervención humana** | Constante (dialoga turno a turno) | Frecuente (valida cada paso) | Mínima (solo setup) | Mínima (supervisión por objetivos) |
| **Capacidad de ejecutar tareas** | No ejecuta | Asiste en tareas | Ejecuta tareas fijas | Ejecuta tareas adaptativas |
| **Memoria / estado** | Efímera, de sesión | De sesión o corta | De proceso (por ejecución) | Persistente, ligada a la meta |

---

## 3. Ocho casos para clasificar

Formato: enunciado → respuesta correcta → explicación breve.

### Caso 1
**Enunciado:** "Un bot en WhatsApp responde horarios de atención y preguntas frecuentes de una tienda."
**Respuesta:** Chatbot.
**Explicación:** conversa y responde información, sin ejecutar tareas externas ni planificar.

### Caso 2
**Enunciado:** "Un sistema recibe correos con facturas, extrae los datos con IA y los registra automáticamente en una base de datos."
**Respuesta:** Workflow con IA.
**Explicación:** secuencia fija diseñada por un humano; la IA solo ocupa un paso del flujo.

### Caso 3
**Enunciado:** "Una herramienta te ayuda a redactar un informe: tú le dictas ideas y ella organiza, corrige y sugiere mejoras, pero tú decides qué enviar."
**Respuesta:** Asistente inteligente.
**Explicación:** el humano mantiene el control; la IA apoya la ejecución sin decidir por su cuenta.

### Caso 4
**Enunciado:** "Le dices a un sistema: 'investiga los 5 mejores CRMs para mi empresa y entrégame un reporte comparativo'. El sistema busca, filtra, compara y entrega el documento final."
**Respuesta:** Agente con autonomía.
**Explicación:** recibe una meta, planifica los pasos, usa herramientas por iniciativa y entrega un resultado terminado.

### Caso 5
**Enunciado:** "Cada día a las 8 a.m., un programa descarga los tipos de cambio, los procesa con un modelo de IA que detecta anomalías y envía un correo al equipo financiero."
**Respuesta:** Workflow con IA.
**Explicación:** proceso agendado con pasos fijos; la IA es un componente dentro del pipeline.

### Caso 6
**Enunciado:** "Un sistema monitorea tu calendario, detecta un conflicto de reuniones, contacta a los participantes, propone nuevos horarios y reagenda automáticamente."
**Respuesta:** Agente con autonomía.
**Explicación:** percibe, decide, actúa y se ajusta — todo sin instrucción humana paso a paso.

### Caso 7
**Enunciado:** "Un asistente de código sugiere completar una función mientras escribes, y tú aceptas o rechazas cada sugerencia."
**Respuesta:** Asistente inteligente.
**Explicación:** el humano decide qué aceptar; la IA no actúa por su cuenta.

### Caso 8
**Enunciado:** "Un bot en la web de un banco responde '¿cuál es mi saldo?' con un texto genérico desde un archivo de preguntas frecuentes, sin conectarse a tu cuenta."
**Respuesta:** Chatbot.
**Explicación:** solo responde con información enlatada; no accede a sistemas ni ejecuta acciones.

---

## 4. Banco de preguntas de evaluación

Diez preguntas mezclando opción múltiple (OM), verdadero/falso (V/F) y caso práctico (CP).

### P1 (OM)
**¿Cuál es la principal diferencia entre un asistente inteligente y un agente con autonomía?**
a) El asistente usa IA y el agente no.
b) El agente puede conectarse a internet y el asistente no.
c) El asistente opera bajo dirección humana constante; el agente recibe una meta y decide los pasos. ✅
d) No hay diferencia real entre ambos.

**Feedback correcto:** exacto. La clave está en **quién decide los pasos**: en el asistente, el humano; en el agente, el sistema.
**Feedback incorrecto:** recuerda que ambos pueden usar IA. La diferencia no está en la tecnología, sino en **la autonomía de decisión**.

### P2 (V/F)
**Un chatbot siempre tiene capacidad para ejecutar acciones en sistemas externos.**
**Respuesta:** Falso.
**Feedback:** un chatbot clásico conversa y responde, pero no ejecuta. Cuando un sistema sí ejecuta y decide qué hacer, ya se parece más a un asistente o a un agente.

### P3 (CP)
**"Una empresa implementa un sistema que, al recibir un pedido, verifica el inventario; si hay stock lo procesa, y si no, escala al equipo humano." ¿Qué es?**
a) Chatbot
b) Asistente inteligente
c) Workflow con IA ✅
d) Agente con autonomía

**Feedback correcto:** correcto. Es un flujo con lógica predefinida y ramas fijas — no decide por sí mismo, solo ejecuta las reglas diseñadas.
**Feedback incorrecto:** aunque tiene decisiones (if/else), **fueron programadas previamente**. Un agente decidiría qué hacer ante una situación nueva; este solo sigue reglas.

### P4 (OM)
**¿Cuál de estas NO es una característica típica de un agente con autonomía?**
a) Usa herramientas para cumplir su meta.
b) Ajusta su plan según los resultados.
c) Espera instrucciones paso a paso del usuario. ✅
d) Requiere mínima intervención humana.

**Feedback correcto:** bien. Esperar instrucciones paso a paso es propio de un **asistente**, no de un agente.
**Feedback incorrecto:** un agente se caracteriza precisamente por **no necesitar instrucciones paso a paso**. Revisa esa diferencia.

### P5 (V/F)
**Un workflow con IA puede incluir un modelo de lenguaje como uno de sus pasos.**
**Respuesta:** Verdadero.
**Feedback:** sí. El workflow es el "recipiente"; la IA puede ser uno de sus ingredientes dentro de un orden fijo.

### P6 (CP)
**"Un usuario le dice a su app: 'consígueme toda la información para mi declaración de impuestos de este año'. El sistema accede a sus correos, descarga documentos, los clasifica, hace los cálculos y arma el borrador." ¿Qué es?**
a) Chatbot
b) Asistente inteligente
c) Workflow con IA
d) Agente con autonomía ✅

**Feedback correcto:** correcto. Recibe una **meta amplia** y decide los pasos para cumplirla, usando herramientas por iniciativa.
**Feedback incorrecto:** fíjate que el sistema decide qué correos abrir, qué documentos son relevantes y cómo armar el borrador. Eso es **planificación propia**, típica de un agente.

### P7 (OM)
**Ordena de MAYOR a menor nivel de intervención humana típica:**
a) Chatbot > Asistente > Workflow > Agente ✅
b) Agente > Workflow > Asistente > Chatbot
c) Workflow > Chatbot > Agente > Asistente
d) Asistente > Agente > Chatbot > Workflow

**Feedback correcto:** bien. El chatbot requiere que el humano dirija cada turno; el asistente, que valide cada paso; el workflow, solo configurarlo una vez; el agente, solo supervisarlo.
**Feedback incorrecto:** piensa: ¿en cuál el humano tiene que hablar más seguido? Ese es el de mayor intervención.

### P8 (V/F)
**Si un sistema usa GPT-4 (o cualquier modelo potente), automáticamente es un agente con autonomía.**
**Respuesta:** Falso.
**Feedback:** el modelo **no define la categoría**. Un chatbot puede usar GPT-4 y seguir siendo chatbot. Lo que importa es **qué hace** el sistema, no qué motor usa por dentro.

### P9 (OM)
**¿Qué distingue un workflow con IA de un agente con autonomía?**
a) El workflow tiene pasos predefinidos; el agente decide los pasos dinámicamente. ✅
b) El workflow no usa IA; el agente sí.
c) El agente es más simple que el workflow.
d) No hay diferencia real.

**Feedback correcto:** exacto. Los dos pueden usar IA y ejecutar tareas; la diferencia está en **quién decidió la ruta**.
**Feedback incorrecto:** ambos usan IA y ambos ejecutan tareas. La verdadera diferencia está en **si los pasos fueron diseñados antes o se deciden sobre la marcha**.

### P10 (CP)
**"Spotify te recomienda canciones según tu historial: un modelo procesa tus gustos y cada lunes aparece una playlist nueva automáticamente." ¿Qué es?**
a) Chatbot
b) Asistente inteligente
c) Workflow con IA ✅
d) Agente con autonomía

**Feedback correcto:** correcto. Es un pipeline recurrente con un paso de IA (recomendación). No conversa, no recibe metas nuevas, no planifica — solo **ejecuta un flujo predefinido**.
**Feedback incorrecto:** no conversa con el usuario ni recibe metas abiertas. Cada lunes ejecuta **el mismo flujo**: leer historial → calcular recomendación → publicar playlist. Eso es un workflow.

---

## 5. Niveles de resultado

Basado en 10 preguntas.

| Puntaje | Nivel | Mensaje |
|---|---|---|
| 9–10 | **Experto** | Dominas las distinciones. Puedes explicarle estos conceptos a alguien más. |
| 7–8 | **Sólido** | Buena comprensión. Revisa los casos donde fallaste para afinar la frontera entre conceptos. |
| 5–6 | **En desarrollo** | Entiendes lo general, pero las diferencias finas aún se mezclan. Recomiendo repasar la matriz comparativa. |
| 0–4 | **Básico** | Conviene volver a las definiciones y practicar con los casos antes de repetir la prueba. |

Además, al final se muestra **qué concepto falló más veces** (si aplica) y se recomienda una sección específica para repasar.

---

## 6. Notas para el diseño de la app

- **Tono del texto:** conversacional, sin jerga técnica innecesaria. El público incluye gente no-técnica.
- **Colores por concepto (sugerencia para UI):** Chatbot = azul, Asistente = verde, Workflow = naranja, Agente = morado. Mantener consistencia en toda la app.
- **Iconografía sugerida:** Chatbot = burbuja de diálogo, Asistente = mano ayudando, Workflow = engranajes en línea, Agente = brújula o diana.
- **Principio editorial:** cada vez que se introduzca un concepto nuevo, mostrar al lado el concepto adyacente para reforzar la distinción (no estudiar aislado).
