// Block 0 rewritten in depth. Exercises stay as verified in content-b0.js.
addBefore("0-1", {
  id: "0-0", block: 0, min: 12,
  title: "Las matemáticas que sí necesitas (y las que no)",
  body: `
<p class="lead">No necesitas ser matemática para trabajar en IA. Necesitas <b>intuición sobre cuatro ideas</b> y saber leer fórmulas sin miedo. Con eso entiendes el 90 % de lo que ocurre dentro de un modelo.</p>

<h3>Las cuatro ideas, en lenguaje cotidiano</h3>
<table>
<tr><th>Idea</th><th>Imagen cotidiana</th><th>Dónde aparece en IA</th></tr>
<tr><td><b>Vector</b></td><td>La ficha de un jugador de videojuego: fuerza 8, velocidad 3, magia 5 → <code>[8, 3, 5]</code></td><td>Un texto, una imagen o una señal se convierte en una lista de números</td></tr>
<tr><td><b>Matriz</b></td><td>Una fábrica con una tabla de recetas: entran ingredientes, salen productos mezclados</td><td>Cada capa de una red neuronal es una matriz que transforma datos</td></tr>
<tr><td><b>Probabilidad</b></td><td>"Hay un 70 % de lluvia": certeza en grados, no sí o no</td><td>El modelo no responde «París»: da probabilidades para cada palabra posible</td></tr>
<tr><td><b>Derivada / gradiente</b></td><td>La pendiente del suelo bajo tus pies cuando bajas una montaña con niebla</td><td>Así sabe el modelo hacia dónde corregir sus parámetros</td></tr>
</table>

<h3>Cómo leer una fórmula sin asustarte</h3>
<p>Una fórmula es una frase muy comprimida. Tradúcela palabra por palabra:</p>
<pre><code>ŷ = w · x + b
"la predicción (ŷ) es el peso (w) multiplicado por la entrada (x), más un sesgo (b)"</code></pre>
<table>
<tr><th>Símbolo</th><th>Se lee</th><th>Ejemplo</th></tr>
<tr><td><code>Σ</code></td><td>"suma de todos"</td><td><code>Σ x</code> con x = [3,1,4] da 8</td></tr>
<tr><td><code>‖a‖</code></td><td>"longitud del vector a"</td><td>‖[3,4]‖ = 5</td></tr>
<tr><td><code>ŷ</code></td><td>"y con sombrero": lo que predice el modelo (y es el valor real)</td><td>Real 150, ŷ = 143</td></tr>
<tr><td><code>∂L/∂w</code></td><td>"cuánto cambia L si muevo w un poco"</td><td>Si vale +3, subir w empeora L</td></tr>
</table>

<h3>Lo que NO necesitas</h3>
<p>Demostraciones, cálculo integral avanzado, álgebra abstracta. Un ingeniero aplicado casi nunca deriva a mano: PyTorch calcula los gradientes. Lo que sí necesitas es <b>poder razonar</b>: «si la loss no baja, ¿será el learning rate? ¿las formas de las matrices? ¿los datos?».</p>

<div class="callout"><b>Cómo usar este bloque:</b> cada lección parte de una imagen cotidiana, hace un ejemplo con números pequeños que puedes verificar con calculadora, y termina en un ejercicio de código. Si el número te sale igual que en el texto, lo has entendido.</div>
`,
  quiz: [
    Q("En la fórmula ŷ = w·x + b, ¿qué representa ŷ?", ["El valor real que debería salir", "La predicción del modelo", "El error del modelo"], 1, "El sombrero indica «estimado por el modelo». El valor real se escribe y; la diferencia entre ambos es el error."),
    Q("¿Qué debes poder hacer tú, aunque PyTorch calcule los gradientes?", ["Derivar a mano cada capa", "Razonar por qué una loss no baja", "Memorizar fórmulas"], 1, "El valor profesional está en diagnosticar: learning rate, formas, datos. La derivación mecánica la hace la librería."),
  ],
});

