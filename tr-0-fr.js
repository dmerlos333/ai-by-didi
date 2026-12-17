// French translation, block 0
tr("fr", "0-0", {
  title: "Les maths dont vous avez vraiment besoin (et celles dont non)",
  body: `
<p class="lead">Vous n'avez pas besoin d'être mathématicienne pour travailler en IA. Il vous faut <b>de l'intuition sur quatre idées</b> et savoir lire des formules sans crainte. Avec cela, vous comprenez 90 % de ce qui se passe à l'intérieur d'un modèle.</p>

<h3>Les quatre idées, en langage de tous les jours</h3>
<table>
<tr><th>Idée</th><th>Image du quotidien</th><th>Où elle apparaît en IA</th></tr>
<tr><td><b>Vecteur</b></td><td>La fiche d'un joueur de jeu vidéo : force 8, vitesse 3, magie 5 → <code>[8, 3, 5]</code></td><td>Un texte, une image ou un signal est converti en liste de nombres</td></tr>
<tr><td><b>Matrice</b></td><td>Une usine avec un tableau de recettes : des ingrédients entrent, des produits mélangés sortent</td><td>Chaque couche d'un réseau de neurones est une matrice qui transforme les données</td></tr>
<tr><td><b>Probabilité</b></td><td>« Il y a 70 % de chances de pluie » : de la certitude par degrés, pas oui ou non</td><td>Le modèle ne répond pas « Paris » : il donne des probabilités pour chaque mot possible</td></tr>
<tr><td><b>Dérivée / gradient</b></td><td>La pente du sol sous vos pieds quand vous descendez une montagne dans le brouillard</td><td>C'est ainsi que le modèle sait dans quel sens corriger ses paramètres</td></tr>
</table>

<h3>Comment lire une formule sans paniquer</h3>
<p>Une formule est une phrase très compressée. Traduisez-la mot à mot :</p>
<pre><code>ŷ = w · x + b
"la prédiction (ŷ) est le poids (w) multiplié par l'entrée (x), plus un biais (b)"</code></pre>
<table>
<tr><th>Symbole</th><th>Se lit</th><th>Exemple</th></tr>
<tr><td><code>Σ</code></td><td>« somme de tous »</td><td><code>Σ x</code> avec x = [3,1,4] donne 8</td></tr>
<tr><td><code>‖a‖</code></td><td>« longueur du vecteur a »</td><td>‖[3,4]‖ = 5</td></tr>
<tr><td><code>ŷ</code></td><td>« y chapeau » : ce que prédit le modèle (y est la valeur réelle)</td><td>Réel 150, ŷ = 143</td></tr>
<tr><td><code>∂L/∂w</code></td><td>« de combien change L si je bouge w un peu »</td><td>S'il vaut +3, augmenter w aggrave L</td></tr>
</table>

<h3>Ce dont vous n'avez PAS besoin</h3>
<p>Démonstrations, calcul intégral avancé, algèbre abstraite. Un ingénieur appliqué ne dérive presque jamais à la main : PyTorch calcule les gradients. Ce qu'il vous faut, c'est <b>savoir raisonner</b> : « si la loss ne baisse pas, est-ce le learning rate ? la forme des matrices ? les données ? ».</p>

<div class="callout"><b>Comment utiliser ce bloc :</b> chaque leçon part d'une image du quotidien, fait un exemple avec de petits nombres que vous pouvez vérifier à la calculatrice, et se termine par un exercice de code. Si le nombre que vous obtenez est le même que dans le texte, vous avez compris.</div>
`,
  quiz: [
    { q: "Dans la formule ŷ = w·x + b, que représente ŷ ?", o: ["La valeur réelle qui devrait sortir", "La prédiction du modèle", "L'erreur du modèle"], e: "Le chapeau signifie « estimé par le modèle ». La valeur réelle s'écrit y ; la différence entre les deux est l'erreur." },
    { q: "Que devez-vous savoir faire vous-même, même si PyTorch calcule les gradients ?", o: ["Dériver à la main chaque couche", "Raisonner pour comprendre pourquoi une loss ne baisse pas", "Mémoriser des formules"], e: "La valeur professionnelle est dans le diagnostic : learning rate, formes, données. La dérivation mécanique, c'est la bibliothèque qui la fait." },
  ],
});

