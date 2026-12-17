// French translation, block 1
tr("fr", "1-0", {
  title: "Python pour l'IA : environnement de travail et organisation d'un projet",
  body: `
<p class="lead">Avant d'écrire du code d'IA, il faut comprendre <b>où vit ce code</b> : un environnement isolé, un ensemble de bibliothèques et un dossier de projet ordonné. La plupart des problèmes des débutants (« ça ne marche pas chez moi ») viennent de là, pas du modèle.</p>

<h3>1. Pourquoi Python</h3>
<p>Python n'est pas rapide, mais il est <b>lisible</b> et presque tout l'écosystème de l'IA est pensé pour lui. L'astuce : Python ne fait que donner les ordres ; les calculs lourds sont faits par des bibliothèques écrites en C++ ou CUDA. C'est un chef d'orchestre : il ne joue pas de tous les instruments, mais il sait qui doit jouer quoi et quand.</p>

<h3>2. Les bibliothèques et l'environnement virtuel</h3>
<p>Une <b>bibliothèque</b> est du code tiers que vous réutilisez : <code>numpy</code> pour les nombres, <code>pandas</code> pour les tables, <code>torch</code> pour entraîner. On les installe avec <code>pip</code>. Le problème : le projet A a besoin de la version 1 d'une bibliothèque et le B de la version 2. La solution est un <b>environnement virtuel</b> : une boîte isolée par projet.</p>
<pre><code>python3 -m venv .venv          # crée la boîte
source .venv/bin/activate      # vous y entrez
pip install numpy pandas       # installe seulement dans la boîte
pip freeze > requirements.txt  # note les versions utilisées</code></pre>
<p><b>Analogie :</b> c'est comme avoir un atelier par projet, chacun avec ses propres outils, plutôt que de tout mélanger dans un seul tiroir.</p>

<h3>3. Comment s'organise un projet d'IA</h3>
<pre><code>mon-projet/
├── README.md            ce qu'il fait, comment l'exécuter
├── requirements.txt     les bibliothèques et versions
├── .gitignore           ce qu'il NE FAUT PAS publier (données lourdes, clés)
├── data/                données (presque jamais dans Git)
├── notebooks/           exploration et graphiques
├── src/                 code réutilisable (.py)
└── tests/               tests automatiques</code></pre>
<p>Règle pratique : <b>explorez dans des notebooks, consolidez dans <code>src/</code></b>. Un notebook est un cahier de laboratoire ; <code>src/</code> est la procédure déjà validée.</p>

<h3>4. Comment lire une erreur Python (la compétence la plus rentable)</h3>
<pre><code>Traceback (most recent call last):
  File "analyse.py", line 12, in &lt;module&gt;
    moyenne = total / n
ZeroDivisionError: division by zero</code></pre>
<p>Lisez-la <b>de bas en haut</b> : la dernière ligne dit <i>ce qui</i> s'est passé ; l'avant-dernière, <i>où</i>. Les erreurs que vous verrez le plus :</p>
<table>
<tr><th>Erreur</th><th>Signifie</th><th>Cause typique</th></tr>
<tr><td><code>ModuleNotFoundError</code></td><td>La bibliothèque n'est pas installée</td><td>Environnement virtuel non activé</td></tr>
<tr><td><code>KeyError</code></td><td>La clé n'existe pas dans un dictionnaire</td><td>Nom de colonne mal écrit</td></tr>
<tr><td><code>IndexError</code></td><td>Position hors de la liste</td><td>Liste vide ou erreur d'un élément</td></tr>
<tr><td><code>TypeError</code></td><td>Mauvais type</td><td>Additionner du texte et un nombre</td></tr>
<tr><td><code>ValueError</code></td><td>Bon type, valeur invalide</td><td>Convertir « abc » en nombre</td></tr>
</table>

<h3>5. Reproductibilité : l'habitude qui vous distingue</h3>
<p>Un résultat que personne ne peut répéter n'est pas un résultat. Fixez les graines aléatoires, enregistrez les versions des bibliothèques, notez quelles données vous avez utilisées et publiez le code dans Git. En tant qu'ingénieure QA, vous le savez déjà : <b>un défaut qu'on ne peut pas reproduire ne peut pas être corrigé</b>. Avec les modèles, c'est pareil.</p>

<div class="callout"><b>À retenir :</b> un projet d'IA, ce sont trois choses versionnées ensemble : <b>code + données + environnement</b>. Si l'une change sans être enregistrée, vous perdez la capacité d'expliquer un résultat.</div>
`,
  quiz: [
    { q: "Vous exécutez votre script et voyez « ModuleNotFoundError: No module named 'pandas' » alors que vous l'avez installé hier. Que vérifiez-vous en premier ?", o: ["Si l'environnement virtuel est activé", "Si le modèle est trop gros", "Si Git est à jour"], e: "Le cas habituel : pip a installé dans un environnement différent de celui qui exécute le script." },
    { q: "À quoi sert un environnement virtuel ?", o: ["Accélérer le code", "Isoler les bibliothèques de chaque projet", "Stocker les données"], e: "Il évite les conflits de versions entre projets." },
    { q: "Un traceback se termine par « KeyError: 'respuesta' ». Que s'est-il passé ?", o: ["Il manque une bibliothèque", "On a demandé une clé qui n'existe pas dans le dictionnaire", "On a divisé par zéro"], e: "Vérifiez le nom de la clé ou de la colonne. C'est souvent une faute de frappe." },
  ],
});

