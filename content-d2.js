// Block 2 rewritten in depth. Exercises stay as verified in content-b2.js.
addBefore("2-1", {
  id: "2-0", block: 2, min: 15,
  title: "El ciclo de un proyecto de Machine Learning",
  body: `
<p class="lead">Un proyecto de ML no empieza con un modelo: empieza con una <b>pregunta de negocio</b> y termina con un sistema vigilado en producción. El modelo es solo un paso del medio.</p>

<h3>1. El ciclo completo</h3>
<div class="flow">
  <div class="step"><b>1. Definir el problema</b>¿Qué decisión mejora? ¿Cómo se medirá el éxito?</div><div class="arrow">→</div>
  <div class="step"><b>2. Datos</b>Recoger, limpiar, etiquetar, dividir</div><div class="arrow">→</div>
  <div class="step"><b>3. Línea base</b>Una solución trivial para compararse</div><div class="arrow">→</div>
  <div class="step"><b>4. Entrenar</b>Probar modelos y configuraciones</div><div class="arrow">→</div>
  <div class="step"><b>5. Evaluar</b>Métricas correctas, en datos no vistos</div><div class="arrow">→</div>
  <div class="step"><b>6. Desplegar y vigilar</b>Monitorizar y reentrenar</div>
</div>

<h3>2. Un caso real: predecir fallos de equipos de red</h3>
<table>
<tr><th>Paso</th><th>En este caso</th></tr>
<tr><td>Problema</td><td>Avisar 24 h antes de que un equipo falle para sustituirlo sin cortar el servicio. <b>Éxito:</b> detectar al menos el 80 % de los fallos reales sin que más de la mitad de las alertas sean falsas.</td></tr>
<tr><td>Datos</td><td>Telemetría histórica (temperatura, reinicios, errores) con la etiqueta «falló / no falló en 24 h». Solo el 1 % de los casos son fallos.</td></tr>
<tr><td>Línea base</td><td>«Siempre decir que no fallará»: acierta el 99 % y no sirve de nada. Si tu modelo no la supera en la métrica correcta, no aporta valor.</td></tr>
<tr><td>Entrenar</td><td>Prueba una regresión logística, un árbol, una red pequeña. Compara.</td></tr>
<tr><td>Evaluar</td><td>Precision y recall en datos de un periodo <b>posterior</b> al del entrenamiento.</td></tr>
<tr><td>Vigilar</td><td>Los equipos y el uso cambian: la calidad se degrada (<i>drift</i>). Se mide cada semana y se reentrena.</td></tr></table>

<h3>3. Los tres hábitos que separan a un profesional de un aficionado</h3>
<ul>
<li><b>Empezar por la línea base.</b> Si una regla de dos líneas rinde casi igual que la red neuronal, usa la regla: es más barata, explicable y fácil de probar.</li>
<li><b>Elegir la métrica antes de entrenar.</b> Si la eliges después, tenderás a escoger la que te favorece.</li>
<li><b>Separar los datos antes de mirarlos demasiado.</b> Los datos de test son un examen sorpresa; si los miras, dejan de serlo.</li>
</ul>

<h3>4. ML clásico o deep learning</h3>
<table>
<tr><th></th><th>ML clásico (regresión, árboles)</th><th>Deep learning (redes neuronales)</th></tr>
<tr><td>Datos tabulares (hojas de cálculo)</td><td><b>Suele ganar</b></td><td>Rara vez compensa</td></tr>
<tr><td>Imágenes, audio, texto</td><td>Limitado</td><td><b>Domina</b></td></tr>
<tr><td>Pocos datos</td><td>Funciona bien</td><td>Tiende a sobreajustar</td></tr>
<tr><td>Explicabilidad</td><td>Alta</td><td>Baja</td></tr></table>
<div class="callout"><b>Para llevarte:</b> el modelo es la parte más vistosa y la que menos tiempo ocupa. La mayor parte del valor está en definir bien el problema, tener buenos datos y medir de forma honesta.</div>
`,
  quiz: [
    Q("Un detector que siempre responde «no fallará» acierta el 99 % de las veces en un problema con 1 % de fallos. ¿Qué conclusión sacas?", ["Es un excelente modelo", "La accuracy es engañosa; necesitas precision y recall", "Hay que subir el learning rate"], 1, "Con clases desbalanceadas, la accuracy oculta que no detecta ningún fallo."),
    Q("¿Por qué crear primero una línea base?", ["Para tener una referencia con la que demostrar que el modelo aporta valor", "Para entrenar más rápido", "Para evitar usar datos de validación"], 0, "Sin referencia no sabes si tu modelo complejo mejora algo."),
  ],
});

