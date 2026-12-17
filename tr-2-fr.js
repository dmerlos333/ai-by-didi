// French translation, block 2
tr("fr", "2-0", {
  title: "Le cycle d'un projet de Machine Learning",
  body: `
<p class="lead">Un projet de ML ne commence pas par un modèle : il commence par une <b>question métier</b> et se termine par un système surveillé en production. Le modèle n'est qu'une étape du milieu.</p>

<h3>1. Le cycle complet</h3>
<div class="flow">
  <div class="step"><b>1. Définir le problème</b>Quelle décision améliore-t-on ? Comment mesurera-t-on le succès ?</div><div class="arrow">→</div>
  <div class="step"><b>2. Données</b>Collecter, nettoyer, étiqueter, diviser</div><div class="arrow">→</div>
  <div class="step"><b>3. Référence</b>Une solution triviale pour se comparer</div><div class="arrow">→</div>
  <div class="step"><b>4. Entraîner</b>Essayer des modèles et des configurations</div><div class="arrow">→</div>
  <div class="step"><b>5. Évaluer</b>Bonnes métriques, sur des données non vues</div><div class="arrow">→</div>
  <div class="step"><b>6. Déployer et surveiller</b>Superviser et réentraîner</div>
</div>

<h3>2. Un cas réel : prédire les pannes d'équipements réseau</h3>
<table>
<tr><th>Étape</th><th>Dans ce cas</th></tr>
<tr><td>Problème</td><td>Prévenir 24 h avant qu'un équipement tombe en panne pour le remplacer sans couper le service. <b>Succès :</b> détecter au moins 80 % des vraies pannes sans que plus de la moitié des alertes soient fausses.</td></tr>
<tr><td>Données</td><td>Télémétrie historique (température, redémarrages, erreurs) avec l'étiquette « en panne / pas en panne sous 24 h ». Seuls 1 % des cas sont des pannes.</td></tr>
<tr><td>Référence</td><td>« Toujours dire qu'il ne tombera pas en panne » : 99 % de réussite et aucune utilité. Si votre modèle ne la dépasse pas sur la bonne métrique, il n'apporte aucune valeur.</td></tr>
<tr><td>Entraîner</td><td>Essayez une régression logistique, un arbre, un petit réseau. Comparez.</td></tr>
<tr><td>Évaluer</td><td>Precision et recall sur des données d'une période <b>postérieure</b> à celle de l'entraînement.</td></tr>
<tr><td>Surveiller</td><td>Les équipements et l'usage changent : la qualité se dégrade (<i>drift</i>). On mesure chaque semaine et on réentraîne.</td></tr></table>

<h3>3. Les trois habitudes qui séparent un professionnel d'un amateur</h3>
<ul>
<li><b>Commencer par la référence.</b> Si une règle de deux lignes rend presque autant que le réseau de neurones, utilisez la règle : elle est moins chère, explicable et facile à tester.</li>
<li><b>Choisir la métrique avant d'entraîner.</b> Si vous la choisissez après, vous aurez tendance à prendre celle qui vous avantage.</li>
<li><b>Séparer les données avant de trop les regarder.</b> Les données de test sont un examen surprise ; si vous les regardez, elles cessent de l'être.</li>
</ul>

<h3>4. ML classique ou deep learning</h3>
<table>
<tr><th></th><th>ML classique (régression, arbres)</th><th>Deep learning (réseaux de neurones)</th></tr>
<tr><td>Données tabulaires (feuilles de calcul)</td><td><b>Gagne souvent</b></td><td>Rarement rentable</td></tr>
<tr><td>Images, audio, texte</td><td>Limité</td><td><b>Domine</b></td></tr>
<tr><td>Peu de données</td><td>Fonctionne bien</td><td>Tend à surajuster</td></tr>
<tr><td>Explicabilité</td><td>Élevée</td><td>Faible</td></tr></table>
<div class="callout"><b>À retenir :</b> le modèle est la partie la plus visible et celle qui prend le moins de temps. L'essentiel de la valeur est de bien définir le problème, d'avoir de bonnes données et de mesurer honnêtement.</div>
`,
  quiz: [
    { q: "Un détecteur qui répond toujours « pas de panne » a 99 % de réussite dans un problème avec 1 % de pannes. Quelle conclusion en tirez-vous ?", o: ["C'est un excellent modèle", "L'accuracy est trompeuse ; il faut precision et recall", "Il faut monter le learning rate"], e: "Avec des classes déséquilibrées, l'accuracy cache le fait qu'il ne détecte aucune panne." },
    { q: "Pourquoi créer d'abord une référence ?", o: ["Pour avoir un point de comparaison qui prouve que le modèle apporte de la valeur", "Pour entraîner plus vite", "Pour éviter d'utiliser des données de validation"], e: "Sans référence, vous ne savez pas si votre modèle complexe améliore quoi que ce soit." },
  ],
});