tr("fr", "1-1", {
  body: `
<p class="lead">Un dataset d'IA semble quelque chose de sophistiqué, mais en Python c'est une structure très simple : <b>une liste de dictionnaires</b>. Maîtriser cela signifie que vous pouvez ouvrir n'importe quel dataset, le comprendre et le nettoyer sans magie.</p>

<h3>1. Les deux structures que vous utiliserez chaque jour</h3>
<div class="compare">
<div><b>list</b> — une rangée de cases numérotées<br><code>[3, 1, 4]</code><br><span class="muted">Ordonnée. On accède par position : <code>liste[0]</code> est le premier, <code>liste[-1]</code> le dernier.</span></div>
<div><b>dict</b> — une fiche avec des étiquettes<br><code>{"nom": "Ana", "age": 31}</code><br><span class="muted">On accède par étiquette : <code>fiche["nom"]</code>. Pas d'ordre de position.</span></div>
</div>
<p><b>Image du quotidien :</b> la liste est un classeur avec des dossiers numérotés ; chaque dossier (dictionnaire) contient des feuilles étiquetées (« instruction », « réponse »).</p>

<h3>2. Voici à quoi ressemble un vrai dataset</h3>
<pre><code>dataset = [
    {"instruction": "Résume : le routeur redémarre toutes les heures...", "response": "Défaut de firmware."},
    {"instruction": "Traduis en espagnol : bonjour",                    "response": "Hola."},
    {"instruction": "Résume : le routeur redémarre toutes les heures...", "response": "   "},
]
dataset[0]["response"]   # 'Défaut de firmware.'
len(dataset)             # 3</code></pre>
<p>Chaque dictionnaire est un <b>exemple d'entraînement</b> et la liste est l'ensemble complet. Pour le SFT, c'est littéralement ce que lit l'entraîneur. On l'enregistre sur disque en <b>JSONL</b> : un JSON par ligne. C'est le format standard parce qu'on peut le lire ligne à ligne sans tout charger en mémoire.</p>

<h3>3. Parcourir et transformer : la list comprehension</h3>
<pre><code># "pour chaque exemple d, donne-moi la longueur de sa réponse"
longueurs = [len(d["response"]) for d in dataset]

# avec filtre : seulement les réponses non vides
bons = [d for d in dataset if d["response"].strip()]</code></pre>
<p>Cela se lit presque comme du français. C'est la façon pythonique de dire « construis une nouvelle liste à partir d'une autre ».</p>

<h3>4. Les trois problèmes que contient déjà le dataset ci-dessus</h3>
<table>
<tr><th>Problème</th><th>Où il est</th><th>Ce qu'il ferait au modèle</th></tr>
<tr><td><b>Réponse vide</b></td><td>Exemple 3 (seulement des espaces)</td><td>Lui apprend à ne rien répondre</td></tr>
<tr><td><b>Instruction en double</b></td><td>Exemples 1 et 3</td><td>Donne plus de poids à un cas ; avec des réponses contradictoires, il se perd</td></tr>
<tr><td><b>Données non relues</b></td><td>Tout</td><td>« Garbage in, garbage out »</td></tr>
</table>
<p>Dans l'exercice, vous résolvez les deux premiers avec <code>clean(dataset)</code>. Pour détecter les doublons, vous utiliserez un <b>set</b> (ensemble) : vérifier si quelque chose y est déjà est presque instantané, même avec des millions d'éléments.</p>

<h3>5. Pièges classiques</h3>
<ul>
<li><b>Modifier la liste pendant qu'on la parcourt :</b> provoque des sauts et des résultats étranges. Construisez une nouvelle liste.</li>
<li><b>Muter les données d'entrée :</b> si votre fonction modifie la liste d'origine, vous cassez l'appelant. Renvoyez une copie propre.</li>
<li><b><code>strip()</code> oublié :</b> une réponse faite d'espaces « semble » non vide. Comparez toujours après avoir retiré les espaces.</li>
<li><b>Choisir quel doublon garder :</b> le premier est la règle simple ; sur des données réelles, mieux vaut relire à la main.</li>
</ul>
<div class="callout"><b>Idée de QA :</b> un dataset est un ensemble de cas de test pour un modèle. Les mêmes critères de qualité s'appliquent : pas de doublons, pas de cas vides, avec la sortie attendue correcte et une couverture des cas difficiles.</div>
`,
  quiz: [
    { q: "Que renvoie dataset[1][\"response\"] ?", o: ["La réponse du deuxième exemple", "La réponse du premier exemple", "Une erreur"], e: "L'indice 1 est le deuxième élément. Ensuite on accède par clé." },
    { q: "Pourquoi utilise-t-on un set pour détecter les doublons ?", o: ["Parce qu'il trie les données", "Parce que vérifier si un élément y est déjà est très rapide", "Parce qu'il supprime les nuls"], e: "Un set permet de tester l'appartenance en temps quasi constant." },
    { q: "Une réponse vaut \"   \" (seulement des espaces). Comment la détectez-vous comme vide ?", o: ["len(reponse) == 0", "not reponse.strip()", "reponse is None"], e: "strip() retire les espaces. Sans lui, la chaîne mesure 3 et ne semble pas vide." },
  ],
});

tr("fr", "1-2", {
  body: `
<p class="lead">Une <b>fonction</b> est une recette réutilisable. Un <b>décorateur</b> est une fonction qui en enveloppe une autre pour lui ajouter un comportement sans toucher à son code. Dans les systèmes d'IA, vous l'utiliserez constamment : réessais, mesure du temps, journalisation et routes web.</p>

<h3>1. Fonctions : ce qui compte pour l'IA</h3>
<pre><code>def resumer(texte, max_mots=50, *extras, **options):
    ...</code></pre>
<ul>
<li><b>Valeurs par défaut</b> (<code>max_mots=50</code>) : paramètres optionnels.</li>
<li><b><code>*args</code></b> recueille les arguments positionnels en trop dans un tuple.</li>
<li><b><code>**kwargs</code></b> recueille les arguments nommés en trop dans un dictionnaire.</li>
</ul>
<p>Vous les verrez dans toute bibliothèque parce qu'ils permettent de dire « transmets tout ce que tu reçois ».</p>

<h3>2. Une fonction est un objet : on peut la passer comme donnée</h3>
<p>De même que vous passez un nombre, vous pouvez passer une fonction à une autre. C'est la base des décorateurs et de choses comme <code>metric(output, expected)</code> dans un framework d'évaluation : c'est vous qui décidez quelle fonction de métrique utiliser.</p>

<h3>3. Image du quotidien d'un décorateur : la coque de protection</h3>
<p>Votre téléphone fonctionne pareil avec une coque, mais il résiste maintenant aux chocs. Le décorateur est une coque : la fonction d'origine ne change pas, mais elle fait <i>en plus</i> quelque chose avant ou après.</p>
<pre><code>def compter_appels(fn):
    def enveloppe(*args, **kwargs):      # transmet n'importe quel argument
        enveloppe.appels += 1            # comportement ajouté
        return fn(*args, **kwargs)       # exécute la fonction d'origine
    enveloppe.appels = 0
    return enveloppe

@compter_appels                           # équivaut à : additionner = compter_appels(additionner)
def additionner(a, b=1):
    return a + b

additionner(1); additionner(2, b=5)
additionner.appels    # 2</code></pre>

<h3>4. Le décorateur le plus utile en IA : réessayer avec attente</h3>
<p>Les API de modèles échouent de façon transitoire (erreur 429 ou 503). Plutôt que de répéter <code>try/except</code> à cent endroits, vous l'écrivez une fois :</p>
<pre><code>def reessayer(fois):
    def decorateur(fn):
        def enveloppe(*args, **kwargs):
            for tentative in range(fois):
                try:
                    return fn(*args, **kwargs)
                except Exception:
                    if tentative == fois - 1:
                        raise
        return enveloppe
    return decorateur</code></pre>
<p>Où vous le verrez déjà fait : <code>@app.post("/generate")</code> dans FastAPI enregistre une fonction comme route web ; <code>@tool</code> dans LangChain transforme une fonction en outil pour un agent.</p>

<h3>5. Erreurs typiques</h3>
<ul>
<li><b>Oublier le <code>return</code> de la fonction d'origine :</b> la fonction décorée renvoie <code>None</code>. Un classique.</li>
<li><b>Ne pas accepter <code>*args, **kwargs</code> dans l'enveloppe :</b> cela casse quiconque passe des arguments.</li>
<li><b>Perdre le nom de la fonction :</b> se corrige avec <code>functools.wraps</code> (vous le verrez dans du code professionnel).</li>
</ul>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>count_calls</code> : après deux appels à la fonction, <code>.calls</code> doit valoir 2 et le résultat de chaque appel doit rester correct.</div>
`,
  quiz: [
    { q: "Que fait @compter_appels au-dessus de def additionner ?", o: ["Supprime la fonction additionner", "Remplace additionner par la version enveloppée", "Exécute additionner à sa définition"], e: "Cela équivaut à additionner = compter_appels(additionner)." },
    { q: "Votre décorateur oublie le return fn(*args, **kwargs). Que se passe-t-il ?", o: ["La fonction décorée renvoie None", "Elle s'exécute deux fois", "Erreur de syntaxe"], e: "L'enveloppe exécute la fonction mais ne renvoie pas son résultat." },
    { q: "À quoi sert **kwargs dans l'enveloppe ?", o: ["À transmettre les arguments nommés à la fonction d'origine", "À augmenter la vitesse", "À valider les types"], e: "Sans lui, un appel comme additionner(2, b=5) échouerait." },
  ],
});