deepen("2-1", `
<p class="lead"><b>Regresión</b> es predecir un <b>número</b>. Es el modelo más sencillo con el que se ve todo el mecanismo del aprendizaje: predecir, medir el error, calcular el gradiente y corregir. Lo que aprendas aquí es el mismo bucle que entrena un LLM.</p>

<h3>1. Imagen cotidiana: ajustar el precio de un taxi</h3>
<p>Un taxi cobra una tarifa fija más un precio por kilómetro: <code>precio = w·km + b</code>. Si no conoces las tarifas, pero tienes viajes anotados, puedes <b>descubrir</b> w y b con los datos. Eso es una regresión lineal. Datos: 1 km → 3 €, 2 km → 5 €, 3 km → 7 €. La regla oculta es <code>w = 2</code>, <code>b = 1</code>.</p>

<h3>2. ¿Cómo mide el error el modelo?</h3>
<p>La <b>loss</b> más común en regresión es el <b>error cuadrático medio (MSE)</b>: la media de los errores al cuadrado. Si el modelo predice <code>[100, 200]</code> y los valores reales son <code>[110, 190]</code>, los errores son −10 y +10, al cuadrado 100 y 100, y la media es <b>100</b>. ¿Por qué al cuadrado? Para que errores positivos y negativos no se cancelen, y para castigar con más fuerza los errores grandes.</p>

<h3>3. El bucle, con las derivadas ya hechas</h3>
<pre><code>err = w*x + b - y
dMSE/dw = media(2 * err * x)
dMSE/db = media(2 * err)
w = w - lr * dMSE/dw
b = b - lr * dMSE/db</code></pre>
<p>Empezando en <code>w = b = 0</code>, el modelo predice 0 para todo y el error es máximo; el gradiente le dice que suba w y b. En unos cientos de iteraciones converge a <code>w ≈ 2</code> y <code>b ≈ 1</code>.</p>

<h3>4. Qué cambia en la vida real</h3>
<table>
<tr><th>Mundo de juguete</th><th>Mundo real</th></tr>
<tr><td>Una característica (km)</td><td>Decenas o miles (hora, zona, clima, tráfico…)</td></tr>
<tr><td>Una recta</td><td>A menudo curvas: hace falta más capacidad (árboles, redes)</td></tr>
<tr><td>Datos limpios</td><td>Ruido, valores extremos, datos que faltan</td></tr>
<tr><td>Un único learning rate seguro</td><td>Ajustarlo es parte del trabajo</td></tr></table>

<h3>5. Cómo saber si funciona</h3>
<ul>
<li>Compara con una <b>línea base</b>: predecir siempre la media. Si tu modelo no mejora ese MSE, no aprendió nada útil.</li>
<li>Evalúa en <b>datos de validación</b>, no en los de entrenamiento.</li>
<li>Mira los <b>errores individuales</b>, no solo la media: un MSE bueno puede esconder fallos graves en un subgrupo.</li>
</ul>

<h3>6. Errores típicos</h3>
<ul>
<li><b>Características con escalas muy distintas:</b> el gradiente se desbalancea. Estandariza (lección 1-4).</li>
<li><b>Learning rate demasiado alto:</b> la loss crece o da NaN.</li>
<li><b>Pocas iteraciones:</b> el modelo no llega a converger.</li>
<li><b>Extrapolar:</b> un modelo lineal entrenado entre 1 y 10 km no es fiable para 500 km.</li>
</ul>
<div class="callout"><b>En el ejercicio</b> escribirás <code>fit_line</code>. Con datos de <code>y = 2x + 1</code> debe devolver w ≈ 2 y b ≈ 1.</div>
`, [
  Q("Tu modelo predice [100, 200] y lo real es [110, 190]. ¿Cuál es el MSE?", ["10", "100", "20"], 1, "Errores de −10 y +10, al cuadrado 100 y 100; la media es 100."),
  Q("¿Por qué se eleva el error al cuadrado?", ["Para que no se cancelen positivos y negativos y se castiguen más los errores grandes", "Para acelerar el cálculo", "Para evitar overfitting"], 0, "Es una propiedad útil: siempre positivo y penaliza errores grandes."),
  Q("Tu modelo no mejora el MSE de «predecir siempre la media». ¿Qué significa?", ["Que aprendió bien", "Que no ha aprendido nada útil sobre los datos", "Que el learning rate es perfecto"], 1, "La media es la línea base más simple."),
]);

deepen("2-2", `
<p class="lead"><b>Clasificar</b> es predecir una <b>categoría</b>: spam o no spam, falla o no falla, urgente o normal. En lugar de un número, el modelo da una <b>probabilidad</b>, y tú decides a partir de qué valor actúas.</p>

<h3>1. Imagen cotidiana: el filtro de spam</h3>
<p>El modelo no dice «es spam». Dice «hay un 92 % de probabilidad de que sea spam». Tú fijas un <b>umbral</b> (por ejemplo, 50 %) y decides: por encima va a la carpeta de spam. Cambiar el umbral cambia el comportamiento sin reentrenar nada.</p>

<h3>2. La sigmoid: convertir una puntuación en probabilidad</h3>
<p>El modelo calcula primero una puntuación <code>z = w·x + b</code> que puede ser cualquier número. La <b>sigmoid</b> la convierte en una probabilidad entre 0 y 1:</p>
<table><tr><th>z</th><th>sigmoid(z)</th><th>Lectura</th></tr>
<tr><td>−4</td><td>0,018</td><td>Casi seguro que no</td></tr><tr><td>0</td><td>0,5</td><td>Indeciso</td></tr><tr><td>+4</td><td>0,982</td><td>Casi seguro que sí</td></tr></table>

<h3>3. La loss: binary cross-entropy</h3>
<p>Si la clase real es 1, la penalización es <code>−log(p)</code>. Con los números que ya calculaste en el bloque 0:</p>
<table><tr><th>Probabilidad dada a la clase correcta</th><th>Loss</th></tr>
<tr><td>0,90</td><td>0,105</td></tr><tr><td>0,60</td><td>0,511</td></tr><tr><td>0,10</td><td>2,303</td></tr><tr><td>0,01</td><td>4,605</td></tr></table>
<p><b>¿Por qué no usar el error cuadrático?</b> Con cross-entropy la penalización se dispara cuando el modelo está <b>seguro y equivocado</b>, lo que da gradientes fuertes justo cuando más se necesitan. Con MSE el aprendizaje sería más lento en esos casos.</p>

<h3>4. Detalle técnico importante: el recorte con epsilon</h3>
<p><code>log(0)</code> es −infinito. Si el modelo da probabilidad exactamente 0 a la clase correcta, la loss explota. Por eso, en código real, se recorta <code>p</code> entre <code>ε</code> y <code>1−ε</code> (por ejemplo, <code>ε = 1e-12</code>).</p>

<h3>5. Más de dos clases</h3>
<p>Con varias categorías (urgente, normal, spam) se usa <b>softmax</b> en lugar de sigmoid: reparte las probabilidades entre todas. Es lo mismo que hace un LLM con el vocabulario entero.</p>

<h3>6. Dónde se usa (y qué cuidar)</h3>
<table>
<tr><th>Caso</th><th>Cuidado</th></tr>
<tr><td>Detección de fraude</td><td>Clases muy desbalanceadas</td></tr>
<tr><td>Clasificar tickets por urgencia</td><td>El coste de un error no es simétrico: marcar urgente algo normal molesta, no marcar urgente algo crítico es grave</td></tr>
<tr><td>Diagnóstico médico</td><td>El umbral debe ajustarse según el coste de cada tipo de error</td></tr></table>
<div class="callout"><b>En el ejercicio</b> escribirás <code>sigmoid</code> y <code>bce</code>. Comprueba a mano: con <code>y = [1, 0]</code> y <code>p = [0.9, 0.1]</code> la loss es <code>−log(0.9) ≈ 0.105</code>.</div>
`, [
  Q("¿Por qué se recorta p con un epsilon antes de calcular el logaritmo?", ["Para evitar log(0), que es infinito", "Para acelerar el entrenamiento", "Para equilibrar las clases"], 0, "Una probabilidad exactamente 0 daría loss infinita y gradientes inservibles."),
  Q("Tu clasificador da 0,45 de probabilidad de «spam». Con umbral 0,5, ¿qué decides?", ["No spam", "Spam", "Reentrenar"], 0, "0,45 está por debajo del umbral. Cambiar el umbral cambia la decisión sin reentrenar."),
  Q("Para clasificar en tres categorías, ¿qué función usas al final?", ["Sigmoid", "Softmax", "ReLU"], 1, "Softmax reparte las probabilidades entre todas las clases."),
]);