tr("fr", "2-1", {
  body: `
<p class="lead">La <b>régression</b> consiste à prédire un <b>nombre</b>. C'est le modèle le plus simple avec lequel on voit tout le mécanisme de l'apprentissage : prédire, mesurer l'erreur, calculer le gradient et corriger. Ce que vous apprenez ici est la même boucle qui entraîne un LLM.</p>

<h3>1. Image du quotidien : ajuster le prix d'un taxi</h3>
<p>Un taxi facture un forfait fixe plus un prix au kilomètre : <code>prix = w·km + b</code>. Si vous ne connaissez pas les tarifs mais avez des courses notées, vous pouvez <b>découvrir</b> w et b avec les données. C'est une régression linéaire. Données : 1 km → 3 €, 2 km → 5 €, 3 km → 7 €. La règle cachée est <code>w = 2</code>, <code>b = 1</code>.</p>

<h3>2. Comment le modèle mesure-t-il l'erreur ?</h3>
<p>La <b>loss</b> la plus courante en régression est l'<b>erreur quadratique moyenne (MSE)</b> : la moyenne des erreurs au carré. Si le modèle prédit <code>[100, 200]</code> et que les vraies valeurs sont <code>[110, 190]</code>, les erreurs sont −10 et +10, au carré 100 et 100, et la moyenne est <b>100</b>. Pourquoi au carré ? Pour que les erreurs positives et négatives ne s'annulent pas, et pour punir plus fort les grosses erreurs.</p>

<h3>3. La boucle, avec les dérivées déjà calculées</h3>
<pre><code>err = w*x + b - y
dMSE/dw = moyenne(2 * err * x)
dMSE/db = moyenne(2 * err)
w = w - lr * dMSE/dw
b = b - lr * dMSE/db</code></pre>
<p>En partant de <code>w = b = 0</code>, le modèle prédit 0 pour tout et l'erreur est maximale ; le gradient lui dit d'augmenter w et b. En quelques centaines d'itérations, il converge vers <code>w ≈ 2</code> et <code>b ≈ 1</code>.</p>

<h3>4. Ce qui change dans la vraie vie</h3>
<table>
<tr><th>Monde jouet</th><th>Monde réel</th></tr>
<tr><td>Une caractéristique (km)</td><td>Des dizaines ou des milliers (heure, zone, météo, trafic…)</td></tr>
<tr><td>Une droite</td><td>Souvent des courbes : il faut plus de capacité (arbres, réseaux)</td></tr>
<tr><td>Données propres</td><td>Bruit, valeurs extrêmes, données manquantes</td></tr>
<tr><td>Un seul learning rate sûr</td><td>Le régler fait partie du travail</td></tr></table>

<h3>5. Comment savoir si ça marche</h3>
<ul>
<li>Comparez avec une <b>référence</b> : prédire toujours la moyenne. Si votre modèle n'améliore pas ce MSE, il n'a rien appris d'utile.</li>
<li>Évaluez sur des <b>données de validation</b>, pas sur celles d'entraînement.</li>
<li>Regardez les <b>erreurs individuelles</b>, pas seulement la moyenne : un bon MSE peut cacher de graves échecs sur un sous-groupe.</li>
</ul>

<h3>6. Erreurs typiques</h3>
<ul>
<li><b>Caractéristiques à des échelles très différentes :</b> le gradient se déséquilibre. Standardisez (leçon 1-4).</li>
<li><b>Learning rate trop élevé :</b> la loss croît ou donne NaN.</li>
<li><b>Trop peu d'itérations :</b> le modèle n'arrive pas à converger.</li>
<li><b>Extrapoler :</b> un modèle linéaire entraîné entre 1 et 10 km n'est pas fiable pour 500 km.</li>
</ul>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>fit_line</code>. Avec des données de <code>y = 2x + 1</code>, il doit renvoyer w ≈ 2 et b ≈ 1.</div>
`,
  quiz: [
    { q: "Votre modèle prédit [100, 200] et le réel est [110, 190]. Quel est le MSE ?", o: ["10", "100", "20"], e: "Erreurs de −10 et +10, au carré 100 et 100 ; la moyenne est 100." },
    { q: "Pourquoi élève-t-on l'erreur au carré ?", o: ["Pour que positifs et négatifs ne s'annulent pas et pour punir davantage les grosses erreurs", "Pour accélérer le calcul", "Pour éviter l'overfitting"], e: "C'est une propriété utile : toujours positive et pénalise les grosses erreurs." },
    { q: "Votre modèle n'améliore pas le MSE de « toujours prédire la moyenne ». Que cela signifie-t-il ?", o: ["Qu'il a bien appris", "Qu'il n'a rien appris d'utile sur les données", "Que le learning rate est parfait"], e: "La moyenne est la référence la plus simple." },
  ],
});

tr("fr", "2-2", {
  body: `
<p class="lead"><b>Classer</b>, c'est prédire une <b>catégorie</b> : spam ou non, panne ou non, urgent ou normal. Au lieu d'un nombre, le modèle donne une <b>probabilité</b>, et c'est vous qui décidez à partir de quelle valeur vous agissez.</p>

<h3>1. Image du quotidien : le filtre anti-spam</h3>
<p>Le modèle ne dit pas « c'est du spam ». Il dit « il y a 92 % de chances que ce soit du spam ». Vous fixez un <b>seuil</b> (par exemple 50 %) et décidez : au-dessus, direction le dossier spam. Changer le seuil change le comportement sans rien réentraîner.</p>

<h3>2. La sigmoid : transformer un score en probabilité</h3>
<p>Le modèle calcule d'abord un score <code>z = w·x + b</code> qui peut être n'importe quel nombre. La <b>sigmoid</b> le convertit en probabilité entre 0 et 1 :</p>
<table><tr><th>z</th><th>sigmoid(z)</th><th>Lecture</th></tr>
<tr><td>−4</td><td>0,018</td><td>Presque sûr que non</td></tr><tr><td>0</td><td>0,5</td><td>Indécis</td></tr><tr><td>+4</td><td>0,982</td><td>Presque sûr que oui</td></tr></table>

<h3>3. La loss : binary cross-entropy</h3>
<p>Si la vraie classe est 1, la pénalité est <code>−log(p)</code>. Avec les nombres que vous avez déjà calculés au bloc 0 :</p>
<table><tr><th>Probabilité donnée à la bonne classe</th><th>Loss</th></tr>
<tr><td>0,90</td><td>0,105</td></tr><tr><td>0,60</td><td>0,511</td></tr><tr><td>0,10</td><td>2,303</td></tr><tr><td>0,01</td><td>4,605</td></tr></table>
<p><b>Pourquoi ne pas utiliser l'erreur quadratique ?</b> Avec la cross-entropy, la pénalité explose quand le modèle est <b>sûr de lui et se trompe</b>, ce qui donne de forts gradients précisément quand on en a le plus besoin. Avec la MSE, l'apprentissage serait plus lent dans ces cas.</p>

<h3>4. Détail technique important : l'écrêtage avec epsilon</h3>
<p><code>log(0)</code> vaut −infini. Si le modèle donne exactement la probabilité 0 à la bonne classe, la loss explose. C'est pourquoi, dans le code réel, on borne <code>p</code> entre <code>ε</code> et <code>1−ε</code> (par exemple <code>ε = 1e-12</code>).</p>

<h3>5. Plus de deux classes</h3>
<p>Avec plusieurs catégories (urgent, normal, spam), on utilise <b>softmax</b> à la place de sigmoid : elle répartit les probabilités entre toutes. C'est ce que fait un LLM avec tout le vocabulaire.</p>

<h3>6. Où on l'utilise (et à quoi faire attention)</h3>
<table>
<tr><th>Cas</th><th>Attention</th></tr>
<tr><td>Détection de fraude</td><td>Classes très déséquilibrées</td></tr>
<tr><td>Classer des tickets par urgence</td><td>Le coût d'une erreur n'est pas symétrique : marquer urgent un cas normal gêne, ne pas marquer urgent un cas critique est grave</td></tr>
<tr><td>Diagnostic médical</td><td>Le seuil doit s'ajuster selon le coût de chaque type d'erreur</td></tr></table>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>sigmoid</code> et <code>bce</code>. Vérifiez à la main : avec <code>y = [1, 0]</code> et <code>p = [0.9, 0.1]</code>, la loss vaut <code>−log(0.9) ≈ 0.105</code>.</div>
`,
  quiz: [
    { q: "Pourquoi borne-t-on p avec un epsilon avant de calculer le logarithme ?", o: ["Pour éviter log(0), qui est infini", "Pour accélérer l'entraînement", "Pour équilibrer les classes"], e: "Une probabilité exactement égale à 0 donnerait une loss infinie et des gradients inutilisables." },
    { q: "Votre classifieur donne 0,45 de probabilité de « spam ». Avec un seuil de 0,5, que décidez-vous ?", o: ["Pas du spam", "Du spam", "Réentraîner"], e: "0,45 est sous le seuil. Changer le seuil change la décision sans réentraîner." },
    { q: "Pour classer en trois catégories, quelle fonction utilisez-vous à la fin ?", o: ["Sigmoid", "Softmax", "ReLU"], e: "Softmax répartit les probabilités entre toutes les classes." },
  ],
});