tr("fr", "1-3", {
  body: `
<p class="lead">Une <b>classe</b> regroupe données et comportement dans un objet. C'est le moule de presque tout dans PyTorch : datasets, modèles et optimiseurs sont des classes. Si vous comprenez trois méthodes, vous comprenez le patron.</p>

<h3>1. Image du quotidien : le moule à biscuits</h3>
<p>La classe est le moule ; chaque objet est un biscuit fait avec lui. Tous ont la même forme mais peuvent avoir un goût différent (des données différentes).</p>
<pre><code>class Compteur:
    def __init__(self):        # s'exécute à la création de l'objet
        self.n = 0             # self = "cet objet précis"
    def ajouter(self):
        self.n += 1

c = Compteur(); c.ajouter(); c.ajouter()
c.n    # 2</code></pre>

<h3>2. Les trois méthodes qui permettent de traiter un objet comme une collection</h3>
<table>
<tr><th>Méthode</th><th>Permet</th><th>Exemple</th></tr>
<tr><td><code>__init__</code></td><td>Créer l'objet avec ses données</td><td><code>ds = TextDataset(textes)</code></td></tr>
<tr><td><code>__len__</code></td><td><code>len(objet)</code></td><td><code>len(ds)</code> → 5</td></tr>
<tr><td><code>__getitem__</code></td><td><code>objet[i]</code></td><td><code>ds[1]</code> → le deuxième texte</td></tr>
</table>
<p>Ce contrat est exactement celui qu'exige <b>PyTorch</b> d'un <code>Dataset</code>. Quand vous le respectez, PyTorch sait parcourir vos données sans rien savoir d'elles.</p>

<h3>3. Batches et générateurs : tout ne tient pas en mémoire</h3>
<p>Le modèle n'apprend pas avec un exemple à la fois (trop bruité et lent) ni avec tous à la fois (cela ne tient pas en mémoire). On utilise des <b>batches</b> : des groupes de, par exemple, 32 exemples. Un <b>générateur</b> (<code>yield</code>) produit un batch à la fois, sans tout charger :</p>
<pre><code>def batches(self, size):
    for i in range(0, len(self.rows), size):
        yield self.rows[i:i+size]

list(TextDataset(list("abcde")).batches(2))   # [['a','b'], ['c','d'], ['e']]</code></pre>
<p><b>Image du quotidien :</b> un tapis roulant : le générateur livre une caisse à la fois ; vous n'empilez pas toute l'usine par terre.</p>
<p>Remarquez le dernier batch : <code>['e']</code> est plus petit. C'est normal et c'est une source typique de bugs, car certaines couches supposent toujours la même taille.</p>

<h3>4. Aperçu : voici un modèle dans PyTorch</h3>
<pre><code>class MonReseau(nn.Module):
    def __init__(self):
        super().__init__()
        self.couche = nn.Linear(10, 2)     # les paramètres vivent dans l'objet
    def forward(self, x):                  # comment les données circulent
        return self.couche(x)</code></pre>
<p>Même structure : <code>__init__</code> crée les pièces et <code>forward</code> définit le calcul.</p>

<h3>5. Erreurs typiques</h3>
<ul>
<li><b>Oublier <code>self</code></b> comme premier paramètre d'une méthode.</li>
<li><b>Oublier <code>self.</code></b> en utilisant un attribut : <code>n</code> n'est pas <code>self.n</code>.</li>
<li><b>Valeur mutable par défaut</b> (<code>def f(x=[])</code>) : elle est partagée entre les appels. Utilisez <code>None</code>.</li>
<li><b>Dernier batch incomplet</b> non prévu.</li>
</ul>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>TextDataset</code> avec <code>__len__</code>, <code>__getitem__</code> et <code>batches</code>. Avec 5 éléments et un batch de 2, il doit donner 3 lots : 2, 2 et 1.</div>
`,
  quiz: [
    { q: "Quelle méthode permet d'écrire ds[3] ?", o: ["__len__", "__getitem__", "__init__"], e: "Elle définit ce que renvoie l'objet quand on l'indexe." },
    { q: "Vous avez 5 exemples et un batch de 2. Combien de batches et de quelles tailles ?", o: ["2 batches de 2", "3 batches : 2, 2 et 1", "5 batches de 1"], e: "Le dernier contient le reste. Il faut le prévoir." },
    { q: "Quel avantage a un générateur (yield) par rapport à la construction de la liste de tous les batches ?", o: ["Il est plus lisible", "Il ne charge pas tout en mémoire à la fois", "Il trie les données"], e: "Il produit un batch à la fois, utile avec de gros datasets." },
  ],
});