deepen("2-3", `
<p class="lead">La métrica por defecto, la <b>accuracy</b>, puede ser <b>engañosa</b>. En problemas donde lo importante es raro (fallos, fraude, enfermedad) hay que mirar <b>precision</b> y <b>recall</b>. Elegir bien la métrica es una decisión de negocio, no técnica.</p>

<h3>1. La trampa de la accuracy, con un caso real</h3>
<p>Una línea de producción prueba 1.000 equipos y <b>solo 10 están defectuosos</b>. Tres detectores:</p>
<table>
<tr><th>Detector</th><th>Qué hace</th><th>Accuracy</th><th>Precision</th><th>Recall</th><th>F1</th></tr>
<tr><td><b>A</b></td><td>Siempre dice «OK»</td><td><b>99,0 %</b></td><td>—</td><td><b>0 %</b></td><td>—</td></tr>
<tr><td><b>B</b></td><td>Alarmista: detecta 8 defectos y da 20 falsas alarmas</td><td>97,8 %</td><td>28,6 %</td><td>80 %</td><td>0,42</td></tr>
<tr><td><b>C</b></td><td>Equilibrado: detecta 6 con 1 falsa alarma</td><td>99,5 %</td><td>85,7 %</td><td>60 %</td><td>0,71</td></tr></table>
<p>El detector A «gana» en accuracy y es <b>inútil</b>: no detecta ni un defecto. Compruébalo tú mismo:</p>
<div class="widget" data-widget="metrics"></div>

<h3>2. Las cuatro casillas (matriz de confusión)</h3>
<table>
<tr><th></th><th>Realidad: defecto</th><th>Realidad: bueno</th></tr>
<tr><td><b>Dijo: defecto</b></td><td>TP · acierto (verdadero positivo)</td><td>FP · falsa alarma</td></tr>
<tr><td><b>Dijo: OK</b></td><td>FN · defecto que se escapó</td><td>TN · acierto (verdadero negativo)</td></tr></table>

<h3>3. Qué mide cada métrica, en lenguaje cotidiano</h3>
<table>
<tr><th>Métrica</th><th>Pregunta que responde</th><th>Fórmula</th></tr>
<tr><td><b>Precision</b></td><td>De todo lo que marqué como defectuoso, ¿cuánto lo era de verdad? («¿Puedo fiarme de mis alarmas?»)</td><td>TP / (TP + FP)</td></tr>
<tr><td><b>Recall</b></td><td>De todos los defectos reales, ¿cuántos encontré? («¿Se me escapa algo?»)</td><td>TP / (TP + FN)</td></tr>
<tr><td><b>F1</b></td><td>Un único número que equilibra ambas (media armónica)</td><td>2·P·R / (P + R)</td></tr></table>

<h3>4. Cuál priorizar depende del coste del error</h3>
<table>
<tr><th>Situación</th><th>Error más caro</th><th>Prioriza</th></tr>
<tr><td>Detectar un fallo grave de seguridad</td><td>Que se escape (FN)</td><td><b>Recall</b></td></tr>
<tr><td>Bloquear la cuenta de un cliente por fraude</td><td>Bloquear a un inocente (FP)</td><td><b>Precision</b></td></tr>
<tr><td>Filtro de spam</td><td>Perder un correo importante (FP)</td><td><b>Precision</b></td></tr>
<tr><td>Cribado médico inicial</td><td>No detectar la enfermedad (FN)</td><td><b>Recall</b></td></tr></table>
<p>No hay una métrica universalmente mejor. Hay que preguntar «¿qué error me cuesta más?». Cambiar el umbral de decisión mueve el equilibrio: umbral bajo → más recall y menos precision; umbral alto → lo contrario.</p>

<h3>5. Casos borde que tu código debe contemplar</h3>
<ul>
<li>Si el modelo <b>no predice ningún positivo</b>, TP + FP = 0 y la precision no está definida. Se devuelve 0 por convención (o se reporta «sin datos»), nunca un error.</li>
<li>Si <b>no hay positivos reales</b>, el recall no está definido.</li>
<li>Con pocos positivos, una sola predicción cambia mucho la métrica: reporta cuántos ejemplos hay.</li>
</ul>
<div class="callout"><b>Idea de QA:</b> es exactamente el razonamiento de falsos positivos y falsos negativos en pruebas: una alerta que salta demasiado se ignora (pierde precision) y un fallo no detectado llega al cliente (pierde recall).</div>
<div class="callout"><b>En el ejercicio</b> escribirás <code>prf(y_true, y_pred)</code>. Con <code>[1,1,1,0,0,0]</code> y <code>[1,1,0,1,0,0]</code>: TP=2, FP=1, FN=1, así que precision = recall = F1 = 2/3.</div>
`, [
  Q("Un detector que siempre responde «OK» tiene 99 % de accuracy con 1 % de defectuosos. ¿Qué métrica revela el problema?", ["Recall (0 %)", "Accuracy", "Loss"], 0, "No encuentra ningún defecto real, por lo que su recall es 0."),
  Q("Bloquear la cuenta de un cliente inocente es muy costoso. ¿Qué priorizas?", ["Precision", "Recall", "Ninguna"], 0, "Quieres que, cuando bloquees, casi siempre tengas razón: pocas falsas alarmas."),
  Q("Bajas el umbral de decisión de 0,5 a 0,2. ¿Qué suele pasar?", ["Sube el recall y baja la precision", "Sube la precision y baja el recall", "Nada cambia"], 0, "Marcas más casos como positivos: encuentras más defectos pero con más falsas alarmas."),
]);