tr("fr", "0-1", {
  body: `
<p class="lead">Un <b>vecteur</b> est une liste de nombres qui décrit quelque chose. Presque tout en IA commence par convertir des choses du monde (textes, photos, signaux, utilisateurs) en vecteurs, parce qu'avec des nombres on peut calculer des ressemblances.</p>

<h3>1. Une image du quotidien : la fiche d'un joueur</h3>
<p>Dans un jeu vidéo, chaque personnage est une liste d'attributs :</p>
<table><tr><th>Personnage</th><th>Force</th><th>Vitesse</th><th>Magie</th><th>Vecteur</th></tr>
<tr><td>Guerrier</td><td>9</td><td>3</td><td>1</td><td><code>[9, 3, 1]</code></td></tr>
<tr><td>Paladin</td><td>8</td><td>2</td><td>3</td><td><code>[8, 2, 3]</code></td></tr>
<tr><td>Mage</td><td>1</td><td>4</td><td>9</td><td><code>[1, 4, 9]</code></td></tr></table>
<p>À première vue, Guerrier et Paladin se ressemblent et Mage est différent. La question de l'IA est : <b>comment calcule-t-on cette « ressemblance » avec une formule ?</b></p>

<h3>2. Le produit scalaire : combien ils coïncident</h3>
<p>On multiplie position par position et on additionne. Avec <code>[1,2,3]</code> et <code>[2,0,1]</code> : <code>1·2 + 2·0 + 3·1 = 5</code>. Si deux vecteurs ont de grandes valeurs aux mêmes positions, le résultat est grand ; si l'un est grand là où l'autre est nul, il contribue peu.</p>
<p><b>Problème :</b> le produit scalaire croît aussi avec la <i>magnitude</i>. Un texte long et un texte court sur le même sujet donneraient des résultats différents rien qu'à cause de la longueur.</p>

<h3>3. Similarité cosinus : seule la direction compte</h3>
<p>On divise le produit scalaire par les longueurs des deux vecteurs. Le résultat va de −1 à 1 et mesure l'<b>angle</b> entre eux :</p>
<ul>
<li><code>1</code> → même direction (même sens)</li>
<li><code>0</code> → perpendiculaires (sans rapport)</li>
<li><code>−1</code> → directions opposées</li>
</ul>
<p>Vérifiez avec des nombres : <code>[3,4]</code> et <code>[6,8]</code> donnent un cosinus de <b>1,0</b> (l'un est le double de l'autre, même direction). <code>[2,1]</code> et <code>[1,2]</code> donnent <b>0,8</b> : proches mais pas identiques. Bougez le curseur :</p>
<div class="widget" data-widget="cos"></div>

<h3>4. Pourquoi c'est la base de l'IA moderne</h3>
<p>Un modèle d'<b>embeddings</b> convertit une phrase en un vecteur de centaines de nombres, de sorte que des phrases de sens proche pointent dans des directions proches. Alors :</p>
<pre><code>"mon routeur ne se connecte pas"  → [0.21, -0.40, 0.88, ...]
"le modem n'a pas internet"       → [0.19, -0.38, 0.90, ...]   cosinus ≈ 0.95
"recette de paella"               → [-0.70, 0.55, 0.02, ...]   cosinus ≈ 0.05</code></pre>
<p>Avec cela, on construit des moteurs de recherche par le sens et des systèmes <b>RAG</b> (bloc 3). En télécommunications, vous connaissez déjà l'idée : la <b>corrélation entre deux signaux</b> est un produit scalaire normalisé.</p>

<h3>5. Erreurs typiques</h3>
<ul>
<li><b>Confondre produit scalaire et cosinus :</b> le premier dépend de la magnitude, le second non.</li>
<li><b>Vecteur de zéros :</b> sa longueur est 0 et la division échoue. Il faut décider quoi faire dans ce cas.</li>
<li><b>Vecteurs de longueurs différentes :</b> on ne peut pas les comparer. C'est la première erreur de forme (« shape mismatch ») que vous verrez.</li>
</ul>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>cosine(a, b)</code> avec NumPy. Vérifiez à la main que <code>[1,0]</code> avec <code>[1,0]</code> donne 1 et que <code>[1,0]</code> avec <code>[0,1]</code> donne 0.</div>
`,
  quiz: [
    { q: "Deux textes ont des embeddings avec un cosinus de 0,96. Que concluez-vous ?", o: ["Ils ont des sens très proches", "Ils ont la même longueur", "L'un contredit l'autre"], e: "Un cosinus proche de 1 signifie une direction presque identique, donc un sens proche." },
    { q: "Pourquoi utilise-t-on le cosinus plutôt que le produit scalaire pour comparer des textes ?", o: ["Parce qu'il est plus rapide", "Parce qu'il ignore la magnitude (la longueur du texte)", "Parce qu'il est toujours positif"], e: "Le produit scalaire croît avec la magnitude. Le cosinus ne compare que la direction." },
    { q: "Un vecteur a toutes ses valeurs à 0. Quel problème apparaît en calculant le cosinus ?", o: ["Il donne exactement 1", "On divise par zéro", "Il donne −1"], e: "Sa longueur est 0 et le quotient n'est pas défini. Dans un système réel, il faut traiter ce cas." },
  ],
});