tr("fr", "1-4", {
  body: `
<p class="lead"><b>NumPy</b> est la bibliothèque de tableaux numériques sur laquelle s'appuient Pandas, scikit-learn et PyTorch. Son idée centrale est d'opérer sur <b>toutes les données à la fois</b> plutôt qu'avec des boucles.</p>

<h3>1. Image du quotidien : ajouter la TVA à tout le tableau de prix</h3>
<p>Avec une liste Python, vous parcourez chaque prix avec une boucle. Avec NumPy, vous écrivez <code>prix * 1.21</code> et cela s'applique à tous à la fois. C'est plus court, plus lisible et bien plus rapide (souvent des dizaines de fois sur de grands tableaux), car la boucle s'exécute en code compilé.</p>
<pre><code>import numpy as np
prix = np.array([10.0, 20.0, 30.0])
prix * 1.21        # [12.1, 24.2, 36.3]</code></pre>

<h3>2. Forme (shape) et axes (axis) : 80 % des erreurs</h3>
<pre><code>X = np.array([[1., 10.],
              [2., 20.],
              [3., 30.]])
X.shape    # (3, 2)   3 lignes (exemples), 2 colonnes (caractéristiques)</code></pre>
<p>Pensez à un tableau : <b>lignes = exemples, colonnes = caractéristiques</b>. Le paramètre <code>axis</code> indique dans quelle direction vous opérez :</p>
<table>
<tr><th>Opération</th><th>Résultat</th><th>Lecture</th></tr>
<tr><td><code>X.mean(axis=0)</code></td><td><code>[2., 20.]</code></td><td>Une moyenne <b>par colonne</b> (écrase les lignes)</td></tr>
<tr><td><code>X.mean(axis=1)</code></td><td><code>[5.5, 11., 16.5]</code></td><td>Une moyenne <b>par ligne</b></td></tr></table>
<p>Astuce mentale : <code>axis=0</code> signifie « le long des lignes, pour chaque colonne ».</p>

<h3>3. Broadcasting : NumPy étire le petit</h3>
<p>Soustraire à chaque colonne sa moyenne : <code>X - X.mean(axis=0)</code> mélange une matrice (3,2) avec un vecteur (2,). NumPy répète le vecteur sur chaque ligne automatiquement. C'est une magie utile, mais si les formes ne correspondent pas, l'erreur est la vôtre.</p>

<h3>4. Pourquoi standardiser les données ?</h3>
<p>Imaginez prédire si un équipement va tomber en panne avec deux caractéristiques : la température (30–90 °C) et le nombre de redémarrages (0–3). Une colonne a des valeurs 30 fois plus grandes et dominerait l'apprentissage. Standardiser (soustraire la moyenne et diviser par l'écart-type) met les deux à une échelle comparable :</p>
<table>
<tr><th>Colonne</th><th>Valeurs</th><th>Moyenne</th><th>Écart-type</th><th>Standardisée</th></tr>
<tr><td>A</td><td>1, 2, 3</td><td>2</td><td>0,816</td><td>−1,225 · 0 · 1,225</td></tr>
<tr><td>B</td><td>10, 20, 30</td><td>20</td><td>8,165</td><td>−1,225 · 0 · 1,225</td></tr></table>
<p>Après standardisation, A et B sont <b>identiques</b> : peu importe désormais que l'une ait eu des valeurs dix fois plus grandes. C'est ce qu'on appelle le z-score.</p>

<h3>5. Filtrer avec des conditions</h3>
<pre><code>donnees = np.array([10, 25, 3, 40, 18])
donnees[donnees > 15]    # [25, 40, 18]</code></pre>
<p>C'est ce que vous utiliserez pour ne garder que les exemples qui remplissent un critère.</p>

<h3>6. Erreurs typiques</h3>
<ul>
<li><b>Écart-type nul :</b> si une colonne est constante, diviser donne l'infini ou NaN. Il faut le prévoir.</li>
<li><b>Confondre <code>axis</code> :</b> standardiser par lignes au lieu de colonnes ruine les données sans erreur.</li>
<li><b>Types entiers :</b> diviser des tableaux d'entiers peut réserver des surprises ; convertissez en <code>float</code>.</li>
<li><b>Aléatoire sans graine :</b> utilisez <code>np.random.default_rng(42)</code> pour des résultats reproductibles.</li>
</ul>
<div class="callout"><b>Télécommunications :</b> normaliser la puissance d'un signal avant de le comparer à un autre est le même concept que le z-score.</div>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>standardize(X)</code>. Le contrôle : chaque colonne résultante a une moyenne de 0 et un écart-type de 1.</div>
`,
  quiz: [
    { q: "X a la forme (100, 5) : 100 clients et 5 caractéristiques. Que calcule X.mean(axis=0) ?", o: ["5 moyennes, une par caractéristique", "100 moyennes, une par client", "Une seule moyenne globale"], e: "axis=0 écrase les lignes et laisse une valeur par colonne." },
    { q: "Pourquoi standardiser avant d'entraîner ?", o: ["Pour que les caractéristiques à grandes valeurs ne dominent pas", "Pour réduire le nombre de lignes", "Pour supprimer les doublons"], e: "Cela met toutes les caractéristiques à une échelle comparable." },
    { q: "Une colonne a les valeurs 5, 5, 5. Quel problème pose-t-elle à la standardisation ?", o: ["L'écart-type est 0 et on divise par zéro", "La moyenne est négative", "Aucun"], e: "Il faut traiter à part les colonnes constantes." },
  ],
});

tr("fr", "1-5", {
  body: `
<p class="lead"><b>Pandas</b> est Excel avec des super-pouvoirs et sans souris : des tableaux (<b>DataFrame</b>) que vous pouvez inspecter, nettoyer et transformer avec du code répétable. 60 à 80 % du travail réel en IA, c'est cela : préparer les données.</p>

<h3>1. Image du quotidien : un tableur programmable</h3>
<pre><code>import pandas as pd
df = pd.DataFrame({"text": ["hello", "hello", None, "ab", "world"]})</code></pre>
<table><tr><th></th><th>text</th></tr><tr><td>0</td><td>hello</td></tr><tr><td>1</td><td>hello</td></tr><tr><td>2</td><td>None</td></tr><tr><td>3</td><td>ab</td></tr><tr><td>4</td><td>world</td></tr></table>
<p>Chaque <b>ligne</b> est un exemple et chaque <b>colonne</b> une caractéristique. Avec un nouveau dataset, la première chose est de le regarder :</p>
<ul><li><code>df.head()</code> : les premières lignes.</li><li><code>df.info()</code> : types de colonnes et nombre de nuls.</li><li><code>df.describe()</code> : statistiques de base.</li></ul>

<h3>2. Nettoyage pas à pas, avec le tableau ci-dessus</h3>
<table>
<tr><th>Étape</th><th>Code</th><th>Ce qui reste</th></tr>
<tr><td>Retirer les nuls</td><td><code>df.dropna()</code></td><td>hello, hello, ab, world</td></tr>
<tr><td>Retirer les doublons</td><td><code>.drop_duplicates()</code></td><td>hello, ab, world</td></tr>
<tr><td>Mesurer la longueur</td><td><code>df["n_chars"] = df["text"].str.len()</code></td><td>5, 2, 5</td></tr>
<tr><td>Filtrer les courts</td><td><code>df[df["n_chars"] >= 3]</code></td><td>hello, world</td></tr></table>
<p>C'est la recette de l'exercice. Avec un dataset de 100 000 lignes, elle s'écrit pareil.</p>

<h3>3. Décider quoi faire des mauvaises données (tout n'est pas à supprimer)</h3>
<table>
<tr><th>Problème</th><th>Options</th><th>Quand</th></tr>
<tr><td>Valeurs nulles</td><td>Supprimer la ligne · remplir (<code>fillna</code>) · enquêter sur l'origine</td><td>Supprimez si elles sont peu nombreuses et aléatoires ; si elles sont nombreuses, demandez pourquoi elles manquent</td></tr>
<tr><td>Doublons</td><td>Supprimer · garder le plus récent</td><td>Les doublons exacts sont presque toujours en trop</td></tr>
<tr><td>Valeurs extrêmes</td><td>Relire à la main · plafonner</td><td>Un « 999999 » peut être une erreur ou un vrai cas important</td></tr>
<tr><td>Texte très court/long</td><td>Filtrer par longueur</td><td>Des réponses de 2 caractères ou de 50 000 sont souvent du bruit</td></tr></table>
<div class="callout warn"><b>Attention :</b> trop nettoyer peut supprimer justement les cas rares que vous devez tester. Documentez ce que vous avez supprimé et pourquoi.</div>

<h3>4. Deux pièges très courants</h3>
<ul>
<li><b>SettingWithCopyWarning :</b> modifier un morceau filtré peut ne pas affecter l'original ou produire un avertissement. Corrigez avec <code>.copy()</code> quand vous créez une table dérivée.</li>
<li><b><code>drop_duplicates()</code> sans <code>subset</code> :</b> ne considère comme doublon qu'une ligne identique dans toutes les colonnes. Si deux lignes ont la même question mais une réponse différente, elle n'est pas détectée. Utilisez <code>subset=["instruction"]</code> si tel est votre critère.</li>
</ul>

<h3>5. Un cas réel</h3>
<p>Vous recevez 500 tickets de support pour entraîner un classifieur. En faisant <code>describe()</code>, vous voyez que la longueur minimale est 0 et la maximale 48 000. En inspectant : 12 tickets vides, 31 doublons et 3 qui sont un log entier collé. Sans Pandas, vous l'auriez découvert quand le modèle serait déjà entraîné et en train d'échouer.</p>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>prepare(df)</code> avec exactement les quatre étapes du tableau. Le résultat attendu est <code>["hello", "world"]</code>.</div>
`,
  quiz: [
    { q: "Que fait df.dropna() ?", o: ["Supprime les lignes avec des valeurs nulles", "Supprime les colonnes en double", "Remplit les nuls avec 0"], e: "Par défaut, il supprime les lignes qui ont au moins une valeur nulle." },
    { q: "Deux lignes ont la même question mais des réponses différentes. df.drop_duplicates() sans argument les détecte-t-il ?", o: ["Oui, toujours", "Non, seulement les doublons identiques dans toutes les colonnes", "Seulement si elles se suivent"], e: "Il faut subset=[\"question\"] pour ce critère." },
    { q: "Pourquoi utiliser .copy() en créant une table dérivée ?", o: ["Pour éviter les avertissements et les modifications ambiguës sur un morceau de l'original", "Pour économiser la mémoire", "Pour trier les lignes"], e: "Cela évite le SettingWithCopyWarning." },
  ],
});