deepen("2-4", `
<p class="lead">La pregunta más importante de todo el ML: <b>¿funcionará con datos que nunca ha visto?</b> Un modelo que solo acierta con lo que memorizó no sirve. Por eso los datos se dividen <b>antes</b> de entrenar.</p>

<h3>1. Imagen cotidiana: el examen sorpresa</h3>
<p>Un estudiante se aprende de memoria las 100 preguntas del libro. En un examen con esas mismas preguntas saca un 10; en uno con preguntas nuevas, un 4. El primer examen no mide aprendizaje, mide memoria. Con los modelos pasa igual: hay que evaluarlos con preguntas <b>que no han visto</b>.</p>

<h3>2. Los tres conjuntos</h3>
<table>
<tr><th>Conjunto</th><th>Para qué</th><th>Cuándo lo usas</th><th>Tamaño típico</th></tr>
<tr><td><b>Train</b></td><td>El modelo aprende de él</td><td>Durante el entrenamiento</td><td>70–80 %</td></tr>
<tr><td><b>Validation</b></td><td>Ajustar decisiones: learning rate, cuándo parar, qué modelo</td><td>Muchas veces durante el desarrollo</td><td>10–15 %</td></tr>
<tr><td><b>Test</b></td><td>La nota final, honesta</td><td><b>Una sola vez</b>, al final</td><td>10–15 %</td></tr></table>
<p>Si usas el test para tomar decisiones, deja de ser un examen sorpresa: acabas ajustando el modelo a él sin darte cuenta.</p>

<h3>3. Requisitos de una buena división</h3>
<ul>
<li><b>Aleatoria pero reproducible:</b> mezclas los datos con una <b>semilla fija</b> para que cualquier persona obtenga la misma división.</li>
<li><b>Sin solapamiento:</b> ningún ejemplo en dos conjuntos.</li>
<li><b>Sin pérdida:</b> train + validation = todos los datos.</li>
<li><b>Sin modificar los datos originales.</b></li>
</ul>
<p>Con 10 elementos y 20 % de validación: 8 para entrenar y 2 para validar. El tamaño se calcula con <code>int(len(data) * val_frac)</code>.</p>

<h3>4. El enemigo silencioso: la fuga de datos (data leakage)</h3>
<p>Ocurre cuando información del test se cuela en el entrenamiento, y el resultado parece mejor de lo que es. Ejemplos reales:</p>
<table>
<tr><th>Fuga</th><th>Ejemplo</th><th>Cómo evitarla</th></tr>
<tr><td><b>Duplicados entre conjuntos</b></td><td>La misma pregunta aparece en train y en test</td><td>Deduplicar <i>antes</i> de dividir</td></tr>
<tr><td><b>Normalizar con todo el dataset</b></td><td>Calcular la media usando también el test</td><td>Calcular estadísticas solo con train</td></tr>
<tr><td><b>Datos temporales mezclados</b></td><td>Entrenar con datos de junio para «predecir» mayo</td><td>Dividir por tiempo: train = pasado, test = futuro</td></tr>
<tr><td><b>Un mismo usuario en ambos</b></td><td>Fotos de la misma persona en train y test</td><td>Dividir por usuario, no por foto</td></tr></table>
<div class="callout warn"><b>Señal de alarma:</b> si tu modelo obtiene un 99 % en un problema difícil, sospecha de una fuga antes de celebrar.</div>

<h3>5. Validación cruzada (adelanto)</h3>
<p>Con pocos datos, una sola división es poco fiable. La <b>validación cruzada</b> divide en k partes y rota cuál es la de validación; promedias los resultados. Es más fiable, pero k veces más cara.</p>
<div class="callout"><b>En el ejercicio</b> escribirás <code>split(data, val_frac, seed)</code>. Comprueba que no se pierde ni se repite ningún elemento y que la misma semilla da siempre la misma división.</div>
`, [
  Q("Un compañero usa el conjunto de test para elegir el mejor learning rate. ¿Cuál es el problema?", ["El test deja de ser independiente y la nota final queda inflada", "Ninguno, es lo correcto", "Que usa demasiados datos"], 0, "Has ajustado decisiones a ese conjunto. El test debe usarse una sola vez, al final."),
  Q("Tu modelo predice con un 99 % de acierto un problema muy difícil. ¿Qué sospechas primero?", ["Fuga de datos", "Que es un genio", "Que hay que subir la temperature"], 0, "Resultados demasiado buenos suelen indicar duplicados o información filtrada."),
  Q("Predices fallos de equipos con datos de 12 meses. ¿Cómo divides?", ["Aleatoriamente mezclando fechas", "Entrenas con los primeros meses y pruebas con los últimos", "Solo con el último mes"], 1, "En datos temporales, el test debe ser el futuro respecto a train."),
]);

