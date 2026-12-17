// Block 1 rewritten in depth. Exercises stay as verified in content-b1.js.
addBefore("1-1", {
  id: "1-0", block: 1, min: 15,
  title: "Python para IA: entorno de trabajo y cómo se organiza un proyecto",
  body: `
<p class="lead">Antes de escribir código de IA conviene entender <b>dónde vive ese código</b>: un entorno aislado, un conjunto de librerías y una carpeta de proyecto ordenada. La mayoría de problemas de principiantes («en mi máquina no funciona») vienen de aquí, no del modelo.</p>

<h3>1. Por qué Python</h3>
<p>Python no es rápido, pero es <b>legible</b> y casi todo el ecosistema de IA está pensado para él. El truco: Python solo da las órdenes; los cálculos pesados los hacen librerías escritas en C++ o CUDA. Es como un director de orquesta: no toca todos los instrumentos, pero sabe quién debe tocar qué y cuándo.</p>

<h3>2. Las librerías y el entorno virtual</h3>
<p>Una <b>librería</b> es código ajeno que reutilizas: <code>numpy</code> para números, <code>pandas</code> para tablas, <code>torch</code> para entrenar. Se instalan con <code>pip</code>. El problema: el proyecto A necesita la versión 1 de una librería y el B la versión 2. La solución es un <b>entorno virtual</b>: una caja aislada por proyecto.</p>
<pre><code>python3 -m venv .venv          # crea la caja
source .venv/bin/activate      # entras en ella
pip install numpy pandas       # instala solo dentro de la caja
pip freeze > requirements.txt  # anota qué versiones usaste</code></pre>
<p><b>Analogía:</b> es como tener un taller por proyecto, cada uno con sus propias herramientas, en lugar de mezclarlas todas en un cajón.</p>

<h3>3. Cómo se organiza un proyecto de IA</h3>
<pre><code>mi-proyecto/
├── README.md            qué hace, cómo se ejecuta
├── requirements.txt     las librerías y versiones
├── .gitignore           qué NO subir (datos pesados, claves)
├── data/                datos (casi nunca van a Git)
├── notebooks/           exploración y gráficos
├── src/                 código reutilizable (.py)
└── tests/               pruebas automáticas</code></pre>
<p>Regla práctica: <b>explora en notebooks, consolida en <code>src/</code></b>. Un notebook es un cuaderno de laboratorio; <code>src/</code> es el procedimiento ya validado.</p>

<h3>4. Cómo leer un error de Python (la habilidad más rentable)</h3>
<pre><code>Traceback (most recent call last):
  File "analisis.py", line 12, in &lt;module&gt;
    media = total / n
ZeroDivisionError: division by zero</code></pre>
<p>Léelo <b>de abajo arriba</b>: la última línea dice <i>qué</i> pasó; la anterior, <i>dónde</i>. Los errores que más verás:</p>
<table>
<tr><th>Error</th><th>Significa</th><th>Causa típica</th></tr>
<tr><td><code>ModuleNotFoundError</code></td><td>La librería no está instalada</td><td>Entorno virtual sin activar</td></tr>
<tr><td><code>KeyError</code></td><td>La clave no existe en un diccionario</td><td>Nombre de columna mal escrito</td></tr>
<tr><td><code>IndexError</code></td><td>Posición fuera de la lista</td><td>Lista vacía o error de un elemento</td></tr>
<tr><td><code>TypeError</code></td><td>Tipo equivocado</td><td>Sumar texto con número</td></tr>
<tr><td><code>ValueError</code></td><td>Tipo correcto, valor inválido</td><td>Convertir «abc» a número</td></tr>
</table>

<h3>5. Reproducibilidad: el hábito que te distingue</h3>
<p>Un resultado que nadie puede repetir no es un resultado. Fija semillas aleatorias, guarda versiones de librerías, anota qué datos usaste y sube el código a Git. Como ingeniera de QA ya lo sabes: <b>un fallo que no se puede reproducir no se puede arreglar</b>. Con modelos es igual.</p>

<div class="callout"><b>Lo que debes llevarte:</b> un proyecto de IA son tres cosas versionadas juntas: <b>código + datos + entorno</b>. Si cambia una sin registrar, pierdes la capacidad de explicar un resultado.</div>
`,
  quiz: [
    Q("Ejecutas tu script y ves «ModuleNotFoundError: No module named 'pandas'» aunque lo instalaste ayer. ¿Qué compruebas primero?", ["Si el entorno virtual está activado", "Si el modelo es demasiado grande", "Si Git está actualizado"], 0, "Lo habitual es que pip instalara en un entorno distinto al que ejecuta el script."),
    Q("¿Para qué sirve un entorno virtual?", ["Acelerar el código", "Aislar las librerías de cada proyecto", "Guardar los datos"], 1, "Evita conflictos de versiones entre proyectos."),
    Q("Un traceback termina con «KeyError: 'respuesta'». ¿Qué ocurrió?", ["Falta una librería", "Se pidió una clave que no existe en el diccionario", "Se dividió entre cero"], 1, "Revisa el nombre de la clave o la columna. Suele ser una errata."),
  ],
});