tr("fr", "1-6", {
  body: `
<p class="lead"><code>groupby</code> répond à la question la plus fréquente de l'analyse de données : <b>« comment ça se comporte, ventilé par catégorie ? »</b>. C'est le moyen de passer de milliers de lignes à une conclusion.</p>

<h3>1. Image du quotidien : séparer les factures par mois</h3>
<p>Vous avez un tas de tickets de caisse. Vous les répartissez en piles par mois (<b>split</b>), vous additionnez chaque pile (<b>apply</b>) et vous notez le total de chacune sur une feuille (<b>combine</b>). C'est le patron <i>split–apply–combine</i>.</p>

<h3>2. Avec des nombres</h3>
<table><tr><th>category</th><th>length</th></tr><tr><td>a</td><td>10</td></tr><tr><td>a</td><td>20</td></tr><tr><td>b</td><td>5</td></tr></table>
<pre><code>df.groupby("category")["length"].mean()
# a    15.0
# b     5.0

df.groupby("category").size()    # a: 2, b: 1  (lignes par groupe)</code></pre>
<p>Pour plusieurs métriques à la fois :</p>
<pre><code>df.groupby("category").agg(n=("length", "size"), moyenne=("length", "mean"))</code></pre>

<h3>3. À quoi ça sert dans des projets d'IA</h3>
<table>
<tr><th>Question</th><th>Regroupement</th></tr>
<tr><td>Quelle catégorie de tickets a le plus d'erreurs du modèle ?</td><td><code>groupby("categorie")["echec"].mean()</code></td></tr>
<tr><td>Quelle version de firmware concentre le plus de pannes ?</td><td><code>groupby("version").size()</code></td></tr>
<tr><td>Le dataset est-il équilibré entre les classes ?</td><td><code>groupby("etiquette").size()</code></td></tr>
<tr><td>La longueur de réponse dépend-elle de la langue ?</td><td><code>groupby("langue")["n_chars"].describe()</code></td></tr></table>

<h3>4. Pourquoi c'est essentiel pour évaluer un modèle</h3>
<p>Un modèle à 90 % de réussite globale peut être un désastre dans une catégorie. Exemple : <b>sécurité</b> réussit 40 % et <b>trivial</b> 99 %. La moyenne globale le cache ; le groupby le révèle. C'est le même principe que ventiler une campagne de QA par module plutôt que de ne regarder que le pourcentage total.</p>

<h3>5. Erreurs typiques</h3>
<ul>
<li><b>Moyenne de moyennes :</b> faire la moyenne des moyennes de groupes de tailles différentes donne un résultat différent de la moyenne globale.</li>
<li><b><code>size</code> contre <code>count</code> :</b> <code>size</code> compte les lignes ; <code>count</code> compte les non-nuls.</li>
<li><b>Très petits groupes :</b> une moyenne sur 2 exemples n'est pas une conclusion. Affichez toujours la taille du groupe.</li>
<li><b>Nuls dans la clé de regroupement :</b> ces lignes sont écartées silencieusement par défaut.</li>
</ul>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>avg_by_category(df)</code>. Avec le tableau ci-dessus, il doit renvoyer <code>{"a": 15.0, "b": 5.0}</code>.</div>
`,
  quiz: [
    { q: "Votre modèle réussit 90 % au global. Que faites-vous pour savoir s'il y a une catégorie faible ?", o: ["Calculer la réussite par catégorie avec groupby", "Monter la temperature", "Réentraîner avec plus d'époques"], e: "La moyenne globale peut cacher des catégories qui échouent beaucoup." },
    { q: "Que renvoie df.groupby('a').size() ?", o: ["Le nombre de lignes de chaque groupe", "La somme de la colonne a", "Les noms des colonnes"], e: "Il compte les lignes par valeur de la clé." },
    { q: "Un groupe n'a que 2 exemples et sa réussite est de 100 %. Que concluez-vous ?", o: ["Que la catégorie est résolue", "Très peu : l'échantillon est trop petit", "Que le modèle est parfait"], e: "Avec 2 exemples, il n'y a pas de base statistique. Indiquez toujours la taille du groupe." },
  ],
});