tr("fr", "0-2", {
  body: `
<p class="lead">Une <b>matrice</b> est un tableau de nombres qui <b>transforme</b> des vecteurs. Chaque couche d'un réseau de neurones est une matrice (plus un petit ajustement), et un LLM est une énorme pile de couches.</p>

<h3>1. Une image du quotidien : le tableau de recettes</h3>
<p>Une boulangerie a 2 ingrédients (farine et sucre) et fabrique 3 produits. Chaque ligne du tableau dit combien de chaque ingrédient entre dans chaque produit :</p>
<table><tr><th></th><th>Pain</th><th>Biscuit</th><th>Gâteau</th></tr>
<tr><td>Farine</td><td>1</td><td>0</td><td>1</td></tr><tr><td>Sucre</td><td>0</td><td>1</td><td>1</td></tr></table>
<p>Si aujourd'hui vous avez <code>x = [1, 2]</code> (1 de farine, 2 de sucre), le résultat de <code>x @ W</code> est <code>[1, 2, 3]</code>. Ce tableau est la matrice <code>W</code> : elle <b>mélange les entrées</b> pour produire de nouvelles sorties. Si vous ajoutez un biais <code>b = [0.5, 0.5, 0.5]</code> (un « extra fixe »), vous obtenez <code>[1.5, 2.5, 3.5]</code>.</p>

<h3>2. La règle d'or : les formes doivent correspondre</h3>
<pre><code>x       a la forme (2,)      →  2 entrées
W       a la forme (2, 3)    →  2 entrées, 3 sorties
x @ W   a la forme (3,)      →  3 sorties

La dimension du milieu (2 et 2) doit coïncider. Sinon : erreur de forme.</code></pre>
<p><b>Batch :</b> traiter plusieurs exemples à la fois, c'est les empiler en lignes. Avec 32 exemples, <code>x</code> a la forme <code>(32, 2)</code> et le résultat <code>(32, 3)</code>, avec la même matrice. C'est pourquoi les GPU sont si utiles : ils font ces énormes multiplications en parallèle.</p>

<h3>3. Et d'où viennent les « paramètres » ?</h3>
<p>Les nombres de <code>W</code> et <code>b</code> sont les <b>paramètres</b> que l'entraînement ajuste. Un petit calcul : une couche qui transforme 4096 entrées en 4096 sorties a <code>4096 × 4096 + 4096 = 16 781 312</code> paramètres. Un modèle de 7 milliards équivaut à des centaines de couches de cette taille. Quand quelqu'un dit « modèle 7B », il parle de cela.</p>

<h3>4. Pourquoi une seule matrice ne suffit pas</h3>
<p>Multiplier par une matrice puis par une autre équivaut à multiplier par une seule. Pour que l'empilement de couches ait un sens, on intercale entre elles une fonction <b>non linéaire</b> (leçon 2-7). C'est ce qui permet d'apprendre des motifs complexes.</p>

<h3>5. Erreurs typiques</h3>
<ul>
<li><b>Erreur de forme :</b> la plus fréquente en IA. Avant d'exécuter, notez les formes dans un commentaire.</li>
<li><b>L'ordre compte :</b> <code>A @ B</code> n'est pas <code>B @ A</code>.</li>
<li><b>Confondre <code>*</code> et <code>@</code> :</b> <code>*</code> multiplie élément par élément ; <code>@</code> est le produit matriciel.</li>
</ul>
<div class="callout"><b>Télécommunications :</b> une matrice qui mélange des canaux d'entrée pour produire des sorties est la même idée qu'une matrice de précodage en MIMO.</div>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>layer(x, W, b)</code>. Le résultat de contrôle est celui de la boulangerie : avec <code>x=[1,2]</code>, il doit donner <code>[1.5, 2.5, 3.5]</code>.</div>
`,
  quiz: [
    { q: "x a la forme (4,) et W a la forme (4, 3). Quelle est la forme de x @ W ?", o: ["(4, 3)", "(3,)", "On ne peut pas multiplier"], e: "La dimension intermédiaire (4 avec 4) disparaît et il reste les 3 sorties." },
    { q: "Une couche 1000 → 500 avec biais, combien de paramètres a-t-elle ?", o: ["500 000", "500 500", "1 500"], e: "1000×500 poids plus 500 biais = 500 500." },
    { q: "Quel est l'avantage de traiter un batch de 32 exemples ?", o: ["On utilise une matrice différente par exemple", "Une seule grande multiplication que le GPU parallélise", "Le modèle apprend plus vite par exemple"], e: "On réutilise la même matrice et on profite du parallélisme du matériel." },
  ],
});