deepen("1-1", `
<p class="lead">Un dataset de IA parece algo sofisticado, pero en Python es una estructura muy simple: <b>una lista de diccionarios</b>. Dominar esto significa que puedes abrir cualquier dataset, entenderlo y limpiarlo sin magia.</p>

<h3>1. Las dos estructuras que usarás cada día</h3>
<div class="compare">
<div><b>list</b> — una fila de casillas numeradas<br><code>[3, 1, 4]</code><br><span class="muted">Ordenada. Accedes por posición: <code>lista[0]</code> es el primero, <code>lista[-1]</code> el último.</span></div>
<div><b>dict</b> — una ficha con etiquetas<br><code>{"nombre": "Ana", "edad": 31}</code><br><span class="muted">Accedes por etiqueta: <code>ficha["nombre"]</code>. Sin orden de posición.</span></div>
</div>
<p><b>Imagen cotidiana:</b> la lista es un archivador con carpetas numeradas; cada carpeta (diccionario) tiene dentro papeles con etiqueta («instrucción», «respuesta»).</p>

<h3>2. Así es un dataset real</h3>
<pre><code>dataset = [
    {"instruction": "Resume: el router se reinicia cada hora...", "response": "Fallo de firmware."},
    {"instruction": "Traduce al francés: buenos días",           "response": "Bonjour."},
    {"instruction": "Resume: el router se reinicia cada hora...", "response": "   "},
]
dataset[0]["response"]   # 'Fallo de firmware.'
len(dataset)             # 3</code></pre>
<p>Cada diccionario es un <b>ejemplo de entrenamiento</b> y la lista es el conjunto completo. Para SFT esto es literalmente lo que lee el entrenador. Se guarda en disco como <b>JSONL</b>: un JSON por línea. Es el formato estándar porque se puede leer línea a línea sin cargar todo en memoria.</p>

<h3>3. Recorrer y transformar: la list comprehension</h3>
<pre><code># "para cada ejemplo d, dame la longitud de su respuesta"
longitudes = [len(d["response"]) for d in dataset]

# con filtro: solo las respuestas no vacías
buenos = [d for d in dataset if d["response"].strip()]</code></pre>
<p>Se lee casi como en español. Es la forma pythónica de decir «construye una lista nueva a partir de otra».</p>

<h3>4. Los tres problemas que ya tiene el dataset de arriba</h3>
<table>
<tr><th>Problema</th><th>Dónde está</th><th>Qué le haría al modelo</th></tr>
<tr><td><b>Respuesta vacía</b></td><td>Ejemplo 3 (solo espacios)</td><td>Le enseña a no responder nada</td></tr>
<tr><td><b>Instrucción duplicada</b></td><td>Ejemplos 1 y 3</td><td>Da más peso a un caso; con respuestas contradictorias, confunde</td></tr>
<tr><td><b>Datos sin revisar</b></td><td>Todo</td><td>«Basura entra, basura sale»</td></tr>
</table>
<p>En el ejercicio resuelves los dos primeros con <code>clean(dataset)</code>. Para detectar duplicados usarás un <b>set</b> (conjunto): consultar si algo ya está dentro es casi instantáneo, aunque haya millones de elementos.</p>

<h3>5. Trampas clásicas</h3>
<ul>
<li><b>Modificar la lista mientras la recorres:</b> produce saltos y resultados raros. Construye una lista nueva.</li>
<li><b>Mutar los datos de entrada:</b> si tu función cambia la lista original, rompes a quien la llamó. Devuelve una copia limpia.</li>
<li><b><code>strip()</code> olvidado:</b> una respuesta de espacios «parece» no vacía. Compara siempre tras quitar espacios.</li>
<li><b>Decidir cuál duplicado conservar:</b> el primero es la regla simple; en datos reales conviene revisar a mano.</li>
</ul>
<div class="callout"><b>Idea de QA:</b> un dataset es un conjunto de casos de prueba para un modelo. Los mismos criterios de calidad aplican: sin duplicados, sin casos vacíos, con la salida esperada correcta y con cobertura de casos difíciles.</div>
`, [
  Q("¿Qué devuelve dataset[1][\"response\"]?", ["La respuesta del segundo ejemplo", "La respuesta del primer ejemplo", "Un error"], 0, "El índice 1 es el segundo elemento. Después se accede por clave."),
  Q("¿Por qué se usa un set para detectar duplicados?", ["Porque ordena los datos", "Porque comprobar si un elemento ya está es muy rápido", "Porque elimina los nulos"], 1, "Un set permite consultar pertenencia en tiempo casi constante."),
  Q("Una respuesta es \"   \" (solo espacios). ¿Cómo la detectas como vacía?", ["len(respuesta) == 0", "not respuesta.strip()", "respuesta is None"], 1, "strip() quita los espacios. Sin él, la cadena mide 3 y no parece vacía."),
]);

deepen("1-2", `
<p class="lead">Una <b>función</b> es una receta reutilizable. Un <b>decorador</b> es una función que envuelve a otra para añadirle comportamiento sin tocar su código. En sistemas de IA lo usarás constantemente: reintentos, medición de tiempo, registro y rutas web.</p>

<h3>1. Funciones: lo que importa para IA</h3>
<pre><code>def resumir(texto, max_palabras=50, *extras, **opciones):
    ...</code></pre>
<ul>
<li><b>Valores por defecto</b> (<code>max_palabras=50</code>): parámetros opcionales.</li>
<li><b><code>*args</code></b> recoge los argumentos posicionales sobrantes en una tupla.</li>
<li><b><code>**kwargs</code></b> recoge los argumentos con nombre sobrantes en un diccionario.</li>
</ul>
<p>Los verás en cualquier librería porque permiten decir «reenvía todo lo que recibas».</p>

<h3>2. Una función es un objeto: se puede pasar como dato</h3>
<p>Igual que pasas un número, puedes pasar una función a otra. Es la base de los decoradores y de cosas como <code>metric(output, expected)</code> en un framework de evaluación: tú decides qué función de métrica usar.</p>

<h3>3. Imagen cotidiana de un decorador: la funda protectora</h3>
<p>Tu móvil sigue funcionando igual con una funda, pero ahora resiste golpes. El decorador es una funda: la función original no cambia, pero ahora <i>además</i> hace algo antes o después.</p>
<pre><code>def contar_llamadas(fn):
    def envoltura(*args, **kwargs):      # reenvía cualquier argumento
        envoltura.llamadas += 1          # comportamiento añadido
        return fn(*args, **kwargs)       # ejecuta la función original
    envoltura.llamadas = 0
    return envoltura

@contar_llamadas                          # equivale a: sumar = contar_llamadas(sumar)
def sumar(a, b=1):
    return a + b

sumar(1); sumar(2, b=5)
sumar.llamadas    # 2</code></pre>

<h3>4. El decorador más útil en IA: reintentar con espera</h3>
<p>Las APIs de modelos fallan de forma transitoria (error 429 o 503). En lugar de repetir <code>try/except</code> en cien sitios, lo escribes una vez:</p>
<pre><code>def reintentar(veces):
    def decorador(fn):
        def envoltura(*args, **kwargs):
            for intento in range(veces):
                try:
                    return fn(*args, **kwargs)
                except Exception:
                    if intento == veces - 1:
                        raise
        return envoltura
    return decorador</code></pre>
<p>Dónde lo verás ya hecho: <code>@app.post("/generate")</code> en FastAPI registra una función como ruta web; <code>@tool</code> en LangChain convierte una función en herramienta para un agente.</p>

<h3>5. Errores típicos</h3>
<ul>
<li><b>Olvidar el <code>return</code> de la función original:</b> la función decorada devuelve <code>None</code>. Un clásico.</li>
<li><b>No aceptar <code>*args, **kwargs</code> en la envoltura:</b> rompe a quien pase argumentos.</li>
<li><b>Perder el nombre de la función:</b> se arregla con <code>functools.wraps</code> (lo verás en código profesional).</li>
</ul>
<div class="callout"><b>En el ejercicio</b> escribirás <code>count_calls</code>: tras llamar dos veces a la función, <code>.calls</code> debe valer 2 y el resultado de cada llamada debe seguir siendo correcto.</div>
`, [
  Q("¿Qué hace @contar_llamadas encima de def sumar?", ["Borra la función sumar", "Sustituye sumar por la versión envuelta", "Ejecuta sumar al definirla"], 1, "Equivale a sumar = contar_llamadas(sumar)."),
  Q("Tu decorador olvida el return fn(*args, **kwargs). ¿Qué pasa?", ["La función decorada devuelve None", "Se ejecuta dos veces", "Da error de sintaxis"], 0, "La envoltura ejecuta la función pero no devuelve su resultado."),
  Q("¿Para qué sirve **kwargs en la envoltura?", ["Para reenviar los argumentos con nombre a la función original", "Para aumentar la velocidad", "Para validar tipos"], 0, "Sin él, una llamada como sumar(2, b=5) fallaría."),
]);