tr("fr", "1-7", {
  body: `
<p class="lead">Un graphique détecte en quelques secondes ce qu'un tableau de 10 000 lignes cache. En IA, vous tracez sans arrêt deux choses : <b>la distribution de vos données</b> et <b>les courbes d'entraînement</b>.</p>

<h3>1. Histogramme : voir la forme de vos données</h3>
<p>Un histogramme divise la plage de valeurs en intervalles (<b>bins</b>) et compte combien de valeurs tombent dans chacun. Avec les valeurs <code>[1, 2, 2, 3, 9]</code> et 5 intervalles entre 0 et 10, le résultat est <code>[1, 3, 0, 0, 1]</code> : trois valeurs dans [2,4), une dans [0,2) et une dans [8,10].</p>
<p>Ce qu'il révèle dans un dataset :</p>
<table>
<tr><th>Forme</th><th>Lecture</th></tr>
<tr><td>Une cloche</td><td>Données « normales », sans surprises</td></tr>
<tr><td>Un énorme pic à 0</td><td>Beaucoup de réponses vides ou de valeurs par défaut</td></tr>
<tr><td>Très longue queue à droite</td><td>Quelques textes gigantesques : vérifiez avant d'entraîner</td></tr>
<tr><td>Deux bosses</td><td>Deux populations mélangées (par exemple deux langues)</td></tr></table>

<h3>2. La courbe d'entraînement : l'électrocardiogramme du modèle</h3>
<p>Pendant l'entraînement, vous enregistrez la loss d'<b>entraînement</b> et celle de <b>validation</b> à chaque époque. Bougez le curseur et observez :</p>
<div class="widget" data-widget="curves"></div>
<table>
<tr><th>Ce que vous voyez</th><th>Diagnostic</th><th>Que faites-vous</th></tr>
<tr><td>Les deux baissent et se stabilisent ensemble</td><td>Il apprend bien</td><td>Continuer ou terminer</td></tr>
<tr><td>L'entraînement baisse, la validation monte</td><td><b>Overfitting</b></td><td>S'arrêter plus tôt (early stopping), plus de données, régulariser</td></tr>
<tr><td>Les deux hautes et plates</td><td>Underfitting</td><td>Plus de capacité, plus d'entraînement, vérifier les données</td></tr>
<tr><td>Sauts violents ou NaN</td><td>Learning rate trop élevé</td><td>Le baisser</td></tr>
<tr><td>L'une baisse et l'autre ne bouge pas</td><td>Possible fuite de données ou erreur de code</td><td>Vérifier le pipeline</td></tr></table>

<h3>3. Code en Matplotlib</h3>
<pre><code>import matplotlib.pyplot as plt
plt.plot(epoques, loss_train, label="entraînement")
plt.plot(epoques, loss_val, label="validation")
plt.xlabel("époque"); plt.ylabel("loss"); plt.legend(); plt.show()</code></pre>
<p>Cet éditeur n'affiche pas de figures ; ici vous pratiquez donc le <b>calcul</b> de l'histogramme avec NumPy. Le tracé, vous le ferez dans le laboratoire avec Jupyter.</p>

<h3>4. Règles d'un bon graphique</h3>
<ul><li><b>Titre et axes nommés avec leurs unités.</b> Un graphique sans axes est une opinion.</li>
<li><b>Légende</b> quand il y a plus d'une série.</li>
<li><b>Même échelle</b> pour comparer. Changer l'échelle peut faire paraître énorme une différence minime.</li></ul>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>hist(values, bins, lo, hi)</code>. Avec <code>[1,2,2,3,9]</code>, il doit donner <code>[1, 3, 0, 0, 1]</code>.</div>
`,
  quiz: [
    { q: "La loss d'entraînement continue de baisser mais celle de validation monte depuis 10 époques. Que faites-vous ?", o: ["Continuer à entraîner", "S'arrêter plus tôt : il y a de l'overfitting", "Augmenter le learning rate"], e: "C'est le moment que détecte l'early stopping : la validation empire." },
    { q: "Un histogramme de longueur de réponses montre un énorme pic à 0. Que soupçonnez-vous ?", o: ["Beaucoup de réponses vides", "Des réponses excellentes", "Il faut plus d'époques"], e: "Un pic à zéro indique des vides ou des valeurs par défaut." },
    { q: "Les deux courbes sont hautes et plates. Qu'est-ce qui est probable ?", o: ["Overfitting", "Underfitting ou un problème dans les données", "Tout va bien"], e: "Le modèle n'apprend même pas à l'entraînement." },
  ],
});

tr("fr", "1-8", {
  body: `
<p class="lead">Un <b>notebook Jupyter</b> est un cahier de laboratoire exécutable : code, résultats, graphiques et notes, le tout ensemble. C'est l'outil d'exploration par excellence, et il a un piège qu'il vaut mieux connaître dès le début.</p>

<h3>1. Comment il est fait à l'intérieur</h3>
<p>Un fichier <code>.ipynb</code> est simplement du <b>JSON</b> : une liste de <b>cellules</b>, chacune de type <code>code</code> ou <code>markdown</code>, avec ses sorties enregistrées.</p>
<pre><code>{"cells": [
  {"cell_type": "markdown", "source": ["# Analyse des tickets"]},
  {"cell_type": "code", "source": ["df = pd.read_csv('t.csv')"], "outputs": []}
]}</code></pre>
<p>C'est pourquoi vous pouvez l'ouvrir avec Python et compter ses cellules, comme vous le ferez dans l'exercice.</p>

<h3>2. Pour quoi il est idéal (et pour quoi non)</h3>
<div class="compare">
<div class="callout ok"><b>Idéal</b><ul><li>Explorer des données et voir des graphiques aussitôt</li><li>Tester des idées vite</li><li>Documenter une analyse avec du texte</li><li>Partager des résultats</li></ul></div>
<div class="callout warn"><b>Moins bon</b><ul><li>Code de production</li><li>Tests automatiques</li><li>Contrôle de versions propre</li><li>Processus longs et fiables</li></ul></div>
</div>

<h3>3. Le piège : l'état caché</h3>
<p>Les cellules peuvent être exécutées dans <b>n'importe quel ordre</b>, et le notebook se souvient des variables. Vous pouvez avoir un résultat correct à l'écran produit par une cellule que vous avez déjà supprimée.</p>
<pre><code>Cellule 3 :  df = df.dropna()        ← vous l'exécutez
Cellule 3 :  vous la modifiez et la supprimez
Cellule 7 :  df.shape                ← affiche toujours le résultat « nettoyé »</code></pre>
<p><b>Analogie de QA :</b> c'est un banc de test avec un état partagé entre les tests : il passe aujourd'hui, échoue dans un environnement propre. La défense est la même : <b>Kernel → Restart &amp; Run All</b> avant de partager. S'il ne s'exécute pas de haut en bas, il n'est pas reproductible.</p>

<h3>4. Bonnes pratiques professionnelles</h3>
<ul>
<li><b>Ordonnez :</b> imports en haut, données, analyse, conclusions.</li>
<li><b>Écrivez du markdown :</b> quelle question vous traitez et ce que vous concluez.</li>
<li><b>Ne stockez jamais de clés</b> dans une cellule : elles finiront dans Git.</li>
<li><b>Nettoyez les sorties lourdes</b> avant de faire un commit, sinon le fichier pèse des centaines de Mo.</li>
<li><b>Déplacez le code stable vers des <code>.py</code></b> et importez-le. Le notebook reste pour explorer.</li>
</ul>

<h3>5. Où l'exécuter</h3>
<table>
<tr><th>Option</th><th>Avantage</th><th>Limite</th></tr>
<tr><td><code>jupyter lab</code> sur votre Mac</td><td>Vos fichiers, sans limite de temps</td><td>Pas de GPU puissant</td></tr>
<tr><td>Google Colab</td><td>GPU gratuit, rien à installer</td><td>Sessions qui expirent ; il faut téléverser les données</td></tr>
<tr><td>VS Code</td><td>Éditeur complet avec notebooks</td><td>Nécessite de configurer l'environnement</td></tr></table>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>count_cells(nb)</code>. Avec 2 cellules de code et 1 de markdown, il doit renvoyer <code>{"code": 2, "markdown": 1}</code>.</div>
`,
  quiz: [
    { q: "Quel format a un fichier .ipynb ?", o: ["JSON", "CSV", "Binaire propriétaire"], e: "C'est du texte JSON avec une liste de cellules." },
    { q: "Un notebook vous montre un résultat correct, mais pour un collègue il échoue. Quelle est la cause la plus probable ?", o: ["Un état caché dû à des cellules exécutées dans le désordre", "Que Python a changé", "Que le notebook est très long"], e: "Le kernel se souvient de variables de cellules déjà modifiées ou supprimées." },
    { q: "Avant de partager un notebook, vous devez…", o: ["Supprimer tous les commentaires", "Redémarrer le kernel et tout exécuter de haut en bas", "Le convertir en image"], e: "C'est ainsi que vous vérifiez qu'il est reproductible." },
  ],
});