tr("fr", "0-3", {
  body: `
<p class="lead">Le modèle ne répond pas « Paris » : il calcule des <b>scores</b> pour chaque option. <b>Softmax</b> convertit ces scores en probabilités dont la somme fait 100 %. C'est la dernière pièce avant qu'un LLM choisisse son mot suivant.</p>

<h3>1. Une image du quotidien : répartir 100 points de confiance</h3>
<p>Un jury note trois candidats avec 2, 1 et 0,1 points. Ces scores s'appellent des <b>logits</b>. Ce ne sont pas des probabilités : ils peuvent être négatifs et leur somme n'est pas 1. Softmax les transforme ainsi :</p>
<pre><code>softmax([2.0, 1.0, 0.1]) = [65.9 %, 24.2 %, 9.9 %]</code></pre>
<p>Comment : on calcule <code>e^z</code> de chaque valeur (toujours positif, et il amplifie les différences) et on divise chacune par le total. Le candidat à 2 points emporte presque les deux tiers de la confiance.</p>

<h3>2. La temperature, expliquée avec des nombres</h3>
<p>Avant softmax, on divise chaque logit par <code>T</code>. Avec les mêmes logits <code>[2, 1, 0.1]</code> :</p>
<table><tr><th>Temperature</th><th>Probabilités</th><th>Comportement</th></tr>
<tr><td>0,5</td><td>86,4 % · 11,7 % · 1,9 %</td><td>Très sûr, presque toujours l'option 1</td></tr>
<tr><td>1,0</td><td>65,9 % · 24,2 % · 9,9 %</td><td>Équilibré</td></tr>
<tr><td>2,0</td><td>50,2 % · 30,4 % · 19,4 %</td><td>Plus réparti : plus de variété et plus de risque</td></tr></table>
<p>Pour des tests reproductibles d'un LLM, on utilise la temperature 0 (toujours l'option la plus probable).</p>

<h3>3. L'astuce de stabilité que vous verrez dans tout code sérieux</h3>
<p><code>e^1000</code> dépasse le nombre maximal qu'un ordinateur peut représenter et renvoie l'infini. Comme softmax donne le même résultat si l'on soustrait la plus grande valeur à toutes, la pratique standard est <code>z - max(z)</code> avant d'exponentier. Avec <code>[1000, 1000]</code>, le bon résultat est <code>[0.5, 0.5]</code> ; sans l'astuce, un <code>NaN</code>.</p>

<h3>4. Softmax et l'erreur du modèle (cross-entropy)</h3>
<p>Pour savoir à quel point un modèle se trompe, on regarde la probabilité donnée à la bonne réponse et on applique <code>−log(p)</code> :</p>
<table><tr><th>Prob. donnée à la bonne réponse</th><th>Loss</th><th>Lecture</th></tr>
<tr><td>0,90</td><td>0,105</td><td>Très bien</td></tr><tr><td>0,60</td><td>0,511</td><td>Acceptable</td></tr>
<tr><td>0,10</td><td>2,303</td><td>Mauvais</td></tr><tr><td>0,01</td><td>4,605</td><td>Très mauvais : il était sûr de lui et s'est trompé</td></tr></table>
<p>La pénalité croît sans limite quand le modèle est <b>sûr de lui et se trompe</b>. C'est souhaitable : cela l'oblige à être prudent quand il ne sait pas.</p>

<h3>5. Où c'est utilisé</h3>
<ul><li>À la fin d'un <b>LLM</b> : probabilité de chaque token du vocabulaire.</li>
<li>En <b>classification</b> à plusieurs catégories : urgent, normal, spam.</li>
<li>À l'intérieur de l'<b>attention</b> d'un Transformer (leçon 3-2).</li></ul>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez un <code>softmax(z)</code> stable. Il doit remplir trois conditions : sommer à 1, donner la plus grande probabilité au plus grand logit et ne pas échouer avec de très grandes valeurs.</div>
`,
  quiz: [
    { q: "Les logits sont [3, 3]. Que renvoie softmax ?", o: ["[1, 0]", "[0.5, 0.5]", "[3, 3]"], e: "Des valeurs égales reçoivent la même probabilité." },
    { q: "Vous augmentez la temperature de 0,5 à 2. Que se passe-t-il ?", o: ["La distribution devient plus répartie", "Le modèle choisit toujours l'option 1", "Les probabilités ne somment plus à 1"], e: "Une temperature élevée aplatit la distribution : plus de variété et plus de risque." },
    { q: "Le modèle donne 0,01 de probabilité à la bonne réponse. Comment est la loss ?", o: ["Très élevée (≈4,6)", "Proche de 0", "Négative"], e: "−log(0,01) ≈ 4,6. Être sûr de soi et se tromper est sévèrement pénalisé." },
  ],
});