deepen("1-3", `
<p class="lead">Una <b>clase</b> agrupa datos y comportamiento en un objeto. Es el molde de casi todo en PyTorch: datasets, modelos y optimizadores son clases. Si entiendes tres métodos, entiendes el patrón.</p>

<h3>1. Imagen cotidiana: el molde de galletas</h3>
<p>La clase es el molde; cada objeto es una galleta hecha con él. Todas tienen la misma forma pero pueden tener distinto sabor (distintos datos).</p>
<pre><code>class Contador:
    def __init__(self):        # se ejecuta al crear el objeto
        self.n = 0             # self = "este objeto concreto"
    def sumar(self):
        self.n += 1

c = Contador(); c.sumar(); c.sumar()
c.n    # 2</code></pre>

<h3>2. Los tres métodos que permiten tratar un objeto como una colección</h3>
<table>
<tr><th>Método</th><th>Habilita</th><th>Ejemplo</th></tr>
<tr><td><code>__init__</code></td><td>Crear el objeto con sus datos</td><td><code>ds = TextDataset(textos)</code></td></tr>
<tr><td><code>__len__</code></td><td><code>len(objeto)</code></td><td><code>len(ds)</code> → 5</td></tr>
<tr><td><code>__getitem__</code></td><td><code>objeto[i]</code></td><td><code>ds[1]</code> → el segundo texto</td></tr>
</table>
<p>Ese contrato es exactamente el que exige <b>PyTorch</b> a un <code>Dataset</code>. Cuando lo cumples, PyTorch sabe recorrer tus datos sin saber nada de ellos.</p>

<h3>3. Batches y generadores: no caben todos en memoria</h3>
<p>El modelo no aprende con un ejemplo a la vez (muy ruidoso ni lento) ni con todos a la vez (no cabe en memoria). Se usan <b>batches</b>: grupos de, por ejemplo, 32 ejemplos. Un <b>generador</b> (<code>yield</code>) produce un batch cada vez, sin cargar todos:</p>
<pre><code>def batches(self, size):
    for i in range(0, len(self.rows), size):
        yield self.rows[i:i+size]

list(TextDataset(list("abcde")).batches(2))   # [['a','b'], ['c','d'], ['e']]</code></pre>
<p><b>Imagen cotidiana:</b> una cinta transportadora: el generador entrega una caja cada vez; no apilas toda la fábrica en el suelo.</p>
<p>Fíjate en el último batch: <code>['e']</code> es más pequeño. Es normal y es una fuente típica de bugs, porque algunas capas asumen siempre el mismo tamaño.</p>

<h3>4. Adelanto: así es un modelo en PyTorch</h3>
<pre><code>class MiRed(nn.Module):
    def __init__(self):
        super().__init__()
        self.capa = nn.Linear(10, 2)     # los parámetros viven en el objeto
    def forward(self, x):                # cómo fluyen los datos
        return self.capa(x)</code></pre>
<p>Misma estructura: <code>__init__</code> crea las piezas y <code>forward</code> define el cálculo.</p>

<h3>5. Errores típicos</h3>
<ul>
<li><b>Olvidar <code>self</code></b> como primer parámetro de un método.</li>
<li><b>Olvidar <code>self.</code></b> al usar un atributo: <code>n</code> no es <code>self.n</code>.</li>
<li><b>Valor mutable por defecto</b> (<code>def f(x=[])</code>): se comparte entre llamadas. Usa <code>None</code>.</li>
<li><b>Último batch incompleto</b> sin contemplar.</li>
</ul>
<div class="callout"><b>En el ejercicio</b> escribirás <code>TextDataset</code> con <code>__len__</code>, <code>__getitem__</code> y <code>batches</code>. Con 5 elementos y batch de 2 debe dar 3 lotes: 2, 2 y 1.</div>
`, [
  Q("¿Qué método permite escribir ds[3]?", ["__len__", "__getitem__", "__init__"], 1, "Define qué devuelve el objeto cuando lo indexas."),
  Q("Tienes 5 ejemplos y batch de 2. ¿Cuántos batches salen y de qué tamaños?", ["2 batches de 2", "3 batches: 2, 2 y 1", "5 batches de 1"], 1, "El último contiene el resto. Hay que contemplarlo."),
  Q("¿Qué ventaja tiene un generador (yield) frente a construir la lista de todos los batches?", ["Es más legible", "No carga todo en memoria a la vez", "Ordena los datos"], 1, "Produce un batch cada vez, útil con datasets grandes."),
]);