tr("fr", "1-9", {
  body: `
<p class="lead"><b>SQL</b> est le langage pour <b>poser des questions à une base de données</b>. Les données d'une entreprise ne sont presque jamais dans un CSV : elles vivent dans des bases relationnelles, et SQL est le moyen d'extraire exactement ce dont vous avez besoin.</p>

<h3>1. Image du quotidien : un classeur avec plusieurs feuilles Excel liées</h3>
<p>Une base relationnelle est un ensemble de <b>tables</b> reliées par des identifiants. Au lieu de répéter les données de l'utilisateur dans chaque ticket, le ticket ne garde que le numéro d'utilisateur.</p>
<table><tr><th colspan="3">tickets</th><th></th><th colspan="2">utilisateurs</th></tr>
<tr><th>id</th><th>utilisateur_id</th><th>categorie</th><td></td><th>id</th><th>nom</th></tr>
<tr><td>1</td><td>7</td><td>support</td><td></td><td>7</td><td>Ana</td></tr>
<tr><td>2</td><td>8</td><td>sales</td><td></td><td>8</td><td>Luc</td></tr></table>

<h3>2. Les six clauses qui couvrent 90 %</h3>
<pre><code>SELECT categorie, COUNT(*) AS total      -- quelles colonnes ou calculs je veux
FROM tickets                             -- de quelle table
WHERE utilisateur_id &lt; 100               -- filtre les lignes AVANT de regrouper
GROUP BY categorie                       -- je regroupe
ORDER BY total DESC, categorie           -- je trie
LIMIT 2;                                 -- j'en garde 2</code></pre>
<p>Avec six tickets de catégories <code>support, sales, support, support, sales, billing</code>, le résultat est : <b>support 3</b>, <b>sales 2</b> (et billing, qui reste dehors avec LIMIT 2). Remarquez le départage alphabétique : sans lui, l'ordre entre égalités n'est pas garanti.</p>

<h3>3. JOIN : joindre des tables</h3>
<pre><code>SELECT t.categorie, u.nom
FROM tickets t
JOIN utilisateurs u ON t.utilisateur_id = u.id;</code></pre>
<p>Chaque ligne de <code>tickets</code> est jointe à celle de <code>utilisateurs</code> qui a le même id. Résultat : <i>support – Ana</i>, <i>sales – Luc</i>.</p>

<h3>4. Sécurité : ne collez jamais de texte dans une requête</h3>
<div class="callout warn"><b>Injection SQL.</b> Si vous construisez <code>"... WHERE nom = '" + entree + "'"</code> et que quelqu'un écrit <code>'; DROP TABLE tickets; --</code>, vous exécutez son code. C'est l'une des plus anciennes failles de sécurité et elle est toujours d'actualité.<br><br><b>Solution :</b> les paramètres. <code>con.execute("... WHERE nom = ?", (entree,))</code>. La base de données traite l'entrée comme une donnée, jamais comme du code. Cela vaut doublement pour les LLM : si un modèle génère du SQL, validez et paramétrez.</div>

<h3>5. SQL ou Pandas, lequel utiliser ?</h3>
<table>
<tr><th>Situation</th><th>Utilisez</th></tr>
<tr><td>Les données sont dans une grosse base ; vous n'avez besoin que d'un sous-ensemble</td><td>SQL pour extraire</td></tr>
<tr><td>Vous avez déjà la table en mémoire et voulez explorer, nettoyer ou tracer</td><td>Pandas</td></tr>
<tr><td>Flux typique</td><td>SQL pour récupérer l'utile → Pandas pour analyser</td></tr></table>

<h3>6. Erreurs typiques</h3>
<ul>
<li><b>NULL n'est égal à rien :</b> <code>WHERE x = NULL</code> ne marche pas ; on écrit <code>x IS NULL</code>.</li>
<li><b>WHERE contre HAVING :</b> WHERE filtre les lignes avant de regrouper ; HAVING filtre les groupes après.</li>
<li><b>SELECT *</b> sur de très grosses tables : ramène tout et sature la mémoire.</li>
<li><b>JOIN sans condition :</b> multiplie toutes les lignes par toutes (produit cartésien).</li>
</ul>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>top_categories(con, n)</code> avec des paramètres (<code>?</code>). Avec les six tickets ci-dessus et <code>n = 2</code>, il doit renvoyer <code>[("support", 3), ("sales", 2)]</code>.</div>
`,
  quiz: [
    { q: "Comment écrit-on une condition sur des valeurs nulles ?", o: ["WHERE x = NULL", "WHERE x IS NULL", "WHERE x == 0"], e: "NULL ne se compare pas avec l'égalité ; on utilise IS NULL." },
    { q: "Un utilisateur écrit '; DROP TABLE tickets; -- dans un champ. Comment vous protégez-vous ?", o: ["Requêtes paramétrées avec ?", "En passant le texte en minuscules", "En augmentant le LIMIT"], e: "Avec des paramètres, l'entrée est traitée comme une donnée et n'est pas exécutée." },
    { q: "Quelle clause filtre les lignes avant de regrouper ?", o: ["WHERE", "HAVING", "ORDER BY"], e: "HAVING filtre après, sur les groupes déjà calculés." },
  ],
});

