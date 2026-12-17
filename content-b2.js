LESSONS.push(
{
  id: "2-1", block: 2, min: 12,
  title: ["Regresión lineal con gradient descent", "Régression linéaire par gradient descent", "Linear regression with gradient descent"],
  intro: [
    `<b>Aprendizaje supervisado</b>: tienes entradas x y respuestas correctas y. La <b>regresión</b> predice un número: <code>ŷ = w·x + b</code>. La <b>loss</b> (error cuadrático medio, MSE) mide el error. Entrenar es repetir: predecir, medir, calcular el <b>gradiente</b> y ajustar <code>w</code> y <code>b</code> con un paso <code>lr</code> (<b>learning rate</b>).`,
    `<b>Apprentissage supervisé</b> : vous avez des entrées x et les bonnes réponses y. La <b>régression</b> prédit un nombre : <code>ŷ = w·x + b</code>. La <b>loss</b> (erreur quadratique moyenne, MSE) mesure l'erreur. Entraîner, c'est répéter : prédire, mesurer, calculer le <b>gradient</b> et ajuster <code>w</code> et <code>b</code> avec un pas <code>lr</code> (<b>learning rate</b>).`,
    `<b>Supervised learning</b>: you have inputs x and correct answers y. <b>Regression</b> predicts a number: <code>ŷ = w·x + b</code>. The <b>loss</b> (mean squared error, MSE) measures the error. Training repeats: predict, measure, compute the <b>gradient</b> and adjust <code>w</code> and <code>b</code> with step <code>lr</code> (<b>learning rate</b>).`],
  code: R`# MSE = mean((w*x + b - y)^2)
# dMSE/dw = mean(2 * err * x)
# dMSE/db = mean(2 * err)`,
  quiz: { q: ["¿Qué pasa si el learning rate es demasiado alto?", "Que se passe-t-il si le learning rate est trop élevé ?", "What happens if the learning rate is too high?"], o: [["La loss puede oscilar o divergir", "La loss peut osciller ou diverger", "Loss may oscillate or diverge"], ["El entrenamiento es más preciso", "L'entraînement est plus précis", "Training is more accurate"]], a: 0 },
  ex: {
    p: ["Escribe <code>fit_line(x, y, lr=0.1, epochs=500)</code> que devuelva <code>(w, b)</code> entrenados con gradient descent sobre MSE, empezando en 0.", "Écrivez <code>fit_line(x, y, lr=0.1, epochs=500)</code> renvoyant <code>(w, b)</code> entraînés par gradient descent sur la MSE, en partant de 0.", "Write <code>fit_line(x, y, lr=0.1, epochs=500)</code> returning <code>(w, b)</code> trained by gradient descent on MSE, starting at 0."],
    start: R`import numpy as np

def fit_line(x, y, lr=0.1, epochs=500):
    # your code here
    pass
`,
    sol: R`import numpy as np

def fit_line(x, y, lr=0.1, epochs=500):
    x, y = np.asarray(x, float), np.asarray(y, float)
    w = b = 0.0
    for _ in range(epochs):
        err = w * x + b - y
        w -= lr * 2 * np.mean(err * x)
        b -= lr * 2 * np.mean(err)
    return w, b
`,
    test: R`import numpy as np
x = np.linspace(-1, 1, 50)
w, b = fit_line(x, 2 * x + 1)
assert abs(w - 2) < 0.05, f"w should be close to 2, got {w:.3f}"
assert abs(b - 1) < 0.05, f"b should be close to 1, got {b:.3f}"`,
  },
},
{
  id: "2-2", block: 2, min: 12,
  title: ["Clasificación: sigmoid y cross-entropy", "Classification : sigmoid et cross-entropy", "Classification: sigmoid and cross-entropy"],
  intro: [
    `La <b>clasificación</b> predice una categoría. En binario, la <b>sigmoid</b> <code>1/(1+e^-z)</code> convierte un score en probabilidad (0 a 1). La pérdida adecuada es la <b>binary cross-entropy</b>: <code>-mean(y·log p + (1-y)·log(1-p))</code>. Penaliza mucho estar seguro y equivocarse. Se recorta <code>p</code> con un épsilon para evitar <code>log(0)</code>.`,
    `La <b>classification</b> prédit une catégorie. En binaire, la <b>sigmoid</b> <code>1/(1+e^-z)</code> convertit un score en probabilité (0 à 1). La perte adaptée est la <b>binary cross-entropy</b> : <code>-mean(y·log p + (1-y)·log(1-p))</code>. Elle pénalise fortement d'être sûr et de se tromper. On borne <code>p</code> avec un epsilon pour éviter <code>log(0)</code>.`,
    `<b>Classification</b> predicts a category. In binary form, the <b>sigmoid</b> <code>1/(1+e^-z)</code> turns a score into a probability (0 to 1). The right loss is <b>binary cross-entropy</b>: <code>-mean(y·log p + (1-y)·log(1-p))</code>. It heavily punishes being confident and wrong. <code>p</code> is clipped with an epsilon to avoid <code>log(0)</code>.`],
  code: R`# z = w*x + b  ->  p = sigmoid(z)  ->  predict 1 if p >= 0.5`,
  quiz: { q: ["¿Qué rango tiene la salida de sigmoid?", "Quelle plage a la sortie de sigmoid ?", "What range does sigmoid output?"], o: ["(0, 1)", "(-1, 1)", "(0, infinity)"], a: 0 },
  ex: {
    p: ["Escribe <code>sigmoid(z)</code> y <code>bce(y, p, eps=1e-12)</code> (binary cross-entropy media).", "Écrivez <code>sigmoid(z)</code> et <code>bce(y, p, eps=1e-12)</code> (binary cross-entropy moyenne).", "Write <code>sigmoid(z)</code> and <code>bce(y, p, eps=1e-12)</code> (mean binary cross-entropy)."],
    start: R`import numpy as np

def sigmoid(z):
    # your code here
    pass

def bce(y, p, eps=1e-12):
    # your code here
    pass
`,
    sol: R`import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-np.asarray(z, float)))

def bce(y, p, eps=1e-12):
    y = np.asarray(y, float)
    p = np.clip(np.asarray(p, float), eps, 1 - eps)
    return float(-np.mean(y * np.log(p) + (1 - y) * np.log(1 - p)))
`,
    test: R`import numpy as np
assert abs(sigmoid(0) - 0.5) < 1e-9, "sigmoid(0) must be 0.5"
assert abs(bce([1, 0], [0.9, 0.1]) - (-np.log(0.9))) < 1e-9, "BCE of [0.9, 0.1] should be -log(0.9)"
assert bce([1], [0.0]) > 10, "confident wrong answers must be heavily penalized"
assert bce([1, 0], [1.0, 0.0]) < 1e-6, "perfect predictions should give ~0"`,
  },
},
{
  id: "2-3", block: 2, min: 12,
  title: ["Métricas: precision, recall y F1", "Métriques : précision, rappel et F1", "Metrics: precision, recall and F1"],
  intro: [
    `La <b>accuracy</b> engaña con clases desbalanceadas: un detector que siempre dice "sin fallo" acierta el 99 % si hay 1 % de fallos. Con la matriz de confusión: <b>TP</b> (acierto positivo), <b>FP</b> (falsa alarma), <b>FN</b> (fallo no detectado). <b>Precision</b> = TP/(TP+FP). <b>Recall</b> = TP/(TP+FN). <b>F1</b> = media armónica de ambas. Si no hay denominador, devuelve 0.`,
    `L'<b>accuracy</b> trompe avec des classes déséquilibrées : un détecteur qui répond toujours « pas de défaut » a 99 % si 1 % des cas sont défectueux. Avec la matrice de confusion : <b>TP</b> (vrai positif), <b>FP</b> (fausse alarme), <b>FN</b> (défaut non détecté). <b>Precision</b> = TP/(TP+FP). <b>Recall</b> = TP/(TP+FN). <b>F1</b> = moyenne harmonique des deux. Sans dénominateur, renvoyez 0.`,
    `<b>Accuracy</b> misleads with imbalanced classes: a detector that always says "no fault" scores 99% when 1% are faulty. With the confusion matrix: <b>TP</b> (true positive), <b>FP</b> (false alarm), <b>FN</b> (missed fault). <b>Precision</b> = TP/(TP+FP). <b>Recall</b> = TP/(TP+FN). <b>F1</b> = harmonic mean of both. With no denominator, return 0.`],
  qa: ["Es el mismo razonamiento que falsos positivos y falsos negativos en pruebas de QA o en detección de señales.", "C'est le même raisonnement que faux positifs et faux négatifs en QA ou en détection de signaux.", "Same reasoning as false positives and false negatives in QA testing or signal detection."],
  quiz: { q: ["Para no perder ningún fallo real, ¿qué métrica priorizas?", "Pour ne manquer aucun défaut réel, quelle métrique privilégier ?", "To miss no real fault, which metric do you prioritize?"], o: ["Recall", "Precision", "Accuracy"], a: 0 },
  ex: {
    p: ["Escribe <code>prf(y_true, y_pred)</code> que devuelva la tupla <code>(precision, recall, f1)</code> para etiquetas 0/1.", "Écrivez <code>prf(y_true, y_pred)</code> renvoyant le tuple <code>(precision, recall, f1)</code> pour des étiquettes 0/1.", "Write <code>prf(y_true, y_pred)</code> returning the tuple <code>(precision, recall, f1)</code> for 0/1 labels."],
    start: R`def prf(y_true, y_pred):
    # your code here
    pass
`,
    sol: R`def prf(y_true, y_pred):
    tp = sum(t == 1 and p == 1 for t, p in zip(y_true, y_pred))
    fp = sum(t == 0 and p == 1 for t, p in zip(y_true, y_pred))
    fn = sum(t == 1 and p == 0 for t, p in zip(y_true, y_pred))
    precision = tp / (tp + fp) if tp + fp else 0.0
    recall = tp / (tp + fn) if tp + fn else 0.0
    f1 = 2 * precision * recall / (precision + recall) if precision + recall else 0.0
    return precision, recall, f1
`,
    test: R`p, r, f = prf([1, 1, 1, 0, 0, 0], [1, 1, 0, 1, 0, 0])
assert abs(p - 2 / 3) < 1e-9 and abs(r - 2 / 3) < 1e-9 and abs(f - 2 / 3) < 1e-9, f"got {(p, r, f)}"
assert prf([1, 1, 0], [0, 0, 0]) == (0.0, 0.0, 0.0), "no predicted positives must give zeros, not an error"`,
  },
},
{
  id: "2-4", block: 2, min: 10,
  title: ["Train / validation split reproducible", "Découpage train / validation reproductible", "Reproducible train / validation split"],
  intro: [
    `Evalúas un modelo con datos que <b>no vio</b> al entrenar. Se divide el dataset en <b>train</b> (aprende) y <b>validation</b> (comprueba que generaliza). La división debe ser <b>aleatoria pero reproducible</b> (semilla fija) y no debe mezclar ejemplos entre los dos conjuntos. Un modelo con buen resultado en train y malo en validation está en <b>overfitting</b>.`,
    `On évalue un modèle sur des données qu'il <b>n'a pas vues</b> pendant l'entraînement. On divise le dataset en <b>train</b> (il apprend) et <b>validation</b> (on vérifie qu'il généralise). Le découpage doit être <b>aléatoire mais reproductible</b> (graine fixe) et ne pas mélanger les exemples entre les deux ensembles. Un modèle bon en train et mauvais en validation fait du <b>overfitting</b>.`,
    `You evaluate a model on data it has <b>not seen</b> during training. Split the dataset into <b>train</b> (it learns) and <b>validation</b> (checks it generalizes). The split must be <b>random but reproducible</b> (fixed seed) with no example in both sets. A model that does well on train and poorly on validation is <b>overfitting</b>.`],
  quiz: { q: ["¿Por qué fijar la semilla (seed)?", "Pourquoi fixer la graine (seed) ?", "Why fix the seed?"], o: [["Para reproducir el mismo experimento", "Pour reproduire la même expérience", "To reproduce the same experiment"], ["Para entrenar más rápido", "Pour entraîner plus vite", "To train faster"]], a: 0 },
  ex: {
    p: ["Escribe <code>split(data, val_frac, seed)</code> que devuelva <code>(train, val)</code>, con <code>int(len(data)*val_frac)</code> elementos en val, sin modificar la lista original.", "Écrivez <code>split(data, val_frac, seed)</code> renvoyant <code>(train, val)</code>, avec <code>int(len(data)*val_frac)</code> éléments en val, sans modifier la liste d'origine.", "Write <code>split(data, val_frac, seed)</code> returning <code>(train, val)</code>, with <code>int(len(data)*val_frac)</code> items in val, without modifying the original list."],
    start: R`import random

def split(data, val_frac, seed):
    # your code here
    pass
`,
    sol: R`import random

def split(data, val_frac, seed):
    items = list(data)
    random.Random(seed).shuffle(items)
    n_val = int(len(items) * val_frac)
    return items[n_val:], items[:n_val]
`,
    test: R`data = list(range(10))
train, val = split(data, 0.2, seed=1)
assert len(val) == 2 and len(train) == 8, f"sizes should be 8/2, got {len(train)}/{len(val)}"
assert set(train).isdisjoint(val), "train and val must not overlap"
assert sorted(train + val) == data, "no example may be lost"
assert split(data, 0.2, seed=1) == (train, val), "same seed must give same split"
assert data == list(range(10)), "do not modify the input"`,
  },
},
{
  id: "2-5", block: 2, min: 12,
  title: ["Regularización y early stopping", "Régularisation et early stopping", "Regularization and early stopping"],
  intro: [
    `Para combatir el <b>overfitting</b>: más datos, modelos más simples, <b>dropout</b>, <b>regularización L2</b> y <b>early stopping</b>. L2 añade a la loss una penalización por pesos grandes: <code>loss + λ·Σw²</code>. Early stopping vigila la loss de validación y se detiene si no mejora durante <code>patience</code> épocas, quedándose con la mejor.`,
    `Pour lutter contre le <b>overfitting</b> : plus de données, modèles plus simples, <b>dropout</b>, <b>régularisation L2</b> et <b>early stopping</b>. L2 ajoute à la loss une pénalité sur les gros poids : <code>loss + λ·Σw²</code>. L'early stopping surveille la loss de validation et s'arrête si elle ne s'améliore pas pendant <code>patience</code> époques, en gardant la meilleure.`,
    `To fight <b>overfitting</b>: more data, simpler models, <b>dropout</b>, <b>L2 regularization</b> and <b>early stopping</b>. L2 adds a penalty on large weights to the loss: <code>loss + λ·Σw²</code>. Early stopping watches validation loss and stops if it does not improve for <code>patience</code> epochs, keeping the best one.`],
  quiz: { q: ["¿Qué penaliza la regularización L2?", "Que pénalise la régularisation L2 ?", "What does L2 regularization penalize?"], o: [["Pesos grandes", "Les gros poids", "Large weights"], ["Datasets grandes", "Les gros datasets", "Large datasets"]], a: 0 },
  ex: {
    p: ["Escribe <code>l2_loss(base, weights, lam)</code> = <code>base + lam·Σw²</code> y <code>early_stop_epoch(val_losses, patience)</code> que devuelva el índice de la mejor época, deteniéndose tras <code>patience</code> épocas sin mejorar.", "Écrivez <code>l2_loss(base, weights, lam)</code> = <code>base + lam·Σw²</code> et <code>early_stop_epoch(val_losses, patience)</code> renvoyant l'indice de la meilleure époque, en s'arrêtant après <code>patience</code> époques sans amélioration.", "Write <code>l2_loss(base, weights, lam)</code> = <code>base + lam·Σw²</code> and <code>early_stop_epoch(val_losses, patience)</code> returning the best epoch index, stopping after <code>patience</code> epochs without improvement."],
    start: R`def l2_loss(base, weights, lam):
    # your code here
    pass

def early_stop_epoch(val_losses, patience):
    # your code here
    pass
`,
    sol: R`def l2_loss(base, weights, lam):
    return base + lam * sum(w * w for w in weights)

def early_stop_epoch(val_losses, patience):
    best, best_i, wait = float("inf"), 0, 0
    for i, v in enumerate(val_losses):
        if v < best:
            best, best_i, wait = v, i, 0
        else:
            wait += 1
            if wait >= patience:
                break
    return best_i
`,
    test: R`assert abs(l2_loss(1.0, [1, 2], 0.1) - 1.5) < 1e-9, "1.0 + 0.1*(1+4) = 1.5"
assert early_stop_epoch([1.0, 0.8, 0.7, 0.75, 0.8, 0.9, 0.5], 2) == 2, "should stop at epoch 4 and keep best epoch 2"
assert early_stop_epoch([1.0, 0.9, 0.8], 2) == 2, "still improving: best is the last epoch"`,
  },
},
{
  id: "2-6", block: 2, min: 12,
  title: ["Aprendizaje no supervisado: k-means", "Apprentissage non supervisé : k-means", "Unsupervised learning: k-means"],
  intro: [
    `En <b>unsupervised learning</b> no hay respuestas correctas: el modelo busca estructura. <b>K-means</b> agrupa puntos en k clusters repitiendo dos pasos: (1) asignar cada punto al centroide más cercano; (2) mover cada centroide a la media de sus puntos. Sirve para segmentar usuarios, detectar patrones en logs o comprimir datos.`,
    `En <b>unsupervised learning</b> il n'y a pas de bonnes réponses : le modèle cherche une structure. <b>K-means</b> regroupe des points en k clusters en répétant deux étapes : (1) assigner chaque point au centroïde le plus proche ; (2) déplacer chaque centroïde à la moyenne de ses points. Utile pour segmenter des utilisateurs, repérer des motifs dans des logs ou compresser des données.`,
    `In <b>unsupervised learning</b> there are no correct answers: the model looks for structure. <b>K-means</b> groups points into k clusters by repeating two steps: (1) assign each point to the nearest centroid; (2) move each centroid to the mean of its points. Useful to segment users, find patterns in logs or compress data.`],
  quiz: { q: ["¿Qué diferencia a unsupervised de supervised?", "Qu'est-ce qui distingue unsupervised de supervised ?", "What distinguishes unsupervised from supervised?"], o: [["No hay etiquetas", "Pas d'étiquettes", "There are no labels"], ["Usa menos datos", "Utilise moins de données", "It uses less data"]], a: 0 },
  ex: {
    p: ["Escribe <code>kmeans_step(points, centroids)</code>: asigna cada punto al centroide más cercano y devuelve los nuevos centroides (si un cluster queda vacío, conserva su centroide).", "Écrivez <code>kmeans_step(points, centroids)</code> : assignez chaque point au centroïde le plus proche et renvoyez les nouveaux centroïdes (cluster vide : gardez son centroïde).", "Write <code>kmeans_step(points, centroids)</code>: assign each point to the nearest centroid and return the new centroids (keep the centroid if a cluster is empty)."],
    start: R`import numpy as np

def kmeans_step(points, centroids):
    # your code here
    pass
`,
    sol: R`import numpy as np

def kmeans_step(points, centroids):
    P, C = np.asarray(points, float), np.asarray(centroids, float)
    dist = ((P[:, None, :] - C[None, :, :]) ** 2).sum(axis=2)
    labels = dist.argmin(axis=1)
    return np.array([P[labels == k].mean(axis=0) if (labels == k).any() else C[k] for k in range(len(C))])
`,
    test: R`import numpy as np
pts = [[0, 0], [0, 1], [10, 10], [10, 11]]
out = kmeans_step(pts, [[0, 0], [10, 10]])
assert np.allclose(out, [[0, 0.5], [10, 10.5]]), f"got {out.tolist()}"
out2 = kmeans_step(pts, [[0, 0], [100, 100]])
assert np.allclose(out2[1], [100, 100]), "an empty cluster must keep its centroid"`,
  },
},
{
  id: "2-7", block: 2, min: 12,
  title: ["Redes neuronales: forward pass", "Réseaux de neurones : forward pass", "Neural networks: forward pass"],
  intro: [
    `Una <b>red neuronal</b> apila capas: <code>h = ReLU(x·W1 + b1)</code>, luego <code>ŷ = h·W2 + b2</code>. Sin una <b>activación</b> no lineal como <b>ReLU</b> (<code>max(0, z)</code>), varias capas equivaldrían a una sola. El <b>forward pass</b> es calcular la salida; luego la <b>loss</b> mide el error y <b>backpropagation</b> calcula los gradientes. Los LLM son esto mismo, con miles de millones de pesos.`,
    `Un <b>réseau de neurones</b> empile des couches : <code>h = ReLU(x·W1 + b1)</code>, puis <code>ŷ = h·W2 + b2</code>. Sans <b>activation</b> non linéaire comme <b>ReLU</b> (<code>max(0, z)</code>), plusieurs couches équivaudraient à une seule. Le <b>forward pass</b> calcule la sortie ; la <b>loss</b> mesure l'erreur et la <b>backpropagation</b> calcule les gradients. Les LLM, c'est cela avec des milliards de poids.`,
    `A <b>neural network</b> stacks layers: <code>h = ReLU(x·W1 + b1)</code>, then <code>ŷ = h·W2 + b2</code>. Without a non-linear <b>activation</b> such as <b>ReLU</b> (<code>max(0, z)</code>), many layers would collapse into one. The <b>forward pass</b> computes the output; the <b>loss</b> measures the error and <b>backpropagation</b> computes gradients. LLMs are this, with billions of weights.`],
  quiz: { q: ["¿Por qué se necesita una activación no lineal?", "Pourquoi faut-il une activation non linéaire ?", "Why is a non-linear activation needed?"], o: [["Sin ella, varias capas equivalen a una", "Sans elle, plusieurs couches valent une seule", "Without it, many layers equal one"], ["Para reducir memoria", "Pour réduire la mémoire", "To reduce memory"]], a: 0 },
  ex: {
    p: ["Escribe <code>relu(z)</code> y <code>mlp_forward(x, W1, b1, W2, b2)</code> = <code>relu(x@W1 + b1) @ W2 + b2</code>.", "Écrivez <code>relu(z)</code> et <code>mlp_forward(x, W1, b1, W2, b2)</code> = <code>relu(x@W1 + b1) @ W2 + b2</code>.", "Write <code>relu(z)</code> and <code>mlp_forward(x, W1, b1, W2, b2)</code> = <code>relu(x@W1 + b1) @ W2 + b2</code>."],
    start: R`import numpy as np

def relu(z):
    # your code here
    pass

def mlp_forward(x, W1, b1, W2, b2):
    # your code here
    pass
`,
    sol: R`import numpy as np

def relu(z):
    return np.maximum(0, z)

def mlp_forward(x, W1, b1, W2, b2):
    h = relu(np.asarray(x, float) @ np.asarray(W1, float) + b1)
    return h @ np.asarray(W2, float) + b2
`,
    test: R`import numpy as np
assert np.allclose(relu(np.array([-2.0, 0.0, 3.0])), [0, 0, 3]), "relu must zero negatives"
out = mlp_forward([1, -1], [[1, 0], [0, 1]], [0, 0], [[2], [3]], [1])
assert np.allclose(out, [3.0]), f"expected [3.], got {out}"
assert mlp_forward([[1, -1], [2, 2]], [[1, 0], [0, 1]], [0, 0], [[2], [3]], [1]).shape == (2, 1), "batch must give shape (2, 1)"`,
  },
},
{
  id: "2-8", block: 2, min: 15,
  title: ["Backpropagation y gradient checking", "Rétropropagation et gradient checking", "Backpropagation and gradient checking"],
  intro: [
    `<b>Backpropagation</b> aplica la <b>regla de la cadena</b> desde la loss hacia atrás. Red mínima: <code>h = w1·x</code>, <code>a = ReLU(h)</code>, <code>ŷ = w2·a</code>, <code>L = (ŷ − y)²</code>. Entonces: <code>dL/dŷ = 2(ŷ−y)</code>, <code>dL/dw2 = dL/dŷ · a</code>, <code>dL/da = dL/dŷ · w2</code>, <code>dL/dh = dL/da · (h&gt;0)</code> y <code>dL/dw1 = dL/dh · x</code>. Para validar tu implementación, compara con el gradiente numérico (<b>gradient checking</b>).`,
    `La <b>rétropropagation</b> applique la <b>règle de la chaîne</b> depuis la loss vers l'arrière. Réseau minimal : <code>h = w1·x</code>, <code>a = ReLU(h)</code>, <code>ŷ = w2·a</code>, <code>L = (ŷ − y)²</code>. Donc : <code>dL/dŷ = 2(ŷ−y)</code>, <code>dL/dw2 = dL/dŷ · a</code>, <code>dL/da = dL/dŷ · w2</code>, <code>dL/dh = dL/da · (h&gt;0)</code> et <code>dL/dw1 = dL/dh · x</code>. Pour valider votre implémentation, comparez avec le gradient numérique (<b>gradient checking</b>).`,
    `<b>Backpropagation</b> applies the <b>chain rule</b> from the loss backwards. Minimal network: <code>h = w1·x</code>, <code>a = ReLU(h)</code>, <code>ŷ = w2·a</code>, <code>L = (ŷ − y)²</code>. So: <code>dL/dŷ = 2(ŷ−y)</code>, <code>dL/dw2 = dL/dŷ · a</code>, <code>dL/da = dL/dŷ · w2</code>, <code>dL/dh = dL/da · (h&gt;0)</code> and <code>dL/dw1 = dL/dh · x</code>. To validate your implementation, compare with the numeric gradient (<b>gradient checking</b>).`],
  qa: ["Gradient checking es una prueba automática: un oráculo numérico contra la implementación analítica.", "Le gradient checking est un test automatique : un oracle numérique contre l'implémentation analytique.", "Gradient checking is an automated test: a numeric oracle against the analytic implementation."],
  quiz: { q: ["¿Qué regla matemática usa backpropagation?", "Quelle règle mathématique utilise la backpropagation ?", "Which mathematical rule does backpropagation use?"], o: [["Regla de la cadena", "Règle de la chaîne", "Chain rule"], ["Teorema de Bayes", "Théorème de Bayes", "Bayes' theorem"]], a: 0 },
  ex: {
    p: ["Escribe <code>loss(w1, w2, x, y)</code> y <code>grads(w1, w2, x, y)</code> que devuelva <code>(dw1, dw2)</code> analíticos para la red de arriba.", "Écrivez <code>loss(w1, w2, x, y)</code> et <code>grads(w1, w2, x, y)</code> renvoyant <code>(dw1, dw2)</code> analytiques pour le réseau ci-dessus.", "Write <code>loss(w1, w2, x, y)</code> and <code>grads(w1, w2, x, y)</code> returning analytic <code>(dw1, dw2)</code> for the network above."],
    start: R`def loss(w1, w2, x, y):
    # your code here
    pass

def grads(w1, w2, x, y):
    # your code here
    pass
`,
    sol: R`def loss(w1, w2, x, y):
    a = max(0.0, w1 * x)
    return (w2 * a - y) ** 2

def grads(w1, w2, x, y):
    h = w1 * x
    a = max(0.0, h)
    dyhat = 2 * (w2 * a - y)
    dw2 = dyhat * a
    dh = dyhat * w2 * (1.0 if h > 0 else 0.0)
    dw1 = dh * x
    return dw1, dw2
`,
    test: R`def numeric(f, v, h=1e-6):
    return (f(v + h) - f(v - h)) / (2 * h)

for w1, w2, x, y in [(0.5, 1.5, 2.0, 1.0), (-1.0, 2.0, 1.0, 3.0), (1.2, -0.7, 0.3, 0.5)]:
    dw1, dw2 = grads(w1, w2, x, y)
    n1 = numeric(lambda v: loss(v, w2, x, y), w1)
    n2 = numeric(lambda v: loss(w1, v, x, y), w2)
    assert abs(dw1 - n1) < 1e-4, f"dw1 mismatch at {(w1, w2, x, y)}: analytic {dw1}, numeric {n1}"
    assert abs(dw2 - n2) < 1e-4, f"dw2 mismatch at {(w1, w2, x, y)}: analytic {dw2}, numeric {n2}"`,
  },
},
{
  id: "2-9", block: 2, min: 15,
  title: ["El bucle de entrenamiento de PyTorch", "La boucle d'entraînement de PyTorch", "The PyTorch training loop"],
  intro: [
    `PyTorch automatiza gradientes y optimizadores, pero el bucle siempre es el mismo: <code>pred = model(x)</code> → <code>loss = loss_fn(pred, y)</code> → <code>optimizer.zero_grad()</code> → <code>loss.backward()</code> → <code>optimizer.step()</code>. <code>zero_grad</code> es necesario porque los gradientes se <b>acumulan</b>. <code>step</code> aplica <code>w ← w − lr·grad</code>. Aquí construyes un optimizador mínimo para entenderlo por dentro. <b>Laboratorio</b>: ejecuta el código de abajo en tu Mac o en Colab (PyTorch no corre en el navegador).`,
    `PyTorch automatise gradients et optimiseurs, mais la boucle est toujours la même : <code>pred = model(x)</code> → <code>loss = loss_fn(pred, y)</code> → <code>optimizer.zero_grad()</code> → <code>loss.backward()</code> → <code>optimizer.step()</code>. <code>zero_grad</code> est nécessaire car les gradients <b>s'accumulent</b>. <code>step</code> applique <code>w ← w − lr·grad</code>. Ici vous construisez un optimiseur minimal pour comprendre l'intérieur. <b>Labo</b> : exécutez le code ci-dessous sur votre Mac ou Colab (PyTorch ne tourne pas dans le navigateur).`,
    `PyTorch automates gradients and optimizers, but the loop is always the same: <code>pred = model(x)</code> → <code>loss = loss_fn(pred, y)</code> → <code>optimizer.zero_grad()</code> → <code>loss.backward()</code> → <code>optimizer.step()</code>. <code>zero_grad</code> is needed because gradients <b>accumulate</b>. <code>step</code> applies <code>w ← w − lr·grad</code>. Here you build a minimal optimizer to understand the internals. <b>Lab</b>: run the code below on your Mac or in Colab (PyTorch does not run in the browser).`],
  code: R`# Lab (Mac or Colab): learn y = 2x + 1
import torch, torch.nn as nn
x = torch.linspace(-1, 1, 100).unsqueeze(1); y = 2 * x + 1
model = nn.Linear(1, 1)
opt = torch.optim.SGD(model.parameters(), lr=0.1)
for epoch in range(200):
    loss = nn.functional.mse_loss(model(x), y)
    opt.zero_grad()
    loss.backward()
    opt.step()
print(model.weight.item(), model.bias.item())`,
  quiz: { q: ["¿Por qué se llama a <code>zero_grad()</code> en cada paso?", "Pourquoi appeler <code>zero_grad()</code> à chaque pas ?", "Why call <code>zero_grad()</code> every step?"], o: [["Los gradientes se acumulan", "Les gradients s'accumulent", "Gradients accumulate"], ["Para reiniciar los pesos", "Pour réinitialiser les poids", "To reset the weights"]], a: 0 },
  ex: {
    p: ["Completa la clase <code>SGD(params, lr)</code> con <code>zero_grad()</code> (pone cada grad a 0) y <code>step()</code> (value −= lr·grad).", "Complétez la classe <code>SGD(params, lr)</code> avec <code>zero_grad()</code> (met chaque grad à 0) et <code>step()</code> (value −= lr·grad).", "Complete class <code>SGD(params, lr)</code> with <code>zero_grad()</code> (sets each grad to 0) and <code>step()</code> (value −= lr·grad)."],
    start: R`class Param:
    def __init__(self, value):
        self.value = value
        self.grad = 0.0

class SGD:
    def __init__(self, params, lr):
        self.params = list(params)
        self.lr = lr
    # your code here: zero_grad() and step()
`,
    sol: R`class Param:
    def __init__(self, value):
        self.value = value
        self.grad = 0.0

class SGD:
    def __init__(self, params, lr):
        self.params = list(params)
        self.lr = lr
    def zero_grad(self):
        for p in self.params:
            p.grad = 0.0
    def step(self):
        for p in self.params:
            p.value -= self.lr * p.grad
`,
    test: R`p = Param(1.0)
opt = SGD([p], lr=0.1)
p.grad = 2.0
opt.step()
assert abs(p.value - 0.8) < 1e-9, f"1.0 - 0.1*2.0 should be 0.8, got {p.value}"
opt.zero_grad()
assert p.grad == 0.0, "zero_grad must reset gradients"
opt.step()
assert abs(p.value - 0.8) < 1e-9, "after zero_grad, step must not move the parameter"`,
  },
},
);