deepen("1-4", `
<p class="lead"><b>NumPy</b> es la librería de arreglos numéricos sobre la que se apoyan Pandas, scikit-learn y PyTorch. Su idea central es operar sobre <b>todos los datos a la vez</b> en lugar de con bucles.</p>

<h3>1. Imagen cotidiana: sumar IVA a toda la tabla de precios</h3>
<p>Con una lista de Python recorres cada precio con un bucle. Con NumPy escribes <code>precios * 1.21</code> y se aplica a todos a la vez. Es más corto, más legible y mucho más rápido (a menudo decenas de veces en arreglos grandes), porque el bucle ocurre en código compilado.</p>
<pre><code>import numpy as np
precios = np.array([10.0, 20.0, 30.0])
precios * 1.21        # [12.1, 24.2, 36.3]</code></pre>

<h3>2. Forma (shape) y ejes (axis): el 80 % de los errores</h3>
<pre><code>X = np.array([[1., 10.],
              [2., 20.],
              [3., 30.]])
X.shape    # (3, 2)   3 filas (ejemplos), 2 columnas (características)</code></pre>
<p>Piensa en una tabla: <b>filas = ejemplos, columnas = características</b>. El parámetro <code>axis</code> dice en qué dirección operas:</p>
<table>
<tr><th>Operación</th><th>Resultado</th><th>Lectura</th></tr>
<tr><td><code>X.mean(axis=0)</code></td><td><code>[2., 20.]</code></td><td>Una media <b>por columna</b> (colapsa las filas)</td></tr>
<tr><td><code>X.mean(axis=1)</code></td><td><code>[5.5, 11., 16.5]</code></td><td>Una media <b>por fila</b></td></tr></table>
<p>Truco mental: <code>axis=0</code> es «a lo largo de las filas, para cada columna».</p>

<h3>3. Broadcasting: NumPy estira lo pequeño</h3>
<p>Restar a cada columna su media: <code>X - X.mean(axis=0)</code> mezcla una matriz (3,2) con un vector (2,). NumPy repite el vector en cada fila automáticamente. Es magia útil, pero si las formas no encajan, el error es tuyo.</p>

<h3>4. ¿Por qué estandarizar los datos?</h3>
<p>Imagina predecir si un equipo fallará con dos características: temperatura (30–90 °C) y número de reinicios (0–3). Una columna tiene valores 30 veces mayores y dominaría el aprendizaje. Estandarizar (restar la media y dividir por la desviación) pone ambas en una escala comparable:</p>
<table>
<tr><th>Columna</th><th>Valores</th><th>Media</th><th>Desviación</th><th>Estandarizada</th></tr>
<tr><td>A</td><td>1, 2, 3</td><td>2</td><td>0,816</td><td>−1,225 · 0 · 1,225</td></tr>
<tr><td>B</td><td>10, 20, 30</td><td>20</td><td>8,165</td><td>−1,225 · 0 · 1,225</td></tr></table>
<p>Tras estandarizar, A y B son <b>idénticas</b>: ya no importa que una tuviera valores diez veces mayores. A esto se le llama z-score.</p>

<h3>5. Filtrar con condiciones</h3>
<pre><code>datos = np.array([10, 25, 3, 40, 18])
datos[datos > 15]    # [25, 40, 18]</code></pre>
<p>Es lo que usarás para quedarte con los ejemplos que cumplen un criterio.</p>

<h3>6. Errores típicos</h3>
<ul>
<li><b>Desviación cero:</b> si una columna es constante, dividir da infinito o NaN. Hay que contemplarlo.</li>
<li><b>Confundir <code>axis</code>:</b> estandarizar por filas en lugar de por columnas arruina los datos sin dar error.</li>
<li><b>Tipos enteros:</b> dividir arreglos enteros puede dar sorpresas; convierte a <code>float</code>.</li>
<li><b>Aleatoriedad sin semilla:</b> usa <code>np.random.default_rng(42)</code> para resultados reproducibles.</li>
</ul>
<div class="callout"><b>Telecomunicaciones:</b> normalizar la potencia de una señal antes de compararla con otra es el mismo concepto que el z-score.</div>
<div class="callout"><b>En el ejercicio</b> escribirás <code>standardize(X)</code>. La comprobación: cada columna resultante tiene media 0 y desviación 1.</div>
`, [
  Q("X tiene forma (100, 5): 100 clientes y 5 características. ¿Qué calcula X.mean(axis=0)?", ["5 medias, una por característica", "100 medias, una por cliente", "Una sola media global"], 0, "axis=0 colapsa las filas y deja un valor por columna."),
  Q("¿Por qué estandarizar antes de entrenar?", ["Para que las características con valores grandes no dominen", "Para reducir el número de filas", "Para eliminar duplicados"], 0, "Pone todas las características en una escala comparable."),
  Q("Una columna tiene valores 5, 5, 5. ¿Qué problema da al estandarizarla?", ["La desviación es 0 y se divide por cero", "La media es negativa", "No pasa nada"], 0, "Hay que tratar las columnas constantes aparte."),
]);

deepen("1-5", `
<p class="lead"><b>Pandas</b> es Excel con superpoderes y sin ratón: tablas (<b>DataFrame</b>) que puedes inspeccionar, limpiar y transformar con código repetible. El 60–80 % del trabajo real en IA es esto: preparar datos.</p>

<h3>1. Imagen cotidiana: una hoja de cálculo programable</h3>
<pre><code>import pandas as pd
df = pd.DataFrame({"text": ["hello", "hello", None, "ab", "world"]})</code></pre>
<table><tr><th></th><th>text</th></tr><tr><td>0</td><td>hello</td></tr><tr><td>1</td><td>hello</td></tr><tr><td>2</td><td>None</td></tr><tr><td>3</td><td>ab</td></tr><tr><td>4</td><td>world</td></tr></table>
<p>Cada <b>fila</b> es un ejemplo y cada <b>columna</b> una característica. Lo primero con un dataset nuevo es mirarlo:</p>
<ul><li><code>df.head()</code>: las primeras filas.</li><li><code>df.info()</code>: tipos de columna y cuántos nulos hay.</li><li><code>df.describe()</code>: estadísticas básicas.</li></ul>

<h3>2. Limpieza paso a paso, con la tabla anterior</h3>
<table>
<tr><th>Paso</th><th>Código</th><th>Qué queda</th></tr>
<tr><td>Quitar nulos</td><td><code>df.dropna()</code></td><td>hello, hello, ab, world</td></tr>
<tr><td>Quitar duplicados</td><td><code>.drop_duplicates()</code></td><td>hello, ab, world</td></tr>
<tr><td>Medir longitud</td><td><code>df["n_chars"] = df["text"].str.len()</code></td><td>5, 2, 5</td></tr>
<tr><td>Filtrar cortos</td><td><code>df[df["n_chars"] >= 3]</code></td><td>hello, world</td></tr></table>
<p>Es la receta del ejercicio. Con un dataset de 100.000 filas se escribe igual.</p>

<h3>3. Decidir qué hacer con los datos malos (no todo es borrar)</h3>
<table>
<tr><th>Problema</th><th>Opciones</th><th>Cuándo</th></tr>
<tr><td>Valores nulos</td><td>Eliminar la fila · rellenar (<code>fillna</code>) · investigar el origen</td><td>Borra si son pocos y aleatorios; si hay muchos, pregunta por qué faltan</td></tr>
<tr><td>Duplicados</td><td>Eliminar · conservar el más reciente</td><td>Duplicados exactos casi siempre sobran</td></tr>
<tr><td>Valores extremos</td><td>Revisar a mano · limitar</td><td>Un «999999» puede ser un error o un caso real importante</td></tr>
<tr><td>Texto muy corto/largo</td><td>Filtrar por longitud</td><td>Respuestas de 2 caracteres o de 50.000 suelen ser ruido</td></tr></table>
<div class="callout warn"><b>Cuidado:</b> limpiar demasiado puede eliminar justo los casos raros que necesitas probar. Documenta qué borraste y por qué.</div>

<h3>4. Dos trampas muy comunes</h3>
<ul>
<li><b>SettingWithCopyWarning:</b> modificar un trozo filtrado puede no afectar al original o dar aviso. Soluciona con <code>.copy()</code> cuando creas una tabla derivada.</li>
<li><b><code>drop_duplicates()</code> sin <code>subset</code>:</b> considera duplicada solo una fila idéntica en todas las columnas. Si dos filas tienen la misma pregunta pero distinta respuesta, no se detecta. Usa <code>subset=["instruction"]</code> si ese es tu criterio.</li>
</ul>

<h3>5. Un caso real</h3>
<p>Recibes 500 tickets de soporte para entrenar un clasificador. Al hacer <code>describe()</code> ves que la longitud mínima es 0 y la máxima, 48.000. Al inspeccionar: 12 tickets vacíos, 31 duplicados, y 3 que son un log pegado entero. Sin Pandas lo habrías descubierto cuando el modelo ya estuviera entrenado y fallando.</p>
<div class="callout"><b>En el ejercicio</b> escribirás <code>prepare(df)</code> con exactamente los cuatro pasos de la tabla. El resultado esperado es <code>["hello", "world"]</code>.</div>
`, [
  Q("¿Qué hace df.dropna()?", ["Elimina filas con valores nulos", "Elimina columnas duplicadas", "Rellena los nulos con 0"], 0, "Por defecto elimina las filas que tengan al menos un valor nulo."),
  Q("Dos filas tienen la misma pregunta pero respuestas distintas. ¿Las detecta df.drop_duplicates() sin argumentos?", ["Sí, siempre", "No, solo duplicados idénticos en todas las columnas", "Solo si están seguidas"], 1, "Necesitas subset=[\"pregunta\"] para ese criterio."),
  Q("¿Por qué usar .copy() al crear una tabla derivada?", ["Para evitar avisos y modificaciones ambiguas sobre un trozo del original", "Para ahorrar memoria", "Para ordenar las filas"], 0, "Evita el SettingWithCopyWarning."),
]);