deepen("2-5", `
<p class="lead">Un modelo con mucha capacidad puede <b>memorizar</b> los datos de entrenamiento en lugar de aprender la regla. Las técnicas de regularización son el cinturón de seguridad contra eso.</p>

<h3>1. Imagen cotidiana: el estudiante que memoriza</h3>
<p>Aprenderse de memoria cada respuesta da un 10 en los ejercicios conocidos, y falla ante el primer enunciado nuevo. El que entendió el concepto resuelve ambos. La regularización empuja al modelo a <b>entender</b>, no a memorizar.</p>

<h3>2. Cómo se ve el overfitting</h3>
<table>
<tr><th>Época</th><th>Loss de entrenamiento</th><th>Loss de validación</th><th>Lectura</th></tr>
<tr><td>1</td><td>1,00</td><td>1,05</td><td>Aprendiendo</td></tr><tr><td>5</td><td>0,40</td><td>0,50</td><td>Aprendiendo bien</td></tr>
<tr><td><b>10</b></td><td>0,20</td><td><b>0,42</b></td><td><b>Mejor momento</b></td></tr>
<tr><td>20</td><td>0,05</td><td>0,60</td><td>Memorizando: la validación empeora</td></tr></table>
<p>La separación creciente entre las dos curvas es la huella del sobreajuste.</p>

<h3>3. Las defensas, de la más barata a la más cara</h3>
<table>
<tr><th>Técnica</th><th>Qué hace</th><th>Analogía</th></tr>
<tr><td><b>Más datos</b></td><td>Más variedad: más difícil memorizar</td><td>Estudiar con más ejercicios distintos</td></tr>
<tr><td><b>Modelo más simple</b></td><td>Menos capacidad para memorizar</td><td>Un cuaderno pequeño obliga a resumir</td></tr>
<tr><td><b>Early stopping</b></td><td>Parar cuando la validación deja de mejorar</td><td>Dejar de estudiar cuando ya no aprendes</td></tr>
<tr><td><b>Regularización L2</b></td><td>Penaliza pesos grandes</td><td>Multa por soluciones «extremas»</td></tr>
<tr><td><b>Dropout</b></td><td>Apaga neuronas al azar durante el entrenamiento</td><td>Practicar con parte del equipo ausente: nadie puede depender de un solo compañero</td></tr></table>

<h3>4. L2 con números</h3>
<p>Se suma a la loss un castigo por pesos grandes: <code>loss_total = loss + λ · Σw²</code>. Con loss base 1,0, pesos <code>[1, 2]</code> y λ = 0,1: <code>1,0 + 0,1·(1 + 4) = 1,5</code>. Si el modelo quiere reducir la loss total, tiene que <b>mantener los pesos pequeños</b>, lo que da funciones más suaves y menos ajustadas al ruido.</p>

<h3>5. Early stopping con números</h3>
<p>Validación por época: <code>[1.0, 0.8, 0.7, 0.75, 0.8, 0.9, 0.5]</code> con <b>patience = 2</b>. La mejor es la época 2 (0,7). Las épocas 3 y 4 no mejoran: ya van 2 seguidas sin mejora, así que se detiene y se queda con la época 2. <b>Aunque la época 6 tendría un 0,5</b>, nunca se llega a verla: es la contrapartida de parar pronto (y por eso patience no debe ser demasiado pequeña).</p>

<h3>6. Errores típicos</h3>
<ul>
<li><b>Regularizar sin diagnosticar:</b> si hay underfitting, regularizar empeora todo.</li>
<li><b>Patience demasiado pequeña:</b> para antes de tiempo por una oscilación normal.</li>
<li><b>No guardar el mejor modelo:</b> si paras pero te quedas con el modelo de la última época, has perdido el beneficio. Guarda el checkpoint de la mejor.</li>
<li><b>λ demasiado alto:</b> los pesos se aplastan y el modelo no aprende.</li>
</ul>
<div class="callout"><b>En el ejercicio</b> escribirás <code>l2_loss</code> y <code>early_stop_epoch</code>. Comprueba el segundo con la secuencia de arriba: debe devolver 2.</div>
`, [
  Q("La loss de entrenamiento sigue bajando; la de validación lleva 5 épocas subiendo. ¿Qué técnica encaja?", ["Early stopping", "Subir el learning rate", "Quitar datos de validación"], 0, "Detecta que la validación empeora y se queda con el mejor punto."),
  Q("¿Qué penaliza la regularización L2?", ["Pesos grandes", "Datasets grandes", "Épocas largas"], 0, "Añade λ·Σw² a la loss."),
  Q("Aplicas λ enorme y el modelo no aprende nada. ¿Qué pasó?", ["Los pesos se aplastaron hacia 0: underfitting", "Overfitting", "Fuga de datos"], 0, "Demasiada regularización impide ajustar incluso los datos de entrenamiento."),
]);

deepen("2-6", `
<p class="lead">En el aprendizaje <b>no supervisado</b> no hay respuestas correctas: le das datos sin etiquetar y el algoritmo busca <b>estructura</b> por su cuenta. Es la herramienta para explorar, segmentar y encontrar lo raro.</p>

<h3>1. Imagen cotidiana: ordenar un cajón de calcetines</h3>
<p>Nadie te dijo qué grupos existen. Vuelcas el cajón y los agrupas por parecido: los negros juntos, los deportivos aparte… Eso es <b>clustering</b>. K-means hace lo mismo con números: agrupa puntos que están cerca.</p>

<h3>2. K-means, paso a paso con números</h3>
<p>Cuatro puntos en un plano: <code>(0,0), (0,1), (10,10), (10,11)</code>. Pedimos <b>k = 2 grupos</b> y colocamos dos centros iniciales en <code>(0,0)</code> y <code>(10,10)</code>.</p>
<div class="flow">
  <div class="step"><b>1. Asignar</b>Cada punto va al centro más cercano</div><div class="arrow">→</div>
  <div class="step"><b>2. Mover</b>Cada centro pasa a la media de sus puntos</div><div class="arrow">→</div>
  <div class="step"><b>3. Repetir</b>Hasta que los centros dejen de moverse</div>
</div>
<table>
<tr><th>Grupo</th><th>Puntos asignados</th><th>Nuevo centro (media)</th></tr>
<tr><td>A</td><td>(0,0), (0,1)</td><td><b>(0, 0,5)</b></td></tr>
<tr><td>B</td><td>(10,10), (10,11)</td><td><b>(10, 10,5)</b></td></tr></table>
<p>Ya está estable: repetir no cambia nada. Es lo que calcula tu función <code>kmeans_step</code> en una iteración.</p>

<h3>3. Casos reales</h3>
<table>
<tr><th>Aplicación</th><th>Qué agrupas</th></tr>
<tr><td>Segmentación de clientes</td><td>Usuarios por hábitos de uso</td></tr>
<tr><td>Logs y telemetría</td><td>Patrones de comportamiento de red; el grupo diminuto y alejado es candidato a <b>anomalía</b></td></tr>
<tr><td>Compresión</td><td>Reducir colores de una imagen a k representantes</td></tr>
<tr><td>Exploración de datasets de texto</td><td>Agrupar documentos por tema usando embeddings</td></tr></table>

<h3>4. Limitaciones (importantes para no engañarse)</h3>
<ul>
<li><b>Hay que elegir k:</b> el algoritmo no lo descubre. Se prueba con varios valores y se inspecciona el resultado.</li>
<li><b>La inicialización importa:</b> distintos centros iniciales pueden dar grupos distintos. Se repite varias veces.</li>
<li><b>Asume grupos «redondos» y de tamaño parecido:</b> falla con formas alargadas o muy desiguales.</li>
<li><b>Sensible a la escala:</b> una característica con valores grandes domina la distancia. Estandariza antes (lección 1-4).</li>
<li><b>Grupo vacío:</b> si ningún punto se asigna a un centro, no hay media que calcular. Se conserva el centro (como en el ejercicio) o se reinicia.</li>
</ul>
<div class="callout warn"><b>Cuidado:</b> el algoritmo siempre devuelve k grupos, aunque los datos no tengan estructura. Que haya clusters no significa que sean <i>significativos</i>: hay que interpretarlos con alguien que conozca el dominio.</div>
<div class="callout"><b>En el ejercicio</b> escribirás <code>kmeans_step</code>. Con los puntos de arriba debe devolver los centros <code>[[0, 0.5], [10, 10.5]]</code>.</div>
`, [
  Q("¿Qué diferencia fundamental hay entre supervisado y no supervisado?", ["Los datos no tienen etiquetas en el segundo", "El no supervisado usa más datos", "El supervisado no necesita entrenamiento"], 0, "En no supervisado buscas estructura sin respuestas correctas."),
  Q("En k-means, ¿qué haces en el paso «mover»?", ["Elimino los puntos lejanos", "Coloco cada centro en la media de sus puntos asignados", "Añado un grupo nuevo"], 1, "Cada centroide se recalcula como la media de su grupo."),
  Q("Una característica tiene valores de 0–1 y otra de 0–100.000. ¿Qué haces antes de k-means?", ["Estandarizar", "Nada", "Eliminar la primera"], 0, "Sin estandarizar, la de escala grande domina las distancias."),
]);

