LESSONS.push(
{
  id: "1-1", block: 1, min: 10,
  title: ["Un dataset es una lista de diccionarios", "Un dataset est une liste de dictionnaires", "A dataset is a list of dicts"],
  intro: [
    `Un dataset de <b>SFT</b> parece complejo, pero en Python es una <b>list</b> de <b>dict</b>. La list se accede por posición y el dict por clave. Una <b>list comprehension</b> recorre una lista y construye otra.`,
    `Un dataset de <b>SFT</b> semble complexe, mais en Python c'est une <b>list</b> de <b>dict</b>. La list s'accède par position, le dict par clé. Une <b>list comprehension</b> parcourt une liste et en construit une autre.`,
    `An <b>SFT</b> dataset looks complex, but in Python it is a <b>list</b> of <b>dict</b>s. A list is accessed by position, a dict by key. A <b>list comprehension</b> loops over a list and builds another.`],
  code: R`dataset = [
    {"instruction": "Say hi", "response": "Hello!"},
    {"instruction": "Say bye", "response": "Goodbye!"},
]
dataset[0]["response"]                      # 'Hello!'
lengths = [len(d["response"]) for d in dataset]`,
  qa: ["Cada diccionario es un caso de prueba y la lista es la suite.", "Chaque dictionnaire est un cas de test et la liste est la suite.", "Each dict is a test case and the list is the test suite."],
  quiz: { q: ["¿Cómo obtienes la respuesta del segundo ejemplo?", "Comment obtenir la réponse du deuxième exemple ?", "How do you get the response of the second example?"], o: ['dataset["response"][1]', 'dataset[1]["response"]', 'dataset.response[1]'], a: 1 },
  ex: {
    p: ["Escribe <code>clean(dataset)</code>: devuelve una lista nueva sin ejemplos con <code>response</code> vacía (ignora espacios) ni <code>instruction</code> duplicadas (conserva la primera).", "Écrivez <code>clean(dataset)</code> : renvoie une nouvelle liste sans <code>response</code> vide (espaces ignorés) ni <code>instruction</code> en double (garder la première).", "Write <code>clean(dataset)</code>: return a new list without empty <code>response</code>s (ignore whitespace) and without duplicate <code>instruction</code>s (keep the first)."],
    start: R`def clean(dataset):
    # your code here
    pass
`,
    sol: R`def clean(dataset):
    seen, out = set(), []
    for d in dataset:
        if not d["response"].strip() or d["instruction"] in seen:
            continue
        seen.add(d["instruction"])
        out.append(d)
    return out
`,
    test: R`data = [
    {"instruction": "A", "response": "ok"},
    {"instruction": "B", "response": "   "},
    {"instruction": "A", "response": "dup"},
    {"instruction": "C", "response": "fine"},
]
out = clean(data)
assert isinstance(out, list), "clean must return a list"
assert [d["instruction"] for d in out] == ["A", "C"], f"expected ['A','C'], got {[d['instruction'] for d in out]}"
assert len(data) == 4, "do not modify the input list"`,
  },
},
{
  id: "1-2", block: 1, min: 10,
  title: ["Funciones avanzadas y decoradores", "Fonctions avancées et décorateurs", "Advanced functions and decorators"],
  intro: [
    `Las funciones aceptan valores por defecto, <code>*args</code> (posicionales extra) y <code>**kwargs</code> (nombrados extra). Una función es un objeto: puede pasarse a otra. Un <b>decorador</b> envuelve una función para añadirle comportamiento (medir tiempo, contar llamadas, reintentar). Lo verás en frameworks como FastAPI y LangChain.`,
    `Les fonctions acceptent des valeurs par défaut, <code>*args</code> (positionnels en plus) et <code>**kwargs</code> (nommés en plus). Une fonction est un objet : on peut la passer à une autre. Un <b>décorateur</b> enveloppe une fonction pour ajouter un comportement (chronométrer, compter, réessayer). Vous le verrez dans FastAPI et LangChain.`,
    `Functions accept defaults, <code>*args</code> (extra positional) and <code>**kwargs</code> (extra named). A function is an object: it can be passed to another one. A <b>decorator</b> wraps a function to add behavior (timing, counting calls, retrying). You will see them in FastAPI and LangChain.`],
  code: R`def timer(fn):
    def wrapper(*args, **kwargs):
        print("calling", fn.__name__)
        return fn(*args, **kwargs)
    return wrapper

@timer
def add(a, b=1):
    return a + b`,
  quiz: { q: ["¿Qué hace <code>@timer</code> sobre <code>add</code>?", "Que fait <code>@timer</code> sur <code>add</code> ?", "What does <code>@timer</code> do to <code>add</code>?"], o: [["Reemplaza add por la función envuelta", "Remplace add par la fonction enveloppée", "Replaces add with the wrapped function"], ["Borra add", "Supprime add", "Deletes add"]], a: 0 },
  ex: {
    p: ["Escribe el decorador <code>count_calls</code>: la función decorada debe tener un atributo <code>.calls</code> con el número de llamadas.", "Écrivez le décorateur <code>count_calls</code> : la fonction décorée doit avoir un attribut <code>.calls</code> avec le nombre d'appels.", "Write the <code>count_calls</code> decorator: the decorated function must expose a <code>.calls</code> attribute with the call count."],
    start: R`def count_calls(fn):
    # your code here
    pass
`,
    sol: R`def count_calls(fn):
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return fn(*args, **kwargs)
    wrapper.calls = 0
    return wrapper
`,
    test: R`@count_calls
def add(a, b=1):
    return a + b
assert add(1) == 2, "the wrapped function must still return its result"
assert add(2, b=5) == 7, "kwargs must be forwarded"
assert add.calls == 2, f"expected 2 calls, got {add.calls}"`,
  },
},
{
  id: "1-3", block: 1, min: 10,
  title: ["Clases: el patrón Dataset de PyTorch", "Classes : le patron Dataset de PyTorch", "Classes: the PyTorch Dataset pattern"],
  intro: [
    `Una <b>clase</b> agrupa datos y comportamiento. <code>__init__</code> inicializa, <code>__len__</code> permite usar <code>len(obj)</code> y <code>__getitem__</code> permite <code>obj[i]</code>. PyTorch usa exactamente este contrato en <code>Dataset</code>, y un <b>DataLoader</b> reparte los ejemplos en <b>batches</b>. Un <b>generator</b> (<code>yield</code>) produce los batches uno a uno sin cargar todo en memoria.`,
    `Une <b>classe</b> regroupe données et comportement. <code>__init__</code> initialise, <code>__len__</code> permet <code>len(obj)</code> et <code>__getitem__</code> permet <code>obj[i]</code>. PyTorch utilise exactement ce contrat dans <code>Dataset</code>, et un <b>DataLoader</b> découpe les exemples en <b>batches</b>. Un <b>generator</b> (<code>yield</code>) produit les batches un par un sans tout charger en mémoire.`,
    `A <b>class</b> bundles data and behavior. <code>__init__</code> initializes, <code>__len__</code> enables <code>len(obj)</code> and <code>__getitem__</code> enables <code>obj[i]</code>. PyTorch uses exactly this contract in <code>Dataset</code>, and a <b>DataLoader</b> serves examples in <b>batches</b>. A <b>generator</b> (<code>yield</code>) produces batches one at a time without loading everything in memory.`],
  code: R`class Counter:
    def __init__(self):
        self.n = 0
    def inc(self):
        self.n += 1

def count_to(k):
    for i in range(k):
        yield i`,
  quiz: { q: ["¿Qué método permite escribir <code>ds[3]</code>?", "Quelle méthode permet d'écrire <code>ds[3]</code> ?", "Which method enables <code>ds[3]</code>?"], o: ["__getitem__", "__len__", "__init__"], a: 0 },
  ex: {
    p: ["Escribe la clase <code>TextDataset(rows)</code> con <code>__len__</code>, <code>__getitem__</code> y un generador <code>batches(size)</code> que produzca listas de hasta <code>size</code> elementos.", "Écrivez la classe <code>TextDataset(rows)</code> avec <code>__len__</code>, <code>__getitem__</code> et un générateur <code>batches(size)</code> produisant des listes d'au plus <code>size</code> éléments.", "Write class <code>TextDataset(rows)</code> with <code>__len__</code>, <code>__getitem__</code> and a generator <code>batches(size)</code> yielding lists of up to <code>size</code> items."],
    start: R`class TextDataset:
    # your code here
    pass
`,
    sol: R`class TextDataset:
    def __init__(self, rows):
        self.rows = list(rows)
    def __len__(self):
        return len(self.rows)
    def __getitem__(self, i):
        return self.rows[i]
    def batches(self, size):
        for i in range(0, len(self.rows), size):
            yield self.rows[i:i + size]
`,
    test: R`ds = TextDataset(["a", "b", "c", "d", "e"])
assert len(ds) == 5, "len(ds) should be 5"
assert ds[1] == "b", "ds[1] should be 'b'"
assert list(ds.batches(2)) == [["a", "b"], ["c", "d"], ["e"]], f"got {list(ds.batches(2))}"`,
  },
},
{
  id: "1-4", block: 1, min: 10,
  title: ["NumPy: vectorización y broadcasting", "NumPy : vectorisation et broadcasting", "NumPy: vectorization and broadcasting"],
  intro: [
    `<b>NumPy</b> opera sobre arreglos completos sin bucles (<b>vectorización</b>): es mucho más rápido y es como funcionan los tensores de PyTorch. El <b>broadcasting</b> estira automáticamente arreglos pequeños para operar con grandes. Con <code>axis=0</code> operas por columna; con <code>axis=1</code>, por fila. Estandarizar datos (z-score) es un paso típico antes de entrenar.`,
    `<b>NumPy</b> opère sur des tableaux entiers sans boucles (<b>vectorisation</b>) : c'est bien plus rapide et c'est le fonctionnement des tenseurs PyTorch. Le <b>broadcasting</b> étend automatiquement les petits tableaux. Avec <code>axis=0</code> on opère par colonne, avec <code>axis=1</code> par ligne. Standardiser les données (z-score) est une étape typique avant l'entraînement.`,
    `<b>NumPy</b> operates on whole arrays without loops (<b>vectorization</b>): much faster, and it is how PyTorch tensors work. <b>Broadcasting</b> automatically stretches small arrays to match large ones. <code>axis=0</code> works per column, <code>axis=1</code> per row. Standardizing data (z-score) is a typical step before training.`],
  code: R`import numpy as np
X = np.array([[1., 10.], [2., 20.], [3., 30.]])
X.mean(axis=0)          # [2., 20.]  one mean per column
X - X.mean(axis=0)      # broadcasting: (3,2) - (2,)
X[X[:, 0] > 1]          # boolean filtering`,
  qa: ["Estandarizar señales de sensores o RF antes de un modelo es el mismo z-score.", "Standardiser des signaux de capteurs ou RF avant un modèle, c'est le même z-score.", "Standardizing sensor or RF signals before a model is the same z-score."],
  quiz: { q: ["¿Qué calcula <code>X.mean(axis=0)</code> en una matriz (n, d)?", "Que calcule <code>X.mean(axis=0)</code> sur une matrice (n, d) ?", "What does <code>X.mean(axis=0)</code> compute on an (n, d) matrix?"], o: [["Una media por columna", "Une moyenne par colonne", "One mean per column"], ["Una media por fila", "Une moyenne par ligne", "One mean per row"]], a: 0 },
  ex: {
    p: ["Escribe <code>standardize(X)</code>: resta la media y divide por la desviación estándar de cada columna.", "Écrivez <code>standardize(X)</code> : soustrayez la moyenne et divisez par l'écart-type de chaque colonne.", "Write <code>standardize(X)</code>: subtract each column's mean and divide by its standard deviation."],
    start: R`import numpy as np

def standardize(X):
    # your code here
    pass
`,
    sol: R`import numpy as np

def standardize(X):
    X = np.asarray(X, float)
    return (X - X.mean(axis=0)) / X.std(axis=0)
`,
    test: R`import numpy as np
out = standardize(np.array([[1, 10], [2, 20], [3, 30]]))
assert out.shape == (3, 2), "shape must be preserved"
assert np.allclose(out.mean(axis=0), 0), "each column mean should be 0"
assert np.allclose(out.std(axis=0), 1), "each column std should be 1"`,
  },
},
{
  id: "1-5", block: 1, min: 10,
  title: ["Pandas: limpiar un dataset", "Pandas : nettoyer un dataset", "Pandas: cleaning a dataset"],
  intro: [
    `<b>Pandas</b> trabaja con tablas (<b>DataFrame</b>). Se usa para inspeccionar (<code>head</code>, <code>info</code>, <code>describe</code>) y limpiar (<code>dropna</code>, <code>drop_duplicates</code>) datos antes de entrenar. <b>La calidad de los datos pesa más que la cantidad.</b>`,
    `<b>Pandas</b> manipule des tableaux (<b>DataFrame</b>). On l'utilise pour inspecter (<code>head</code>, <code>info</code>, <code>describe</code>) et nettoyer (<code>dropna</code>, <code>drop_duplicates</code>) les données avant l'entraînement. <b>La qualité des données compte plus que la quantité.</b>`,
    `<b>Pandas</b> works with tables (<b>DataFrame</b>). Use it to inspect (<code>head</code>, <code>info</code>, <code>describe</code>) and clean (<code>dropna</code>, <code>drop_duplicates</code>) data before training. <b>Data quality matters more than quantity.</b>`],
  code: R`import pandas as pd
df = pd.DataFrame({"text": ["a", "a", None, "hello"]})
df = df.dropna().drop_duplicates()
df["n_chars"] = df["text"].str.len()
df[df["n_chars"] > 1]`,
  quiz: { q: ["¿Qué hace <code>df.dropna()</code>?", "Que fait <code>df.dropna()</code> ?", "What does <code>df.dropna()</code> do?"], o: [["Elimina filas con valores nulos", "Supprime les lignes avec valeurs nulles", "Removes rows with missing values"], ["Elimina duplicados", "Supprime les doublons", "Removes duplicates"]], a: 0 },
  ex: {
    p: ["Escribe <code>prepare(df)</code>: elimina nulos y duplicados, añade <code>n_chars</code> (longitud de <code>text</code>) y devuelve solo las filas con <code>n_chars &gt;= 3</code>.", "Écrivez <code>prepare(df)</code> : supprimez nuls et doublons, ajoutez <code>n_chars</code> (longueur de <code>text</code>) et gardez les lignes avec <code>n_chars &gt;= 3</code>.", "Write <code>prepare(df)</code>: drop nulls and duplicates, add <code>n_chars</code> (length of <code>text</code>) and return rows with <code>n_chars &gt;= 3</code>."],
    start: R`import pandas as pd

def prepare(df):
    # your code here
    return df
`,
    sol: R`import pandas as pd

def prepare(df):
    df = df.dropna().drop_duplicates().copy()
    df["n_chars"] = df["text"].str.len()
    return df[df["n_chars"] >= 3]
`,
    test: R`import pandas as pd
df = pd.DataFrame({"text": ["hello", "hello", None, "ab", "world"]})
out = prepare(df)
assert "n_chars" in out.columns, "missing column n_chars"
assert list(out["text"]) == ["hello", "world"], f"got {list(out['text'])}"`,
  },
},
{
  id: "1-6", block: 1, min: 10,
  title: ["Pandas: groupby y agregaciones", "Pandas : groupby et agrégations", "Pandas: groupby and aggregations"],
  intro: [
    `<code>groupby</code> divide la tabla por una columna, calcula algo por grupo y junta el resultado: <code>df.groupby("category")["length"].mean()</code>. Es la forma de responder "¿cuál es la media por categoría?" o "¿qué categoría tiene más errores?".`,
    `<code>groupby</code> découpe le tableau selon une colonne, calcule quelque chose par groupe et rassemble le résultat : <code>df.groupby("category")["length"].mean()</code>. C'est la façon de répondre à « quelle est la moyenne par catégorie ? » ou « quelle catégorie a le plus d'erreurs ? ».`,
    `<code>groupby</code> splits the table by a column, computes something per group and combines the result: <code>df.groupby("category")["length"].mean()</code>. It answers "what is the mean per category?" or "which category has the most errors?".`],
  code: R`df.groupby("category")["length"].mean()
df.groupby("category").size()          # rows per group
df.groupby("category").agg(n=("length", "size"), avg=("length", "mean"))`,
  qa: ["Agrupar fallos por componente o versión es el análisis básico de cualquier campaña de QA.", "Regrouper les défauts par composant ou version est l'analyse de base de toute campagne QA.", "Grouping failures by component or build is the basic analysis in any QA campaign."],
  quiz: { q: ["¿Qué devuelve <code>df.groupby('a').size()</code>?", "Que renvoie <code>df.groupby('a').size()</code> ?", "What does <code>df.groupby('a').size()</code> return?"], o: [["Filas por cada valor de a", "Lignes pour chaque valeur de a", "Rows per value of a"], ["La suma de a", "La somme de a", "The sum of a"]], a: 0 },
  ex: {
    p: ["Escribe <code>avg_by_category(df)</code>: devuelve un <code>dict</code> {categoría: media de <code>length</code>}.", "Écrivez <code>avg_by_category(df)</code> : renvoie un <code>dict</code> {catégorie : moyenne de <code>length</code>}.", "Write <code>avg_by_category(df)</code>: return a <code>dict</code> {category: mean of <code>length</code>}."],
    start: R`import pandas as pd

def avg_by_category(df):
    # your code here
    pass
`,
    sol: R`import pandas as pd

def avg_by_category(df):
    return df.groupby("category")["length"].mean().to_dict()
`,
    test: R`import pandas as pd
df = pd.DataFrame({"category": ["a", "a", "b"], "length": [10, 20, 5]})
assert avg_by_category(df) == {"a": 15.0, "b": 5.0}, f"got {avg_by_category(df)}"`,
  },
},
{
  id: "1-7", block: 1, min: 8,
  title: ["Matplotlib: entender antes de graficar", "Matplotlib : comprendre avant de tracer", "Matplotlib: understand before plotting"],
  intro: [
    `Un gráfico es la forma más rápida de detectar anomalías. Un histograma cuenta cuántos valores caen en cada intervalo (<b>bin</b>); <code>plt.hist</code> usa internamente <code>np.histogram</code>. Aquí practicamos el cálculo; el dibujo lo harás en el laboratorio con Jupyter, porque este editor no muestra figuras. Una curva de <b>loss</b> que baja y se estabiliza indica aprendizaje; si la de validación sube, hay <b>overfitting</b>.`,
    `Un graphique est le moyen le plus rapide de repérer des anomalies. Un histogramme compte combien de valeurs tombent dans chaque intervalle (<b>bin</b>) ; <code>plt.hist</code> utilise <code>np.histogram</code> en interne. Ici on pratique le calcul ; le tracé se fera dans le labo Jupyter, car cet éditeur n'affiche pas de figures. Une courbe de <b>loss</b> qui baisse et se stabilise indique un apprentissage ; si celle de validation remonte, c'est du <b>overfitting</b>.`,
    `A plot is the fastest way to spot anomalies. A histogram counts how many values fall in each interval (<b>bin</b>); <code>plt.hist</code> uses <code>np.histogram</code> internally. Here we practice the computation; you will draw it in the Jupyter lab, since this editor does not display figures. A <b>loss</b> curve that drops and flattens means learning; if validation loss rises, it is <b>overfitting</b>.`],
  code: R`import matplotlib.pyplot as plt   # in your Jupyter lab
plt.plot(steps, loss, label="train")
plt.plot(steps, val_loss, label="validation")
plt.xlabel("step"); plt.ylabel("loss"); plt.legend(); plt.show()`,
  quiz: { q: ["Train loss baja y val loss sube. ¿Qué pasa?", "La loss d'entraînement baisse et celle de validation monte. Que se passe-t-il ?", "Train loss goes down and val loss goes up. What is happening?"], o: ["Overfitting", "Underfitting", "Learning rate too low"], a: 0 },
  ex: {
    p: ["Escribe <code>hist(values, bins, lo, hi)</code> que devuelva la lista de conteos por bin usando NumPy.", "Écrivez <code>hist(values, bins, lo, hi)</code> renvoyant la liste des comptes par bin avec NumPy.", "Write <code>hist(values, bins, lo, hi)</code> returning the list of counts per bin using NumPy."],
    start: R`import numpy as np

def hist(values, bins, lo, hi):
    # your code here
    pass
`,
    sol: R`import numpy as np

def hist(values, bins, lo, hi):
    counts, _ = np.histogram(values, bins=bins, range=(lo, hi))
    return counts.tolist()
`,
    test: R`assert hist([1, 2, 2, 3, 9], 5, 0, 10) == [1, 3, 0, 0, 1], f"got {hist([1, 2, 2, 3, 9], 5, 0, 10)}"
assert sum(hist([0.5] * 7, 2, 0, 1)) == 7, "counts must add up to the number of values"`,
  },
},
{
  id: "1-8", block: 1, min: 8,
  title: ["Jupyter Notebooks por dentro", "Les notebooks Jupyter de l'intérieur", "Inside Jupyter Notebooks"],
  intro: [
    `Un notebook <code>.ipynb</code> es un archivo <b>JSON</b> con una lista de <b>celdas</b> (<code>code</code> o <code>markdown</code>) y sus salidas. Buenas prácticas: ejecutar de arriba abajo antes de compartir, no guardar claves, y limpiar salidas pesadas antes de hacer commit. Para producción, mueve el código reutilizable a archivos <code>.py</code>. Laboratorio: ejecuta <code>jupyter lab</code> en tu Mac o usa Google Colab.`,
    `Un notebook <code>.ipynb</code> est un fichier <b>JSON</b> avec une liste de <b>cellules</b> (<code>code</code> ou <code>markdown</code>) et leurs sorties. Bonnes pratiques : exécuter de haut en bas avant de partager, ne pas stocker de clés, nettoyer les sorties lourdes avant le commit. Pour la production, déplacez le code réutilisable dans des fichiers <code>.py</code>. Labo : lancez <code>jupyter lab</code> sur votre Mac ou utilisez Google Colab.`,
    `An <code>.ipynb</code> notebook is a <b>JSON</b> file with a list of <b>cells</b> (<code>code</code> or <code>markdown</code>) and their outputs. Best practice: run top to bottom before sharing, never store keys, and clear heavy outputs before committing. For production, move reusable code into <code>.py</code> files. Lab: run <code>jupyter lab</code> on your Mac or use Google Colab.`],
  code: R`import json
nb = json.load(open("analysis.ipynb"))
nb["cells"][0]["cell_type"]    # 'markdown' or 'code'`,
  qa: ["Un notebook es evidencia reproducible: si no corre de arriba abajo, no es un buen reporte de pruebas.", "Un notebook est une preuve reproductible : s'il ne s'exécute pas de haut en bas, ce n'est pas un bon rapport de test.", "A notebook is reproducible evidence: if it does not run top to bottom, it is not a good test report."],
  quiz: { q: ["¿Qué formato tiene un archivo .ipynb?", "Quel format a un fichier .ipynb ?", "What format is an .ipynb file?"], o: ["JSON", "CSV", "Binary"], a: 0 },
  ex: {
    p: ["Escribe <code>count_cells(nb)</code> que devuelva <code>{'code': n, 'markdown': m}</code> a partir del dict del notebook.", "Écrivez <code>count_cells(nb)</code> renvoyant <code>{'code': n, 'markdown': m}</code> à partir du dict du notebook.", "Write <code>count_cells(nb)</code> returning <code>{'code': n, 'markdown': m}</code> from the notebook dict."],
    start: R`def count_cells(nb):
    # your code here
    pass
`,
    sol: R`def count_cells(nb):
    out = {"code": 0, "markdown": 0}
    for cell in nb["cells"]:
        out[cell["cell_type"]] += 1
    return out
`,
    test: R`nb = {"cells": [{"cell_type": "code"}, {"cell_type": "markdown"}, {"cell_type": "code"}]}
assert count_cells(nb) == {"code": 2, "markdown": 1}, f"got {count_cells(nb)}"`,
  },
},
{
  id: "1-9", block: 1, min: 12,
  title: ["SQL: consultar datos", "SQL : interroger les données", "SQL: querying data"],
  intro: [
    `<b>SQL</b> extrae datos de bases relacionales. Piezas clave: <code>SELECT</code> (columnas), <code>FROM</code> (tabla), <code>WHERE</code> (filtro), <code>GROUP BY</code> (agrupar), <code>ORDER BY</code>, <code>LIMIT</code> y <code>JOIN</code> (unir tablas). Usa siempre parámetros (<code>?</code>) en vez de pegar texto en la consulta, para evitar inyección SQL. Flujo típico: SQL para extraer, Pandas para analizar. Aquí usamos <b>SQLite</b>, que corre en el navegador.`,
    `<b>SQL</b> extrait des données de bases relationnelles. Éléments clés : <code>SELECT</code> (colonnes), <code>FROM</code> (table), <code>WHERE</code> (filtre), <code>GROUP BY</code> (regrouper), <code>ORDER BY</code>, <code>LIMIT</code> et <code>JOIN</code> (joindre des tables). Utilisez toujours des paramètres (<code>?</code>) plutôt que de coller du texte dans la requête, pour éviter l'injection SQL. Flux typique : SQL pour extraire, Pandas pour analyser. Ici on utilise <b>SQLite</b>, qui tourne dans le navigateur.`,
    `<b>SQL</b> extracts data from relational databases. Key pieces: <code>SELECT</code> (columns), <code>FROM</code> (table), <code>WHERE</code> (filter), <code>GROUP BY</code>, <code>ORDER BY</code>, <code>LIMIT</code> and <code>JOIN</code> (combine tables). Always use parameters (<code>?</code>) instead of pasting text into the query, to avoid SQL injection. Typical flow: SQL to extract, Pandas to analyze. Here we use <b>SQLite</b>, running in the browser.`],
  code: R`import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE t (id INTEGER, category TEXT)")
con.execute("INSERT INTO t VALUES (?, ?)", (1, "support"))
con.execute("SELECT category, COUNT(*) FROM t GROUP BY category").fetchall()`,
  quiz: { q: ["¿Qué cláusula filtra filas ANTES de agrupar?", "Quelle clause filtre les lignes AVANT de regrouper ?", "Which clause filters rows BEFORE grouping?"], o: ["WHERE", "ORDER BY", "LIMIT"], a: 0 },
  ex: {
    p: ["Escribe <code>top_categories(con, n)</code>: devuelve las <code>n</code> categorías más frecuentes de la tabla <code>tickets(id, category)</code> como lista de tuplas <code>(category, count)</code>, de mayor a menor (desempate alfabético).", "Écrivez <code>top_categories(con, n)</code> : renvoie les <code>n</code> catégories les plus fréquentes de la table <code>tickets(id, category)</code> sous forme de tuples <code>(category, count)</code>, décroissant (égalité : ordre alphabétique).", "Write <code>top_categories(con, n)</code>: return the <code>n</code> most frequent categories of table <code>tickets(id, category)</code> as <code>(category, count)</code> tuples, descending (ties alphabetical)."],
    start: R`def top_categories(con, n):
    # your code here
    pass
`,
    sol: R`def top_categories(con, n):
    sql = "SELECT category, COUNT(*) AS c FROM tickets GROUP BY category ORDER BY c DESC, category LIMIT ?"
    return con.execute(sql, (n,)).fetchall()
`,
    test: R`import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE tickets (id INTEGER, category TEXT)")
cats = ["support", "sales", "support", "support", "sales", "billing"]
con.executemany("INSERT INTO tickets VALUES (?, ?)", list(enumerate(cats)))
out = top_categories(con, 2)
assert out == [("support", 3), ("sales", 2)], f"got {out}"`,
  },
},
{
  id: "1-10", block: 1, min: 10,
  title: ["Git y GitHub: control de versiones", "Git et GitHub : gestion de versions", "Git and GitHub: version control"],
  intro: [
    `<b>Git</b> guarda versiones (<b>commits</b>) de tu proyecto; <b>GitHub</b> las aloja y sirve como portafolio. Flujo diario: <code>git status</code> → <code>git add</code> → <code>git commit -m</code> → <code>git push</code>. Usa <b>ramas</b> (<code>git switch -c feature</code>) para probar sin riesgo y <b>pull requests</b> para revisar. El archivo <code>.gitignore</code> evita subir datos pesados, modelos y claves. <b>Nunca subas secretos.</b> Laboratorio: crea un repo, haz 5 commits y publícalo.`,
    `<b>Git</b> enregistre des versions (<b>commits</b>) de votre projet ; <b>GitHub</b> les héberge et sert de portfolio. Flux quotidien : <code>git status</code> → <code>git add</code> → <code>git commit -m</code> → <code>git push</code>. Utilisez des <b>branches</b> (<code>git switch -c feature</code>) pour tester sans risque et des <b>pull requests</b> pour relire. Le fichier <code>.gitignore</code> évite de publier données lourdes, modèles et clés. <b>Ne publiez jamais de secrets.</b> Labo : créez un dépôt, faites 5 commits et publiez-le.`,
    `<b>Git</b> saves versions (<b>commits</b>) of your project; <b>GitHub</b> hosts them and works as a portfolio. Daily flow: <code>git status</code> → <code>git add</code> → <code>git commit -m</code> → <code>git push</code>. Use <b>branches</b> (<code>git switch -c feature</code>) to experiment safely and <b>pull requests</b> for review. <code>.gitignore</code> keeps heavy data, models and keys out. <b>Never push secrets.</b> Lab: create a repo, make 5 commits and publish it.`],
  code: R`git init
git add .
git commit -m "Add data cleaning"
git switch -c feature/eval
git push -u origin feature/eval

# .gitignore
.venv/
*.pt
.env`,
  quiz: { q: ["¿Qué archivo evita subir <code>.env</code> con tus claves?", "Quel fichier évite de publier <code>.env</code> avec vos clés ?", "Which file keeps <code>.env</code> with your keys out of Git?"], o: [".gitignore", "README.md", "requirements.txt"], a: 0 },
  ex: {
    p: ["Escribe <code>is_ignored(path, patterns)</code>: un patrón que termina en <code>/</code> ignora ese directorio; los demás se comparan con <code>fnmatch</code> contra el nombre del archivo o la ruta completa.", "Écrivez <code>is_ignored(path, patterns)</code> : un motif finissant par <code>/</code> ignore ce dossier ; les autres sont comparés avec <code>fnmatch</code> au nom du fichier ou au chemin complet.", "Write <code>is_ignored(path, patterns)</code>: a pattern ending in <code>/</code> ignores that directory; others are matched with <code>fnmatch</code> against the file name or the full path."],
    start: R`import fnmatch

def is_ignored(path, patterns):
    # your code here
    pass
`,
    sol: R`import fnmatch

def is_ignored(path, patterns):
    parts = path.split("/")
    for p in patterns:
        if p.endswith("/"):
            if p[:-1] in parts[:-1]:
                return True
        elif fnmatch.fnmatch(parts[-1], p) or fnmatch.fnmatch(path, p):
            return True
    return False
`,
    test: R`pats = [".venv/", "*.pt", ".env"]
assert is_ignored(".venv/lib/x.py", pats) is True, ".venv/ files must be ignored"
assert is_ignored("model.pt", pats) is True, "*.pt must match"
assert is_ignored("src/model.pt", pats) is True, "*.pt must match in subfolders"
assert is_ignored(".env", pats) is True, ".env must be ignored"
assert is_ignored("src/main.py", pats) is False, "main.py must not be ignored"`,
  },
},
);