deepen("0-1", `
<p class="lead">Un <b>vector</b> es una lista de números que describe algo. Casi todo en IA empieza convirtiendo cosas del mundo (textos, fotos, señales, usuarios) en vectores, porque con números sí se pueden calcular parecidos.</p>

<h3>1. Una imagen cotidiana: la ficha de un jugador</h3>
<p>En un videojuego, cada personaje es una lista de atributos:</p>
<table><tr><th>Personaje</th><th>Fuerza</th><th>Velocidad</th><th>Magia</th><th>Vector</th></tr>
<tr><td>Guerrero</td><td>9</td><td>3</td><td>1</td><td><code>[9, 3, 1]</code></td></tr>
<tr><td>Paladín</td><td>8</td><td>2</td><td>3</td><td><code>[8, 2, 3]</code></td></tr>
<tr><td>Mago</td><td>1</td><td>4</td><td>9</td><td><code>[1, 4, 9]</code></td></tr></table>
<p>A simple vista, Guerrero y Paladín son parecidos y Mago es distinto. La pregunta de la IA es: <b>¿cómo se calcula ese «parecido» con una fórmula?</b></p>

<h3>2. El producto punto: cuánto coinciden</h3>
<p>Multiplicas posición por posición y sumas. Con <code>[1,2,3]</code> y <code>[2,0,1]</code>: <code>1·2 + 2·0 + 3·1 = 5</code>. Si dos vectores tienen valores grandes en las mismas posiciones, el resultado es grande; si uno es grande donde el otro es cero, aporta poco.</p>
<p><b>Problema:</b> el producto punto crece también con la <i>magnitud</i>. Un texto largo y uno corto sobre el mismo tema darían resultados distintos solo por la longitud.</p>

<h3>3. Similitud coseno: solo importa la dirección</h3>
<p>Se divide el producto punto por las longitudes de ambos vectores. El resultado va de −1 a 1 y mide el <b>ángulo</b> entre ellos:</p>
<ul>
<li><code>1</code> → misma dirección (mismo significado)</li>
<li><code>0</code> → perpendiculares (sin relación)</li>
<li><code>−1</code> → direcciones opuestas</li>
</ul>
<p>Comprueba con números: <code>[3,4]</code> y <code>[6,8]</code> dan coseno <b>1,0</b> (uno es el doble del otro, misma dirección). <code>[2,1]</code> y <code>[1,2]</code> dan <b>0,8</b>: parecidos pero no iguales. Mueve el control:</p>
<div class="widget" data-widget="cos"></div>

<h3>4. Por qué esto es la base de la IA moderna</h3>
<p>Un modelo de <b>embeddings</b> convierte una frase en un vector de cientos de números, de forma que frases con significado parecido apuntan en direcciones parecidas. Entonces:</p>
<pre><code>"mi router no se conecta"   → [0.21, -0.40, 0.88, ...]
"el módem no tiene internet" → [0.19, -0.38, 0.90, ...]   coseno ≈ 0.95
"receta de paella"           → [-0.70, 0.55, 0.02, ...]   coseno ≈ 0.05</code></pre>
<p>Con esto se construyen buscadores por significado y sistemas <b>RAG</b> (bloque 3). En telecomunicaciones ya conoces la idea: la <b>correlación entre dos señales</b> es un producto punto normalizado.</p>

<h3>5. Errores típicos</h3>
<ul>
<li><b>Confundir producto punto con coseno:</b> el primero depende de la magnitud, el segundo no.</li>
<li><b>Vector de ceros:</b> su longitud es 0 y dividir da error. Hay que decidir qué hacer en ese caso.</li>
<li><b>Vectores de distinta longitud:</b> no se pueden comparar. Es el primer error de forma («shape mismatch») que verás.</li>
</ul>
<div class="callout"><b>En el ejercicio</b> escribirás <code>cosine(a, b)</code> con NumPy. Verifica a mano que <code>[1,0]</code> con <code>[1,0]</code> da 1 y que <code>[1,0]</code> con <code>[0,1]</code> da 0.</div>
`, [
  Q("Dos textos tienen embeddings con coseno 0,96. ¿Qué concluyes?", ["Tienen significados muy parecidos", "Tienen la misma longitud", "Uno contradice al otro"], 0, "Un coseno cercano a 1 significa dirección casi idéntica, es decir, significado parecido."),
  Q("¿Por qué se usa coseno en lugar del producto punto para comparar textos?", ["Porque es más rápido", "Porque ignora la magnitud (la longitud del texto)", "Porque siempre da positivo"], 1, "El producto punto crece con la magnitud. El coseno compara solo la dirección."),
  Q("Un vector tiene todos sus valores a 0. ¿Qué problema aparece al calcular el coseno?", ["Da exactamente 1", "Se divide por cero", "Da −1"], 1, "Su longitud es 0 y el cociente no está definido. En un sistema real hay que tratar ese caso."),
]);