tr("fr", "1-10", {
  body: `
<p class="lead"><b>Git</b> enregistre l'historique de votre projet pour que vous puissiez revenir en arrière, tester des idées sans risque et collaborer. <b>GitHub</b> est l'endroit où cet historique vit sur internet, et il devient votre <b>portfolio professionnel</b>.</p>

<h3>1. Image du quotidien : sauvegarder une partie dans un jeu vidéo</h3>
<p>Avant un boss difficile, vous sauvegardez. Si ça tourne mal, vous chargez la précédente. Chaque <b>commit</b> est une partie sauvegardée de votre projet, avec un message disant ce qui a changé.</p>

<h3>2. Le modèle mental : trois zones</h3>
<div class="flow">
  <div class="step"><b>Dossier de travail</b>Vos fichiers tels que vous les éditez</div><div class="arrow">git add →</div>
  <div class="step"><b>Staging</b>Ce que vous préparez à enregistrer</div><div class="arrow">git commit →</div>
  <div class="step"><b>Historique local</b>Les « parties sauvegardées »</div><div class="arrow">git push →</div>
  <div class="step"><b>GitHub</b>Copie sur internet</div>
</div>
<p>Le staging semble une étape inutile jusqu'au jour où vous changez 10 fichiers et voulez enregistrer en commits séparés ceux d'une seule idée.</p>

<h3>3. Les commandes de tous les jours</h3>
<pre><code>git status                      # qu'est-ce qui a changé ?
git add src/nettoyage.py        # je prépare ce fichier
git commit -m "Supprime les doublons par instruction"
git push                        # je le publie

git switch -c feature/eval      # nouvelle branche pour tester sans risque
git log --oneline               # historique résumé</code></pre>

<h3>4. Branches et pull requests</h3>
<p>Une <b>branche</b> est une ligne de travail parallèle. La principale (<code>main</code>) est le stable. Vous testez votre idée dans une branche ; si elle marche, vous ouvrez une <b>pull request</b> pour que d'autres (ou vos tests automatiques) la relisent avant de la fusionner. Dans les projets d'IA, la pull request est l'endroit où tourne votre <i>quality gate</i> (bloc 5).</p>

<h3>5. Ce qu'il faut publier et ce qu'il ne faut PAS</h3>
<table>
<tr><th>Oui</th><th>Non</th></tr>
<tr><td>Code, notebooks propres, README, <code>requirements.txt</code></td><td><b>Clés d'API</b> et mots de passe</td></tr>
<tr><td>Données petites et d'exemple</td><td>Gros datasets, données privées ou personnelles</td></tr>
<tr><td>Scripts de configuration</td><td>Modèles lourds (<code>*.pt</code>, <code>*.safetensors</code>)</td></tr></table>
<pre><code># .gitignore
.venv/
__pycache__/
*.pt
.env
data/raw/</code></pre>
<div class="callout warn"><b>Cas réel :</b> quelqu'un publie par erreur sa clé d'API dans un dépôt public. En quelques minutes, des robots qui parcourent GitHub la trouvent et commencent à l'utiliser, générant des factures de milliers d'euros. Supprimer le fichier ensuite <b>ne suffit pas</b> : il reste dans l'historique. La bonne action est de <b>révoquer la clé immédiatement</b> et d'en créer une autre. C'est pourquoi <code>.env</code> va toujours dans <code>.gitignore</code>.</div>

<h3>6. De bons messages de commit</h3>
<table>
<tr><th>Mauvais</th><th>Bon</th></tr>
<tr><td>« changements »</td><td>« Retire les réponses vides du dataset de SFT »</td></tr>
<tr><td>« correction »</td><td>« Corrige la division par zéro dans standardize »</td></tr></table>
<p>Dans six mois, le message est la seule explication de la raison de ce changement.</p>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>is_ignored(path, patterns)</code> : la logique qui décide si un fichier est ignoré. C'est une version simplifiée de ce que Git fait avec votre <code>.gitignore</code>.</div>
`,
  quiz: [
    { q: "Vous avez publié une clé d'API dans un dépôt et vous l'avez supprimée au commit suivant. Est-ce sûr ?", o: ["Oui, elle n'y est plus", "Non : elle est toujours dans l'historique ; il faut révoquer la clé", "Oui, si le dépôt est privé et que personne ne regarde"], e: "L'historique conserve tout. La seule bonne réponse est de révoquer et de renouveler la clé." },
    { q: "À quoi sert une branche ?", o: ["Tester des changements sans affecter la version stable", "Compresser le projet", "Effacer l'historique"], e: "Elle isole un changement tant qu'il n'est pas relu." },
    { q: "Quel fichier évite de publier .env dans Git ?", o: [".gitignore", "README.md", "requirements.txt"], e: "Il liste les motifs de fichiers que Git doit ignorer." },
  ],
});

tr("fr", "1-11", {
  title: "Projet intégrateur du Bloc 1 : auditer un dataset de SFT",
  body: `
<p class="lead">Ici vous réunissez tout le bloc dans un projet réel qui ira sur votre GitHub. L'objectif répond à ce que vous demandiez : <b>pouvoir développer sans dépendre de code que vous ne comprenez pas</b>.</p>

<h3>Le scénario</h3>
<p>Une entreprise vous remet un fichier de <b>500 exemples</b> de questions et réponses pour entraîner un assistant de support. L'entraînement coûte du temps et de l'argent de GPU. <b>Votre travail : décider, preuves à l'appui, si le dataset est prêt.</b> C'est exactement ce que fait un ingénieur de données ou de qualité de l'IA avant de dépenser un euro de calcul.</p>

<h3>Structure du dépôt</h3>
<pre><code>audit-dataset/
├── README.md             conclusions, comment reproduire
├── .gitignore
├── requirements.txt
├── data/dataset.jsonl    (petites données d'exemple)
├── notebooks/01_analyse.ipynb
└── src/nettoyage.py      fonctions réutilisables</code></pre>

<h3>Les étapes, et quelle leçon sert à chacune</h3>
<table>
<tr><th>Étape</th><th>Ce que vous faites</th><th>Leçon</th></tr>
<tr><td>1</td><td>Vous préparez l'environnement virtuel et la structure du dépôt</td><td>1-0, 1-10</td></tr>
<tr><td>2</td><td>Vous chargez le JSONL dans une liste de dictionnaires et dans un DataFrame</td><td>1-1, 1-5</td></tr>
<tr><td>3</td><td>Vous écrivez <code>nettoyer(df)</code> dans <code>src/nettoyage.py</code> : nuls, doublons, longueurs impossibles</td><td>1-1, 1-5</td></tr>
<tr><td>4</td><td>Vous standardisez les longueurs pour détecter les valeurs aberrantes</td><td>1-4</td></tr>
<tr><td>5</td><td>Vous calculez la ventilation par catégorie : exemples, longueur moyenne, % de doublons</td><td>1-6</td></tr>
<tr><td>6</td><td>Vous tracez l'histogramme des longueurs avant et après nettoyage</td><td>1-7</td></tr>
<tr><td>7</td><td>Vous chargez le résultat dans SQLite et répondez à trois questions en SQL</td><td>1-9</td></tr>
<tr><td>8</td><td>Vous redémarrez le kernel et exécutez tout de haut en bas</td><td>1-8</td></tr>
<tr><td>9</td><td>Vous faites au moins 5 commits avec des messages clairs et publiez</td><td>1-10</td></tr></table>

<h3>La conclusion que doit contenir votre README</h3>
<p>« J'ai nettoyé les données » ne suffit pas. Vous devez répondre avec des chiffres :</p>
<ul>
<li>Combien d'exemples y avait-il et combien en reste-t-il ? Pourquoi chaque groupe a-t-il été écarté ?</li>
<li>Quelles catégories sont sous-représentées ?</li>
<li>Y a-t-il des réponses suspectes (très courtes, très longues) ?</li>
<li><b>Est-il prêt pour le SFT ? Oui/Non et pourquoi.</b></li>
</ul>

<h3>Grille d'autoévaluation</h3>
<table>
<tr><th>Critère</th><th>Demandez-vous</th></tr>
<tr><td>Compréhension</td><td>Puis-je expliquer chaque ligne de mon code sans regarder ?</td></tr>
<tr><td>Reproductibilité</td><td>S'exécute-t-il de haut en bas dans un environnement neuf ?</td></tr>
<tr><td>Qualité analytique</td><td>Mes conclusions contiennent-elles des chiffres et une décision ?</td></tr>
<tr><td>Hygiène</td><td>Sans clés, sans données privées, avec <code>.gitignore</code> ?</td></tr>
<tr><td>Communication</td><td>Un collègue pourrait-il suivre mon README ?</td></tr></table>
<div class="callout ok"><b>Comment le marquer comme terminé :</b> quand vous l'aurez publié sur GitHub, appuyez sur « Marquer comme terminée ». Ce projet est votre première pièce de portfolio.</div>
`,
  quiz: [
    { q: "Quelle est la décision centrale de ce projet ?", o: ["Entraîner ou non avec ce dataset, preuves à l'appui", "Quel modèle est le meilleur", "Combien de GPU louer"], e: "Auditer les données avant de dépenser du calcul est la valeur du projet." },
    { q: "Votre notebook fonctionne sur votre machine mais pas sur une autre. Que vérifiez-vous en premier ?", o: ["Qu'il s'exécute après redémarrage du kernel et exécution complète", "Qu'il a beaucoup de cellules", "Qu'il utilise Matplotlib"], e: "C'est le moyen de détecter un état caché." },
  ],
});