tr("fr", "0-4", {
  body: `
<p class="lead">La <b>dérivée</b> vous dit <b>dans quel sens et avec quelle force</b> quelque chose change quand vous bougez une entrée. Entraîner un modèle, c'est utiliser cette information pour réduire l'erreur, pas à pas.</p>

<h3>1. Une image du quotidien : descendre une montagne dans le brouillard</h3>
<p>Vous ne voyez pas la vallée, mais vous sentez avec vos pieds de quel côté le sol descend et quelle est la pente. Vous faites un pas dans cette direction et vous recommencez. Cette sensation, c'est le <b>gradient</b> ; la taille du pas, c'est le <b>learning rate</b>.</p>

<h3>2. Un exemple avec des nombres</h3>
<p>Soit <code>f(x) = x²</code>. En <code>x = 3</code>, elle vaut 9. Si vous augmentez x un tout petit peu, de combien f augmente-t-elle ? La dérivée <code>2x</code> dit qu'en 3 la pente est <b>6</b> : pour chaque unité gagnée, f monte d'environ 6. On peut le vérifier sans formule avec la <b>différence centrale</b> :</p>
<pre><code>(f(3 + 0.00001) − f(3 − 0.00001)) / 0.00002  ≈  6.0</code></pre>

<h3>3. Gradient descent à la main</h3>
<p>On veut le minimum de <code>f(x) = (x − 5)²</code>. On voit qu'il est en x = 5, mais le modèle ne le sait pas. Sa dérivée est <code>2(x − 5)</code>. Avec <code>lr = 0,1</code> et en partant de 0 :</p>
<table><tr><th>Pas</th><th>x</th><th>Pente 2(x−5)</th><th>Nouveau x = x − 0,1·pente</th></tr>
<tr><td>0</td><td>0</td><td>−10</td><td>1,0</td></tr><tr><td>1</td><td>1,0</td><td>−8</td><td>1,8</td></tr>
<tr><td>2</td><td>1,8</td><td>−6,4</td><td>2,44</td></tr></table>
<p>Chaque pas réduit la distance au minimum de 20 %. Après environ 200 pas, x vaut 5 à toutes fins utiles. <b>Si le pas valait 1,1</b>, il sauterait de l'autre côté plus loin qu'il n'était et divergerait : vous l'avez vu dans le simulateur de la leçon F-4.</p>

<h3>4. Beaucoup de paramètres : le gradient est un vecteur</h3>
<p>Un modèle a des milliards de paramètres. Le <b>gradient</b> est la liste de la pente de la loss par rapport à chacun. Tous sont mis à jour en même temps avec la même règle : <code>paramètre ← paramètre − lr · pente</code>.</p>

<h3>5. La règle de la chaîne (aperçu)</h3>
<p>Si A affecte B et B affecte C, alors l'effet de A sur C est le produit des deux effets. C'est ainsi qu'on calcule des gradients à travers de nombreuses couches : la <b>backpropagation</b> (leçon 2-8).</p>

<h3>6. Erreurs typiques</h3>
<ul><li><b>Mauvais signe :</b> ajouter le gradient au lieu de le soustraire fait <i>monter</i> l'erreur.</li>
<li><b>Learning rate inadapté :</b> trop petit, c'est lent ; trop grand, ça diverge.</li>
<li><b>Croire qu'il y a toujours un seul minimum :</b> dans les vrais réseaux il y a beaucoup de points « assez bons » ; en pratique, ça marche bien.</li></ul>
<div class="callout"><b>Idée de QA :</b> comparer le gradient numérique au gradient analytique est un test automatique qui valide votre backpropagation (<i>gradient checking</i>). C'est un test avec oracle, comme ceux que vous écrivez déjà.</div>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>num_grad</code> (différence centrale) et <code>gradient_descent</code>. Il doit converger vers x=5 avec l'exemple ci-dessus.</div>
`,
  quiz: [
    { q: "En gradient descent, que faites-vous du gradient ?", o: ["Vous l'ajoutez au paramètre", "Vous le soustrayez (multiplié par le learning rate)", "Vous l'ignorez s'il est petit"], e: "Le gradient pointe vers là où la loss croît. Pour la faire baisser, on va en sens inverse." },
    { q: "Avec lr = 1,1 sur f(x) = (x−5)², en partant de 0, que se passe-t-il ?", o: ["Il converge plus vite", "Il saute de l'autre côté de plus en plus loin et diverge", "Il reste immobile"], e: "Chaque pas dépasse le minimum d'une distance supérieure à celle qu'il y avait. C'est le même défaut qu'un learning rate trop élevé." },
    { q: "À quoi sert le gradient checking ?", o: ["À accélérer l'entraînement", "À valider que le gradient analytique est correct", "À choisir le learning rate"], e: "Il compare avec un calcul numérique indépendant, comme un oracle de test." },
  ],
});