deepen("2-7", `
<p class="lead">Una <b>red neuronal</b> es una pila de las capas que ya conoces (matriz + sesgo), con una pequeña función no lineal entre ellas. Esa función es lo que convierte una calculadora lineal en algo capaz de aprender patrones complejos.</p>

<h3>1. Imagen cotidiana: un equipo de revisores</h3>
<p>Para decidir si aprobar un crédito, varios revisores miran los mismos datos, cada uno fijándose en algo distinto (ingresos, deudas, antigüedad). Un coordinador combina sus opiniones. Cada revisor es una <b>neurona</b>; el conjunto de revisores, una <b>capa</b>; el coordinador, la capa siguiente.</p>

<h3>2. Una neurona, en una línea</h3>
<pre><code>salida = activación( entrada · pesos + sesgo )</code></pre>
<p>Es lo que ya hacías con <code>layer(x, W, b)</code>, más una <b>activación</b>.</p>

<h3>3. La activación ReLU y por qué es imprescindible</h3>
<p><code>ReLU(z) = max(0, z)</code>: deja pasar lo positivo y anula lo negativo. Parece trivial, pero sin ella apilar capas no sirve de nada: <b>dos transformaciones lineales seguidas equivalen a una sola</b> (multiplicar por A y luego por B es multiplicar por A·B). La no linealidad permite aprender curvas, esquinas y relaciones complejas.</p>

<h3>4. Un forward pass completo con números</h3>
<p>Red de 2 entradas → 2 neuronas ocultas → 1 salida, con <code>x = [1, −1]</code>:</p>
<table>
<tr><th>Paso</th><th>Cálculo</th><th>Resultado</th></tr>
<tr><td>Capa 1: <code>x @ W1 + b1</code></td><td><code>W1 = [[1,0],[0,1]]</code>, <code>b1 = [0,0]</code></td><td><code>[1, −1]</code></td></tr>
<tr><td>ReLU</td><td>anula los negativos</td><td><code>[1, 0]</code></td></tr>
<tr><td>Capa 2: <code>h @ W2 + b2</code></td><td><code>W2 = [[2],[3]]</code>, <code>b2 = [1]</code></td><td><code>1·2 + 0·3 + 1 = </code><b>3</b></td></tr></table>
<p>Esa es la salida del modelo para esa entrada. <b>Forward pass</b> = calcular la salida de entrada a salida.</p>

<h3>5. «Profundo» y escala</h3>
<p>«Deep learning» significa muchas capas. Cada capa extrae características más abstractas: en una imagen, bordes → formas → objetos. Un LLM apila decenas de bloques (atención + red feed-forward) con miles de millones de parámetros, pero cada pieza es lo que acabas de calcular.</p>

<h3>6. Qué necesita una red para funcionar bien</h3>
<table>
<tr><th>Ingrediente</th><th>Por qué</th></tr>
<tr><td>Datos suficientes</td><td>Muchos parámetros pueden memorizar con pocos ejemplos</td></tr>
<tr><td>Entradas estandarizadas</td><td>Evita que unas características dominen</td></tr>
<tr><td>Inicialización razonable</td><td>Pesos todos iguales o enormes bloquean el aprendizaje</td></tr>
<tr><td>Learning rate adecuado</td><td>Es el hiperparámetro más sensible</td></tr></table>

<h3>7. Errores típicos</h3>
<ul>
<li><b>Olvidar la activación entre capas:</b> la red se comporta como una sola capa lineal.</li>
<li><b>Aplicar ReLU a la última capa de regresión:</b> impediría predecir valores negativos.</li>
<li><b>Errores de forma</b> entre capas: la salida de una debe encajar con la entrada de la siguiente.</li>
<li><b>Creer que más grande es mejor:</b> con pocos datos, una red pequeña suele ganar.</li>
</ul>
<div class="callout"><b>En el ejercicio</b> escribirás <code>relu</code> y <code>mlp_forward</code>. Con la red de arriba y <code>x = [1, −1]</code> el resultado debe ser <code>[3.0]</code>.</div>
`, [
  Q("¿Qué ocurre si quitas la activación entre dos capas lineales?", ["Se comportan como una sola capa lineal", "El modelo aprende más rápido", "Aumenta el número de parámetros"], 0, "Multiplicar por dos matrices seguidas equivale a multiplicar por su producto."),
  Q("ReLU aplicada a [1, −1] da…", ["[1, −1]", "[1, 0]", "[0, 1]"], 1, "Deja pasar lo positivo y anula lo negativo."),
  Q("Estás prediciendo temperaturas que pueden ser negativas. ¿Dónde NO pones ReLU?", ["En la capa de salida", "En las capas ocultas", "En ninguna"], 0, "Anularía los valores negativos que debes poder predecir."),
]);