tr("fr", "2-3", {
  body: `
<p class="lead">La métrique par défaut, l'<b>accuracy</b>, peut être <b>trompeuse</b>. Dans les problèmes où ce qui compte est rare (pannes, fraude, maladie), il faut regarder <b>precision</b> et <b>recall</b>. Bien choisir la métrique est une décision métier, pas technique.</p>

<h3>1. Le piège de l'accuracy, avec un cas réel</h3>
<p>Une ligne de production teste 1 000 équipements et <b>seuls 10 sont défectueux</b>. Trois détecteurs :</p>
<table>
<tr><th>Détecteur</th><th>Ce qu'il fait</th><th>Accuracy</th><th>Precision</th><th>Recall</th><th>F1</th></tr>
<tr><td><b>A</b></td><td>Dit toujours « OK »</td><td><b>99,0 %</b></td><td>—</td><td><b>0 %</b></td><td>—</td></tr>
<tr><td><b>B</b></td><td>Alarmiste : détecte 8 défauts et donne 20 fausses alarmes</td><td>97,8 %</td><td>28,6 %</td><td>80 %</td><td>0,42</td></tr>
<tr><td><b>C</b></td><td>Équilibré : en détecte 6 avec 1 fausse alarme</td><td>99,5 %</td><td>85,7 %</td><td>60 %</td><td>0,71</td></tr></table>
<p>Le détecteur A « gagne » en accuracy et est <b>inutile</b> : il ne détecte pas un seul défaut. Vérifiez-le vous-même :</p>
<div class="widget" data-widget="metrics"></div>

<h3>2. Les quatre cases (matrice de confusion)</h3>
<table>
<tr><th></th><th>Réalité : défaut</th><th>Réalité : bon</th></tr>
<tr><td><b>A dit : défaut</b></td><td>TP · réussite (vrai positif)</td><td>FP · fausse alarme</td></tr>
<tr><td><b>A dit : OK</b></td><td>FN · défaut qui s'est échappé</td><td>TN · réussite (vrai négatif)</td></tr></table>

<h3>3. Ce que mesure chaque métrique, en langage courant</h3>
<table>
<tr><th>Métrique</th><th>Question à laquelle elle répond</th><th>Formule</th></tr>
<tr><td><b>Precision</b></td><td>De tout ce que j'ai marqué défectueux, quelle part l'était vraiment ? (« Puis-je me fier à mes alarmes ? »)</td><td>TP / (TP + FP)</td></tr>
<tr><td><b>Recall</b></td><td>De tous les vrais défauts, combien en ai-je trouvé ? (« Est-ce que quelque chose m'échappe ? »)</td><td>TP / (TP + FN)</td></tr>
<tr><td><b>F1</b></td><td>Un seul nombre qui équilibre les deux (moyenne harmonique)</td><td>2·P·R / (P + R)</td></tr></table>

<h3>4. Laquelle privilégier dépend du coût de l'erreur</h3>
<table>
<tr><th>Situation</th><th>Erreur la plus coûteuse</th><th>Privilégiez</th></tr>
<tr><td>Détecter une faille de sécurité grave</td><td>Qu'elle s'échappe (FN)</td><td><b>Recall</b></td></tr>
<tr><td>Bloquer le compte d'un client pour fraude</td><td>Bloquer un innocent (FP)</td><td><b>Precision</b></td></tr>
<tr><td>Filtre anti-spam</td><td>Perdre un e-mail important (FP)</td><td><b>Precision</b></td></tr>
<tr><td>Dépistage médical initial</td><td>Ne pas détecter la maladie (FN)</td><td><b>Recall</b></td></tr></table>
<p>Il n'y a pas de métrique universellement meilleure. Il faut demander « quelle erreur me coûte le plus ? ». Changer le seuil de décision déplace l'équilibre : seuil bas → plus de recall et moins de precision ; seuil haut → l'inverse.</p>

<h3>5. Cas limites que votre code doit prévoir</h3>
<ul>
<li>Si le modèle <b>ne prédit aucun positif</b>, TP + FP = 0 et la precision n'est pas définie. On renvoie 0 par convention (ou on indique « pas de données »), jamais une erreur.</li>
<li>S'il <b>n'y a aucun positif réel</b>, le recall n'est pas défini.</li>
<li>Avec peu de positifs, une seule prédiction change beaucoup la métrique : indiquez combien d'exemples il y a.</li>
</ul>
<div class="callout"><b>Idée de QA :</b> c'est exactement le raisonnement sur les faux positifs et faux négatifs en test : une alerte qui se déclenche trop est ignorée (perd en precision) et un défaut non détecté arrive chez le client (perd en recall).</div>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>prf(y_true, y_pred)</code>. Avec <code>[1,1,1,0,0,0]</code> et <code>[1,1,0,1,0,0]</code> : TP=2, FP=1, FN=1, donc precision = recall = F1 = 2/3.</div>
`,
  quiz: [
    { q: "Un détecteur qui répond toujours « OK » a 99 % d'accuracy avec 1 % de défectueux. Quelle métrique révèle le problème ?", o: ["Recall (0 %)", "Accuracy", "Loss"], e: "Il ne trouve aucun vrai défaut ; son recall est donc 0." },
    { q: "Bloquer le compte d'un client innocent coûte très cher. Que privilégiez-vous ?", o: ["Precision", "Recall", "Aucune"], e: "Vous voulez que, quand vous bloquez, vous ayez presque toujours raison : peu de fausses alarmes." },
    { q: "Vous baissez le seuil de décision de 0,5 à 0,2. Que se passe-t-il généralement ?", o: ["Le recall monte et la precision baisse", "La precision monte et le recall baisse", "Rien ne change"], e: "Vous marquez plus de cas comme positifs : vous trouvez plus de défauts mais avec plus de fausses alarmes." },
  ],
});