deepen("1-6", `
<p class="lead"><code>groupby</code> responde a la pregunta más frecuente en análisis de datos: <b>«¿cómo se comporta esto, desglosado por categoría?»</b>. Es la forma de pasar de miles de filas a una conclusión.</p>

<h3>1. Imagen cotidiana: separar las facturas por mes</h3>
<p>Tienes un montón de tickets de compra. Los repartes en montones por mes (<b>split</b>), sumas cada montón (<b>apply</b>) y anotas el total de cada uno en una hoja (<b>combine</b>). Ese es el patrón <i>split–apply–combine</i>.</p>

<h3>2. Con números</h3>
<table><tr><th>category</th><th>length</th></tr><tr><td>a</td><td>10</td></tr><tr><td>a</td><td>20</td></tr><tr><td>b</td><td>5</td></tr></table>
<pre><code>df.groupby("category")["length"].mean()
# a    15.0
# b     5.0

df.groupby("category").size()    # a: 2, b: 1  (filas por grupo)</code></pre>
<p>Para varias métricas a la vez:</p>
<pre><code>df.groupby("category").agg(n=("length", "size"), media=("length", "mean"))</code></pre>

<h3>3. Para qué sirve en proyectos de IA</h3>
<table>
<tr><th>Pregunta</th><th>Agrupación</th></tr>
<tr><td>¿Qué categoría de tickets tiene más errores del modelo?</td><td><code>groupby("categoria")["fallo"].mean()</code></td></tr>
<tr><td>¿Qué versión del firmware concentra más fallos?</td><td><code>groupby("version").size()</code></td></tr>
<tr><td>¿Está el dataset equilibrado entre clases?</td><td><code>groupby("etiqueta").size()</code></td></tr>
<tr><td>¿La longitud de respuesta depende del idioma?</td><td><code>groupby("idioma")["n_chars"].describe()</code></td></tr></table>

<h3>4. Por qué es clave para evaluar un modelo</h3>
<p>Un modelo con 90 % de aciertos global puede ser un desastre en una categoría. Ejemplo: <b>seguridad</b> acierta el 40 % y <b>trivial</b> el 99 %. La media global lo oculta; el groupby lo revela. Es el mismo principio que desglosar una campaña de QA por módulo en lugar de mirar solo el porcentaje total.</p>

<h3>5. Errores típicos</h3>
<ul>
<li><b>Media de medias:</b> promediar las medias de grupos de distinto tamaño da un resultado distinto a la media global.</li>
<li><b><code>size</code> frente a <code>count</code>:</b> <code>size</code> cuenta filas; <code>count</code> cuenta no nulos.</li>
<li><b>Grupos muy pequeños:</b> una media sobre 2 ejemplos no es una conclusión. Muestra siempre el tamaño del grupo.</li>
<li><b>Nulos en la clave de agrupación:</b> esas filas se descartan en silencio por defecto.</li>
</ul>
<div class="callout"><b>En el ejercicio</b> escribirás <code>avg_by_category(df)</code>. Con la tabla de arriba debe devolver <code>{"a": 15.0, "b": 5.0}</code>.</div>
`, [
  Q("Tu modelo acierta 90 % en global. ¿Qué haces para saber si hay una categoría débil?", ["Calcular el acierto por categoría con groupby", "Subir la temperature", "Reentrenar con más épocas"], 0, "La media global puede ocultar categorías que fallan mucho."),
  Q("¿Qué devuelve df.groupby('a').size()?", ["El número de filas de cada grupo", "La suma de la columna a", "Los nombres de las columnas"], 0, "Cuenta filas por valor de la clave."),
  Q("Un grupo tiene solo 2 ejemplos y su acierto es 100 %. ¿Qué concluyes?", ["Que la categoría está resuelta", "Muy poco: la muestra es demasiado pequeña", "Que el modelo es perfecto"], 1, "Con 2 ejemplos no hay base estadística. Reporta siempre el tamaño del grupo."),
]);