deepen("2-8", `
<p class="lead"><b>Backpropagation</b> es el algoritmo que calcula cuánto contribuyó cada parámetro al error, para poder corregir todos a la vez. Es la regla de la cadena aplicada hacia atrás. No tendrás que escribirlo en el trabajo (PyTorch lo hace), pero entenderlo una vez te quita el misterio.</p>

<h3>1. Imagen cotidiana: repartir la culpa en una cadena de producción</h3>
<p>Una fábrica con tres estaciones produce una pieza defectuosa. Para saber a quién corregir, vas <b>hacia atrás</b> desde el defecto: ¿cuánto contribuyó la última estación? ¿Y la anterior, dado lo que recibió? Cada estación recibe una parte proporcional de la responsabilidad.</p>

<h3>2. La red mínima</h3>
<pre><code>h = w1 · x          (capa 1)
a = ReLU(h)         (activación)
ŷ = w2 · a          (capa 2)
L = (ŷ − y)²        (error)</code></pre>

<h3>3. Forward con números: <code>w1=0,5, w2=1,5, x=2, y=1</code></h3>
<table>
<tr><th>Variable</th><th>Cálculo</th><th>Valor</th></tr>
<tr><td>h</td><td>0,5 · 2</td><td>1,0</td></tr><tr><td>a</td><td>ReLU(1,0)</td><td>1,0</td></tr>
<tr><td>ŷ</td><td>1,5 · 1,0</td><td>1,5</td></tr><tr><td>L</td><td>(1,5 − 1)²</td><td>0,25</td></tr></table>

<h3>4. Backward: de la loss hacia los pesos</h3>
<table>
<tr><th>Gradiente</th><th>Cómo</th><th>Valor</th></tr>
<tr><td>dL/dŷ</td><td>2(ŷ − y) = 2 · 0,5</td><td>1,0</td></tr>
<tr><td><b>dL/dw2</b></td><td>dL/dŷ · a = 1,0 · 1,0</td><td><b>1,0</b></td></tr>
<tr><td>dL/da</td><td>dL/dŷ · w2 = 1,0 · 1,5</td><td>1,5</td></tr>
<tr><td>dL/dh</td><td>dL/da · (h &gt; 0 ? 1 : 0)</td><td>1,5</td></tr>
<tr><td><b>dL/dw1</b></td><td>dL/dh · x = 1,5 · 2</td><td><b>3,0</b></td></tr></table>
<p>Lectura: subir <code>w1</code> aumentaría el error a razón de 3 por unidad; subir <code>w2</code>, a razón de 1. Para reducirlo, ambos deben <b>bajar</b>. El gradiente de w1 es mayor porque su efecto se propaga por toda la cadena.</p>

<h3>5. Cómo comprobar que lo hiciste bien: el gradient checking</h3>
<p>Calcula el gradiente numérico moviendo cada peso una milésima y observando cuánto cambia L: da 3,0 y 1,0, los mismos que el cálculo analítico. Si coinciden, tu backprop es correcto. Es una prueba automática con oráculo, al estilo de las que escribes como QA.</p>

<h3>6. Qué hace PyTorch por ti</h3>
<p>PyTorch construye un grafo con cada operación del forward y, al llamar a <code>loss.backward()</code>, recorre ese grafo hacia atrás aplicando la regla de la cadena automáticamente. Eso se llama <b>autograd</b>. Tú escribes solo el forward.</p>

<h3>7. Problemas conocidos en redes profundas</h3>
<ul>
<li><b>Gradientes que se desvanecen:</b> al multiplicar muchos números menores que 1, el gradiente llega casi a 0 a las primeras capas y no aprenden. Las conexiones residuales y ReLU ayudan.</li>
<li><b>Gradientes que explotan:</b> el caso contrario. Se mitiga recortando el gradiente (<i>gradient clipping</i>).</li>
<li><b>ReLU «muertas»:</b> si una neurona queda siempre en negativo, su gradiente es 0 y deja de aprender.</li>
</ul>
<div class="callout"><b>En el ejercicio</b> escribirás <code>loss</code> y <code>grads</code>. Con <code>(0,5, 1,5, 2, 1)</code> debes obtener <code>dw1 = 3,0</code> y <code>dw2 = 1,0</code>, y la prueba los contrasta con el cálculo numérico.</div>
`, [
  Q("¿Qué regla matemática aplica backpropagation?", ["Regla de la cadena", "Teorema de Bayes", "Ley de los grandes números"], 0, "Multiplica los efectos a lo largo de la cadena de operaciones, de atrás hacia delante."),
  Q("¿Qué hace loss.backward() en PyTorch?", ["Calcula los gradientes de todos los parámetros", "Actualiza los pesos", "Evalúa el modelo"], 0, "Solo calcula gradientes. Actualizar los pesos lo hace optimizer.step()."),
  Q("Una red profunda no aprende en sus primeras capas porque el gradiente llega casi a 0. ¿Cómo se llama el problema?", ["Gradientes que se desvanecen", "Overfitting", "Data leakage"], 0, "Se multiplican muchos factores menores que 1 y la señal se apaga."),
]);