tr("fr", "2-4", {
  body: `
<p class="lead">La question la plus importante de tout le ML : <b>est-ce que ça marchera sur des données jamais vues ?</b> Un modèle qui ne réussit que sur ce qu'il a mémorisé ne sert à rien. C'est pourquoi on divise les données <b>avant</b> d'entraîner.</p>

<h3>1. Image du quotidien : l'examen surprise</h3>
<p>Un étudiant apprend par cœur les 100 questions du livre. À un examen avec ces mêmes questions il a 10 ; à un autre avec des questions nouvelles, 4. Le premier examen ne mesure pas l'apprentissage, il mesure la mémoire. Avec les modèles, c'est pareil : il faut les évaluer avec des questions <b>qu'ils n'ont pas vues</b>.</p>

<h3>2. Les trois ensembles</h3>
<table>
<tr><th>Ensemble</th><th>À quoi il sert</th><th>Quand vous l'utilisez</th><th>Taille typique</th></tr>
<tr><td><b>Train</b></td><td>Le modèle apprend dessus</td><td>Pendant l'entraînement</td><td>70–80 %</td></tr>
<tr><td><b>Validation</b></td><td>Ajuster les décisions : learning rate, quand s'arrêter, quel modèle</td><td>Souvent pendant le développement</td><td>10–15 %</td></tr>
<tr><td><b>Test</b></td><td>La note finale, honnête</td><td><b>Une seule fois</b>, à la fin</td><td>10–15 %</td></tr></table>
<p>Si vous utilisez le test pour prendre des décisions, il cesse d'être un examen surprise : vous finissez par ajuster le modèle dessus sans vous en rendre compte.</p>

<h3>3. Exigences d'une bonne division</h3>
<ul>
<li><b>Aléatoire mais reproductible :</b> vous mélangez les données avec une <b>graine fixe</b> pour que quiconque obtienne la même division.</li>
<li><b>Sans chevauchement :</b> aucun exemple dans deux ensembles.</li>
<li><b>Sans perte :</b> train + validation = toutes les données.</li>
<li><b>Sans modifier les données d'origine.</b></li>
</ul>
<p>Avec 10 éléments et 20 % de validation : 8 pour entraîner et 2 pour valider. La taille se calcule avec <code>int(len(data) * val_frac)</code>.</p>

<h3>4. L'ennemi silencieux : la fuite de données (data leakage)</h3>
<p>Elle survient quand de l'information du test se glisse dans l'entraînement, et que le résultat paraît meilleur qu'il ne l'est. Exemples réels :</p>
<table>
<tr><th>Fuite</th><th>Exemple</th><th>Comment l'éviter</th></tr>
<tr><td><b>Doublons entre ensembles</b></td><td>La même question apparaît dans train et dans test</td><td>Dédoublonner <i>avant</i> de diviser</td></tr>
<tr><td><b>Normaliser avec tout le dataset</b></td><td>Calculer la moyenne en incluant aussi le test</td><td>Calculer les statistiques uniquement avec train</td></tr>
<tr><td><b>Données temporelles mélangées</b></td><td>Entraîner avec des données de juin pour « prédire » mai</td><td>Diviser par le temps : train = passé, test = futur</td></tr>
<tr><td><b>Un même utilisateur dans les deux</b></td><td>Des photos de la même personne dans train et test</td><td>Diviser par utilisateur, pas par photo</td></tr></table>
<div class="callout warn"><b>Signal d'alarme :</b> si votre modèle obtient 99 % sur un problème difficile, soupçonnez une fuite avant de fêter ça.</div>

<h3>5. Validation croisée (aperçu)</h3>
<p>Avec peu de données, une seule division est peu fiable. La <b>validation croisée</b> divise en k parties et fait tourner celle qui sert de validation ; on fait la moyenne des résultats. Elle est plus fiable, mais k fois plus chère.</p>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>split(data, val_frac, seed)</code>. Vérifiez qu'aucun élément n'est perdu ni répété et que la même graine donne toujours la même division.</div>
`,
  quiz: [
    { q: "Un collègue utilise le jeu de test pour choisir le meilleur learning rate. Quel est le problème ?", o: ["Le test n'est plus indépendant et la note finale est gonflée", "Aucun, c'est correct", "Qu'il utilise trop de données"], e: "Vous avez ajusté des décisions sur cet ensemble. Le test doit servir une seule fois, à la fin." },
    { q: "Votre modèle prédit avec 99 % de réussite un problème très difficile. Que soupçonnez-vous en premier ?", o: ["Une fuite de données", "Que c'est un génie", "Qu'il faut monter la temperature"], e: "Des résultats trop bons indiquent souvent des doublons ou de l'information filtrée." },
    { q: "Vous prédisez des pannes d'équipements avec 12 mois de données. Comment divisez-vous ?", o: ["Aléatoirement en mélangeant les dates", "On entraîne avec les premiers mois et on teste avec les derniers", "Seulement avec le dernier mois"], e: "Avec des données temporelles, le test doit être le futur par rapport au train." },
  ],
});

tr("fr", "2-5", {
  body: `
<p class="lead">Un modèle à forte capacité peut <b>mémoriser</b> les données d'entraînement au lieu d'apprendre la règle. Les techniques de régularisation sont la ceinture de sécurité contre cela.</p>

<h3>1. Image du quotidien : l'étudiant qui mémorise</h3>
<p>Apprendre chaque réponse par cœur donne 10 sur les exercices connus, et échoue au premier énoncé nouveau. Celui qui a compris le concept résout les deux. La régularisation pousse le modèle à <b>comprendre</b>, pas à mémoriser.</p>

<h3>2. À quoi ressemble l'overfitting</h3>
<table>
<tr><th>Époque</th><th>Loss d'entraînement</th><th>Loss de validation</th><th>Lecture</th></tr>
<tr><td>1</td><td>1,00</td><td>1,05</td><td>Il apprend</td></tr><tr><td>5</td><td>0,40</td><td>0,50</td><td>Il apprend bien</td></tr>
<tr><td><b>10</b></td><td>0,20</td><td><b>0,42</b></td><td><b>Meilleur moment</b></td></tr>
<tr><td>20</td><td>0,05</td><td>0,60</td><td>Il mémorise : la validation empire</td></tr></table>
<p>L'écart croissant entre les deux courbes est l'empreinte du surapprentissage.</p>

<h3>3. Les défenses, de la moins chère à la plus chère</h3>
<table>
<tr><th>Technique</th><th>Ce qu'elle fait</th><th>Analogie</th></tr>
<tr><td><b>Plus de données</b></td><td>Plus de variété : plus difficile de mémoriser</td><td>S'entraîner avec plus d'exercices différents</td></tr>
<tr><td><b>Modèle plus simple</b></td><td>Moins de capacité de mémorisation</td><td>Un petit cahier oblige à résumer</td></tr>
<tr><td><b>Early stopping</b></td><td>S'arrêter quand la validation cesse de s'améliorer</td><td>Arrêter de réviser quand on n'apprend plus</td></tr>
<tr><td><b>Régularisation L2</b></td><td>Pénalise les gros poids</td><td>Amende pour les solutions « extrêmes »</td></tr>
<tr><td><b>Dropout</b></td><td>Éteint des neurones au hasard pendant l'entraînement</td><td>S'entraîner avec une partie de l'équipe absente : personne ne peut dépendre d'un seul coéquipier</td></tr></table>

<h3>4. L2 avec des nombres</h3>
<p>On ajoute à la loss une pénalité pour les gros poids : <code>loss_totale = loss + λ · Σw²</code>. Avec une loss de base de 1,0, des poids <code>[1, 2]</code> et λ = 0,1 : <code>1,0 + 0,1·(1 + 4) = 1,5</code>. Si le modèle veut réduire la loss totale, il doit <b>garder des poids petits</b>, ce qui donne des fonctions plus lisses et moins ajustées au bruit.</p>

<h3>5. Early stopping avec des nombres</h3>
<p>Validation par époque : <code>[1.0, 0.8, 0.7, 0.75, 0.8, 0.9, 0.5]</code> avec <b>patience = 2</b>. La meilleure est l'époque 2 (0,7). Les époques 3 et 4 ne s'améliorent pas : on en est à 2 de suite sans amélioration, donc on s'arrête et on garde l'époque 2. <b>Même si l'époque 6 aurait donné 0,5</b>, on ne l'atteint jamais : c'est la contrepartie d'un arrêt précoce (et c'est pourquoi la patience ne doit pas être trop petite).</p>

<h3>6. Erreurs typiques</h3>
<ul>
<li><b>Régulariser sans diagnostiquer :</b> s'il y a de l'underfitting, régulariser aggrave tout.</li>
<li><b>Patience trop petite :</b> on s'arrête trop tôt à cause d'une oscillation normale.</li>
<li><b>Ne pas sauvegarder le meilleur modèle :</b> si vous vous arrêtez mais gardez le modèle de la dernière époque, vous avez perdu le bénéfice. Sauvegardez le checkpoint de la meilleure.</li>
<li><b>λ trop élevé :</b> les poids sont écrasés et le modèle n'apprend pas.</li>
</ul>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>l2_loss</code> et <code>early_stop_epoch</code>. Contrôlez le second avec la séquence ci-dessus : il doit renvoyer 2.</div>
`,
  quiz: [
    { q: "La loss d'entraînement continue de baisser ; celle de validation monte depuis 5 époques. Quelle technique convient ?", o: ["Early stopping", "Monter le learning rate", "Supprimer des données de validation"], e: "Il détecte que la validation empire et garde le meilleur point." },
    { q: "Qu'est-ce que la régularisation L2 pénalise ?", o: ["Les gros poids", "Les gros datasets", "Les longues époques"], e: "Elle ajoute λ·Σw² à la loss." },
    { q: "Vous appliquez un λ énorme et le modèle n'apprend rien. Que s'est-il passé ?", o: ["Les poids ont été écrasés vers 0 : underfitting", "Overfitting", "Fuite de données"], e: "Trop de régularisation empêche d'ajuster même les données d'entraînement." },
  ],
});

