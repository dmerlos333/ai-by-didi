LESSONS.push(
{
  id: "3-1", block: 3, min: 12,
  title: ["Tokenización", "Tokenisation", "Tokenization"],
  intro: [
    `Un LLM no lee letras ni palabras, lee <b>tokens</b>: enteros que identifican fragmentos de texto. Un <b>tokenizer</b> convierte texto → ids (<code>encode</code>) y ids → texto (<code>decode</code>). Los reales usan BPE (Byte Pair Encoding), que parte de caracteres y fusiona los pares más frecuentes. Aquí construyes un tokenizer mínimo por palabras con vocabulario y token desconocido <code>&lt;unk&gt;</code>. Consecuencia práctica: el coste y el límite de contexto se miden en tokens, no en palabras.`,
    `Un LLM ne lit ni lettres ni mots, il lit des <b>tokens</b> : des entiers identifiant des fragments de texte. Un <b>tokenizer</b> convertit texte → ids (<code>encode</code>) et ids → texte (<code>decode</code>). Les vrais utilisent BPE (Byte Pair Encoding), qui part des caractères et fusionne les paires les plus fréquentes. Ici vous construisez un tokenizer minimal par mots avec vocabulaire et token inconnu <code>&lt;unk&gt;</code>. Conséquence pratique : le coût et la limite de contexte se mesurent en tokens, pas en mots.`,
    `An LLM does not read letters or words, it reads <b>tokens</b>: integers identifying text fragments. A <b>tokenizer</b> converts text → ids (<code>encode</code>) and ids → text (<code>decode</code>). Real ones use BPE (Byte Pair Encoding), which starts from characters and merges the most frequent pairs. Here you build a minimal word-level tokenizer with a vocabulary and an unknown token <code>&lt;unk&gt;</code>. Practical consequence: cost and context limit are measured in tokens, not words.`],
  quiz: { q: ["¿Qué mide el límite de contexto de un LLM?", "Que mesure la limite de contexte d'un LLM ?", "What does an LLM's context limit measure?"], o: ["Tokens", [ "Palabras", "Mots", "Words" ], [ "Caracteres", "Caractères", "Characters" ]], a: 0 },
  ex: {
    p: ["Escribe la clase <code>Tokenizer(texts)</code>: vocabulario con <code>&lt;unk&gt;</code> = id 0 y el resto de palabras (minúsculas, separadas por espacios) numeradas por orden de aparición desde 1. Métodos <code>encode(text)</code> y <code>decode(ids)</code>.", "Écrivez la classe <code>Tokenizer(texts)</code> : vocabulaire avec <code>&lt;unk&gt;</code> = id 0 et les autres mots (minuscules, séparés par des espaces) numérotés par ordre d'apparition dès 1. Méthodes <code>encode(text)</code> et <code>decode(ids)</code>.", "Write class <code>Tokenizer(texts)</code>: vocabulary with <code>&lt;unk&gt;</code> = id 0 and other words (lowercase, whitespace-separated) numbered by first appearance from 1. Methods <code>encode(text)</code> and <code>decode(ids)</code>."],
    start: R`class Tokenizer:
    # your code here
    pass
`,
    sol: R`class Tokenizer:
    def __init__(self, texts):
        self.word2id = {"<unk>": 0}
        for t in texts:
            for w in t.lower().split():
                self.word2id.setdefault(w, len(self.word2id))
        self.id2word = {i: w for w, i in self.word2id.items()}
    def encode(self, text):
        return [self.word2id.get(w, 0) for w in text.lower().split()]
    def decode(self, ids):
        return " ".join(self.id2word[i] for i in ids)
`,
    test: R`tok = Tokenizer(["the cat sat", "the dog sat"])
assert tok.encode("the cat sat") == [1, 2, 3], f"got {tok.encode('the cat sat')}"
assert tok.encode("The bird sat") == [1, 0, 3], "unknown words must map to id 0"
assert tok.decode([1, 4, 3]) == "the dog sat", f"got {tok.decode([1, 4, 3])}"`,
  },
},
{
  id: "3-2", block: 3, min: 15,
  title: ["Atención (attention) paso a paso", "L'attention pas à pas", "Attention step by step"],
  intro: [
    `El <b>Transformer</b> procesa todos los tokens a la vez y usa <b>atención</b> para decidir qué tokens importan para cada token. Cada token produce una <b>query</b> Q, una <b>key</b> K y un <b>value</b> V. Fórmula: <code>softmax(Q·Kᵀ / √d) · V</code>. Q·Kᵀ puntúa la relevancia entre pares; dividir por √d estabiliza; softmax da pesos que suman 1; y V se mezcla con esos pesos. Un LLM apila muchas capas de atención y capas feed-forward (las que escribiste en el Bloque 2).`,
    `Le <b>Transformer</b> traite tous les tokens en même temps et utilise l'<b>attention</b> pour décider quels tokens comptent pour chaque token. Chaque token produit une <b>query</b> Q, une <b>key</b> K et une <b>value</b> V. Formule : <code>softmax(Q·Kᵀ / √d) · V</code>. Q·Kᵀ note la pertinence entre paires ; diviser par √d stabilise ; softmax donne des poids de somme 1 ; V est mélangé avec ces poids. Un LLM empile de nombreuses couches d'attention et feed-forward (celles du Bloc 2).`,
    `The <b>Transformer</b> processes all tokens at once and uses <b>attention</b> to decide which tokens matter for each token. Each token produces a <b>query</b> Q, a <b>key</b> K and a <b>value</b> V. Formula: <code>softmax(Q·Kᵀ / √d) · V</code>. Q·Kᵀ scores relevance between pairs; dividing by √d stabilizes; softmax gives weights summing to 1; V is mixed with those weights. An LLM stacks many attention and feed-forward layers (the ones from Block 2).`],
  quiz: { q: ["¿Qué suman los pesos de atención de cada token?", "Que valent la somme des poids d'attention de chaque token ?", "What do each token's attention weights sum to?"], o: ["1", "0", "The sequence length"], a: 0 },
  ex: {
    p: ["Escribe <code>attention(Q, K, V)</code> con softmax por filas, y devuelve <code>(salida, pesos)</code>.", "Écrivez <code>attention(Q, K, V)</code> avec softmax par lignes, renvoyant <code>(sortie, poids)</code>.", "Write <code>attention(Q, K, V)</code> with row-wise softmax, returning <code>(output, weights)</code>."],
    start: R`import numpy as np

def attention(Q, K, V):
    # your code here
    pass
`,
    sol: R`import numpy as np

def attention(Q, K, V):
    Q, K, V = (np.asarray(m, float) for m in (Q, K, V))
    scores = Q @ K.T / np.sqrt(K.shape[1])
    scores = scores - scores.max(axis=1, keepdims=True)
    w = np.exp(scores)
    w = w / w.sum(axis=1, keepdims=True)
    return w @ V, w
`,
    test: R`import numpy as np
Q = [[1, 0], [0, 1]]; K = [[1, 0], [0, 1]]; V = [[10, 0], [0, 10]]
out, w = attention(Q, K, V)
assert out.shape == (2, 2) and w.shape == (2, 2), "shapes must be (2, 2)"
assert np.allclose(w.sum(axis=1), 1), "each row of weights must sum to 1"
assert w[0, 0] > w[0, 1], "token 0 should attend more to key 0"
assert np.allclose(out, w @ np.array(V)), "output must be weights @ V"`,
  },
},
{
  id: "3-3", block: 3, min: 12,
  title: ["Máscara causal y generación", "Masque causal et génération", "Causal mask and generation"],
  intro: [
    `Un LLM generativo es <b>autorregresivo</b>: predice el siguiente token usando solo los anteriores. Para entrenar en paralelo se aplica una <b>máscara causal</b>: antes del softmax, las posiciones futuras se ponen a −∞ (peso 0). Al generar, el modelo produce <b>logits</b> y se elige el token con <b>greedy</b> (el más probable) o con <b>muestreo</b> con <b>temperature</b>: <code>softmax(logits / T)</code>. T baja → más determinista; T alta → más variado.`,
    `Un LLM génératif est <b>autorégressif</b> : il prédit le token suivant en n'utilisant que les précédents. Pour entraîner en parallèle on applique un <b>masque causal</b> : avant le softmax, les positions futures sont mises à −∞ (poids 0). À la génération, le modèle produit des <b>logits</b> et on choisit le token en <b>greedy</b> (le plus probable) ou par <b>échantillonnage</b> avec <b>temperature</b> : <code>softmax(logits / T)</code>. T bas → plus déterministe ; T haut → plus varié.`,
    `A generative LLM is <b>autoregressive</b>: it predicts the next token using only previous ones. To train in parallel, a <b>causal mask</b> is applied: before softmax, future positions are set to −∞ (weight 0). When generating, the model outputs <b>logits</b> and the token is chosen by <b>greedy</b> (most probable) or <b>sampling</b> with <b>temperature</b>: <code>softmax(logits / T)</code>. Low T → more deterministic; high T → more varied.`],
  qa: ["Con temperature 0 (greedy) la salida es determinista: ideal para pruebas reproducibles de un LLM.", "Avec temperature 0 (greedy) la sortie est déterministe : idéal pour des tests reproductibles d'un LLM.", "With temperature 0 (greedy) output is deterministic: ideal for reproducible LLM tests."],
  quiz: { q: ["¿Qué efecto tiene subir la temperature?", "Quel effet a l'augmentation de la temperature ?", "What does raising the temperature do?"], o: [["Más variedad en la salida", "Plus de variété en sortie", "More variety in output"], ["Más precisión factual", "Plus de précision factuelle", "More factual accuracy"]], a: 0 },
  ex: {
    p: ["Escribe <code>causal_mask(n)</code> (matriz n×n con True en la triangular inferior incluida la diagonal) y <code>temp_softmax(logits, T)</code>.", "Écrivez <code>causal_mask(n)</code> (matrice n×n avec True sur la triangulaire inférieure diagonale incluse) et <code>temp_softmax(logits, T)</code>.", "Write <code>causal_mask(n)</code> (n×n matrix with True on the lower triangle including the diagonal) and <code>temp_softmax(logits, T)</code>."],
    start: R`import numpy as np

def causal_mask(n):
    # your code here
    pass

def temp_softmax(logits, T):
    # your code here
    pass
`,
    sol: R`import numpy as np

def causal_mask(n):
    return np.tril(np.ones((n, n), dtype=bool))

def temp_softmax(logits, T):
    z = np.asarray(logits, float) / T
    e = np.exp(z - z.max())
    return e / e.sum()
`,
    test: R`import numpy as np
m = causal_mask(3)
assert m.dtype == bool and m.tolist() == [[True, False, False], [True, True, False], [True, True, True]], f"got {m.tolist()}"
lo = temp_softmax([2.0, 1.0, 0.1], 0.5); hi = temp_softmax([2.0, 1.0, 0.1], 2.0)
assert abs(lo.sum() - 1) < 1e-9 and abs(hi.sum() - 1) < 1e-9, "must sum to 1"
assert lo.max() > hi.max(), "lower temperature must be more peaked"`,
  },
},
{
  id: "3-4", block: 3, min: 12,
  title: ["Embeddings y búsqueda semántica", "Embeddings et recherche sémantique", "Embeddings and semantic search"],
  intro: [
    `Un <b>embedding</b> es un vector que representa el significado de un texto: textos parecidos quedan cerca. La <b>búsqueda semántica</b> convierte la consulta en vector y devuelve los documentos con mayor <b>similitud coseno</b> (Bloque 0). Una <b>vector database</b> hace esto a gran escala con índices aproximados rápidos. En el laboratorio usarás un modelo real (<code>sentence-transformers</code>); aquí usamos vectores ya calculados.`,
    `Un <b>embedding</b> est un vecteur qui représente le sens d'un texte : des textes proches sont voisins. La <b>recherche sémantique</b> convertit la requête en vecteur et renvoie les documents de plus forte <b>similarité cosinus</b> (Bloc 0). Une <b>vector database</b> le fait à grande échelle avec des index approximatifs rapides. En labo vous utiliserez un vrai modèle (<code>sentence-transformers</code>) ; ici on utilise des vecteurs déjà calculés.`,
    `An <b>embedding</b> is a vector representing the meaning of a text: similar texts end up close. <b>Semantic search</b> turns the query into a vector and returns the documents with highest <b>cosine similarity</b> (Block 0). A <b>vector database</b> does this at scale using fast approximate indexes. In the lab you will use a real model (<code>sentence-transformers</code>); here we use precomputed vectors.`],
  code: R`# Lab (Mac or Colab)
from sentence_transformers import SentenceTransformer
m = SentenceTransformer("all-MiniLM-L6-v2")
vecs = m.encode(["reset the modem", "billing question"])`,
  quiz: { q: ["¿Qué mide la similitud coseno entre embeddings?", "Que mesure la similarité cosinus entre embeddings ?", "What does cosine similarity between embeddings measure?"], o: [["Cercanía de significado", "Proximité de sens", "Closeness of meaning"], ["Longitud del texto", "Longueur du texte", "Text length"]], a: 0 },
  ex: {
    p: ["Escribe <code>search(query_vec, doc_vecs, k)</code> que devuelva los índices de los <code>k</code> documentos más similares (coseno), de mayor a menor.", "Écrivez <code>search(query_vec, doc_vecs, k)</code> renvoyant les indices des <code>k</code> documents les plus similaires (cosinus), du plus au moins similaire.", "Write <code>search(query_vec, doc_vecs, k)</code> returning the indices of the <code>k</code> most similar documents (cosine), highest first."],
    start: R`import numpy as np

def search(query_vec, doc_vecs, k):
    # your code here
    pass
`,
    sol: R`import numpy as np

def search(query_vec, doc_vecs, k):
    q = np.asarray(query_vec, float)
    D = np.asarray(doc_vecs, float)
    sims = D @ q / (np.linalg.norm(D, axis=1) * np.linalg.norm(q))
    return np.argsort(-sims)[:k].tolist()
`,
    test: R`docs = [[1, 0, 0], [0.9, 0.1, 0], [0, 1, 0], [0, 0, 1]]
assert search([1, 0, 0], docs, 2) == [0, 1], f"got {search([1, 0, 0], docs, 2)}"
assert search([0, 0.2, 1], docs, 1) == [3], f"got {search([0, 0.2, 1], docs, 1)}"
assert search([10, 0, 0], docs, 1) == [0], "magnitude must not matter, only direction"`,
  },
},
{
  id: "3-5", block: 3, min: 15,
  title: ["RAG: chunking y recuperación", "RAG : chunking et récupération", "RAG: chunking and retrieval"],
  intro: [
    `<b>RAG</b> (Retrieval-Augmented Generation) da al LLM contexto externo para reducir <b>alucinaciones</b> y usar datos privados o actuales. Pipeline: (1) <b>chunking</b>: dividir documentos en trozos; (2) indexar sus embeddings; (3) recuperar los trozos más parecidos a la pregunta; (4) construir un prompt con ese contexto y pedir al modelo que responda <b>solo con él</b>. El tamaño del chunk y el solapamiento (<b>overlap</b>) afectan a la calidad: un solapamiento evita cortar una idea por la mitad.`,
    `Le <b>RAG</b> (Retrieval-Augmented Generation) donne au LLM un contexte externe pour réduire les <b>hallucinations</b> et utiliser des données privées ou récentes. Pipeline : (1) <b>chunking</b> : découper les documents ; (2) indexer leurs embeddings ; (3) récupérer les morceaux les plus proches de la question ; (4) construire un prompt avec ce contexte et demander au modèle de répondre <b>uniquement avec lui</b>. La taille du chunk et le chevauchement (<b>overlap</b>) influencent la qualité : un chevauchement évite de couper une idée en deux.`,
    `<b>RAG</b> (Retrieval-Augmented Generation) gives the LLM external context to reduce <b>hallucinations</b> and use private or fresh data. Pipeline: (1) <b>chunking</b>: split documents; (2) index their embeddings; (3) retrieve the chunks closest to the question; (4) build a prompt with that context and ask the model to answer <b>only from it</b>. Chunk size and <b>overlap</b> affect quality: overlap avoids cutting an idea in half.`],
  qa: ["Un RAG sobre manuales técnicos o logs de diagnóstico es un proyecto de portafolio ideal para tu perfil.", "Un RAG sur manuels techniques ou logs de diagnostic est un projet de portfolio idéal pour votre profil.", "A RAG over technical manuals or diagnostic logs is an ideal portfolio project for your profile."],
  quiz: { q: ["¿Para qué sirve el overlap entre chunks?", "À quoi sert l'overlap entre chunks ?", "What is chunk overlap for?"], o: [["Evitar cortar ideas por la mitad", "Éviter de couper une idée en deux", "Avoid cutting ideas in half"], ["Reducir el coste", "Réduire le coût", "Reduce cost"]], a: 0 },
  ex: {
    p: ["Escribe <code>chunk(words, size, overlap)</code> (lista de listas de palabras) y <code>build_prompt(question, chunks)</code> que incluya cada chunk numerado como <code>[1]</code>, <code>[2]</code>… y la pregunta.", "Écrivez <code>chunk(words, size, overlap)</code> (liste de listes de mots) et <code>build_prompt(question, chunks)</code> incluant chaque chunk numéroté <code>[1]</code>, <code>[2]</code>… et la question.", "Write <code>chunk(words, size, overlap)</code> (list of word lists) and <code>build_prompt(question, chunks)</code> including each chunk numbered <code>[1]</code>, <code>[2]</code>… and the question."],
    start: R`def chunk(words, size, overlap):
    # your code here
    pass

def build_prompt(question, chunks):
    # your code here
    pass
`,
    sol: R`def chunk(words, size, overlap):
    step = size - overlap
    out = []
    for i in range(0, len(words), step):
        out.append(words[i:i + size])
        if i + size >= len(words):
            break
    return out

def build_prompt(question, chunks):
    ctx = "\n".join(f"[{i}] {c}" for i, c in enumerate(chunks, 1))
    return f"Answer using only the context below.\nContext:\n{ctx}\nQuestion: {question}"
`,
    test: R`w = list("abcdefghij")
assert chunk(w, 4, 1) == [list("abcd"), list("defg"), list("ghij")], f"got {chunk(w, 4, 1)}"
assert chunk(list("abc"), 5, 1) == [list("abc")], "short input gives one chunk"
p = build_prompt("What is X?", ["alpha", "beta"])
assert "[1] alpha" in p and "[2] beta" in p and "What is X?" in p, "prompt must contain numbered chunks and the question"`,
  },
},
{
  id: "3-6", block: 3, min: 12,
  title: ["Prompt engineering: few-shot y salida estructurada", "Prompt engineering : few-shot et sortie structurée", "Prompt engineering: few-shot and structured output"],
  intro: [
    `Un buen prompt tiene: <b>rol</b>, <b>tarea</b>, <b>contexto</b>, <b>formato de salida</b> y <b>ejemplos</b>. El <b>few-shot prompting</b> incluye pares ejemplo → respuesta para guiar el estilo. Pide <b>salida estructurada</b> (JSON) y <b>valídala siempre</b>: los modelos pueden devolver JSON roto o con texto extra. Un parser robusto extrae el JSON y falla de forma controlada. Prueba tus prompts como si fueran código.`,
    `Un bon prompt comporte : <b>rôle</b>, <b>tâche</b>, <b>contexte</b>, <b>format de sortie</b> et <b>exemples</b>. Le <b>few-shot prompting</b> inclut des paires exemple → réponse pour guider le style. Demandez une <b>sortie structurée</b> (JSON) et <b>validez-la toujours</b> : les modèles peuvent renvoyer un JSON cassé ou du texte en plus. Un parseur robuste extrait le JSON et échoue de façon contrôlée. Testez vos prompts comme du code.`,
    `A good prompt has: <b>role</b>, <b>task</b>, <b>context</b>, <b>output format</b> and <b>examples</b>. <b>Few-shot prompting</b> includes example → answer pairs to guide style. Ask for <b>structured output</b> (JSON) and <b>always validate it</b>: models can return broken JSON or extra text. A robust parser extracts the JSON and fails in a controlled way. Test your prompts like code.`],
  quiz: { q: ["¿Qué debes hacer con un JSON generado por un LLM?", "Que faire d'un JSON généré par un LLM ?", "What should you do with LLM-generated JSON?"], o: [["Validarlo antes de usarlo", "Le valider avant de l'utiliser", "Validate it before use"], ["Confiar en él siempre", "Toujours lui faire confiance", "Always trust it"]], a: 0 },
  ex: {
    p: ["Escribe <code>few_shot(task, examples, query)</code> (examples = lista de <code>(input, output)</code>) y <code>parse_json(text)</code> que extraiga el primer objeto <code>{...}</code> del texto y devuelva un dict, o <code>None</code> si no es válido.", "Écrivez <code>few_shot(task, examples, query)</code> (examples = liste de <code>(input, output)</code>) et <code>parse_json(text)</code> qui extrait le premier objet <code>{...}</code> du texte et renvoie un dict, ou <code>None</code> si invalide.", "Write <code>few_shot(task, examples, query)</code> (examples = list of <code>(input, output)</code>) and <code>parse_json(text)</code> extracting the first <code>{...}</code> object from text and returning a dict, or <code>None</code> if invalid."],
    start: R`import json

def few_shot(task, examples, query):
    # your code here
    pass

def parse_json(text):
    # your code here
    pass
`,
    sol: R`import json

def few_shot(task, examples, query):
    shots = "\n".join(f"Input: {i}\nOutput: {o}" for i, o in examples)
    return f"{task}\n{shots}\nInput: {query}\nOutput:"

def parse_json(text):
    start, end = text.find("{"), text.rfind("}")
    if start == -1 or end <= start:
        return None
    try:
        obj = json.loads(text[start:end + 1])
    except json.JSONDecodeError:
        return None
    return obj if isinstance(obj, dict) else None
`,
    test: R`p = few_shot("Classify sentiment.", [("great", "positive"), ("awful", "negative")], "fine")
assert p.startswith("Classify sentiment."), "prompt must start with the task"
assert "Input: great\nOutput: positive" in p and p.endswith("Input: fine\nOutput:"), f"got {p!r}"
assert parse_json('Sure! {"label": "positive"} Hope it helps') == {"label": "positive"}, "must extract embedded JSON"
assert parse_json("no json here") is None, "no braces must give None"
assert parse_json("{broken json}") is None, "invalid JSON must give None"`,
  },
},
{
  id: "3-7", block: 3, min: 15,
  title: ["Fine-tuning: SFT, formato de datos y loss masking", "Fine-tuning : SFT, format des données et loss masking", "Fine-tuning: SFT, data format and loss masking"],
  intro: [
    `<b>Fine-tuning</b> es seguir entrenando un modelo preentrenado con tus datos. En <b>SFT</b> (Supervised Fine-Tuning) usas pares instrucción → respuesta, convertidos a una <b>plantilla de chat</b> (<code>user</code>/<code>assistant</code>). La loss (cross-entropy) se calcula <b>solo sobre los tokens de la respuesta</b>: los del prompt se enmascaran con la etiqueta <code>-100</code> (la que PyTorch ignora). La calidad de los datos pesa más que la cantidad; separa siempre un conjunto de validación.`,
    `Le <b>fine-tuning</b> consiste à poursuivre l'entraînement d'un modèle préentraîné sur vos données. En <b>SFT</b> (Supervised Fine-Tuning) on utilise des paires instruction → réponse, converties en <b>modèle de chat</b> (<code>user</code>/<code>assistant</code>). La loss (cross-entropy) est calculée <b>uniquement sur les tokens de la réponse</b> : ceux du prompt sont masqués avec l'étiquette <code>-100</code> (ignorée par PyTorch). La qualité des données compte plus que la quantité ; gardez toujours un jeu de validation.`,
    `<b>Fine-tuning</b> means continuing to train a pretrained model on your data. In <b>SFT</b> (Supervised Fine-Tuning) you use instruction → response pairs, converted to a <b>chat template</b> (<code>user</code>/<code>assistant</code>). The loss (cross-entropy) is computed <b>only on response tokens</b>: prompt tokens are masked with label <code>-100</code> (which PyTorch ignores). Data quality matters more than quantity; always keep a validation set.`],
  code: R`{"messages": [
  {"role": "user", "content": "What is LoRA?"},
  {"role": "assistant", "content": "LoRA trains small low-rank matrices..."}
]}`,
  quiz: { q: ["¿Por qué se enmascara el prompt en la loss de SFT?", "Pourquoi masquer le prompt dans la loss du SFT ?", "Why mask the prompt in the SFT loss?"], o: [["Queremos aprender a responder, no a repetir la pregunta", "On veut apprendre à répondre, pas à répéter la question", "We want to learn to answer, not repeat the question"], ["Para ahorrar memoria", "Pour économiser la mémoire", "To save memory"]], a: 0 },
  ex: {
    p: ["Escribe <code>to_sft_example(instruction, response)</code> que devuelva <code>{'messages': [...]}</code> con roles user/assistant, y <code>mask_labels(prompt_len, token_ids)</code> que devuelva las etiquetas con <code>-100</code> en las primeras <code>prompt_len</code> posiciones.", "Écrivez <code>to_sft_example(instruction, response)</code> renvoyant <code>{'messages': [...]}</code> avec rôles user/assistant, et <code>mask_labels(prompt_len, token_ids)</code> renvoyant les étiquettes avec <code>-100</code> sur les <code>prompt_len</code> premières positions.", "Write <code>to_sft_example(instruction, response)</code> returning <code>{'messages': [...]}</code> with user/assistant roles, and <code>mask_labels(prompt_len, token_ids)</code> returning labels with <code>-100</code> in the first <code>prompt_len</code> positions."],
    start: R`def to_sft_example(instruction, response):
    # your code here
    pass

def mask_labels(prompt_len, token_ids):
    # your code here
    pass
`,
    sol: R`def to_sft_example(instruction, response):
    return {"messages": [
        {"role": "user", "content": instruction},
        {"role": "assistant", "content": response},
    ]}

def mask_labels(prompt_len, token_ids):
    return [-100] * prompt_len + list(token_ids[prompt_len:])
`,
    test: R`ex = to_sft_example("Hi", "Hello")
assert ex == {"messages": [{"role": "user", "content": "Hi"}, {"role": "assistant", "content": "Hello"}]}, f"got {ex}"
assert mask_labels(2, [5, 6, 7, 8]) == [-100, -100, 7, 8], f"got {mask_labels(2, [5, 6, 7, 8])}"
assert mask_labels(0, [1, 2]) == [1, 2], "prompt_len=0 masks nothing"`,
  },
},
{
  id: "3-8", block: 3, min: 15,
  title: ["LoRA y QLoRA: la matemática", "LoRA et QLoRA : les maths", "LoRA and QLoRA: the math"],
  intro: [
    `<b>LoRA</b> congela la matriz original <code>W</code> (d×d) y entrena dos matrices pequeñas <code>A</code> (d×r) y <code>B</code> (r×d) con rango <code>r ≪ d</code>. La salida es <code>W·x + (α/r)·B·A·x</code>. Parámetros entrenables: <code>2·d·r</code> en lugar de <code>d²</code>. Ejemplo: d=4096 y r=8 son unos 65 mil frente a 16,7 millones (0,4 %). <code>B</code> se inicializa a 0, así que al empezar el modelo es idéntico al original. <b>QLoRA</b> guarda además <code>W</code> en 4 bits para ahorrar memoria.`,
    `<b>LoRA</b> gèle la matrice d'origine <code>W</code> (d×d) et entraîne deux petites matrices <code>A</code> (r×d) et <code>B</code> (d×r) de rang <code>r ≪ d</code>. La sortie est <code>W·x + (α/r)·B·A·x</code>. Paramètres entraînables : <code>2·d·r</code> au lieu de <code>d²</code>. Exemple : d=4096 et r=8 donnent environ 65 mille contre 16,7 millions (0,4 %). <code>B</code> est initialisée à 0, donc au départ le modèle est identique à l'original. <b>QLoRA</b> stocke en plus <code>W</code> en 4 bits pour économiser la mémoire.`,
    `<b>LoRA</b> freezes the original matrix <code>W</code> (d×d) and trains two small matrices <code>A</code> (r×d) and <code>B</code> (d×r) with rank <code>r ≪ d</code>. Output is <code>W·x + (α/r)·B·A·x</code>. Trainable parameters: <code>2·d·r</code> instead of <code>d²</code>. Example: d=4096 and r=8 give about 65 thousand vs 16.7 million (0.4%). <code>B</code> starts at 0, so at the start the model equals the original. <b>QLoRA</b> additionally stores <code>W</code> in 4 bits to save memory.`],
  quiz: { q: ["¿Qué añade QLoRA a LoRA?", "Qu'ajoute QLoRA à LoRA ?", "What does QLoRA add to LoRA?"], o: [["Modelo base cuantizado a 4 bits", "Modèle de base quantifié en 4 bits", "A 4-bit quantized base model"], ["Más parámetros entrenables", "Plus de paramètres entraînables", "More trainable parameters"]], a: 0 },
  ex: {
    p: ["Escribe <code>lora_params(d, r)</code> (parámetros entrenables de A y B), <code>full_params(d)</code> y <code>lora_forward(W, A, B, x, alpha)</code> con <code>r</code> = filas de A.", "Écrivez <code>lora_params(d, r)</code> (paramètres entraînables de A et B), <code>full_params(d)</code> et <code>lora_forward(W, A, B, x, alpha)</code> avec <code>r</code> = lignes de A.", "Write <code>lora_params(d, r)</code> (trainable params of A and B), <code>full_params(d)</code> and <code>lora_forward(W, A, B, x, alpha)</code> where <code>r</code> = rows of A."],
    start: R`import numpy as np

def lora_params(d, r):
    # your code here
    pass

def full_params(d):
    # your code here
    pass

def lora_forward(W, A, B, x, alpha):
    # your code here
    pass
`,
    sol: R`import numpy as np

def lora_params(d, r):
    return 2 * d * r

def full_params(d):
    return d * d

def lora_forward(W, A, B, x, alpha):
    W, A, B, x = (np.asarray(m, float) for m in (W, A, B, x))
    r = A.shape[0]
    return W @ x + (alpha / r) * (B @ (A @ x))
`,
    test: R`import numpy as np
assert lora_params(4096, 8) == 65536 and full_params(4096) == 16777216, "param counts are wrong"
d, r = 4, 2
W = np.eye(d); A = np.ones((r, d)); x = np.array([1.0, 2.0, 3.0, 4.0])
assert np.allclose(lora_forward(W, A, np.zeros((d, r)), x, 16), x), "with B=0 the output must equal W@x"
B = np.ones((d, r))
expected = W @ x + (16 / r) * (B @ (A @ x))
assert np.allclose(lora_forward(W, A, B, x, 16), expected), "output must be Wx + (alpha/r) * B(Ax)"`,
  },
},
{
  id: "3-9", block: 3, min: 15,
  title: ["DPO y GRPO: aprender de preferencias y recompensas", "DPO et GRPO : apprendre des préférences et récompenses", "DPO and GRPO: learning from preferences and rewards"],
  intro: [
    `<b>DPO</b> entrena con tripletas <code>(prompt, chosen, rejected)</code> sin modelo de recompensa aparte: sube la probabilidad relativa de <i>chosen</i> frente a <i>rejected</i>, comparando con un modelo de referencia. Loss: <code>−log σ(β·[(logπ(c)−logπ(r)) − (logπ_ref(c)−logπ_ref(r))])</code>. <b>GRPO</b> genera varias respuestas por pregunta, calcula una <b>recompensa</b> verificable (p. ej. respuesta correcta = 1) y usa la <b>ventaja relativa al grupo</b>: <code>(r − media) / desviación</code>. Las respuestas por encima del promedio se refuerzan. Sirve para matemáticas y código, donde se puede comprobar el resultado.`,
    `Le <b>DPO</b> s'entraîne avec des triplets <code>(prompt, chosen, rejected)</code> sans modèle de récompense séparé : il augmente la probabilité relative de <i>chosen</i> par rapport à <i>rejected</i>, en se comparant à un modèle de référence. Loss : <code>−log σ(β·[(logπ(c)−logπ(r)) − (logπ_ref(c)−logπ_ref(r))])</code>. <b>GRPO</b> génère plusieurs réponses par question, calcule une <b>récompense</b> vérifiable (ex. bonne réponse = 1) et utilise l'<b>avantage relatif au groupe</b> : <code>(r − moyenne) / écart-type</code>. Les réponses au-dessus de la moyenne sont renforcées. Utile pour maths et code, où le résultat est vérifiable.`,
    `<b>DPO</b> trains on triplets <code>(prompt, chosen, rejected)</code> without a separate reward model: it raises the relative probability of <i>chosen</i> over <i>rejected</i>, compared with a reference model. Loss: <code>−log σ(β·[(logπ(c)−logπ(r)) − (logπ_ref(c)−logπ_ref(r))])</code>. <b>GRPO</b> samples several answers per question, computes a verifiable <b>reward</b> (e.g. correct = 1) and uses the <b>group-relative advantage</b>: <code>(r − mean) / std</code>. Above-average answers are reinforced. Useful for math and code, where results can be checked.`],
  quiz: { q: ["¿Qué necesita GRPO para funcionar bien?", "De quoi GRPO a-t-il besoin pour bien fonctionner ?", "What does GRPO need to work well?"], o: [["Una recompensa verificable", "Une récompense vérifiable", "A verifiable reward"], ["Pares de preferencias humanas", "Des paires de préférences humaines", "Human preference pairs"]], a: 0 },
  ex: {
    p: ["Escribe <code>dpo_loss(lp_c, lp_r, ref_c, ref_r, beta)</code> y <code>grpo_advantages(rewards)</code> (normaliza con media y desviación poblacional; si la desviación es 0, devuelve ceros).", "Écrivez <code>dpo_loss(lp_c, lp_r, ref_c, ref_r, beta)</code> et <code>grpo_advantages(rewards)</code> (normalise avec moyenne et écart-type population ; si l'écart-type est 0, renvoyez des zéros).", "Write <code>dpo_loss(lp_c, lp_r, ref_c, ref_r, beta)</code> and <code>grpo_advantages(rewards)</code> (normalize with mean and population std; if std is 0, return zeros)."],
    start: R`import numpy as np

def dpo_loss(lp_c, lp_r, ref_c, ref_r, beta):
    # your code here
    pass

def grpo_advantages(rewards):
    # your code here
    pass
`,
    sol: R`import numpy as np

def dpo_loss(lp_c, lp_r, ref_c, ref_r, beta):
    margin = beta * ((lp_c - lp_r) - (ref_c - ref_r))
    return float(-np.log(1 / (1 + np.exp(-margin))))

def grpo_advantages(rewards):
    r = np.asarray(rewards, float)
    std = r.std()
    if std == 0:
        return np.zeros_like(r)
    return (r - r.mean()) / std
`,
    test: R`import numpy as np
assert abs(dpo_loss(-1, -1, -1, -1, 0.1) - np.log(2)) < 1e-9, "with no margin the loss is log 2"
assert dpo_loss(-1, -3, -2, -2, 0.5) < np.log(2), "preferring chosen more than the reference lowers the loss"
assert dpo_loss(-3, -1, -2, -2, 0.5) > np.log(2), "preferring rejected raises the loss"
adv = grpo_advantages([1, 0, 0, 1])
assert np.allclose(adv, [1, -1, -1, 1]), f"got {adv}"
assert np.allclose(grpo_advantages([1, 1, 1]), 0), "identical rewards give zero advantage"`,
  },
},
{
  id: "3-10", block: 3, min: 12,
  title: ["Hugging Face: el flujo completo", "Hugging Face : le flux complet", "Hugging Face: the full workflow"],
  intro: [
    `<b>Hugging Face</b> reúne modelos, datasets y librerías: <code>transformers</code> (modelos y tokenizers), <code>datasets</code>, <code>peft</code> (LoRA) y <code>trl</code> (<code>SFTTrainer</code>, <code>DPOTrainer</code>, <code>GRPOTrainer</code>). Flujo: cargar y limpiar datos → tokenizar → configurar LoRA → entrenar → evaluar → guardar el adaptador. <b>Laboratorio</b>: ejecuta este script en Colab con GPU o en tu Mac con un modelo pequeño. Cada pieza ya la entiendes por las lecciones 3-7 y 3-8.`,
    `<b>Hugging Face</b> réunit modèles, datasets et bibliothèques : <code>transformers</code> (modèles et tokenizers), <code>datasets</code>, <code>peft</code> (LoRA) et <code>trl</code> (<code>SFTTrainer</code>, <code>DPOTrainer</code>, <code>GRPOTrainer</code>). Flux : charger et nettoyer les données → tokeniser → configurer LoRA → entraîner → évaluer → sauvegarder l'adaptateur. <b>Labo</b> : exécutez ce script sur Colab avec GPU ou sur votre Mac avec un petit modèle. Vous comprenez chaque pièce grâce aux leçons 3-7 et 3-8.`,
    `<b>Hugging Face</b> bundles models, datasets and libraries: <code>transformers</code> (models and tokenizers), <code>datasets</code>, <code>peft</code> (LoRA) and <code>trl</code> (<code>SFTTrainer</code>, <code>DPOTrainer</code>, <code>GRPOTrainer</code>). Flow: load and clean data → tokenize → configure LoRA → train → evaluate → save the adapter. <b>Lab</b>: run this script on Colab with a GPU or on your Mac with a small model. You already understand each piece from lessons 3-7 and 3-8.`],
  code: R`from datasets import load_dataset
from peft import LoraConfig
from trl import SFTTrainer, SFTConfig

ds = load_dataset("json", data_files="data.jsonl", split="train")
lora = LoraConfig(r=8, lora_alpha=16, lora_dropout=0.05, task_type="CAUSAL_LM")
cfg = SFTConfig(output_dir="out", num_train_epochs=2,
                per_device_train_batch_size=4, learning_rate=2e-4, logging_steps=10)
trainer = SFTTrainer(model="Qwen/Qwen2.5-0.5B", train_dataset=ds, args=cfg, peft_config=lora)
trainer.train()
trainer.save_model("out/adapter")`,
  quiz: { q: ["¿Qué librería aporta LoRA?", "Quelle bibliothèque apporte LoRA ?", "Which library provides LoRA?"], o: ["peft", "datasets", "matplotlib"], a: 0 },
  ex: {
    p: ["Escribe <code>validate_config(cfg)</code> que devuelva una lista de errores: <code>r</code> debe ser entero &gt; 0; <code>learning_rate</code> en (0, 1); <code>epochs</code> entero ≥ 1; <code>lora_alpha</code> ≥ <code>r</code>. Lista vacía si todo es válido.", "Écrivez <code>validate_config(cfg)</code> renvoyant une liste d'erreurs : <code>r</code> entier &gt; 0 ; <code>learning_rate</code> dans (0, 1) ; <code>epochs</code> entier ≥ 1 ; <code>lora_alpha</code> ≥ <code>r</code>. Liste vide si tout est valide.", "Write <code>validate_config(cfg)</code> returning a list of errors: <code>r</code> must be an int &gt; 0; <code>learning_rate</code> in (0, 1); <code>epochs</code> an int ≥ 1; <code>lora_alpha</code> ≥ <code>r</code>. Empty list if valid."],
    start: R`def validate_config(cfg):
    # your code here
    pass
`,
    sol: R`def validate_config(cfg):
    errors = []
    r = cfg.get("r")
    if not isinstance(r, int) or r <= 0:
        errors.append("r must be an int > 0")
    lr = cfg.get("learning_rate")
    if not isinstance(lr, (int, float)) or not 0 < lr < 1:
        errors.append("learning_rate must be in (0, 1)")
    ep = cfg.get("epochs")
    if not isinstance(ep, int) or ep < 1:
        errors.append("epochs must be an int >= 1")
    alpha = cfg.get("lora_alpha")
    if isinstance(r, int) and (not isinstance(alpha, (int, float)) or alpha < r):
        errors.append("lora_alpha must be >= r")
    return errors
`,
    test: R`ok = {"r": 8, "learning_rate": 2e-4, "epochs": 2, "lora_alpha": 16}
assert validate_config(ok) == [], f"valid config must give no errors, got {validate_config(ok)}"
assert len(validate_config({**ok, "r": 0})) >= 1, "r=0 is invalid"
assert len(validate_config({**ok, "learning_rate": 2})) == 1, "learning_rate=2 is invalid"
assert len(validate_config({**ok, "epochs": 0})) == 1, "epochs=0 is invalid"
assert len(validate_config({**ok, "lora_alpha": 4})) == 1, "alpha < r is invalid"`,
  },
},
);