deepen("2-9", `
<p class="lead"><b>PyTorch</b> es la librería con la que se entrenan casi todos los modelos modernos. Automatiza dos cosas tediosas: calcular gradientes y ejecutar en GPU. <b>El bucle de entrenamiento siempre es el mismo</b>, desde una neurona hasta un LLM.</p>

<h3>1. Imagen cotidiana: un entrenador de gimnasio</h3>
<p>En cada serie: (1) haces el ejercicio, (2) el entrenador mide cómo lo hiciste, (3) te dice qué corregir, (4) ajustas la postura. Repites cientos de veces. Así se entrena un modelo:</p>
<div class="flow">
  <div class="step"><b>1. Forward</b><code>pred = model(x)</code></div><div class="arrow">→</div>
  <div class="step"><b>2. Loss</b><code>loss = loss_fn(pred, y)</code></div><div class="arrow">→</div>
  <div class="step"><b>3. Backward</b><code>loss.backward()</code></div><div class="arrow">→</div>
  <div class="step"><b>4. Actualizar</b><code>optimizer.step()</code></div>
</div>
<p>Y antes de cada iteración: <code>optimizer.zero_grad()</code>.</p>

<h3>2. Por qué existe zero_grad()</h3>
<p>PyTorch <b>acumula</b> los gradientes: cada <code>backward()</code> suma a lo que ya había. Eso es útil en algunos casos avanzados, pero por defecto causaría que los gradientes de la iteración anterior contaminaran la actual. Por eso se pone a cero antes de cada paso. <b>Olvidarlo es uno de los bugs silenciosos más típicos</b>: el modelo entrena, pero mal.</p>

<h3>3. Tensores</h3>
<p>Un <b>tensor</b> es como un arreglo de NumPy que puede vivir en GPU y recordar cómo se calculó para derivar. Mismo vocabulario de formas y ejes que ya dominas.</p>
<pre><code>device = "mps" if torch.backends.mps.is_available() else "cuda" if torch.cuda.is_available() else "cpu"
x = torch.linspace(-1, 1, 100).unsqueeze(1)    # (100, 1)
y = 2 * x + 1</code></pre>
<p>En un Mac con Apple Silicon el acelerador se llama <code>"mps"</code>.</p>

<h3>4. El bucle completo (laboratorio)</h3>
<pre><code>model = nn.Linear(1, 1)
opt = torch.optim.SGD(model.parameters(), lr=0.1)
for epoch in range(200):
    pred = model(x)
    loss = nn.functional.mse_loss(pred, y)
    opt.zero_grad()
    loss.backward()
    opt.step()
print(model.weight.item(), model.bias.item())   # ≈ 2 y ≈ 1</code></pre>
<p>Mismo problema que la lección 2-1, pero PyTorch hace el cálculo de gradientes.</p>

<h3>5. Lo que hay dentro de optimizer.step()</h3>
<p>En SGD, para cada parámetro: <code>valor ← valor − lr · grad</code>. El ejercicio te hace escribir ese optimizador mínimo para quitarle el misterio. Con un parámetro de valor 1,0, gradiente 2,0 y lr 0,1: <code>1,0 − 0,1·2,0 = 0,8</code>. Optimizadores como <b>Adam</b> añaden «memoria» de gradientes pasados para adaptar el paso, y es el más usado hoy.</p>

<h3>6. Vocabulario que aparecerá constantemente</h3>
<table>
<tr><th>Término</th><th>Significado</th></tr>
<tr><td><b>Época</b></td><td>Una pasada completa por todos los datos</td></tr>
<tr><td><b>Batch</b></td><td>Grupo de ejemplos procesados en un paso</td></tr>
<tr><td><b>Paso (step)</b></td><td>Un forward + backward + actualización</td></tr>
<tr><td><b>Checkpoint</b></td><td>Copia guardada del modelo en un momento dado</td></tr>
<tr><td><b>model.train() / model.eval()</b></td><td>Activa o desactiva comportamientos como dropout</td></tr></table>

<h3>7. Errores típicos</h3>
<ul>
<li><b>Olvidar <code>zero_grad()</code>.</b></li>
<li><b>Olvidar <code>model.eval()</code> al evaluar</b> (dropout sigue activo) o <code>torch.no_grad()</code> (gasta memoria).</li>
<li><b>Datos y modelo en dispositivos distintos</b> (uno en CPU, otro en GPU).</li>
<li><b>Mezclar <code>loss</code> como tensor y como número:</b> para registrar usa <code>loss.item()</code>.</li>
</ul>
<div class="callout"><b>En el ejercicio</b> completarás <code>zero_grad()</code> y <code>step()</code> de un optimizador mínimo. Comprueba que tras <code>zero_grad</code>, un <code>step</code> no mueve el parámetro.</div>
`, [
  Q("Olvidas optimizer.zero_grad() en cada iteración. ¿Qué pasa?", ["Los gradientes se acumulan entre iteraciones y el entrenamiento sale mal", "El modelo no entrena nada", "Da error inmediato"], 0, "No falla con error, que es lo peligroso: entrena, pero con gradientes contaminados."),
  Q("¿Qué hace loss.backward()?", ["Calcula los gradientes", "Actualiza los pesos", "Calcula la loss"], 0, "La actualización la hace optimizer.step()."),
  Q("Evalúas el modelo y los resultados varían entre ejecuciones con los mismos datos. ¿Qué olvidaste probablemente?", ["model.eval() para desactivar dropout", "Subir el learning rate", "Más épocas"], 0, "Con dropout activo, cada pasada apaga neuronas distintas."),
]);

addAfter("2-9", {
  id: "2-10", block: 2, min: 25,
  title: "Proyecto integrador del Bloque 2: entrenar y evaluar de forma honesta",
  body: `
<p class="lead">El objetivo del bloque se cumple cuando puedes <b>entrenar un modelo y demostrar, con evidencia, que realmente funciona</b>. Este proyecto reúne todas las lecciones.</p>

<h3>El escenario</h3>
<p>Tienes telemetría de 2.000 equipos de red con 6 características (temperatura media, reinicios, errores por hora…) y una etiqueta «falló en las siguientes 24 h». Solo <b>el 5 %</b> falló. Debes construir un detector de fallos y decidir si está listo para usarse.</p>

<h3>Pasos del proyecto</h3>
<table>
<tr><th>#</th><th>Qué haces</th><th>Lección</th></tr>
<tr><td>1</td><td>Cargas los datos con Pandas, miras nulos y distribución de cada columna</td><td>1-5, 1-7</td></tr>
<tr><td>2</td><td>Divides en train / validation / test <b>por tiempo</b> (sin fuga) con semilla fija</td><td>2-4</td></tr>
<tr><td>3</td><td>Estandarizas usando <b>solo</b> la media y desviación de train</td><td>1-4, 2-4</td></tr>
<tr><td>4</td><td>Estableces la línea base: «nunca falla» y mides precision/recall</td><td>2-0, 2-3</td></tr>
<tr><td>5</td><td>Entrenas una regresión logística y una red pequeña con PyTorch</td><td>2-2, 2-7, 2-9</td></tr>
<tr><td>6</td><td>Dibujas las curvas de train y validation; aplicas early stopping si hace falta</td><td>1-7, 2-5</td></tr>
<tr><td>7</td><td>Ajustas el umbral de decisión según el coste de cada error</td><td>2-3</td></tr>
<tr><td>8</td><td>Evalúas <b>una sola vez</b> en test y reportas precision, recall y F1</td><td>2-3, 2-4</td></tr>
<tr><td>9</td><td>Intentas agrupar los fallos con k-means para ver si hay tipos de fallo</td><td>2-6</td></tr></table>

<h3>Lo que debe responder tu informe</h3>
<ul>
<li>¿Mejora el modelo a la línea base en la métrica elegida, y por cuánto?</li>
<li>¿Hay overfitting? Muestra las curvas.</li>
<li>¿Qué umbral eliges y por qué (coste de un fallo no detectado frente a una falsa alarma)?</li>
<li>¿Qué <b>no</b> sabes todavía? (Honestidad sobre los límites: pocas muestras de fallo, un solo periodo, etc.)</li>
</ul>
<div class="callout warn"><b>Trampas que debes evitar:</b> usar accuracy como métrica, mezclar fechas al dividir, estandarizar con todo el dataset, mirar el test para elegir el umbral, y reportar solo el mejor de varios intentos sin decir cuántos hiciste.</div>
<div class="callout ok"><b>Este proyecto demuestra lo que buscan los empleadores:</b> que sabes evaluar un modelo sin engañarte. Publícalo en GitHub con el informe como README.</div>
`,
  quiz: [
    Q("Tu modelo mejora la línea base de 0 % a 55 % de recall en test, pero tuviste que probar 40 configuraciones. ¿Qué debes reportar?", ["Solo el mejor resultado", "El mejor resultado indicando que probaste 40 configuraciones", "Nada, es información interna"], 1, "Probar muchas veces y quedarte con el mejor infla la nota. Hay que declararlo."),
    Q("¿Con qué datos calculas la media para estandarizar?", ["Con todo el dataset", "Solo con train", "Solo con test"], 1, "Usar test en el cálculo es una fuga de datos."),
  ],
});