tr("fr", "2-6", {
  body: `
<p class="lead">Dans l'apprentissage <b>non supervisé</b>, il n'y a pas de bonnes réponses : vous donnez des données sans étiquettes et l'algorithme cherche une <b>structure</b> par lui-même. C'est l'outil pour explorer, segmenter et trouver l'inhabituel.</p>

<h3>1. Image du quotidien : ranger un tiroir de chaussettes</h3>
<p>Personne ne vous a dit quels groupes existent. Vous videz le tiroir et regroupez par ressemblance : les noires ensemble, les de sport à part… C'est du <b>clustering</b>. K-means fait la même chose avec des nombres : il regroupe les points proches.</p>

<h3>2. K-means, pas à pas avec des nombres</h3>
<p>Quatre points dans un plan : <code>(0,0), (0,1), (10,10), (10,11)</code>. On demande <b>k = 2 groupes</b> et on place deux centres initiaux en <code>(0,0)</code> et <code>(10,10)</code>.</p>
<div class="flow">
  <div class="step"><b>1. Assigner</b>Chaque point va au centre le plus proche</div><div class="arrow">→</div>
  <div class="step"><b>2. Déplacer</b>Chaque centre passe à la moyenne de ses points</div><div class="arrow">→</div>
  <div class="step"><b>3. Répéter</b>Jusqu'à ce que les centres ne bougent plus</div>
</div>
<table>
<tr><th>Groupe</th><th>Points assignés</th><th>Nouveau centre (moyenne)</th></tr>
<tr><td>A</td><td>(0,0), (0,1)</td><td><b>(0 ; 0,5)</b></td></tr>
<tr><td>B</td><td>(10,10), (10,11)</td><td><b>(10 ; 10,5)</b></td></tr></table>
<p>C'est déjà stable : répéter ne change rien. C'est ce que calcule votre fonction <code>kmeans_step</code> en une itération.</p>

<h3>3. Cas réels</h3>
<table>
<tr><th>Application</th><th>Ce que vous regroupez</th></tr>
<tr><td>Segmentation de clients</td><td>Des utilisateurs par habitudes d'usage</td></tr>
<tr><td>Logs et télémétrie</td><td>Des motifs de comportement réseau ; le petit groupe éloigné est un candidat à l'<b>anomalie</b></td></tr>
<tr><td>Compression</td><td>Réduire les couleurs d'une image à k représentants</td></tr>
<tr><td>Exploration de datasets de texte</td><td>Regrouper des documents par thème avec des embeddings</td></tr></table>

<h3>4. Limites (importantes pour ne pas se tromper)</h3>
<ul>
<li><b>Il faut choisir k :</b> l'algorithme ne le découvre pas. On essaie plusieurs valeurs et on inspecte le résultat.</li>
<li><b>L'initialisation compte :</b> des centres initiaux différents peuvent donner des groupes différents. On répète plusieurs fois.</li>
<li><b>Il suppose des groupes « ronds » et de taille voisine :</b> il échoue avec des formes allongées ou très inégales.</li>
<li><b>Sensible à l'échelle :</b> une caractéristique à grandes valeurs domine la distance. Standardisez avant (leçon 1-4).</li>
<li><b>Groupe vide :</b> si aucun point n'est assigné à un centre, il n'y a pas de moyenne à calculer. On garde le centre (comme dans l'exercice) ou on le réinitialise.</li>
</ul>
<div class="callout warn"><b>Attention :</b> l'algorithme renvoie toujours k groupes, même si les données n'ont pas de structure. Que des clusters existent ne signifie pas qu'ils soient <i>significatifs</i> : il faut les interpréter avec quelqu'un qui connaît le domaine.</div>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>kmeans_step</code>. Avec les points ci-dessus, il doit renvoyer les centres <code>[[0, 0.5], [10, 10.5]]</code>.</div>
`,
  quiz: [
    { q: "Quelle différence fondamentale y a-t-il entre supervisé et non supervisé ?", o: ["Les données n'ont pas d'étiquettes dans le second", "Le non supervisé utilise plus de données", "Le supervisé n'a pas besoin d'entraînement"], e: "En non supervisé, vous cherchez une structure sans bonnes réponses." },
    { q: "Dans k-means, que faites-vous à l'étape « déplacer » ?", o: ["Je supprime les points éloignés", "Je place chaque centre à la moyenne de ses points assignés", "J'ajoute un nouveau groupe"], e: "Chaque centroïde est recalculé comme la moyenne de son groupe." },
    { q: "Une caractéristique va de 0 à 1 et une autre de 0 à 100 000. Que faites-vous avant k-means ?", o: ["Standardiser", "Rien", "Supprimer la première"], e: "Sans standardisation, celle à grande échelle domine les distances." },
  ],
});