deepen("1-7", `
<p class="lead">Un gráfico detecta en segundos lo que una tabla de 10.000 filas esconde. En IA graficas dos cosas sin parar: <b>la distribución de tus datos</b> y <b>las curvas de entrenamiento</b>.</p>

<h3>1. Histograma: ver la forma de tus datos</h3>
<p>Un histograma divide el rango de valores en intervalos (<b>bins</b>) y cuenta cuántos valores caen en cada uno. Con los valores <code>[1, 2, 2, 3, 9]</code> y 5 intervalos entre 0 y 10 el resultado es <code>[1, 3, 0, 0, 1]</code>: tres valores en [2,4), uno en [0,2) y uno en [8,10].</p>
<p>Lo que revela en un dataset:</p>
<table>
<tr><th>Forma</th><th>Lectura</th></tr>
<tr><td>Una campana</td><td>Datos «normales», sin sorpresas</td></tr>
<tr><td>Un pico enorme en 0</td><td>Muchas respuestas vacías o valores por defecto</td></tr>
<tr><td>Cola larguísima a la derecha</td><td>Unos pocos textos gigantes: revisa antes de entrenar</td></tr>
<tr><td>Dos jorobas</td><td>Dos poblaciones mezcladas (por ejemplo, dos idiomas)</td></tr></table>

<h3>2. La curva de entrenamiento: el electrocardiograma del modelo</h3>
<p>Mientras entrenas, registras la loss de <b>entrenamiento</b> y la de <b>validación</b> en cada época. Mueve el control y observa:</p>
<div class="widget" data-widget="curves"></div>
<table>
<tr><th>Lo que ves</th><th>Diagnóstico</th><th>Qué haces</th></tr>
<tr><td>Ambas bajan y se estabilizan juntas</td><td>Aprende bien</td><td>Continúa o termina</td></tr>
<tr><td>Entrenamiento baja, validación sube</td><td><b>Overfitting</b></td><td>Parar antes (early stopping), más datos, regularizar</td></tr>
<tr><td>Ambas altas y planas</td><td>Underfitting</td><td>Más capacidad, más entrenamiento, revisar datos</td></tr>
<tr><td>Saltos violentos o NaN</td><td>Learning rate demasiado alto</td><td>Bajarlo</td></tr>
<tr><td>Una baja y otra no se mueve</td><td>Posible fuga de datos o error de código</td><td>Revisar el pipeline</td></tr></table>

<h3>3. Código en Matplotlib</h3>
<pre><code>import matplotlib.pyplot as plt
plt.plot(epocas, loss_train, label="entrenamiento")
plt.plot(epocas, loss_val, label="validación")
plt.xlabel("época"); plt.ylabel("loss"); plt.legend(); plt.show()</code></pre>
<p>Este editor no muestra figuras, por eso aquí practicas el <b>cálculo</b> del histograma con NumPy. El dibujo lo harás en el laboratorio con Jupyter.</p>

<h3>4. Reglas de un buen gráfico</h3>
<ul><li><b>Título y ejes con nombre y unidades.</b> Un gráfico sin ejes es una opinión.</li>
<li><b>Leyenda</b> cuando hay más de una serie.</li>
<li><b>Misma escala</b> para comparar. Cambiar la escala puede hacer que una diferencia mínima parezca enorme.</li></ul>
<div class="callout"><b>En el ejercicio</b> escribirás <code>hist(values, bins, lo, hi)</code>. Con <code>[1,2,2,3,9]</code> debe dar <code>[1, 3, 0, 0, 1]</code>.</div>
`, [
  Q("La loss de entrenamiento sigue bajando pero la de validación lleva 10 épocas subiendo. ¿Qué haces?", ["Seguir entrenando", "Parar antes: hay overfitting", "Subir el learning rate"], 1, "Es el momento que early stopping detecta: la validación empeora."),
  Q("Un histograma de longitud de respuestas muestra un pico enorme en 0. ¿Qué sospechas?", ["Muchas respuestas vacías", "Respuestas excelentes", "Más épocas necesarias"], 0, "Un pico en cero indica vacíos o valores por defecto."),
  Q("Ambas curvas están altas y planas. ¿Qué es probable?", ["Overfitting", "Underfitting o un problema en los datos", "Todo está bien"], 1, "El modelo no está aprendiendo ni en entrenamiento."),
]);

deepen("1-8", `
<p class="lead">Un <b>Jupyter Notebook</b> es un cuaderno de laboratorio ejecutable: código, resultados, gráficos y notas, todo junto. Es la herramienta de exploración por excelencia y tiene una trampa que conviene conocer desde el principio.</p>

<h3>1. Cómo es por dentro</h3>
<p>Un archivo <code>.ipynb</code> es simplemente <b>JSON</b>: una lista de <b>celdas</b>, cada una de tipo <code>code</code> o <code>markdown</code>, con sus salidas guardadas.</p>
<pre><code>{"cells": [
  {"cell_type": "markdown", "source": ["# Análisis de tickets"]},
  {"cell_type": "code", "source": ["df = pd.read_csv('t.csv')"], "outputs": []}
]}</code></pre>
<p>Por eso puedes abrirlo con Python y contar sus celdas, como harás en el ejercicio.</p>

<h3>2. Para qué es ideal (y para qué no)</h3>
<div class="compare">
<div class="callout ok"><b>Ideal</b><ul><li>Explorar datos y ver gráficos al instante</li><li>Probar ideas rápido</li><li>Documentar un análisis con texto</li><li>Compartir resultados</li></ul></div>
<div class="callout warn"><b>No tan bueno</b><ul><li>Código de producción</li><li>Pruebas automáticas</li><li>Control de versiones limpio</li><li>Procesos largos y fiables</li></ul></div>
</div>

<h3>3. La trampa: el estado oculto</h3>
<p>Las celdas se pueden ejecutar en <b>cualquier orden</b>, y el notebook recuerda las variables. Puedes tener un resultado correcto en pantalla producido por una celda que ya borraste.</p>
<pre><code>Celda 3:  df = df.dropna()        ← la ejecutas
Celda 3:  la editas y la borras
Celda 7:  df.shape                ← sigue mostrando el resultado «limpio»</code></pre>
<p><b>Analogía de QA:</b> es un banco de pruebas con estado compartido entre tests: pasa hoy, falla en un entorno limpio. La defensa es la misma: <b>Kernel → Restart &amp; Run All</b> antes de compartir. Si no corre de arriba abajo, no es reproducible.</p>

<h3>4. Buenas prácticas profesionales</h3>
<ul>
<li><b>Ordena:</b> imports arriba, datos, análisis, conclusiones.</li>
<li><b>Escribe markdown:</b> qué pregunta respondes y qué concluyes.</li>
<li><b>Nunca guardes claves</b> en una celda: acabarán en Git.</li>
<li><b>Limpia salidas pesadas</b> antes de hacer commit, o el archivo pesa cientos de MB.</li>
<li><b>Mueve el código estable a <code>.py</code></b> e impórtalo. El notebook queda para explorar.</li>
</ul>

<h3>5. Dónde ejecutarlo</h3>
<table>
<tr><th>Opción</th><th>Ventaja</th><th>Límite</th></tr>
<tr><td><code>jupyter lab</code> en tu Mac</td><td>Tus archivos, sin límites de tiempo</td><td>Sin GPU potente</td></tr>
<tr><td>Google Colab</td><td>GPU gratuita, sin instalar nada</td><td>Sesiones que caducan; hay que subir los datos</td></tr>
<tr><td>VS Code</td><td>Editor completo con notebooks</td><td>Requiere configurar el entorno</td></tr></table>
<div class="callout"><b>En el ejercicio</b> escribirás <code>count_cells(nb)</code>. Con 2 celdas de código y 1 de markdown debe devolver <code>{"code": 2, "markdown": 1}</code>.</div>
`, [
  Q("¿Qué formato tiene un archivo .ipynb?", ["JSON", "CSV", "Binario propietario"], 0, "Es texto JSON con una lista de celdas."),
  Q("Un notebook te muestra un resultado correcto, pero a un compañero le falla. ¿Cuál es la causa más probable?", ["Estado oculto por ejecutar celdas fuera de orden", "Que Python cambió", "Que el notebook es muy largo"], 0, "El kernel recuerda variables de celdas ya modificadas o borradas."),
  Q("Antes de compartir un notebook debes…", ["Borrar todos los comentarios", "Reiniciar el kernel y ejecutar todo de arriba abajo", "Convertirlo a imagen"], 1, "Así compruebas que es reproducible."),
]);