deepen("0-2", `
<p class="lead">Una <b>matriz</b> es una tabla de números que <b>transforma</b> vectores. Cada capa de una red neuronal es una matriz (más un pequeño ajuste), y un LLM es una pila enorme de ellas.</p>

<h3>1. Una imagen cotidiana: la tabla de recetas</h3>
<p>Una panadería tiene 2 ingredientes (harina y azúcar) y fabrica 3 productos. Cada fila de la tabla dice cuánto de cada ingrediente aporta a cada producto:</p>
<table><tr><th></th><th>Pan</th><th>Galleta</th><th>Pastel</th></tr>
<tr><td>Harina</td><td>1</td><td>0</td><td>1</td></tr><tr><td>Azúcar</td><td>0</td><td>1</td><td>1</td></tr></table>
<p>Si hoy tienes <code>x = [1, 2]</code> (1 de harina, 2 de azúcar), el resultado de <code>x @ W</code> es <code>[1, 2, 3]</code>. Esa tabla es la matriz <code>W</code>: <b>mezcla las entradas</b> para producir salidas nuevas. Si además sumas un sesgo <code>b = [0.5, 0.5, 0.5]</code> (un «extra fijo»), obtienes <code>[1.5, 2.5, 3.5]</code>.</p>

<h3>2. La regla de oro: las formas deben encajar</h3>
<pre><code>x       tiene forma (2,)      →  2 entradas
W       tiene forma (2, 3)    →  2 entradas, 3 salidas
x @ W   tiene forma (3,)      →  3 salidas

La dimensión de en medio (2 y 2) debe coincidir. Si no: error de forma.</code></pre>
<p><b>Batch:</b> procesar muchos ejemplos a la vez es apilarlos en filas. Con 32 ejemplos, <code>x</code> tiene forma <code>(32, 2)</code> y el resultado <code>(32, 3)</code>, con la misma matriz. Por eso las GPU son tan útiles: hacen estas multiplicaciones gigantes en paralelo.</p>

<h3>3. ¿Y de dónde salen los «parámetros»?</h3>
<p>Los números de <code>W</code> y <code>b</code> son los <b>parámetros</b> que el entrenamiento ajusta. Cuenta rápida: una capa que transforma 4096 entradas en 4096 salidas tiene <code>4096 × 4096 + 4096 = 16.781.312</code> parámetros. Un modelo de 7.000 millones equivale a cientos de capas de ese tamaño. Cuando alguien dice «modelo de 7B», habla de esto.</p>

<h3>4. Por qué no basta con una sola matriz</h3>
<p>Multiplicar por una matriz y luego por otra equivale a multiplicar por una sola. Para que apilar capas tenga sentido, entre ellas se intercala una función <b>no lineal</b> (lección 2-7). Eso es lo que permite aprender patrones complejos.</p>

<h3>5. Errores típicos</h3>
<ul>
<li><b>Error de forma:</b> el más frecuente en IA. Antes de ejecutar, escribe las formas en un comentario.</li>
<li><b>El orden importa:</b> <code>A @ B</code> no es lo mismo que <code>B @ A</code>.</li>
<li><b>Confundir <code>*</code> con <code>@</code>:</b> <code>*</code> multiplica elemento a elemento; <code>@</code> es el producto matricial.</li>
</ul>
<div class="callout"><b>Telecomunicaciones:</b> una matriz que mezcla canales de entrada para producir salidas es la misma idea que una matriz de precodificación en MIMO.</div>
<div class="callout"><b>En el ejercicio</b> escribirás <code>layer(x, W, b)</code>. El resultado de comprobación es el de la panadería: con <code>x=[1,2]</code> debe dar <code>[1.5, 2.5, 3.5]</code>.</div>
`, [
  Q("x tiene forma (4,) y W tiene forma (4, 3). ¿Qué forma tiene x @ W?", ["(4, 3)", "(3,)", "No se puede multiplicar"], 1, "La dimensión intermedia (4 con 4) desaparece y quedan las 3 salidas."),
  Q("Una capa 1000 → 500 con sesgo, ¿cuántos parámetros tiene?", ["500.000", "500.500", "1.500"], 1, "1000×500 pesos más 500 sesgos = 500.500."),
  Q("¿Qué ventaja tiene procesar un batch de 32 ejemplos?", ["Usa una matriz distinta por ejemplo", "Una sola multiplicación grande que la GPU paraleliza", "El modelo aprende más rápido por ejemplo"], 1, "Se reutiliza la misma matriz y se aprovecha el paralelismo del hardware."),
]);