tr("fr", "2-7", {
  body: `
<p class="lead">Un <b>réseau de neurones</b> est une pile des couches que vous connaissez déjà (matrice + biais), avec une petite fonction non linéaire entre elles. Cette fonction transforme une calculatrice linéaire en quelque chose de capable d'apprendre des motifs complexes.</p>

<h3>1. Image du quotidien : une équipe de relecteurs</h3>
<p>Pour décider d'accorder un crédit, plusieurs relecteurs regardent les mêmes données, chacun se concentrant sur autre chose (revenus, dettes, ancienneté). Un coordinateur combine leurs avis. Chaque relecteur est un <b>neurone</b> ; l'ensemble des relecteurs, une <b>couche</b> ; le coordinateur, la couche suivante.</p>

<h3>2. Un neurone, en une ligne</h3>
<pre><code>sortie = activation( entrée · poids + biais )</code></pre>
<p>C'est ce que vous faisiez déjà avec <code>layer(x, W, b)</code>, plus une <b>activation</b>.</p>

<h3>3. L'activation ReLU et pourquoi elle est indispensable</h3>
<p><code>ReLU(z) = max(0, z)</code> : elle laisse passer le positif et annule le négatif. Cela semble trivial, mais sans elle, empiler des couches ne sert à rien : <b>deux transformations linéaires successives équivalent à une seule</b> (multiplier par A puis par B, c'est multiplier par A·B). La non-linéarité permet d'apprendre des courbes, des angles et des relations complexes.</p>

<h3>4. Un forward pass complet avec des nombres</h3>
<p>Réseau de 2 entrées → 2 neurones cachés → 1 sortie, avec <code>x = [1, −1]</code> :</p>
<table>
<tr><th>Étape</th><th>Calcul</th><th>Résultat</th></tr>
<tr><td>Couche 1 : <code>x @ W1 + b1</code></td><td><code>W1 = [[1,0],[0,1]]</code>, <code>b1 = [0,0]</code></td><td><code>[1, −1]</code></td></tr>
<tr><td>ReLU</td><td>annule les négatifs</td><td><code>[1, 0]</code></td></tr>
<tr><td>Couche 2 : <code>h @ W2 + b2</code></td><td><code>W2 = [[2],[3]]</code>, <code>b2 = [1]</code></td><td><code>1·2 + 0·3 + 1 = </code><b>3</b></td></tr></table>
<p>C'est la sortie du modèle pour cette entrée. <b>Forward pass</b> = calculer la sortie de l'entrée vers la sortie.</p>

<h3>5. « Profond » et échelle</h3>
<p>« Deep learning » signifie beaucoup de couches. Chaque couche extrait des caractéristiques plus abstraites : dans une image, bords → formes → objets. Un LLM empile des dizaines de blocs (attention + réseau feed-forward) avec des milliards de paramètres, mais chaque pièce est ce que vous venez de calculer.</p>

<h3>6. Ce dont un réseau a besoin pour bien fonctionner</h3>
<table>
<tr><th>Ingrédient</th><th>Pourquoi</th></tr>
<tr><td>Assez de données</td><td>Beaucoup de paramètres peuvent mémoriser avec peu d'exemples</td></tr>
<tr><td>Entrées standardisées</td><td>Évite que certaines caractéristiques dominent</td></tr>
<tr><td>Initialisation raisonnable</td><td>Des poids tous égaux ou énormes bloquent l'apprentissage</td></tr>
<tr><td>Learning rate adapté</td><td>C'est l'hyperparamètre le plus sensible</td></tr></table>

<h3>7. Erreurs typiques</h3>
<ul>
<li><b>Oublier l'activation entre les couches :</b> le réseau se comporte comme une seule couche linéaire.</li>
<li><b>Appliquer ReLU à la dernière couche d'une régression :</b> cela empêcherait de prédire des valeurs négatives.</li>
<li><b>Erreurs de forme</b> entre couches : la sortie de l'une doit correspondre à l'entrée de la suivante.</li>
<li><b>Croire que plus gros est meilleur :</b> avec peu de données, un petit réseau gagne souvent.</li>
</ul>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>relu</code> et <code>mlp_forward</code>. Avec le réseau ci-dessus et <code>x = [1, −1]</code>, le résultat doit être <code>[3.0]</code>.</div>
`,
  quiz: [
    { q: "Que se passe-t-il si vous retirez l'activation entre deux couches linéaires ?", o: ["Elles se comportent comme une seule couche linéaire", "Le modèle apprend plus vite", "Le nombre de paramètres augmente"], e: "Multiplier par deux matrices successives équivaut à multiplier par leur produit." },
    { q: "ReLU appliquée à [1, −1] donne…", o: ["[1, −1]", "[1, 0]", "[0, 1]"], e: "Elle laisse passer le positif et annule le négatif." },
    { q: "Vous prédisez des températures qui peuvent être négatives. Où NE mettez-vous PAS ReLU ?", o: ["Dans la couche de sortie", "Dans les couches cachées", "Nulle part"], e: "Elle annulerait les valeurs négatives que vous devez pouvoir prédire." },
  ],
});