deepen("1-9", `
<p class="lead"><b>SQL</b> es el lenguaje para <b>hacer preguntas a una base de datos</b>. Los datos de una empresa casi nunca están en un CSV: viven en bases relacionales, y SQL es la forma de extraer exactamente lo que necesitas.</p>

<h3>1. Imagen cotidiana: un archivador con varias hojas de Excel enlazadas</h3>
<p>Una base relacional es un conjunto de <b>tablas</b> conectadas por identificadores. En lugar de repetir los datos del usuario en cada ticket, el ticket guarda solo el número de usuario.</p>
<table><tr><th colspan="3">tickets</th><th></th><th colspan="2">usuarios</th></tr>
<tr><th>id</th><th>usuario_id</th><th>categoria</th><td></td><th>id</th><th>nombre</th></tr>
<tr><td>1</td><td>7</td><td>support</td><td></td><td>7</td><td>Ana</td></tr>
<tr><td>2</td><td>8</td><td>sales</td><td></td><td>8</td><td>Luc</td></tr></table>

<h3>2. Las seis cláusulas que cubren el 90 %</h3>
<pre><code>SELECT categoria, COUNT(*) AS total      -- qué columnas o cálculos quiero
FROM tickets                             -- de qué tabla
WHERE usuario_id &lt; 100                   -- filtro de filas ANTES de agrupar
GROUP BY categoria                       -- agrupo
ORDER BY total DESC, categoria           -- ordeno
LIMIT 2;                                 -- me quedo con 2</code></pre>
<p>Con seis tickets de categorías <code>support, sales, support, support, sales, billing</code> el resultado es: <b>support 3</b>, <b>sales 2</b> (y billing, que queda fuera con LIMIT 2). Fíjate en el desempate alfabético: sin él, el orden entre empates no está garantizado.</p>

<h3>3. JOIN: unir tablas</h3>
<pre><code>SELECT t.categoria, u.nombre
FROM tickets t
JOIN usuarios u ON t.usuario_id = u.id;</code></pre>
<p>Cada fila de <code>tickets</code> se une con la de <code>usuarios</code> que tiene el mismo id. Resultado: <i>support – Ana</i>, <i>sales – Luc</i>.</p>

<h3>4. Seguridad: nunca pegues texto en una consulta</h3>
<div class="callout warn"><b>Inyección SQL.</b> Si construyes <code>"... WHERE nombre = '" + entrada + "'"</code> y alguien escribe <code>'; DROP TABLE tickets; --</code>, ejecutas su código. Es uno de los fallos de seguridad más antiguos y sigue vigente.<br><br><b>Solución:</b> parámetros. <code>con.execute("... WHERE nombre = ?", (entrada,))</code>. La base de datos trata la entrada como dato, nunca como código. Esto aplica doblemente a LLM: si un modelo genera SQL, valida y parametriza.</div>

<h3>5. SQL o Pandas, ¿cuál uso?</h3>
<table>
<tr><th>Situación</th><th>Usa</th></tr>
<tr><td>Los datos están en una base grande; solo necesitas un subconjunto</td><td>SQL para extraer</td></tr>
<tr><td>Ya tienes la tabla en memoria y quieres explorar, limpiar o graficar</td><td>Pandas</td></tr>
<tr><td>Flujo típico</td><td>SQL para traer lo necesario → Pandas para analizar</td></tr></table>

<h3>6. Errores típicos</h3>
<ul>
<li><b>NULL no es igual a nada:</b> <code>WHERE x = NULL</code> no funciona; se escribe <code>x IS NULL</code>.</li>
<li><b>WHERE frente a HAVING:</b> WHERE filtra filas antes de agrupar; HAVING filtra grupos después.</li>
<li><b>SELECT *</b> en tablas enormes: trae todo y satura la memoria.</li>
<li><b>JOIN sin condición:</b> multiplica todas las filas por todas (producto cartesiano).</li>
</ul>
<div class="callout"><b>En el ejercicio</b> escribirás <code>top_categories(con, n)</code> con parámetros (<code>?</code>). Con los seis tickets de arriba y <code>n = 2</code> debe devolver <code>[("support", 3), ("sales", 2)]</code>.</div>
`, [
  Q("¿Cómo escribes una condición sobre valores nulos?", ["WHERE x = NULL", "WHERE x IS NULL", "WHERE x == 0"], 1, "NULL no se compara con igualdad; se usa IS NULL."),
  Q("Un usuario escribe '; DROP TABLE tickets; -- en un campo. ¿Cómo te proteges?", ["Consultas parametrizadas con ?", "Pasando el texto a minúsculas", "Aumentando el LIMIT"], 0, "Con parámetros, la entrada se trata como dato y no se ejecuta."),
  Q("¿Qué cláusula filtra filas antes de agrupar?", ["WHERE", "HAVING", "ORDER BY"], 0, "HAVING filtra después, sobre los grupos ya calculados."),
]);

