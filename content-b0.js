LESSONS.push(
{
  id: "0-1", block: 0, min: 8,
  title: ["Vectores y similitud coseno", "Vecteurs et similarité cosinus", "Vectors and cosine similarity"],
  intro: [
    `Un <b>vector</b> es una lista de números. En IA, textos, imágenes y señales se convierten en vectores. El <b>producto punto</b> mide cuánto apuntan en la misma dirección y la <b>similitud coseno</b> lo normaliza entre -1 y 1.`,
    `Un <b>vecteur</b> est une liste de nombres. En IA, textes, images et signaux deviennent des vecteurs. Le <b>produit scalaire</b> mesure leur alignement et la <b>similarité cosinus</b> le normalise entre -1 et 1.`,
    `A <b>vector</b> is a list of numbers. In AI, text, images and signals become vectors. The <b>dot product</b> measures how aligned two vectors are, and <b>cosine similarity</b> normalizes it between -1 and 1.`],
  code: R`import numpy as np
a = np.array([1.0, 2.0, 3.0]); b = np.array([2.0, 0.0, 1.0])
np.dot(a, b)            # 5.0
np.linalg.norm(a)       # length of a`,
  qa: ["En telecomunicaciones, la correlación entre dos señales es un producto punto.", "En télécoms, la corrélation entre deux signaux est un produit scalaire.", "In telecom, the correlation between two signals is a dot product."],
  quiz: { q: ["¿Qué similitud coseno tienen dos vectores idénticos?", "Quelle similarité cosinus ont deux vecteurs identiques ?", "What is the cosine similarity of two identical vectors?"], o: ["0", "1", "-1"], a: 1 },
  ex: {
    p: ["Escribe <code>cosine(a, b)</code> = (a·b) / (‖a‖·‖b‖).", "Écrivez <code>cosine(a, b)</code> = (a·b) / (‖a‖·‖b‖).", "Write <code>cosine(a, b)</code> = (a·b) / (‖a‖·‖b‖)."],
    start: R`import numpy as np

def cosine(a, b):
    # your code here
    pass
`,
    sol: R`import numpy as np

def cosine(a, b):
    a, b = np.asarray(a, float), np.asarray(b, float)
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))
`,
    test: R`assert abs(cosine([1, 0], [1, 0]) - 1) < 1e-9, "identical vectors should give 1"
assert abs(cosine([1, 0], [0, 1])) < 1e-9, "perpendicular vectors should give 0"
assert abs(cosine([1, 2, 3], [-1, -2, -3]) + 1) < 1e-9, "opposite vectors should give -1"`,
  },
},
{
  id: "0-2", block: 0, min: 8,
  title: ["Matrices y capas de red neuronal", "Matrices et couches de réseau de neurones", "Matrices and neural-network layers"],
  intro: [
    `Una <b>matriz</b> transforma vectores. Una capa de red neuronal calcula <code>x @ W + b</code>. Las formas deben encajar: <code>(n_in) @ (n_in, n_out) → (n_out)</code>. Con un <b>batch</b>, x tiene una fila por ejemplo.`,
    `Une <b>matrice</b> transforme des vecteurs. Une couche de réseau calcule <code>x @ W + b</code>. Les formes doivent correspondre : <code>(n_in) @ (n_in, n_out) → (n_out)</code>. Avec un <b>batch</b>, x a une ligne par exemple.`,
    `A <b>matrix</b> transforms vectors. A neural-network layer computes <code>x @ W + b</code>. Shapes must match: <code>(n_in) @ (n_in, n_out) → (n_out)</code>. With a <b>batch</b>, x has one row per example.`],
  code: R`x = np.ones(4)          # shape (4,)
W = np.ones((4, 3))     # shape (4, 3)
(x @ W).shape           # (3,)`,
  qa: ["Un error de forma (shape) es el 'error de interfaz' más común en ML: revisa siempre las dimensiones.", "Une erreur de forme (shape) est l'« erreur d'interface » la plus courante en ML : vérifiez toujours les dimensions.", "A shape mismatch is the most common 'interface bug' in ML: always check dimensions."],
  quiz: { q: ["x tiene forma (4,) y W (4, 3). ¿Forma de x @ W?", "x a la forme (4,) et W (4, 3). Forme de x @ W ?", "x has shape (4,) and W (4, 3). Shape of x @ W?"], o: ["(3,)", "(4, 3)", "(4,)"], a: 0 },
  ex: {
    p: ["Escribe <code>layer(x, W, b)</code> que devuelva <code>x @ W + b</code> y funcione también con un batch.", "Écrivez <code>layer(x, W, b)</code> qui renvoie <code>x @ W + b</code> et fonctionne aussi avec un batch.", "Write <code>layer(x, W, b)</code> returning <code>x @ W + b</code>, also working with a batch."],
    start: R`import numpy as np

def layer(x, W, b):
    # your code here
    pass
`,
    sol: R`import numpy as np

def layer(x, W, b):
    return np.asarray(x, float) @ np.asarray(W, float) + np.asarray(b, float)
`,
    test: R`import numpy as np
out = layer([1, 2], [[1, 0, 1], [0, 1, 1]], [0.5, 0.5, 0.5])
assert np.allclose(out, [1.5, 2.5, 3.5]), f"got {out}"
assert layer([[1, 2], [0, 0]], [[1, 0, 1], [0, 1, 1]], [0, 0, 0]).shape == (2, 3), "batch shape should be (2, 3)"`,
  },
},
{
  id: "0-3", block: 0, min: 8,
  title: ["Probabilidad y softmax", "Probabilités et softmax", "Probability and softmax"],
  intro: [
    `Una <b>distribución de probabilidad</b> tiene valores entre 0 y 1 que suman 1. <b>Softmax</b> convierte puntuaciones (<b>logits</b>) en probabilidades; así un LLM elige el siguiente token. Se resta el máximo para evitar desbordamientos.`,
    `Une <b>distribution de probabilité</b> a des valeurs entre 0 et 1 de somme 1. <b>Softmax</b> convertit des scores (<b>logits</b>) en probabilités ; c'est ainsi qu'un LLM choisit le token suivant. On soustrait le maximum pour éviter les débordements.`,
    `A <b>probability distribution</b> has values between 0 and 1 that sum to 1. <b>Softmax</b> turns scores (<b>logits</b>) into probabilities; this is how an LLM picks the next token. Subtracting the max avoids overflow.`],
  code: R`# softmax(z)_i = exp(z_i) / sum_j exp(z_j)
logits = [2.0, 1.0, 0.1]   # scores for 3 candidate tokens`,
  quiz: { q: ["¿Cuánto suman las salidas de softmax?", "Que valent la somme des sorties de softmax ?", "What do softmax outputs sum to?"], o: ["0", "1", "The number of classes"], a: 1 },
  ex: {
    p: ["Escribe <code>softmax(z)</code> numéricamente estable (resta el máximo).", "Écrivez <code>softmax(z)</code> numériquement stable (soustrayez le maximum).", "Write a numerically stable <code>softmax(z)</code> (subtract the max)."],
    start: R`import numpy as np

def softmax(z):
    # your code here
    pass
`,
    sol: R`import numpy as np

def softmax(z):
    z = np.asarray(z, float)
    e = np.exp(z - z.max())
    return e / e.sum()
`,
    test: R`import numpy as np
p = softmax([2.0, 1.0, 0.1])
assert abs(p.sum() - 1) < 1e-9, "must sum to 1"
assert p.argmax() == 0, "largest logit should have largest probability"
assert np.allclose(softmax([1000, 1000]), [0.5, 0.5]), "must be stable for large values"`,
  },
},
{
  id: "0-4", block: 0, min: 10,
  title: ["Derivadas y gradiente", "Dérivées et gradient", "Derivatives and gradient"],
  intro: [
    `La <b>derivada</b> indica cuánto cambia f al mover x un poco. El <b>gradiente</b> reúne las derivadas respecto a cada parámetro. Entrenar un modelo es repetir: <code>x ← x − lr · gradiente</code> (<b>gradient descent</b>).`,
    `La <b>dérivée</b> indique de combien f change quand on bouge x un peu. Le <b>gradient</b> regroupe les dérivées par rapport à chaque paramètre. Entraîner un modèle, c'est répéter : <code>x ← x − lr · gradient</code> (<b>gradient descent</b>).`,
    `The <b>derivative</b> says how much f changes when x moves slightly. The <b>gradient</b> gathers the derivatives for every parameter. Training a model means repeating <code>x ← x − lr · gradient</code> (<b>gradient descent</b>).`],
  code: R`# central difference: f'(x) ~ (f(x+h) - f(x-h)) / (2h)
f = lambda x: x ** 2
(f(3 + 1e-5) - f(3 - 1e-5)) / 2e-5   # ~ 6`,
  qa: ["Comparar el gradiente numérico con el analítico es una prueba clásica para validar un backprop (gradient checking).", "Comparer le gradient numérique à l'analytique est un test classique pour valider une rétropropagation (gradient checking).", "Comparing numeric vs analytic gradients is a classic way to test a backprop implementation (gradient checking)."],
  quiz: { q: ["Si el gradiente es positivo, ¿hacia dónde mueves el parámetro para reducir la pérdida?", "Si le gradient est positif, dans quel sens bouger le paramètre pour réduire la perte ?", "If the gradient is positive, which way do you move the parameter to reduce the loss?"], o: [["Hacia valores menores", "Vers des valeurs plus petites", "Toward smaller values"], ["Hacia valores mayores", "Vers des valeurs plus grandes", "Toward larger values"]], a: 0 },
  ex: {
    p: ["Escribe <code>num_grad(f, x, h=1e-5)</code> (diferencia central) y <code>gradient_descent(grad, x0, lr, steps)</code>.", "Écrivez <code>num_grad(f, x, h=1e-5)</code> (différence centrale) et <code>gradient_descent(grad, x0, lr, steps)</code>.", "Write <code>num_grad(f, x, h=1e-5)</code> (central difference) and <code>gradient_descent(grad, x0, lr, steps)</code>."],
    start: R`def num_grad(f, x, h=1e-5):
    # your code here
    pass

def gradient_descent(grad, x0, lr, steps):
    # your code here
    pass
`,
    sol: R`def num_grad(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)

def gradient_descent(grad, x0, lr, steps):
    x = x0
    for _ in range(steps):
        x = x - lr * grad(x)
    return x
`,
    test: R`assert abs(num_grad(lambda x: x ** 2, 3) - 6) < 1e-4, "d/dx x^2 at 3 should be 6"
assert abs(num_grad(lambda x: x ** 3, 2) - 12) < 1e-3, "d/dx x^3 at 2 should be 12"
assert abs(gradient_descent(lambda x: 2 * (x - 5), 0.0, 0.1, 200) - 5) < 1e-3, "should converge to the minimum x=5"`,
  },
},
);