tr("fr", "2-8", {
  body: `
<p class="lead">La <b>backpropagation</b> est l'algorithme qui calcule combien chaque paramètre a contribué à l'erreur, pour pouvoir tous les corriger à la fois. C'est la règle de la chaîne appliquée vers l'arrière. Vous n'aurez pas à l'écrire au travail (PyTorch le fait), mais le comprendre une fois en ôte le mystère.</p>

<h3>1. Image du quotidien : répartir la faute dans une chaîne de production</h3>
<p>Une usine à trois postes produit une pièce défectueuse. Pour savoir qui corriger, vous remontez <b>à l'envers</b> depuis le défaut : combien a contribué le dernier poste ? Et le précédent, compte tenu de ce qu'il a reçu ? Chaque poste reçoit une part proportionnelle de la responsabilité.</p>

<h3>2. Le réseau minimal</h3>
<pre><code>h = w1 · x          (couche 1)
a = ReLU(h)         (activation)
ŷ = w2 · a          (couche 2)
L = (ŷ − y)²        (erreur)</code></pre>

<h3>3. Forward avec des nombres : <code>w1=0,5, w2=1,5, x=2, y=1</code></h3>
<table>
<tr><th>Variable</th><th>Calcul</th><th>Valeur</th></tr>
<tr><td>h</td><td>0,5 · 2</td><td>1,0</td></tr><tr><td>a</td><td>ReLU(1,0)</td><td>1,0</td></tr>
<tr><td>ŷ</td><td>1,5 · 1,0</td><td>1,5</td></tr><tr><td>L</td><td>(1,5 − 1)²</td><td>0,25</td></tr></table>

<h3>4. Backward : de la loss vers les poids</h3>
<table>
<tr><th>Gradient</th><th>Comment</th><th>Valeur</th></tr>
<tr><td>dL/dŷ</td><td>2(ŷ − y) = 2 · 0,5</td><td>1,0</td></tr>
<tr><td><b>dL/dw2</b></td><td>dL/dŷ · a = 1,0 · 1,0</td><td><b>1,0</b></td></tr>
<tr><td>dL/da</td><td>dL/dŷ · w2 = 1,0 · 1,5</td><td>1,5</td></tr>
<tr><td>dL/dh</td><td>dL/da · (h &gt; 0 ? 1 : 0)</td><td>1,5</td></tr>
<tr><td><b>dL/dw1</b></td><td>dL/dh · x = 1,5 · 2</td><td><b>3,0</b></td></tr></table>
<p>Lecture : augmenter <code>w1</code> accroîtrait l'erreur à raison de 3 par unité ; augmenter <code>w2</code>, à raison de 1. Pour la réduire, les deux doivent <b>baisser</b>. Le gradient de w1 est plus grand parce que son effet se propage tout au long de la chaîne.</p>

<h3>5. Comment vérifier que vous avez bien fait : le gradient checking</h3>
<p>Calculez le gradient numérique en bougeant chaque poids d'un millième et en observant de combien L change : on obtient 3,0 et 1,0, les mêmes que le calcul analytique. S'ils coïncident, votre backprop est correcte. C'est un test automatique avec oracle, dans le style de ceux que vous écrivez en QA.</p>

<h3>6. Ce que PyTorch fait pour vous</h3>
<p>PyTorch construit un graphe de chaque opération du forward et, quand on appelle <code>loss.backward()</code>, parcourt ce graphe à l'envers en appliquant automatiquement la règle de la chaîne. C'est ce qu'on appelle <b>autograd</b>. Vous n'écrivez que le forward.</p>

<h3>7. Problèmes connus des réseaux profonds</h3>
<ul>
<li><b>Gradients qui s'évanouissent :</b> en multipliant de nombreux nombres inférieurs à 1, le gradient arrive presque à 0 aux premières couches et elles n'apprennent pas. Les connexions résiduelles et ReLU aident.</li>
<li><b>Gradients qui explosent :</b> le cas inverse. On l'atténue en écrêtant le gradient (<i>gradient clipping</i>).</li>
<li><b>ReLU « mortes » :</b> si un neurone reste toujours négatif, son gradient est 0 et il cesse d'apprendre.</li>
</ul>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>loss</code> et <code>grads</code>. Avec <code>(0,5, 1,5, 2, 1)</code>, vous devez obtenir <code>dw1 = 3,0</code> et <code>dw2 = 1,0</code>, et le test les confronte au calcul numérique.</div>
`,
  quiz: [
    { q: "Quelle règle mathématique applique la backpropagation ?", o: ["Règle de la chaîne", "Théorème de Bayes", "Loi des grands nombres"], e: "Elle multiplie les effets le long de la chaîne d'opérations, de l'arrière vers l'avant." },
    { q: "Que fait loss.backward() dans PyTorch ?", o: ["Calcule les gradients de tous les paramètres", "Met à jour les poids", "Évalue le modèle"], e: "Il ne fait que calculer les gradients. La mise à jour des poids, c'est optimizer.step()." },
    { q: "Un réseau profond n'apprend pas dans ses premières couches parce que le gradient y arrive presque à 0. Comment s'appelle le problème ?", o: ["Gradients qui s'évanouissent", "Overfitting", "Data leakage"], e: "On multiplie de nombreux facteurs inférieurs à 1 et le signal s'éteint." },
  ],
});

tr("fr", "2-9", {
  body: `
<p class="lead"><b>PyTorch</b> est la bibliothèque avec laquelle on entraîne presque tous les modèles modernes. Elle automatise deux choses fastidieuses : calculer les gradients et exécuter sur GPU. <b>La boucle d'entraînement est toujours la même</b>, d'un neurone à un LLM.</p>

<h3>1. Image du quotidien : un coach de salle de sport</h3>
<p>À chaque série : (1) vous faites l'exercice, (2) le coach mesure comment vous l'avez fait, (3) il vous dit quoi corriger, (4) vous ajustez la posture. Vous répétez des centaines de fois. C'est ainsi qu'on entraîne un modèle :</p>
<div class="flow">
  <div class="step"><b>1. Forward</b><code>pred = model(x)</code></div><div class="arrow">→</div>
  <div class="step"><b>2. Loss</b><code>loss = loss_fn(pred, y)</code></div><div class="arrow">→</div>
  <div class="step"><b>3. Backward</b><code>loss.backward()</code></div><div class="arrow">→</div>
  <div class="step"><b>4. Mettre à jour</b><code>optimizer.step()</code></div>
</div>
<p>Et avant chaque itération : <code>optimizer.zero_grad()</code>.</p>

<h3>2. Pourquoi zero_grad() existe</h3>
<p>PyTorch <b>accumule</b> les gradients : chaque <code>backward()</code> s'ajoute à ce qui existait. C'est utile dans certains cas avancés, mais par défaut cela ferait que les gradients de l'itération précédente contamineraient l'actuelle. C'est pourquoi on remet à zéro avant chaque pas. <b>L'oublier est l'un des bugs silencieux les plus typiques</b> : le modèle s'entraîne, mais mal.</p>

<h3>3. Tenseurs</h3>
<p>Un <b>tenseur</b> est comme un tableau NumPy qui peut vivre sur GPU et se souvenir de la façon dont il a été calculé pour dériver. Même vocabulaire de formes et d'axes que vous maîtrisez déjà.</p>
<pre><code>device = "mps" if torch.backends.mps.is_available() else "cuda" if torch.cuda.is_available() else "cpu"
x = torch.linspace(-1, 1, 100).unsqueeze(1)    # (100, 1)
y = 2 * x + 1</code></pre>
<p>Sur un Mac Apple Silicon, l'accélérateur s'appelle <code>"mps"</code>.</p>

<h3>4. La boucle complète (laboratoire)</h3>
<pre><code>model = nn.Linear(1, 1)
opt = torch.optim.SGD(model.parameters(), lr=0.1)
for epoch in range(200):
    pred = model(x)
    loss = nn.functional.mse_loss(pred, y)
    opt.zero_grad()
    loss.backward()
    opt.step()
print(model.weight.item(), model.bias.item())   # ≈ 2 et ≈ 1</code></pre>
<p>Même problème que la leçon 2-1, mais PyTorch fait le calcul des gradients.</p>

<h3>5. Ce qu'il y a dans optimizer.step()</h3>
<p>En SGD, pour chaque paramètre : <code>valeur ← valeur − lr · grad</code>. L'exercice vous fait écrire cet optimiseur minimal pour en ôter le mystère. Avec un paramètre de valeur 1,0, un gradient de 2,0 et lr 0,1 : <code>1,0 − 0,1·2,0 = 0,8</code>. Des optimiseurs comme <b>Adam</b> ajoutent une « mémoire » des gradients passés pour adapter le pas, et c'est le plus utilisé aujourd'hui.</p>

<h3>6. Vocabulaire qui reviendra constamment</h3>
<table>
<tr><th>Terme</th><th>Signification</th></tr>
<tr><td><b>Époque</b></td><td>Un passage complet sur toutes les données</td></tr>
<tr><td><b>Batch</b></td><td>Groupe d'exemples traités en un pas</td></tr>
<tr><td><b>Pas (step)</b></td><td>Un forward + backward + mise à jour</td></tr>
<tr><td><b>Checkpoint</b></td><td>Copie sauvegardée du modèle à un instant donné</td></tr>
<tr><td><b>model.train() / model.eval()</b></td><td>Active ou désactive des comportements comme le dropout</td></tr></table>

<h3>7. Erreurs typiques</h3>
<ul>
<li><b>Oublier <code>zero_grad()</code>.</b></li>
<li><b>Oublier <code>model.eval()</code> à l'évaluation</b> (le dropout reste actif) ou <code>torch.no_grad()</code> (consomme de la mémoire).</li>
<li><b>Données et modèle sur des appareils différents</b> (l'un sur CPU, l'autre sur GPU).</li>
<li><b>Mélanger <code>loss</code> comme tenseur et comme nombre :</b> pour enregistrer, utilisez <code>loss.item()</code>.</li>
</ul>
<div class="callout"><b>Dans l'exercice</b>, vous compléterez <code>zero_grad()</code> et <code>step()</code> d'un optimiseur minimal. Vérifiez qu'après <code>zero_grad</code>, un <code>step</code> ne déplace pas le paramètre.</div>
`,
  quiz: [
    { q: "Vous oubliez optimizer.zero_grad() à chaque itération. Que se passe-t-il ?", o: ["Les gradients s'accumulent d'une itération à l'autre et l'entraînement tourne mal", "Le modèle n'apprend rien du tout", "Erreur immédiate"], e: "Il n'échoue pas avec une erreur, ce qui est justement dangereux : il s'entraîne, mais avec des gradients contaminés." },
    { q: "Que fait loss.backward() ?", o: ["Calcule les gradients", "Met à jour les poids", "Calcule la loss"], e: "La mise à jour est faite par optimizer.step()." },
    { q: "Vous évaluez le modèle et les résultats varient d'une exécution à l'autre avec les mêmes données. Qu'avez-vous probablement oublié ?", o: ["model.eval() pour désactiver le dropout", "Monter le learning rate", "Plus d'époques"], e: "Avec le dropout actif, chaque passage éteint des neurones différents." },
  ],
});