deepen("1-10", `
<p class="lead"><b>Git</b> guarda el historial de tu proyecto para que puedas volver atrás, probar ideas sin riesgo y colaborar. <b>GitHub</b> es donde vive ese historial en internet, y se convierte en tu <b>portafolio profesional</b>.</p>

<h3>1. Imagen cotidiana: guardar partidas en un videojuego</h3>
<p>Antes de un jefe difícil guardas la partida. Si sale mal, cargas la anterior. Cada <b>commit</b> es una partida guardada de tu proyecto, con un mensaje que dice qué cambió.</p>

<h3>2. El modelo mental: tres zonas</h3>
<div class="flow">
  <div class="step"><b>Carpeta de trabajo</b>Tus archivos tal cual los editas</div><div class="arrow">git add →</div>
  <div class="step"><b>Staging</b>Lo que preparas para guardar</div><div class="arrow">git commit →</div>
  <div class="step"><b>Historial local</b>Las «partidas guardadas»</div><div class="arrow">git push →</div>
  <div class="step"><b>GitHub</b>Copia en internet</div>
</div>
<p>El staging parece un paso inútil hasta que cambias 10 archivos y quieres guardar en commits separados solo los de una idea.</p>

<h3>3. Los comandos de cada día</h3>
<pre><code>git status                      # ¿qué ha cambiado?
git add src/limpieza.py         # preparo este archivo
git commit -m "Elimina duplicados por instruction"
git push                        # lo subo

git switch -c feature/eval      # nueva rama para probar sin riesgo
git log --oneline               # historial resumido</code></pre>

<h3>4. Ramas y pull requests</h3>
<p>Una <b>rama</b> es una línea paralela de trabajo. La principal (<code>main</code>) es lo estable. Pruebas tu idea en una rama; si funciona, abres un <b>pull request</b> para que otros (o tus pruebas automáticas) la revisen antes de unirla. En proyectos de IA, el pull request es donde corre tu <i>quality gate</i> (bloque 5).</p>

<h3>5. Qué subir y qué NO</h3>
<table>
<tr><th>Sí</th><th>No</th></tr>
<tr><td>Código, notebooks limpios, README, <code>requirements.txt</code></td><td><b>Claves de API</b> y contraseñas</td></tr>
<tr><td>Datos pequeños y de ejemplo</td><td>Datasets grandes, datos privados o personales</td></tr>
<tr><td>Scripts de configuración</td><td>Modelos pesados (<code>*.pt</code>, <code>*.safetensors</code>)</td></tr></table>
<pre><code># .gitignore
.venv/
__pycache__/
*.pt
.env
data/raw/</code></pre>
<div class="callout warn"><b>Caso real:</b> alguien sube por error su clave de API a un repositorio público. En minutos, robots que rastrean GitHub la encuentran y empiezan a usarla, generando facturas de miles de euros. Borrar el archivo después <b>no basta</b>: queda en el historial. La acción correcta es <b>revocar la clave inmediatamente</b> y crear otra. Por eso <code>.env</code> va siempre en <code>.gitignore</code>.</div>

<h3>6. Buenos mensajes de commit</h3>
<table>
<tr><th>Malo</th><th>Bueno</th></tr>
<tr><td>«cambios»</td><td>«Quita respuestas vacías del dataset de SFT»</td></tr>
<tr><td>«arreglo»</td><td>«Corrige división por cero en standardize»</td></tr></table>
<p>Dentro de seis meses, el mensaje es la única explicación de por qué se hizo ese cambio.</p>
<div class="callout"><b>En el ejercicio</b> escribirás <code>is_ignored(path, patterns)</code>: la lógica que decide si un archivo se ignora. Es una versión simplificada de lo que Git hace con tu <code>.gitignore</code>.</div>
`, [
  Q("Subiste una clave de API a un repositorio y la borraste en el siguiente commit. ¿Es seguro?", ["Sí, ya no está", "No: sigue en el historial; hay que revocar la clave", "Sí, si el repo es privado y nadie mira"], 1, "El historial conserva todo. La única respuesta correcta es revocar y rotar la clave."),
  Q("¿Para qué sirve una rama?", ["Probar cambios sin afectar a la versión estable", "Comprimir el proyecto", "Borrar el historial"], 0, "Aísla un cambio hasta que esté revisado."),
  Q("¿Qué archivo evita subir .env a Git?", [".gitignore", "README.md", "requirements.txt"], 0, "Lista patrones de archivos que Git debe ignorar."),
]);

addAfter("1-10", {
  id: "1-11", block: 1, min: 25,
  title: "Proyecto integrador del Bloque 1: auditar un dataset de SFT",
  body: `
<p class="lead">Aquí unes todo el bloque en un proyecto real que irá a tu GitHub. El objetivo cumple lo que pediste: <b>poder desarrollar sin depender de código que no entiendes</b>.</p>

<h3>El escenario</h3>
<p>Una empresa te entrega un archivo con <b>500 ejemplos</b> de preguntas y respuestas para entrenar un asistente de soporte. Entrenar cuesta tiempo y dinero de GPU. <b>Tu trabajo: decidir, con evidencia, si el dataset está listo.</b> Esto es exactamente lo que hace un ingeniero de datos o de calidad de IA antes de gastar un euro de cómputo.</p>

<h3>Estructura del repositorio</h3>
<pre><code>auditoria-dataset/
├── README.md             conclusiones, cómo reproducir
├── .gitignore
├── requirements.txt
├── data/dataset.jsonl    (datos de ejemplo pequeños)
├── notebooks/01_analisis.ipynb
└── src/limpieza.py       funciones reutilizables</code></pre>

<h3>Los pasos, y qué lección usa cada uno</h3>
<table>
<tr><th>Paso</th><th>Qué haces</th><th>Lección</th></tr>
<tr><td>1</td><td>Preparas el entorno virtual y la estructura del repo</td><td>1-0, 1-10</td></tr>
<tr><td>2</td><td>Cargas el JSONL a una lista de diccionarios y a un DataFrame</td><td>1-1, 1-5</td></tr>
<tr><td>3</td><td>Escribes <code>limpiar(df)</code> en <code>src/limpieza.py</code>: nulos, duplicados, longitudes imposibles</td><td>1-1, 1-5</td></tr>
<tr><td>4</td><td>Estandarizas las longitudes para detectar valores atípicos</td><td>1-4</td></tr>
<tr><td>5</td><td>Calculas el desglose por categoría: ejemplos, longitud media, % de duplicados</td><td>1-6</td></tr>
<tr><td>6</td><td>Dibujas el histograma de longitudes antes y después de limpiar</td><td>1-7</td></tr>
<tr><td>7</td><td>Cargas el resultado en SQLite y respondes tres preguntas con SQL</td><td>1-9</td></tr>
<tr><td>8</td><td>Reinicias el kernel y ejecutas todo de arriba abajo</td><td>1-8</td></tr>
<tr><td>9</td><td>Haces al menos 5 commits con mensajes claros y publicas</td><td>1-10</td></tr></table>

<h3>La conclusión que debe tener tu README</h3>
<p>No basta con «limpié los datos». Debes responder con números:</p>
<ul>
<li>¿Cuántos ejemplos había y cuántos quedan? ¿Por qué se descartó cada grupo?</li>
<li>¿Qué categorías están infrarrepresentadas?</li>
<li>¿Hay respuestas sospechosas (muy cortas, muy largas)?</li>
<li><b>¿Está listo para SFT? Sí/No y por qué.</b></li>
</ul>

<h3>Rúbrica de autoevaluación</h3>
<table>
<tr><th>Criterio</th><th>Pregúntate</th></tr>
<tr><td>Comprensión</td><td>¿Puedo explicar cada línea de mi código sin mirar?</td></tr>
<tr><td>Reproducibilidad</td><td>¿Corre de arriba abajo en un entorno nuevo?</td></tr>
<tr><td>Calidad analítica</td><td>¿Mis conclusiones tienen números y una decisión?</td></tr>
<tr><td>Higiene</td><td>¿Sin claves, sin datos privados, con <code>.gitignore</code>?</td></tr>
<tr><td>Comunicación</td><td>¿Un compañero podría seguir mi README?</td></tr></table>
<div class="callout ok"><b>Cómo lo marcas completado:</b> cuando lo hayas publicado en GitHub, pulsa «Marcar como completada». Este proyecto es tu primera pieza de portafolio.</div>
`,
  quiz: [
    Q("¿Cuál es la decisión central de este proyecto?", ["Si entrenar o no con ese dataset, con evidencia", "Qué modelo es el mejor", "Cuántas GPUs alquilar"], 0, "Auditar los datos antes de gastar cómputo es el valor del proyecto."),
    Q("Tu notebook funciona en tu equipo pero no en otro. ¿Qué compruebas primero?", ["Que corre tras reiniciar el kernel y ejecutar todo", "Que el notebook tiene muchas celdas", "Que usa Matplotlib"], 0, "Es la forma de detectar estado oculto."),
  ],
});