deepen("0-3", `
<p class="lead">El modelo no responde «París»: calcula <b>puntuaciones</b> para cada opción. <b>Softmax</b> convierte esas puntuaciones en probabilidades que suman 100 %. Es la última pieza antes de que un LLM elija su siguiente palabra.</p>

<h3>1. Una imagen cotidiana: repartir 100 puntos de confianza</h3>
<p>Un jurado puntúa a tres candidatos con 2, 1 y 0,1 puntos. Esas puntuaciones se llaman <b>logits</b>. No son probabilidades: pueden ser negativas y no suman 1. Softmax las transforma así:</p>
<pre><code>softmax([2.0, 1.0, 0.1]) = [65.9 %, 24.2 %, 9.9 %]</code></pre>
<p>Cómo: se calcula <code>e^z</code> de cada valor (siempre positivo, y amplifica las diferencias) y se divide cada uno entre el total. El candidato con 2 puntos se lleva casi dos tercios de la confianza.</p>

<h3>2. La temperature, explicada con números</h3>
<p>Antes de softmax se divide cada logit entre <code>T</code>. Con los mismos logits <code>[2, 1, 0.1]</code>:</p>
<table><tr><th>Temperature</th><th>Probabilidades</th><th>Comportamiento</th></tr>
<tr><td>0,5</td><td>86,4 % · 11,7 % · 1,9 %</td><td>Muy seguro, casi siempre la opción 1</td></tr>
<tr><td>1,0</td><td>65,9 % · 24,2 % · 9,9 %</td><td>Equilibrado</td></tr>
<tr><td>2,0</td><td>50,2 % · 30,4 % · 19,4 %</td><td>Más reparto: más variedad y más riesgo</td></tr></table>
<p>Para pruebas reproducibles de un LLM se usa temperature 0 (siempre la opción más probable).</p>

<h3>3. El truco de estabilidad que verás en todo código serio</h3>
<p><code>e^1000</code> desborda el número máximo que un ordenador puede representar y devuelve infinito. Como softmax da el mismo resultado si restas el mayor valor a todos, la práctica estándar es <code>z - max(z)</code> antes de exponenciar. Con <code>[1000, 1000]</code> el resultado correcto es <code>[0.5, 0.5]</code>; sin el truco, un <code>NaN</code>.</p>

<h3>4. Softmax y el error del modelo (cross-entropy)</h3>
<p>Para saber cuánto se equivoca un modelo se mira la probabilidad que dio a la respuesta correcta y se aplica <code>−log(p)</code>:</p>
<table><tr><th>Prob. a la respuesta correcta</th><th>Loss</th><th>Lectura</th></tr>
<tr><td>0,90</td><td>0,105</td><td>Muy bien</td></tr><tr><td>0,60</td><td>0,511</td><td>Aceptable</td></tr>
<tr><td>0,10</td><td>2,303</td><td>Mal</td></tr><tr><td>0,01</td><td>4,605</td><td>Muy mal: estaba seguro y se equivocó</td></tr></table>
<p>La penalización crece sin límite cuando el modelo está <b>seguro y equivocado</b>. Eso es deseable: obliga a ser cauto cuando no sabe.</p>

<h3>5. Dónde se usa</h3>
<ul><li>Al final de un <b>LLM</b>: probabilidad de cada token del vocabulario.</li>
<li>En <b>clasificación</b> de varias categorías: urgente, normal, spam.</li>
<li>Dentro de la <b>atención</b> de un Transformer (lección 3-2).</li></ul>
<div class="callout"><b>En el ejercicio</b> escribirás <code>softmax(z)</code> estable. Debe cumplir tres cosas: sumar 1, dar la mayor probabilidad al mayor logit y no fallar con valores enormes.</div>
`, [
  Q("Los logits son [3, 3]. ¿Qué devuelve softmax?", ["[1, 0]", "[0.5, 0.5]", "[3, 3]"], 1, "Valores iguales reciben la misma probabilidad."),
  Q("Subes la temperature de 0,5 a 2. ¿Qué ocurre?", ["La distribución se vuelve más repartida", "El modelo siempre elige la opción 1", "Las probabilidades dejan de sumar 1"], 0, "Una temperature alta aplana la distribución: más variedad y más riesgo."),
  Q("El modelo da 0,01 de probabilidad a la respuesta correcta. ¿Cómo es la loss?", ["Muy alta (≈4,6)", "Cercana a 0", "Negativa"], 0, "−log(0,01) ≈ 4,6. Estar seguro y equivocado se penaliza con fuerza."),
]);