tr("fr", "2-10", {
  title: "Projet intégrateur du Bloc 2 : entraîner et évaluer honnêtement",
  body: `
<p class="lead">L'objectif du bloc est atteint quand vous pouvez <b>entraîner un modèle et démontrer, preuves à l'appui, qu'il fonctionne vraiment</b>. Ce projet réunit toutes les leçons.</p>

<h3>Le scénario</h3>
<p>Vous avez de la télémétrie de 2 000 équipements réseau avec 6 caractéristiques (température moyenne, redémarrages, erreurs par heure…) et une étiquette « en panne dans les 24 h suivantes ». Seuls <b>5 %</b> sont tombés en panne. Vous devez construire un détecteur de pannes et décider s'il est prêt à l'emploi.</p>

<h3>Étapes du projet</h3>
<table>
<tr><th>#</th><th>Ce que vous faites</th><th>Leçon</th></tr>
<tr><td>1</td><td>Vous chargez les données avec Pandas, regardez les nuls et la distribution de chaque colonne</td><td>1-5, 1-7</td></tr>
<tr><td>2</td><td>Vous divisez en train / validation / test <b>par le temps</b> (sans fuite) avec une graine fixe</td><td>2-4</td></tr>
<tr><td>3</td><td>Vous standardisez en utilisant <b>uniquement</b> la moyenne et l'écart-type de train</td><td>1-4, 2-4</td></tr>
<tr><td>4</td><td>Vous établissez la référence : « jamais de panne » et mesurez precision/recall</td><td>2-0, 2-3</td></tr>
<tr><td>5</td><td>Vous entraînez une régression logistique et un petit réseau avec PyTorch</td><td>2-2, 2-7, 2-9</td></tr>
<tr><td>6</td><td>Vous tracez les courbes de train et validation ; appliquez l'early stopping si besoin</td><td>1-7, 2-5</td></tr>
<tr><td>7</td><td>Vous ajustez le seuil de décision selon le coût de chaque erreur</td><td>2-3</td></tr>
<tr><td>8</td><td>Vous évaluez <b>une seule fois</b> sur le test et rapportez precision, recall et F1</td><td>2-3, 2-4</td></tr>
<tr><td>9</td><td>Vous essayez de regrouper les pannes avec k-means pour voir s'il existe des types de panne</td><td>2-6</td></tr></table>

<h3>Ce que doit répondre votre rapport</h3>
<ul>
<li>Le modèle améliore-t-il la référence sur la métrique choisie, et de combien ?</li>
<li>Y a-t-il de l'overfitting ? Montrez les courbes.</li>
<li>Quel seuil choisissez-vous et pourquoi (coût d'une panne non détectée face à une fausse alarme) ?</li>
<li>Qu'est-ce que vous ne <b>savez pas</b> encore ? (Honnêteté sur les limites : peu d'échantillons de panne, une seule période, etc.)</li>
</ul>
<div class="callout warn"><b>Pièges à éviter :</b> utiliser l'accuracy comme métrique, mélanger les dates en divisant, standardiser avec tout le dataset, regarder le test pour choisir le seuil, et ne rapporter que le meilleur de plusieurs essais sans dire combien vous en avez fait.</div>
<div class="callout ok"><b>Ce projet démontre ce que cherchent les recruteurs :</b> que vous savez évaluer un modèle sans vous tromper vous-même. Publiez-le sur GitHub avec le rapport comme README.</div>
`,
  quiz: [
    { q: "Votre modèle améliore la référence de 0 % à 55 % de recall en test, mais vous avez dû essayer 40 configurations. Que devez-vous rapporter ?", o: ["Seulement le meilleur résultat", "Le meilleur résultat en indiquant que vous avez essayé 40 configurations", "Rien, c'est une information interne"], e: "Essayer plusieurs fois et garder le meilleur gonfle la note. Il faut le déclarer." },
    { q: "Avec quelles données calculez-vous la moyenne pour standardiser ?", o: ["Avec tout le dataset", "Uniquement avec train", "Uniquement avec test"], e: "Utiliser le test dans le calcul est une fuite de données." },
  ],
});
