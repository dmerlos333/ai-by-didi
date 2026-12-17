// Block "F": deep conceptual foundations, no code required. Written for someone who knows nothing about AI.
// body = [es, fr, en]. Missing translations fall back to Spanish and show a notice.
LESSONS.push(
{
  id: "F-1", block: "F", min: 15,
  title: ["¿Qué es la IA y en qué se diferencia de programar?", "Qu'est-ce que l'IA ?", "What is AI?"],
  body: [`
<p class="lead">Si solo recuerdas una idea de esta lección: <b>programar clásico es escribir las reglas; la IA moderna es dejar que el sistema descubra las reglas a partir de ejemplos.</b></p>

<h3>1. El problema que la programación clásica no resuelve</h3>
<p>Imagina que debes escribir un programa que detecte si un correo es spam. Con programación clásica escribes reglas a mano:</p>
<pre><code>si el asunto contiene "GANASTE UN PREMIO" → spam
si el remitente no está en tus contactos y hay un enlace → spam</code></pre>
<p>Funciona unas semanas. Después los spammers escriben "G4NASTE un premi0" y tus reglas fallan. Cada truco nuevo exige una regla nueva y nunca terminas.</p>
<p>Ahora imagina el enfoque contrario: le muestras al sistema <b>100.000 correos ya etiquetados</b> como spam o no spam, y él averigua solo qué patrones los distinguen. Cuando aparece un truco nuevo, vuelves a entrenarlo con ejemplos nuevos. Esa es la idea de la IA moderna.</p>

<div class="compare">
  <div><b>Programación clásica</b><br>Entrada + <b>reglas</b> → salida<br><span class="muted">Tú escribes las reglas. Ideal cuando las reglas son claras: calcular un impuesto, ordenar una lista.</span></div>
  <div><b>Machine learning</b><br>Entrada + <b>salidas correctas</b> → el sistema <b>aprende las reglas</b><br><span class="muted">Ideal cuando las reglas son imposibles de escribir: reconocer un rostro, entender una frase, detectar un fallo en una señal.</span></div>
</div>

<h3>2. Los términos que se confunden: IA, ML, Deep Learning, IA generativa</h3>
<p>Son círculos que se contienen unos a otros:</p>
<div class="nest">Inteligencia Artificial <small>Cualquier técnica que haga que una máquina parezca inteligente. Incluye sistemas de reglas antiguos.</small>
  <div class="nest">Machine Learning <small>La máquina aprende de datos en lugar de seguir reglas escritas a mano. Ej.: predecir el precio de una casa, detectar fraude.</small>
    <div class="nest">Deep Learning <small>ML con redes neuronales de muchas capas. Ej.: reconocer imágenes, transcribir voz.</small>
      <div class="nest">IA generativa y LLM <small>Deep learning que <b>crea</b> contenido nuevo: texto, imágenes, código. Ej.: ChatGPT, Claude, Llama.</small></div>
    </div>
  </div>
</div>
<p>Cuando alguien dice "IA" hoy, casi siempre habla del círculo más pequeño. Este curso recorre los cuatro, de fuera hacia dentro, y llega a construir sistemas con el último.</p>

<h3>3. Los tres tipos de aprendizaje</h3>
<table>
<tr><th>Tipo</th><th>Qué recibe</th><th>Ejemplo real</th></tr>
<tr><td><b>Supervisado</b></td><td>Ejemplos con la respuesta correcta</td><td>Fotos etiquetadas "gato" o "perro"; tickets etiquetados "urgente" o "normal"</td></tr>
<tr><td><b>No supervisado</b></td><td>Datos sin etiquetas; busca estructura</td><td>Agrupar clientes con hábitos parecidos; encontrar patrones raros en logs</td></tr>
<tr><td><b>Por refuerzo</b></td><td>Una recompensa tras actuar</td><td>Un robot que aprende a caminar; un modelo que mejora resolviendo problemas de matemáticas y recibe un punto si acierta</td></tr>
</table>

<h3>4. Ejemplos que ya usas sin darte cuenta</h3>
<ul>
<li><b>Tu iPhone</b> desbloquea con el rostro (visión por computador), corrige el texto al escribir (modelo de lenguaje) y agrupa fotos por persona (no supervisado).</li>
<li><b>Una red móvil</b> usa modelos para predecir congestión y detectar celdas con comportamiento anómalo.</li>
<li><b>Un banco</b> detecta pagos sospechosos en milisegundos.</li>
<li><b>Un asistente de chat</b> responde preguntas, resume documentos y escribe código.</li>
</ul>

<div class="callout"><b>Lo que debes llevarte:</b> la IA no "piensa" ni "entiende" como una persona. Es un sistema estadístico que aprendió patrones de muchísimos ejemplos. Por eso es muy potente y a la vez puede fallar de formas sorprendentes. Esa tensión es la razón por la que existen los ingenieros de calidad de IA, que es el perfil al que apunta este curso.</div>
`],
  quiz: [
    { q: ["Quieres detectar si una imagen contiene un gato. ¿Por qué suele ser mejor ML que reglas escritas a mano?", "", ""], o: [["Porque es imposible describir con reglas exactas todos los píxeles de todos los gatos", "", ""], ["Porque el ML no necesita datos", "", ""], ["Porque las reglas son más lentas", "", ""]], a: 0, e: ["Las reglas fallarían con otra raza, otra luz u otro ángulo. Con ejemplos, el modelo aprende patrones que no sabrías escribir.", "", ""] },
    { q: ["Un modelo recibe 50.000 correos etiquetados como spam o no spam. ¿Qué tipo de aprendizaje es?", "", ""], o: [["Supervisado", "", ""], ["No supervisado", "", ""], ["Por refuerzo", "", ""]], a: 0, e: ["Cada ejemplo trae la respuesta correcta (la etiqueta), eso define el aprendizaje supervisado.", "", ""] },
  ],
},
{
  id: "F-2", block: "F", min: 20,
  title: ["¿Qué es un LLM? Predecir la siguiente palabra", "Qu'est-ce qu'un LLM ?", "What is an LLM?"],
  body: [`
<p class="lead">Un LLM (Large Language Model) es una red neuronal gigante entrenada para una sola tarea: <b>dado un texto, predecir el siguiente fragmento de texto</b>. De esa tarea tan simple sale casi todo lo que ves en un chat de IA.</p>

<h3>1. El ejemplo que lo explica todo</h3>
<p>Le damos al modelo el comienzo de una frase:</p>
<pre><code>"La capital de Francia es"</code></pre>
<p>El modelo no "busca la respuesta" en ninguna base de datos. Calcula <b>una probabilidad para cada posible siguiente token</b> de su vocabulario. Un resultado típico:</p>
<div class="widget" data-widget="temp"></div>
<p>El modelo elige uno (normalmente uno de los más probables), lo añade al texto y repite el proceso con la frase ya ampliada: <code>"La capital de Francia es París"</code> → ¿qué viene ahora? Probablemente un punto. Así, <b>token a token</b>, se construyen respuestas enteras. A este tipo de modelo se le llama <b>autorregresivo</b>.</p>
<p>Prueba el simulador: con <b>temperature</b> baja el modelo casi siempre dice "París"; con temperature alta, a veces dice "Lyon" o "una". La temperature controla cuánta variedad (y cuánto riesgo) aceptas.</p>

<h3>2. ¿Qué es un token?</h3>
<p>El modelo no lee letras ni palabras completas. Lee <b>tokens</b>: trozos de texto, a menudo palabras o partes de palabras. Cada token es un número entero en un vocabulario de unos 30.000 a 200.000 elementos.</p>
<pre><code>"Desafortunadamente" → ["Des", "afort", "unada", "mente"]   (4 tokens)
"cat"                → ["cat"]                              (1 token)</code></pre>
<p>Por qué te importa: el <b>coste</b> y el <b>límite de memoria</b> de un LLM se miden en tokens, no en palabras. Como regla aproximada, 1.000 tokens equivalen a unas 700 palabras en inglés. En español y francés se gastan algo más.</p>

<h3>3. ¿Cómo puede predecir tan bien?</h3>
<p>Durante el entrenamiento, el modelo leyó una fracción enorme de internet, libros y código, billones de tokens. En cada fragmento hizo la misma prueba: ocultar la siguiente palabra, adivinarla y corregirse al fallar. Para acertar consistentemente sobre texto tan variado, el modelo tuvo que aprender, como efecto secundario, <b>gramática, hechos, estilos y patrones de razonamiento</b>. Nadie le enseñó "la capital de Francia" como una regla: apareció suficientes veces en contextos distintos.</p>

<h3>4. Las piezas que debes conocer</h3>
<table>
<tr><th>Concepto</th><th>Qué es</th><th>Por qué importa</th></tr>
<tr><td><b>Parámetros</b></td><td>Los "diales" internos que el modelo ajustó al entrenar. Un modelo de "7B" tiene 7.000 millones.</td><td>Más parámetros suelen dar más capacidad, pero también más memoria y coste. Un modelo de 7B en 16 bits ocupa unos 14 GB.</td></tr>
<tr><td><b>Ventana de contexto</b></td><td>Cuántos tokens puede "ver" a la vez (tu pregunta + historial + documentos).</td><td>Si el texto es más largo, el modelo no ve lo que sobra. Es su memoria de trabajo.</td></tr>
<tr><td><b>Pesos</b></td><td>Los valores de los parámetros, guardados en archivos.</td><td>Descargar un modelo "abierto" es descargar sus pesos.</td></tr>
<tr><td><b>Temperature</b></td><td>Controla el azar al elegir el siguiente token.</td><td>0 = muy estable y repetible, útil para pruebas. Alto = creativo pero menos fiable.</td></tr>
</table>

<h3>5. Lo que un LLM hace bien y lo que no</h3>
<div class="compare">
<div class="callout ok"><b>Muy bueno en</b><ul><li>Resumir, reescribir, traducir</li><li>Extraer datos de texto desordenado</li><li>Escribir y explicar código</li><li>Clasificar texto (urgente / normal)</li><li>Conversar sobre documentos que le das</li></ul></div>
<div class="callout warn"><b>Débil o peligroso en</b><ul><li><b>Alucinar</b>: inventar datos con tono seguro</li><li>Aritmética larga sin herramientas</li><li>Información posterior a su entrenamiento</li><li>Datos privados que nunca vio</li><li>Repetir exactamente la misma respuesta (es probabilístico)</li></ul></div>
</div>
<p><b>Por qué alucina:</b> el modelo está entrenado para producir texto <i>plausible</i>, no texto <i>verdadero</i>. Si no sabe algo, la continuación más plausible suele ser una respuesta con aspecto de respuesta. Casi todo lo que verás en el curso (RAG, evaluación, guardrails) existe para controlar este problema.</p>

<div class="callout"><b>Ejemplo de la vida real:</b> una empresa de telecomunicaciones pone un chatbot para responder dudas sobre módems. Sin más, el LLM responde con seguridad pasos para un modelo de módem que no existe. Con <b>RAG</b> (lección 5) le das el manual real y le exiges responder solo con él. Con <b>evaluación</b> (bloque 5) compruebas con una batería de preguntas que no inventa. Ese es el trabajo.</div>
`],
  quiz: [
    { q: ["El modelo termina de generar \"La capital de Francia es París\". ¿Cómo lo hizo?", "", ""], o: [["Predijo tokens uno a uno, cada vez según todo el texto anterior", "", ""], ["Buscó la respuesta en una base de datos de capitales", "", ""], ["Ejecutó una regla escrita para Francia", "", ""]], a: 0, e: ["Un LLM puro genera token a token. No consulta una base de datos salvo que se la conectes (RAG, herramientas).", "", ""] },
    { q: ["¿Por qué un LLM puede \"alucinar\"?", "", ""], o: [["Está entrenado para producir texto plausible, no necesariamente verdadero", "", ""], ["Porque tiene pocos parámetros", "", ""], ["Porque la temperature siempre es alta", "", ""]], a: 0, e: ["Plausible no es lo mismo que verdadero. Sin información fiable, completa con lo que suena bien.", "", ""] },
    { q: ["¿Qué sube al aumentar la temperature?", "", ""], o: [["La variedad de la respuesta y el riesgo de errores", "", ""], ["La memoria disponible", "", ""], ["La precisión factual", "", ""]], a: 0, e: ["Reparte más probabilidad entre opciones menos probables, como viste en el simulador.", "", ""] },
  ],
},
{
  id: "F-3", block: "F", min: 20,
  title: ["Las etapas de la vida de un modelo", "Les étapes de la vie d'un modèle", "The life stages of a model"],
  body: [`
<p class="lead">Un modelo como el de un asistente de chat no se entrena una vez. Pasa por <b>etapas sucesivas</b>, cada una con un objetivo, unos datos y un coste distintos. Entender esta cadena es entender el oficio.</p>

<div class="flow">
  <div class="step"><b>1. Pre-entrenamiento</b>Aprende lenguaje y conocimiento general</div><div class="arrow">→</div>
  <div class="step"><b>2. SFT</b>Aprende a seguir instrucciones</div><div class="arrow">→</div>
  <div class="step"><b>3. Alineación</b>DPO / GRPO / RLHF: aprende qué respuestas son mejores</div><div class="arrow">→</div>
  <div class="step"><b>4. Evaluación y despliegue</b>Se mide, se publica, se monitoriza</div>
</div>

<h3>Etapa 1 · Pre-entrenamiento: "ir a la escuela"</h3>
<p><b>Objetivo:</b> que el modelo aprenda cómo funciona el lenguaje y acumule conocimiento general.<br>
<b>Datos:</b> billones de tokens de web, libros, código y artículos, sin etiquetar.<br>
<b>Tarea:</b> predecir el siguiente token, millones de veces.<br>
<b>Coste:</b> miles de GPUs durante semanas o meses, millones de dólares. <b>Solo lo hacen unas pocas organizaciones.</b></p>
<p><b>Resultado:</b> un <i>modelo base</i>. Sabe muchísimo, pero se comporta como un autocompletador. Si le escribes "¿Cuál es la capital de Francia?", puede continuar con "¿Y cuál es la de Alemania?" en lugar de responder, porque en internet las preguntas suelen ir seguidas de más preguntas.</p>

<h3>Etapa 2 · SFT (Supervised Fine-Tuning): "aprender con ejemplos resueltos"</h3>
<p><b>Objetivo:</b> convertir el autocompletador en un asistente que responde.<br>
<b>Datos:</b> miles o decenas de miles de pares <b>instrucción → respuesta ideal</b>, escritos o revisados por personas.<br>
<b>Ejemplo de un dato:</b></p>
<pre><code>Instrucción: Resume en una frase: "El router reinicia cada hora por un fallo de firmware..."
Respuesta:   El router se reinicia cada hora debido a un error de firmware.</code></pre>
<p><b>Coste:</b> horas o días en unas pocas GPUs. <b>Aquí es donde tú puedes trabajar.</b><br>
<b>Clave:</b> la <b>calidad</b> pesa más que la cantidad. 2.000 ejemplos excelentes suelen superar a 200.000 mediocres.</p>

<h3>Etapa 3 · Alineación: "aprender cuál respuesta es mejor"</h3>
<p>Tras SFT el modelo responde, pero a veces con mal tono, demasiado largo o con contenido inadecuado. La alineación afina esto con <b>preferencias</b>, no con respuestas únicas.</p>
<table>
<tr><th>Método</th><th>Qué usa</th><th>Idea</th><th>Ejemplo</th></tr>
<tr><td><b>RLHF</b></td><td>Personas ordenan respuestas; se entrena un modelo de recompensa</td><td>Reforzar lo que prefieren las personas</td><td>Asistentes generalistas</td></tr>
<tr><td><b>DPO</b></td><td>Pares <i>respuesta buena / respuesta mala</i></td><td>Subir la probabilidad de la buena frente a la mala, sin modelo de recompensa aparte</td><td>Que prefiera respuestas concisas y educadas</td></tr>
<tr><td><b>GRPO</b></td><td>Una <b>recompensa verificable</b> (¿es correcto el resultado?)</td><td>Generar varias respuestas, puntuarlas automáticamente y reforzar las que superan el promedio del grupo</td><td>Matemáticas y código, donde se puede comprobar el resultado</td></tr>
</table>

<h3>Etapa 4 · Evaluación, despliegue y monitorización</h3>
<p>Un modelo que "parece bueno en pruebas manuales" no está listo. Se mide con conjuntos de prueba, se compara con la versión anterior, se publica detrás de una API y se vigila en producción (latencia, coste, errores, calidad). <b>Esta etapa no termina nunca</b> y es donde el perfil de QA es más valioso.</p>

<h3>¿En qué etapa trabajarás tú?</h3>
<table>
<tr><th>Etapa</th><th>¿Quién la hace?</th><th>¿Tú?</th></tr>
<tr><td>Pre-entrenamiento</td><td>Laboratorios con miles de GPUs</td><td>Entenderlo, no hacerlo</td></tr>
<tr><td>SFT, DPO, GRPO con LoRA</td><td>Equipos aplicados y startups; viable en una GPU</td><td><b>Sí: tu zona de construcción</b></td></tr>
<tr><td>Evaluación, regresión, calidad</td><td>Ingenieros de evaluación / QA de IA</td><td><b>Sí: tu zona de especialización</b></td></tr>
</table>

<div class="callout"><b>Analogía completa:</b> el pre-entrenamiento es la carrera universitaria (conocimiento amplio), SFT es la formación práctica en una empresa con ejemplos resueltos, la alineación es el feedback de un mentor ("esta redacción es mejor que esta otra"), y la evaluación es el examen y las auditorías periódicas.</div>
`],
  quiz: [
    { q: ["Un modelo base responde a \"¿Capital de Francia?\" con \"¿Capital de Alemania?\". ¿Qué le falta?", "", ""], o: [["SFT: aprender a responder instrucciones", "", ""], ["Más parámetros", "", ""], ["Una temperature más baja", "", ""]], a: 0, e: ["Un modelo base solo completa texto. SFT le enseña el formato pregunta → respuesta.", "", ""] },
    { q: ["Quieres mejorar un modelo en problemas de matemáticas donde la respuesta se comprueba automáticamente. ¿Qué método encaja mejor?", "", ""], o: [["GRPO", "", ""], ["Pre-entrenamiento desde cero", "", ""], ["Solo prompt engineering", "", ""]], a: 0, e: ["GRPO necesita una recompensa verificable. En matemáticas y código se puede calcular automáticamente.", "", ""] },
  ],
},
{
  id: "F-4", block: "F", min: 25,
  title: ["Cómo aprende un modelo: el bucle de entrenamiento", "Comment un modèle apprend", "How a model learns"],
  body: [`
<p class="lead">Entrenar un modelo es repetir un ciclo de cuatro pasos millones de veces: <b>predecir → medir el error → calcular hacia dónde corregir → corregir un poquito</b>. Lo ves mejor con un ejemplo diminuto que con uno gigante.</p>

<h3>1. El problema más pequeño posible</h3>
<p>Una inmobiliaria tiene tres casas vendidas. Queremos un modelo que prediga el precio según los metros cuadrados:</p>
<table><tr><th>m²</th><th>Precio real (mil €)</th></tr><tr><td>30</td><td>90</td></tr><tr><td>50</td><td>150</td></tr><tr><td>80</td><td>240</td></tr></table>
<p>El modelo más simple: <code>precio = w × m²</code>. Solo tiene <b>un parámetro</b>, <code>w</code>. Empezamos con <code>w = 0</code>: el modelo no sabe nada y predice 0 € para todo. (La regla oculta es 3 mil € por m², pero el modelo no lo sabe.)</p>

<h3>2. Los cuatro pasos</h3>
<div class="flow">
  <div class="step"><b>1. Predecir</b>Con w = 0 predice 0 € para 50 m²</div><div class="arrow">→</div>
  <div class="step"><b>2. Medir el error (loss)</b>Real 150, predicho 0: error enorme</div><div class="arrow">→</div>
  <div class="step"><b>3. Gradiente</b>"Si subes w, el error baja"</div><div class="arrow">→</div>
  <div class="step"><b>4. Corregir</b>w sube un poco (paso = learning rate)</div>
</div>
<ul>
<li><b>Loss (pérdida):</b> un único número que dice cuánto se equivoca el modelo. Menor es mejor.</li>
<li><b>Gradiente:</b> la dirección en la que hay que mover el parámetro para que la loss baje. Es como notar hacia dónde baja el suelo mientras bajas una montaña con niebla.</li>
<li><b>Learning rate:</b> el tamaño del paso. Es la decisión más delicada del entrenamiento.</li>
</ul>

<h3>3. Hazlo tú</h3>
<p>Pulsa "1 paso" varias veces y mira cómo <code>w</code> se acerca a 3 y la loss cae. Después cambia el learning rate a "alto" y a "demasiado alto" y observa qué ocurre.</p>
<div class="widget" data-widget="gd"></div>

<h3>4. Lo que acabas de ver y por qué importa</h3>
<table>
<tr><th>Learning rate</th><th>Qué pasa</th><th>Cómo lo reconoces en un entrenamiento real</th></tr>
<tr><td>Pequeño</td><td>Converge de forma suave, pero lenta</td><td>La loss baja despacio; gastas tiempo y dinero de GPU</td></tr>
<tr><td>Algo alto</td><td>Se pasa de largo en cada paso y oscila</td><td>La loss sube y baja sin estabilizarse</td></tr>
<tr><td>Demasiado alto</td><td>Diverge: cada paso empeora el anterior</td><td>La loss se dispara o se vuelve <code>NaN</code>. Hay que parar y bajarlo</td></tr>
</table>

<h3>5. De 1 parámetro a 7.000 millones</h3>
<p>Un LLM hace exactamente esto, con tres diferencias de escala:</p>
<ul>
<li>En lugar de un parámetro <code>w</code>, tiene miles de millones.</li>
<li>En lugar de metros cuadrados y precios, los datos son tokens, y la loss se llama <b>cross-entropy</b>: mide cuán baja fue la probabilidad que el modelo dio al token correcto. Si le dio 94 % a "París", la loss es 0,06 (muy buena). Si le dio 2 %, es 3,9 (mala).</li>
<li>El gradiente de cada parámetro se calcula automáticamente con <b>backpropagation</b>, y librerías como PyTorch lo hacen por ti.</li>
</ul>

<h3>6. Los dos errores clásicos</h3>
<div class="compare">
<div class="callout warn"><b>Overfitting (sobreajuste)</b><br>El modelo memoriza los ejemplos de entrenamiento en lugar de aprender la regla. Es como un estudiante que se aprende de memoria los exámenes pasados. <b>Cómo se detecta:</b> la loss baja en entrenamiento pero sube en datos de validación que el modelo no ha visto.</div>
<div class="callout warn"><b>Underfitting (subajuste)</b><br>El modelo es demasiado simple o se entrenó poco y no capta ni los datos de entrenamiento. <b>Cómo se detecta:</b> la loss se queda alta en ambos conjuntos.</div>
</div>
<p><b>Por eso siempre se separan datos de validación</b>: son el examen sorpresa que revela si el modelo realmente aprendió.</p>

<div class="callout"><b>Lo que debes llevarte:</b> "entrenar" no es magia. Es un bucle de corrección con un número (la loss) que debes aprender a leer. En los bloques 1 y 2 lo programarás tú mismo, línea a línea.</div>
`],
  quiz: [
    { q: ["Entrenas un modelo y la loss se convierte en NaN a los pocos pasos. ¿Qué sospechas primero?", "", ""], o: [["Un learning rate demasiado alto", "", ""], ["Que el modelo ya terminó de aprender", "", ""], ["Que hay pocos datos de validación", "", ""]], a: 0, e: ["Un learning rate excesivo hace divergir el entrenamiento, como en el simulador cuando elegiste 0.001.", "", ""] },
    { q: ["La loss de entrenamiento baja, pero la de validación sube. ¿Qué ocurre?", "", ""], o: [["Overfitting", "", ""], ["Underfitting", "", ""], ["Todo va bien", "", ""]], a: 0, e: ["El modelo memoriza el entrenamiento y falla con datos nuevos.", "", ""] },
  ],
},
{
  id: "F-5", block: "F", min: 25,
  title: ["Fine-tuning, LoRA, QLoRA y cuándo NO usarlos", "Fine-tuning, LoRA et QLoRA", "Fine-tuning, LoRA, QLoRA and when NOT to use them"],
  body: [`
<p class="lead">Antes de hacer fine-tuning hay que preguntarse si de verdad lo necesitas. Muchos problemas se resuelven con un buen prompt o con RAG, que son más baratos y rápidos. Esta lección te da el criterio para decidir.</p>

<h3>1. Tres formas de adaptar un modelo a tu problema</h3>
<table>
<tr><th>Técnica</th><th>Qué haces</th><th>Cuándo usarla</th><th>Coste</th></tr>
<tr><td><b>Prompt engineering</b></td><td>Escribes mejores instrucciones y ejemplos en el prompt</td><td>Siempre es el primer intento</td><td>Casi nulo</td></tr>
<tr><td><b>RAG</b></td><td>Buscas documentos relevantes y se los das al modelo con la pregunta</td><td>El modelo necesita <b>conocimiento</b> que no tiene: manuales, políticas, datos recientes o privados</td><td>Bajo</td></tr>
<tr><td><b>Fine-tuning</b></td><td>Sigues entrenando el modelo con tus ejemplos</td><td>Necesitas cambiar su <b>comportamiento</b>: estilo, formato, tono, una tarea muy específica</td><td>Medio</td></tr>
</table>
<div class="callout"><b>Regla práctica:</b> RAG da conocimiento; fine-tuning da comportamiento. Si tu modelo no conoce el manual de tus routers, usa RAG. Si responde bien pero en el formato equivocado o con un tono que no es el de tu empresa, haz fine-tuning.</div>

<h3>2. Ejemplos reales para decidir</h3>
<table>
<tr><th>Necesidad</th><th>Mejor opción</th><th>Por qué</th></tr>
<tr><td>Responder preguntas sobre la documentación interna, que cambia cada mes</td><td>RAG</td><td>El conocimiento cambia; reentrenar cada mes sería caro y lento</td></tr>
<tr><td>Siempre responder en un JSON con un esquema exacto</td><td>Fine-tuning (o salida estructurada)</td><td>Es un comportamiento, no conocimiento</td></tr>
<tr><td>Clasificar correos en 12 categorías internas</td><td>Fine-tuning de un modelo pequeño</td><td>Tarea específica con muchos ejemplos etiquetados; un modelo pequeño ajustado sale más barato en producción</td></tr>
<tr><td>Resumir actas de reuniones</td><td>Prompt engineering</td><td>Los modelos actuales ya lo hacen bien con buenas instrucciones</td></tr>
<tr><td>Un asistente que habla con el tono exacto de tu marca</td><td>Fine-tuning (SFT)</td><td>Es estilo; difícil de mantener solo con prompts largos</td></tr>
</table>

<h3>3. El problema del fine-tuning completo</h3>
<p>Un modelo de 7.000 millones de parámetros en 16 bits ocupa unos 14 GB solo en pesos. Para entrenarlo también hay que guardar gradientes y el estado del optimizador, lo que multiplica la memoria varias veces. Muchas veces no cabe en una sola GPU, y además cada versión ajustada sería otra copia de 14 GB.</p>

<h3>4. LoRA: no reescribas el libro, pega notas adhesivas</h3>
<p><b>Idea:</b> congelas todos los pesos originales y añades pequeñas matrices entrenables a algunas capas. Solo entrenas esas matrices pequeñas, normalmente menos del 1 % de los parámetros.</p>
<p><b>Matemática en una línea:</b> en lugar de modificar una matriz grande <code>W</code> de d×d, aprendes dos matrices pequeñas <code>A</code> y <code>B</code> de rango <code>r</code> y usas <code>W + B·A</code>. Con d = 4096 y r = 8: 65.536 parámetros en vez de 16.777.216, es decir, un 0,39 %.</p>
<p><b>Ventajas prácticas:</b></p>
<ul>
<li>Entrenas con mucha menos memoria.</li>
<li>El resultado es un <b>adaptador</b> de pocos MB, no una copia de 14 GB. Puedes tener un adaptador por cliente y cargarlos sobre el mismo modelo base.</li>
<li>El modelo original no cambia, así que es fácil volver atrás.</li>
</ul>

<h3>5. QLoRA: LoRA sobre un modelo comprimido</h3>
<p>QLoRA guarda los pesos congelados en <b>4 bits</b> (cuantización) en lugar de 16, y entrena los adaptadores LoRA encima. Es lo que permite ajustar modelos grandes en una sola GPU. Usa el simulador para ver cuánta memoria ocupa solo el modelo:</p>
<div class="widget" data-widget="mem"></div>
<p>Un modelo de 7B baja de 14 GB (16 bits) a 3,5 GB (4 bits). Un modelo de 70B baja de 140 GB a 35 GB. Cuantizar pierde algo de precisión, pero con QLoRA la pérdida de calidad suele ser pequeña.</p>

<h3>6. Los riesgos del fine-tuning</h3>
<ul>
<li><b>Datos malos, modelo malo:</b> el modelo aprende tus errores, sesgos y erratas.</li>
<li><b>Olvido catastrófico:</b> al especializarlo, puede perder capacidades generales.</li>
<li><b>Fugas:</b> si metes datos confidenciales en el entrenamiento, el modelo puede repetirlos.</li>
<li><b>Falsa sensación de mejora:</b> sin un conjunto de evaluación bien hecho, no sabes si mejoró o empeoró.</li>
</ul>

<div class="callout ok"><b>Flujo profesional:</b> (1) intenta con prompt; (2) añade RAG si falta conocimiento; (3) evalúa; (4) solo si sigue fallando por <i>comportamiento</i>, prepara datos y haz fine-tuning con LoRA/QLoRA; (5) vuelve a evaluar contra la versión anterior.</div>
`],
  quiz: [
    { q: ["Tu asistente responde bien, pero no conoce los precios que cambiaron la semana pasada. ¿Qué eliges?", "", ""], o: [["RAG sobre la tarifa actualizada", "", ""], ["Fine-tuning cada semana", "", ""], ["Aumentar la temperature", "", ""]], a: 0, e: ["Es un problema de conocimiento que cambia con frecuencia. RAG lo resuelve sin reentrenar.", "", ""] },
    { q: ["¿Qué entrena LoRA?", "", ""], o: [["Matrices pequeñas añadidas; el modelo base queda congelado", "", ""], ["Todos los pesos del modelo", "", ""], ["Solo el tokenizer", "", ""]], a: 0, e: ["Eso explica por qué necesita poca memoria y produce adaptadores de pocos MB.", "", ""] },
  ],
},
{
  id: "F-6", block: "F", min: 15,
  title: ["Qué puedes construir con esto", "Ce que vous pouvez construire", "What you can build"],
  body: [`
<p class="lead">Aprender IA sin saber qué construirás desmotiva. Aquí tienes proyectos reales, con la técnica que usan, cómo se construyen y qué nivel requieren. Todos son realizables con las herramientas de este curso.</p>

<h3>Proyectos por tipo</h3>
<table>
<tr><th>Proyecto</th><th>Qué hace</th><th>Técnica</th><th>Bloques</th><th>Nivel</th></tr>
<tr><td><b>Asistente de documentación técnica</b></td><td>Responde preguntas sobre manuales citando la fuente</td><td>Embeddings + vector DB + RAG</td><td>3, 4</td><td>Medio</td></tr>
<tr><td><b>Clasificador de tickets o logs</b></td><td>Etiqueta cada entrada (urgente, tipo de fallo, componente)</td><td>Fine-tuning de un modelo pequeño o prompts con salida estructurada</td><td>1, 2, 3</td><td>Medio</td></tr>
<tr><td><b>Detector de anomalías en telemetría</b></td><td>Avisa de comportamientos raros en señales o métricas de red</td><td>ML no supervisado, Pandas</td><td>1, 2</td><td>Básico</td></tr>
<tr><td><b>Asistente con estilo propio</b></td><td>Responde con el tono y formato exactos de una organización</td><td>SFT + LoRA</td><td>3</td><td>Medio-alto</td></tr>
<tr><td><b>Agente que usa herramientas</b></td><td>Consulta una API, ejecuta una consulta SQL y redacta un informe</td><td>Tool calling, LangGraph, MCP</td><td>4</td><td>Alto</td></tr>
<tr><td><b>Framework de evaluación de IA</b></td><td>Mide calidad, detecta regresiones y alucinaciones, bloquea una versión mala</td><td>Datasets, métricas, LLM-juez, CI/CD</td><td>5</td><td>Medio-alto</td></tr>
</table>

<h3>Un proyecto de principio a fin: asistente para soporte técnico de módems</h3>
<div class="flow">
  <div class="step"><b>1. Datos</b>PDF de manuales y tickets antiguos</div><div class="arrow">→</div>
  <div class="step"><b>2. Procesar</b>Limpiar, dividir en trozos (chunking)</div><div class="arrow">→</div>
  <div class="step"><b>3. Indexar</b>Calcular embeddings, guardar en vector DB</div><div class="arrow">→</div>
  <div class="step"><b>4. Responder</b>Recuperar trozos relevantes, generar respuesta con LLM</div><div class="arrow">→</div>
  <div class="step"><b>5. Evaluar</b>200 preguntas de prueba, medir aciertos y alucinaciones</div><div class="arrow">→</div>
  <div class="step"><b>6. Desplegar</b>API con FastAPI en un contenedor, con monitorización</div>
</div>
<p><b>Retos que encontrarás:</b> documentos mal formateados, trozos que cortan una idea por la mitad, preguntas ambiguas, respuestas que suenan bien pero citan una página equivocada, costes que se disparan con el uso y cambios de versión del modelo que rompen cosas que funcionaban.</p>

<h3>Por qué tu perfil es una ventaja</h3>
<p>La mayoría de personas que aprenden IA saben construir demos. Muy pocas saben demostrar que un sistema <b>funciona de forma fiable</b>. Tu experiencia en telecomunicaciones (señales, protocolos, logs) y en QA de software y hardware (casos de prueba, regresión, cobertura, análisis de fallos) es exactamente lo que falta cuando estos sistemas pasan de demo a producto. El curso termina en ese punto.</p>
`],
  quiz: [
    { q: ["Quieres un asistente que responda sobre tus manuales y cite la fuente. ¿Qué arquitectura base eliges?", "", ""], o: [["RAG: embeddings + base vectorial + LLM", "", ""], ["Pre-entrenar un modelo desde cero", "", ""], ["Un modelo sin contexto externo", "", ""]], a: 0, e: ["Es el patrón estándar para responder con documentos propios y poder citar fuentes.", "", ""] },
  ],
},
{
  id: "F-7", block: "F", min: 20,
  title: ["Qué hace un AI / Training Engineer", "Que fait un AI Engineer ?", "What an AI / Training Engineer does"],
  body: [`
<p class="lead">"Trabajar en IA" abarca roles muy distintos. Conocerlos te ayuda a elegir qué aprender y a entender las ofertas de empleo.</p>

<h3>Los roles principales</h3>
<table>
<tr><th>Rol</th><th>Se dedica a</th><th>Herramientas típicas</th></tr>
<tr><td><b>Research Scientist</b></td><td>Inventar nuevos métodos y publicar</td><td>PyTorch, matemáticas avanzadas, clusters de GPU</td></tr>
<tr><td><b>ML / Training Engineer</b></td><td>Entrenar y ajustar modelos de forma fiable y eficiente</td><td>PyTorch, Hugging Face, DeepSpeed/FSDP, GPUs</td></tr>
<tr><td><b>AI Engineer (aplicado)</b></td><td>Construir productos con modelos existentes: RAG, agentes, APIs</td><td>Python, LangChain/LangGraph, FastAPI, vector DBs</td></tr>
<tr><td><b>Data Engineer</b></td><td>Conseguir, limpiar y mover datos a escala</td><td>SQL, Spark, pipelines</td></tr>
<tr><td><b>MLOps</b></td><td>Desplegar, monitorizar y versionar modelos en producción</td><td>Docker, Kubernetes, CI/CD, observabilidad</td></tr>
<tr><td><b>AI Quality / Evaluation Engineer</b></td><td>Medir si el sistema funciona, detectar regresiones, alucinaciones y fallos de seguridad</td><td>Datasets de evaluación, métricas, LLM-juez, testing automatizado</td></tr>
</table>

<h3>¿Qué hace un Training Engineer en un día normal?</h3>
<ol>
<li><b>Revisa los datos.</b> La mayor parte del tiempo no está en el modelo, sino en los datos: duplicados, etiquetas erróneas, ejemplos mal formateados, datos sensibles.</li>
<li><b>Configura un experimento.</b> Elige modelo base, método (SFT/LoRA/DPO), learning rate, tamaño de batch, número de épocas.</li>
<li><b>Lanza el entrenamiento</b> en una o varias GPUs y vigila las curvas de loss.</li>
<li><b>Diagnostica problemas:</b> memoria insuficiente, loss que diverge, entrenamiento demasiado lento, resultados que no se reproducen.</li>
<li><b>Evalúa</b> el modelo nuevo frente al anterior con un conjunto de pruebas fijo.</li>
<li><b>Documenta y registra</b> cada experimento para poder repetirlo y compararlo.</li>
</ol>

<h3>Los retos reales del oficio</h3>
<table>
<tr><th>Reto</th><th>Ejemplo</th></tr>
<tr><td>Memoria de GPU</td><td>"CUDA out of memory": el modelo o el batch no caben. Soluciones: LoRA/QLoRA, batch más pequeño, gradient checkpointing.</td></tr>
<tr><td>Inestabilidad</td><td>La loss se dispara a mitad de entrenamiento. Soluciones: bajar learning rate, recortar gradientes.</td></tr>
<tr><td>Calidad de datos</td><td>El 3 % de las respuestas del dataset están en otro idioma y el modelo empieza a mezclar idiomas.</td></tr>
<tr><td>Evaluación engañosa</td><td>El modelo "mejora" porque el conjunto de prueba se coló en el entrenamiento (data leakage).</td></tr>
<tr><td>Reproducibilidad</td><td>"Funcionó el martes pero no puedo repetirlo": falta registrar semilla, versión de datos y código.</td></tr>
<tr><td>Coste</td><td>Un experimento mal planeado puede gastar cientos de euros de GPU sin aportar información.</td></tr>
</table>

<h3>Qué serás capaz de hacer al terminar el curso</h3>
<ul>
<li>Explicar con claridad, a alguien técnico o no técnico, qué es un LLM, cómo se entrena y dónde falla.</li>
<li>Preparar y limpiar un dataset para SFT y DPO.</li>
<li>Entender y modificar un script de entrenamiento sin depender de código que no comprendes.</li>
<li>Construir un RAG y un agente simple, y llevarlos a una API desplegable.</li>
<li>Diseñar un conjunto de evaluación, medir calidad, detectar regresiones y alucinaciones, y poner un <i>quality gate</i> en CI.</li>
</ul>
<div class="callout warn"><b>Realismo:</b> este curso te da bases sólidas y un portafolio, no la experiencia de años entrenando modelos grandes. Los roles de Training Engineer en laboratorios exigen además sistemas distribuidos y experiencia con clusters. Tu ruta más fuerte y diferenciada es <b>AI Quality / Evaluation Engineer</b> o <b>AI Engineer con foco en calidad</b>.</div>
`],
  quiz: [
    { q: ["Un entrenamiento falla con \"CUDA out of memory\". ¿Qué opción es razonable?", "", ""], o: [["Usar LoRA/QLoRA o reducir el tamaño del batch", "", ""], ["Subir el learning rate", "", ""], ["Añadir más datos de validación", "", ""]], a: 0, e: ["Ambas reducen la memoria necesaria. El learning rate no afecta a la memoria.", "", ""] },
  ],
},
{
  id: "F-8", block: "F", min: 15,
  title: ["Lenguajes, herramientas y hardware", "Langages, outils et matériel", "Languages, tools and hardware"],
  body: [`
<p class="lead">Un único lenguaje domina la IA: <b>Python</b>. No porque sea rápido, sino porque es fácil de leer y casi todas las librerías de IA están hechas para él. El código pesado realmente corre en C++ y CUDA por debajo.</p>

<h3>El stack, capa por capa</h3>
<table>
<tr><th>Capa</th><th>Herramienta</th><th>Para qué sirve</th></tr>
<tr><td>Lenguaje</td><td><b>Python</b></td><td>Pegamento de todo: datos, entrenamiento, APIs</td></tr>
<tr><td>Datos</td><td><b>NumPy, Pandas, SQL</b></td><td>Arreglos numéricos, tablas, consultar bases de datos</td></tr>
<tr><td>Visualización</td><td><b>Matplotlib</b></td><td>Curvas de loss, distribuciones, informes</td></tr>
<tr><td>Exploración</td><td><b>Jupyter Notebooks</b></td><td>Cuaderno interactivo de código + texto + gráficos</td></tr>
<tr><td>Deep learning</td><td><b>PyTorch</b></td><td>Tensores en GPU y cálculo automático de gradientes</td></tr>
<tr><td>Modelos y entrenamiento</td><td><b>Hugging Face</b> (transformers, datasets, peft, trl)</td><td>Cargar modelos, tokenizar, hacer SFT/LoRA/DPO/GRPO</td></tr>
<tr><td>Búsqueda semántica</td><td><b>Embeddings + vector DB</b> (FAISS, Chroma, pgvector)</td><td>Encontrar documentos por significado</td></tr>
<tr><td>Agentes y APIs</td><td><b>LangChain/LangGraph, FastAPI, MCP</b></td><td>Orquestar herramientas y exponer el servicio</td></tr>
<tr><td>Despliegue</td><td><b>Docker, cloud</b></td><td>Empaquetar y ejecutar en cualquier sitio</td></tr>
<tr><td>Seguimiento</td><td><b>Git/GitHub, MLflow, W&amp;B, Langfuse</b></td><td>Versiones, experimentos y trazas</td></tr>
</table>

<h3>¿Por qué PyTorch?</h3>
<p>Sin PyTorch tendrías que derivar a mano el gradiente de cada capa. PyTorch ofrece <b>tensores</b> (como arreglos de NumPy, pero que corren en GPU) y <b>autograd</b>, que calcula todos los gradientes automáticamente. Casi toda la investigación y los modelos abiertos están en PyTorch.</p>

<h3>Hardware: dónde se ejecuta cada cosa</h3>
<table>
<tr><th>Hardware</th><th>Qué puedes hacer</th></tr>
<tr><td><b>Tu Mac (Apple Silicon)</b></td><td>Todo el aprendizaje, datos, RAG, agentes y APIs. Inferencia de modelos pequeños. Fine-tuning de modelos pequeños (0,5B a 3B) con LoRA.</td></tr>
<tr><td><b>Google Colab (GPU gratuita o de pago)</b></td><td>Ejercicios con PyTorch y fine-tuning de modelos pequeños y medianos con QLoRA.</td></tr>
<tr><td><b>GPU en la nube (alquiler por hora)</b></td><td>Modelos de 7B a 70B con QLoRA; entrenamientos largos.</td></tr>
<tr><td><b>Clusters de GPU</b></td><td>Pre-entrenamiento. No lo necesitas para este curso.</td></tr>
</table>
<p><b>Por qué la GPU:</b> entrenar es multiplicar matrices enormes. Una CPU tiene pocos núcleos muy potentes; una GPU tiene miles de núcleos sencillos que hacen esas multiplicaciones en paralelo, mucho más rápido.</p>

<h3>Cómo está organizado este curso</h3>
<div class="flow">
  <div class="step"><b>Empieza aquí</b>Entender la IA (esto que lees)</div><div class="arrow">→</div>
  <div class="step"><b>Bloque 0</b>Matemáticas con intuición</div><div class="arrow">→</div>
  <div class="step"><b>Bloque 1</b>Python y datos</div><div class="arrow">→</div>
  <div class="step"><b>Bloque 2</b>ML y deep learning</div><div class="arrow">→</div>
  <div class="step"><b>Bloque 3</b>LLM y fine-tuning</div><div class="arrow">→</div>
  <div class="step"><b>Bloque 4</b>Agentes y sistemas</div><div class="arrow">→</div>
  <div class="step"><b>Bloque 5</b>Evaluación y calidad</div>
</div>
<div class="callout ok"><b>Cómo estudiar:</b> lee la teoría, responde el quiz (te explica por qué cada respuesta es correcta o no) y haz el ejercicio. Si no entiendes una línea de código, no sigas: pregunta. El objetivo es que al final no dependas de código que no comprendes.</div>
`],
  quiz: [
    { q: ["¿Por qué se entrena en GPU y no en CPU?", "", ""], o: [["Entrenar son multiplicaciones de matrices masivas que se paralelizan en miles de núcleos", "", ""], ["Porque las GPU tienen más memoria de disco", "", ""], ["Porque Python solo funciona en GPU", "", ""]], a: 0, e: ["La GPU hace muchísimas operaciones simples a la vez, justo lo que pide una red neuronal.", "", ""] },
  ],
},
);