deepen("0-4", `
<p class="lead">La <b>derivada</b> te dice <b>hacia dónde y con qué fuerza</b> cambia algo cuando mueves una entrada. Entrenar un modelo es usar esa información para bajar el error, paso a paso.</p>

<h3>1. Una imagen cotidiana: bajar una montaña con niebla</h3>
<p>No ves el valle, pero sientes con los pies hacia dónde baja el suelo y cuánta pendiente hay. Das un paso en esa dirección y repites. Esa sensación es el <b>gradiente</b>; el tamaño del paso es el <b>learning rate</b>.</p>

<h3>2. Un ejemplo con números</h3>
<p>Sea <code>f(x) = x²</code>. En <code>x = 3</code> vale 9. Si subes x un poquito, ¿cuánto sube f? La derivada <code>2x</code> dice que en 3 la pendiente es <b>6</b>: por cada unidad que subes, f sube unas 6. Se puede comprobar sin fórmulas con la <b>diferencia central</b>:</p>
<pre><code>(f(3 + 0.00001) − f(3 − 0.00001)) / 0.00002  ≈  6.0</code></pre>

<h3>3. Gradient descent a mano</h3>
<p>Queremos el mínimo de <code>f(x) = (x − 5)²</code>. Se ve que está en x = 5, pero el modelo no lo sabe. Su derivada es <code>2(x − 5)</code>. Con <code>lr = 0,1</code> y empezando en 0:</p>
<table><tr><th>Paso</th><th>x</th><th>Pendiente 2(x−5)</th><th>Nuevo x = x − 0,1·pendiente</th></tr>
<tr><td>0</td><td>0</td><td>−10</td><td>1,0</td></tr><tr><td>1</td><td>1,0</td><td>−8</td><td>1,8</td></tr>
<tr><td>2</td><td>1,8</td><td>−6,4</td><td>2,44</td></tr></table>
<p>Cada paso acorta la distancia al mínimo un 20 %. Tras unos 200 pasos x es 5 para todos los efectos. <b>Si el paso fuera 1,1</b>, saltaría al otro lado más lejos de lo que estaba y divergiría: lo viste en el simulador de la lección F-4.</p>

<h3>4. Muchos parámetros: el gradiente es un vector</h3>
<p>Un modelo tiene miles de millones de parámetros. El <b>gradiente</b> es la lista con la pendiente de la loss respecto a cada uno. Todos se actualizan a la vez con la misma regla: <code>parámetro ← parámetro − lr · pendiente</code>.</p>

<h3>5. La regla de la cadena (adelanto)</h3>
<p>Si A afecta a B y B afecta a C, entonces el efecto de A sobre C es el producto de los dos efectos. Así se calculan gradientes a través de muchas capas: <b>backpropagation</b> (lección 2-8).</p>

<h3>6. Errores típicos</h3>
<ul><li><b>Signo equivocado:</b> sumar el gradiente en vez de restarlo hace que el error <i>suba</i>.</li>
<li><b>Learning rate inadecuado:</b> demasiado pequeño es lento; demasiado grande diverge.</li>
<li><b>Creer que siempre hay un único mínimo:</b> en redes reales hay muchos puntos «suficientemente buenos»; en la práctica funciona bien.</li></ul>
<div class="callout"><b>Idea de QA:</b> comparar el gradiente numérico con el analítico es una prueba automática de que tu backpropagation es correcta (<i>gradient checking</i>). Es un test con oráculo, como los que ya escribes.</div>
<div class="callout"><b>En el ejercicio</b> escribirás <code>num_grad</code> (diferencia central) y <code>gradient_descent</code>. Debe converger a x=5 con el ejemplo de arriba.</div>
`, [
  Q("En gradient descent, ¿qué haces con el gradiente?", ["Se lo sumas al parámetro", "Se lo restas (multiplicado por el learning rate)", "Lo ignoras si es pequeño"], 1, "El gradiente apunta hacia donde la loss crece. Para bajarla vas en sentido contrario."),
  Q("Con lr = 1,1 en f(x) = (x−5)², empezando en 0, ¿qué ocurre?", ["Converge más rápido", "Salta al otro lado cada vez más lejos y diverge", "Se queda quieto"], 1, "Cada paso sobrepasa el mínimo por más distancia de la que había. Es el mismo fallo que el learning rate demasiado alto."),
  Q("¿Para qué sirve el gradient checking?", ["Para acelerar el entrenamiento", "Para validar que el gradiente analítico es correcto", "Para elegir el learning rate"], 1, "Compara con un cálculo numérico independiente, como un oráculo de pruebas."),
]);
