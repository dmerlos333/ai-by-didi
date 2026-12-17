// French translation, block F (fundamentals)
tr("fr", "F-1", {
  body: `
<p class="lead">Si vous ne retenez qu'une idée de cette leçon : <b>la programmation classique consiste à écrire les règles ; l'IA moderne consiste à laisser le système découvrir les règles à partir d'exemples.</b></p>

<h3>1. Le problème que la programmation classique ne résout pas</h3>
<p>Imaginez que vous deviez écrire un programme qui détecte si un e-mail est un spam. En programmation classique, vous écrivez les règles à la main :</p>
<pre><code>si l'objet contient "VOUS AVEZ GAGNÉ UN PRIX" → spam
si l'expéditeur n'est pas dans vos contacts et qu'il y a un lien → spam</code></pre>
<p>Ça marche quelques semaines. Ensuite les spammeurs écrivent « V0US AVEZ G4GNÉ un pr1x » et vos règles échouent. Chaque nouvelle astuce exige une nouvelle règle, et vous n'en finissez jamais.</p>
<p>Imaginez maintenant l'approche inverse : vous montrez au système <b>100 000 e-mails déjà étiquetés</b> spam ou non-spam, et il détermine seul quels motifs les distinguent. Quand une nouvelle astuce apparaît, vous le réentraînez avec de nouveaux exemples. C'est l'idée de l'IA moderne.</p>

<div class="compare">
  <div><b>Programmation classique</b><br>Entrée + <b>règles</b> → sortie<br><span class="muted">Vous écrivez les règles. Idéal quand elles sont claires : calculer un impôt, trier une liste.</span></div>
  <div><b>Machine learning</b><br>Entrée + <b>sorties correctes</b> → le système <b>apprend les règles</b><br><span class="muted">Idéal quand les règles sont impossibles à écrire : reconnaître un visage, comprendre une phrase, détecter une panne dans un signal.</span></div>
</div>

<h3>2. Les termes qu'on confond : IA, ML, Deep Learning, IA générative</h3>
<p>Ce sont des cercles qui s'emboîtent :</p>
<div class="nest">Intelligence Artificielle <small>Toute technique qui donne à une machine l'apparence de l'intelligence. Inclut d'anciens systèmes à base de règles.</small>
  <div class="nest">Machine Learning <small>La machine apprend à partir de données plutôt que de suivre des règles écrites à la main. Ex. : prédire le prix d'une maison, détecter la fraude.</small>
    <div class="nest">Deep Learning <small>ML avec des réseaux de neurones à de nombreuses couches. Ex. : reconnaître des images, transcrire la voix.</small>
      <div class="nest">IA générative et LLM <small>Deep learning qui <b>crée</b> du contenu nouveau : texte, images, code. Ex. : ChatGPT, Claude, Llama.</small></div>
    </div>
  </div>
</div>
<p>Aujourd'hui, quand on dit « IA », on parle presque toujours du plus petit cercle. Ce cours parcourt les quatre, de l'extérieur vers l'intérieur, et vous mène jusqu'à construire des systèmes avec le dernier.</p>

<h3>3. Les trois types d'apprentissage</h3>
<table>
<tr><th>Type</th><th>Ce qu'il reçoit</th><th>Exemple réel</th></tr>
<tr><td><b>Supervisé</b></td><td>Des exemples avec la bonne réponse</td><td>Photos étiquetées « chat » ou « chien » ; tickets étiquetés « urgent » ou « normal »</td></tr>
<tr><td><b>Non supervisé</b></td><td>Des données sans étiquettes ; il cherche une structure</td><td>Regrouper des clients aux habitudes proches ; trouver des motifs inhabituels dans des logs</td></tr>
<tr><td><b>Par renforcement</b></td><td>Une récompense après avoir agi</td><td>Un robot qui apprend à marcher ; un modèle qui progresse en résolvant des problèmes de maths et reçoit un point s'il réussit</td></tr>
</table>

<h3>4. Des exemples que vous utilisez déjà sans le savoir</h3>
<ul>
<li><b>Votre iPhone</b> se déverrouille avec le visage (vision par ordinateur), corrige le texte pendant la frappe (modèle de langage) et regroupe les photos par personne (non supervisé).</li>
<li><b>Un réseau mobile</b> utilise des modèles pour prédire la congestion et détecter les cellules au comportement anormal.</li>
<li><b>Une banque</b> détecte les paiements suspects en quelques millisecondes.</li>
<li><b>Un assistant de chat</b> répond aux questions, résume des documents et écrit du code.</li>
</ul>

<div class="callout"><b>À retenir :</b> l'IA ne « pense » pas et ne « comprend » pas comme une personne. C'est un système statistique qui a appris des motifs à partir d'énormément d'exemples. C'est pourquoi elle est très puissante et peut aussi échouer de façon surprenante. Cette tension explique l'existence des ingénieurs qualité de l'IA, le profil visé par ce cours.</div>
`,
  quiz: [
    { q: "Vous voulez détecter si une image contient un chat. Pourquoi le ML est-il généralement préférable à des règles écrites à la main ?", o: ["Parce qu'il est impossible de décrire avec des règles exactes tous les pixels de tous les chats", "Parce que le ML n'a pas besoin de données", "Parce que les règles sont plus lentes"], e: "Les règles échoueraient avec une autre race, un autre éclairage ou un autre angle. Avec des exemples, le modèle apprend des motifs que vous ne sauriez pas écrire." },
    { q: "Un modèle reçoit 50 000 e-mails étiquetés spam ou non-spam. De quel type d'apprentissage s'agit-il ?", o: ["Supervisé", "Non supervisé", "Par renforcement"], e: "Chaque exemple vient avec la bonne réponse (l'étiquette) : c'est la définition de l'apprentissage supervisé." },
  ],
});

tr("fr", "F-2", {
  body: `
<p class="lead">Un LLM (Large Language Model) est un réseau de neurones géant entraîné pour une seule tâche : <b>à partir d'un texte, prédire le fragment de texte suivant</b>. De cette tâche très simple découle presque tout ce que vous voyez dans un chat d'IA.</p>

<h3>1. L'exemple qui explique tout</h3>
<p>On donne au modèle le début d'une phrase :</p>
<pre><code>"La capitale de la France est"</code></pre>
<p>Le modèle ne « cherche pas la réponse » dans une base de données. Il calcule <b>une probabilité pour chaque token suivant possible</b> de son vocabulaire. Un résultat typique :</p>
<div class="widget" data-widget="temp"></div>
<p>Le modèle en choisit un (normalement l'un des plus probables), l'ajoute au texte et recommence avec la phrase allongée : <code>"La capitale de la France est Paris"</code> → que vient-il maintenant ? Probablement un point. C'est ainsi, <b>token après token</b>, que se construisent des réponses entières. Ce type de modèle est dit <b>autorégressif</b>.</p>
<p>Essayez le simulateur : avec une <b>temperature</b> basse, le modèle dit presque toujours « Paris » ; avec une temperature haute, il dit parfois « Lyon » ou « une ». La temperature contrôle la variété (et le risque) que vous acceptez.</p>

<h3>2. Qu'est-ce qu'un token ?</h3>
<p>Le modèle ne lit ni lettres ni mots entiers. Il lit des <b>tokens</b> : des morceaux de texte, souvent des mots ou des parties de mots. Chaque token est un nombre entier dans un vocabulaire d'environ 30 000 à 200 000 éléments.</p>
<pre><code>"Désormais"  → ["Dés", "ormais"]                (2 tokens)
"cat"        → ["cat"]                            (1 token)</code></pre>
<p>Pourquoi c'est important : le <b>coût</b> et la <b>limite de mémoire</b> d'un LLM se mesurent en tokens, pas en mots. En règle approximative, 1 000 tokens valent environ 700 mots en anglais. En français et en espagnol, on en dépense un peu plus.</p>

<h3>3. Comment peut-il si bien prédire ?</h3>
<p>Pendant l'entraînement, le modèle a lu une fraction énorme d'internet, de livres et de code : des billions de tokens. Sur chaque extrait, il a fait le même test : cacher le mot suivant, le deviner et se corriger en cas d'erreur. Pour réussir de façon constante sur des textes aussi variés, le modèle a dû apprendre, comme effet secondaire, <b>la grammaire, des faits, des styles et des schémas de raisonnement</b>. Personne ne lui a enseigné « la capitale de la France » comme une règle : elle est apparue assez souvent dans des contextes différents.</p>

<h3>4. Les pièces à connaître</h3>
<table>
<tr><th>Concept</th><th>Ce que c'est</th><th>Pourquoi c'est important</th></tr>
<tr><td><b>Paramètres</b></td><td>Les « cadrans » internes que le modèle a réglés pendant l'entraînement. Un modèle « 7B » en a 7 milliards.</td><td>Plus de paramètres donne en général plus de capacité, mais aussi plus de mémoire et de coût. Un modèle 7B en 16 bits occupe environ 14 Go.</td></tr>
<tr><td><b>Fenêtre de contexte</b></td><td>Combien de tokens il peut « voir » à la fois (votre question + l'historique + des documents).</td><td>Si le texte est plus long, le modèle ne voit pas l'excédent. C'est sa mémoire de travail.</td></tr>
<tr><td><b>Poids</b></td><td>Les valeurs des paramètres, stockées dans des fichiers.</td><td>Télécharger un modèle « ouvert », c'est télécharger ses poids.</td></tr>
<tr><td><b>Temperature</b></td><td>Contrôle le hasard dans le choix du token suivant.</td><td>0 = très stable et reproductible, utile pour les tests. Élevée = créatif mais moins fiable.</td></tr>
</table>

<h3>5. Ce qu'un LLM fait bien et ce qu'il fait mal</h3>
<div class="compare">
<div class="callout ok"><b>Très bon pour</b><ul><li>Résumer, reformuler, traduire</li><li>Extraire des données d'un texte désordonné</li><li>Écrire et expliquer du code</li><li>Classer du texte (urgent / normal)</li><li>Discuter de documents que vous lui donnez</li></ul></div>
<div class="callout warn"><b>Faible ou dangereux pour</b><ul><li><b>Halluciner</b> : inventer des données sur un ton assuré</li><li>L'arithmétique longue sans outils</li><li>Les informations postérieures à son entraînement</li><li>Les données privées qu'il n'a jamais vues</li><li>Répéter exactement la même réponse (il est probabiliste)</li></ul></div>
</div>
<p><b>Pourquoi il hallucine :</b> le modèle est entraîné à produire un texte <i>plausible</i>, pas un texte <i>vrai</i>. S'il ne sait pas quelque chose, la suite la plus plausible est souvent une réponse qui a l'air d'une réponse. Presque tout ce que vous verrez dans le cours (RAG, évaluation, garde-fous) existe pour maîtriser ce problème.</p>

<div class="callout"><b>Exemple de la vie réelle :</b> un opérateur télécoms met en place un chatbot pour répondre aux questions sur les modems. Tel quel, le LLM répond avec assurance en donnant des étapes pour un modèle de modem qui n'existe pas. Avec le <b>RAG</b> (leçon 5), vous lui fournissez le vrai manuel et exigez qu'il ne réponde qu'avec lui. Avec l'<b>évaluation</b> (bloc 5), vous vérifiez avec une batterie de questions qu'il n'invente pas. C'est cela, le métier.</div>
`,
  quiz: [
    { q: "Le modèle finit de générer « La capitale de la France est Paris ». Comment a-t-il fait ?", o: ["Il a prédit des tokens un par un, chaque fois en fonction de tout le texte précédent", "Il a cherché la réponse dans une base de données de capitales", "Il a exécuté une règle écrite pour la France"], e: "Un LLM pur génère token après token. Il ne consulte pas de base de données, sauf si vous lui en branchez une (RAG, outils)." },
    { q: "Pourquoi un LLM peut-il « halluciner » ?", o: ["Il est entraîné à produire un texte plausible, pas forcément vrai", "Parce qu'il a peu de paramètres", "Parce que la temperature est toujours élevée"], e: "Plausible n'est pas vrai. Sans information fiable, il complète avec ce qui sonne bien." },
    { q: "Qu'est-ce qui augmente quand on monte la temperature ?", o: ["La variété de la réponse et le risque d'erreurs", "La mémoire disponible", "La précision factuelle"], e: "Elle répartit plus de probabilité sur des options moins probables, comme vous l'avez vu dans le simulateur." },
  ],
});

tr("fr", "F-3", {
  body: `
<p class="lead">Un modèle comme celui d'un assistant de chat ne s'entraîne pas une seule fois. Il passe par des <b>étapes successives</b>, chacune avec un objectif, des données et un coût différents. Comprendre cette chaîne, c'est comprendre le métier.</p>

<div class="flow">
  <div class="step"><b>1. Pré-entraînement</b>Apprend la langue et les connaissances générales</div><div class="arrow">→</div>
  <div class="step"><b>2. SFT</b>Apprend à suivre des instructions</div><div class="arrow">→</div>
  <div class="step"><b>3. Alignement</b>DPO / GRPO / RLHF : apprend quelles réponses sont meilleures</div><div class="arrow">→</div>
  <div class="step"><b>4. Évaluation et déploiement</b>On mesure, on publie, on surveille</div>
</div>

<h3>Étape 1 · Pré-entraînement : « aller à l'école »</h3>
<p><b>Objectif :</b> que le modèle apprenne comment fonctionne la langue et accumule des connaissances générales.<br>
<b>Données :</b> des billions de tokens issus du web, de livres, de code et d'articles, sans étiquettes.<br>
<b>Tâche :</b> prédire le token suivant, des millions de fois.<br>
<b>Coût :</b> des milliers de GPU pendant des semaines ou des mois, des millions de dollars. <b>Seules quelques organisations le font.</b></p>
<p><b>Résultat :</b> un <i>modèle de base</i>. Il sait énormément de choses, mais se comporte comme un autocompléteur. Si vous écrivez « Quelle est la capitale de la France ? », il peut continuer avec « Et quelle est celle de l'Allemagne ? » au lieu de répondre, parce que sur internet les questions sont souvent suivies d'autres questions.</p>

<h3>Étape 2 · SFT (Supervised Fine-Tuning) : « apprendre avec des exemples résolus »</h3>
<p><b>Objectif :</b> transformer l'autocompléteur en un assistant qui répond.<br>
<b>Données :</b> des milliers ou des dizaines de milliers de paires <b>instruction → réponse idéale</b>, écrites ou relues par des personnes.<br>
<b>Exemple d'une donnée :</b></p>
<pre><code>Instruction : Résume en une phrase : "Le routeur redémarre toutes les heures à cause d'un défaut de firmware..."
Réponse :     Le routeur redémarre toutes les heures à cause d'une erreur de firmware.</code></pre>
<p><b>Coût :</b> des heures ou des jours sur quelques GPU. <b>C'est ici que vous pouvez travailler.</b><br>
<b>Clé :</b> la <b>qualité</b> compte plus que la quantité. 2 000 exemples excellents surpassent souvent 200 000 exemples médiocres.</p>

<h3>Étape 3 · Alignement : « apprendre quelle réponse est la meilleure »</h3>
<p>Après le SFT, le modèle répond, mais parfois avec un mauvais ton, de façon trop longue ou avec un contenu inadapté. L'alignement affine cela avec des <b>préférences</b>, pas avec des réponses uniques.</p>
<table>
<tr><th>Méthode</th><th>Ce qu'elle utilise</th><th>Idée</th><th>Exemple</th></tr>
<tr><td><b>RLHF</b></td><td>Des personnes classent des réponses ; on entraîne un modèle de récompense</td><td>Renforcer ce que préfèrent les personnes</td><td>Assistants généralistes</td></tr>
<tr><td><b>DPO</b></td><td>Des paires <i>bonne réponse / mauvaise réponse</i></td><td>Augmenter la probabilité de la bonne face à la mauvaise, sans modèle de récompense à part</td><td>Qu'il préfère des réponses concises et polies</td></tr>
<tr><td><b>GRPO</b></td><td>Une <b>récompense vérifiable</b> (le résultat est-il correct ?)</td><td>Générer plusieurs réponses, les noter automatiquement et renforcer celles qui dépassent la moyenne du groupe</td><td>Maths et code, où le résultat peut être vérifié</td></tr>
</table>

<h3>Étape 4 · Évaluation, déploiement et surveillance</h3>
<p>Un modèle qui « semble bon lors de tests manuels » n'est pas prêt. On le mesure avec des jeux de test, on le compare à la version précédente, on le publie derrière une API et on le surveille en production (latence, coût, erreurs, qualité). <b>Cette étape ne se termine jamais</b> et c'est là que le profil QA est le plus précieux.</p>

<h3>À quelle étape travaillerez-vous ?</h3>
<table>
<tr><th>Étape</th><th>Qui la fait ?</th><th>Vous ?</th></tr>
<tr><td>Pré-entraînement</td><td>Des laboratoires avec des milliers de GPU</td><td>La comprendre, pas la faire</td></tr>
<tr><td>SFT, DPO, GRPO avec LoRA</td><td>Équipes appliquées et startups ; faisable sur un seul GPU</td><td><b>Oui : votre zone de construction</b></td></tr>
<tr><td>Évaluation, régression, qualité</td><td>Ingénieurs d'évaluation / QA de l'IA</td><td><b>Oui : votre zone de spécialisation</b></td></tr>
</table>

<div class="callout"><b>Analogie complète :</b> le pré-entraînement, c'est le cursus universitaire (connaissances larges), le SFT est la formation pratique en entreprise avec des cas résolus, l'alignement est le feedback d'un mentor (« cette rédaction est meilleure que celle-ci »), et l'évaluation est l'examen et les audits périodiques.</div>
`,
  quiz: [
    { q: "Un modèle de base répond à « Capitale de la France ? » par « Capitale de l'Allemagne ? ». Que lui manque-t-il ?", o: ["Le SFT : apprendre à répondre à des instructions", "Plus de paramètres", "Une temperature plus basse"], e: "Un modèle de base ne fait que compléter du texte. Le SFT lui apprend le format question → réponse." },
    { q: "Vous voulez améliorer un modèle sur des problèmes de maths dont la réponse se vérifie automatiquement. Quelle méthode convient le mieux ?", o: ["GRPO", "Pré-entraînement à partir de zéro", "Uniquement du prompt engineering"], e: "GRPO a besoin d'une récompense vérifiable. En maths et en code, on peut la calculer automatiquement." },
  ],
});

tr("fr", "F-4", {
  body: `
<p class="lead">Entraîner un modèle, c'est répéter un cycle de quatre étapes des millions de fois : <b>prédire → mesurer l'erreur → calculer dans quel sens corriger → corriger un tout petit peu</b>. On le voit mieux sur un exemple minuscule que sur un exemple géant.</p>

<h3>1. Le plus petit problème possible</h3>
<p>Une agence immobilière a trois maisons vendues. Nous voulons un modèle qui prédit le prix selon les mètres carrés :</p>
<table><tr><th>m²</th><th>Prix réel (k€)</th></tr><tr><td>30</td><td>90</td></tr><tr><td>50</td><td>150</td></tr><tr><td>80</td><td>240</td></tr></table>
<p>Le modèle le plus simple : <code>prix = w × m²</code>. Il n'a <b>qu'un seul paramètre</b>, <code>w</code>. On commence avec <code>w = 0</code> : le modèle ne sait rien et prédit 0 € pour tout. (La règle cachée est 3 k€ par m², mais le modèle l'ignore.)</p>

<h3>2. Les quatre étapes</h3>
<div class="flow">
  <div class="step"><b>1. Prédire</b>Avec w = 0, il prédit 0 € pour 50 m²</div><div class="arrow">→</div>
  <div class="step"><b>2. Mesurer l'erreur (loss)</b>Réel 150, prédit 0 : énorme erreur</div><div class="arrow">→</div>
  <div class="step"><b>3. Gradient</b>« Si tu augmentes w, l'erreur baisse »</div><div class="arrow">→</div>
  <div class="step"><b>4. Corriger</b>w monte un peu (le pas = learning rate)</div>
</div>
<ul>
<li><b>Loss (perte) :</b> un nombre unique qui dit à quel point le modèle se trompe. Plus il est petit, mieux c'est.</li>
<li><b>Gradient :</b> la direction dans laquelle déplacer le paramètre pour que la loss baisse. C'est comme sentir de quel côté le sol descend quand on descend une montagne dans le brouillard.</li>
<li><b>Learning rate :</b> la taille du pas. C'est la décision la plus délicate de l'entraînement.</li>
</ul>

<h3>3. À vous de jouer</h3>
<p>Appuyez plusieurs fois sur « 1 pas » et regardez <code>w</code> se rapprocher de 3 et la loss chuter. Puis passez le learning rate à « élevé » et à « trop élevé » et observez ce qui se passe.</p>
<div class="widget" data-widget="gd"></div>

<h3>4. Ce que vous venez de voir et pourquoi c'est important</h3>
<table>
<tr><th>Learning rate</th><th>Ce qui se passe</th><th>Comment le reconnaître dans un vrai entraînement</th></tr>
<tr><td>Petit</td><td>Converge en douceur, mais lentement</td><td>La loss baisse lentement ; vous perdez du temps et de l'argent de GPU</td></tr>
<tr><td>Assez élevé</td><td>Dépasse la cible à chaque pas et oscille</td><td>La loss monte et descend sans se stabiliser</td></tr>
<tr><td>Trop élevé</td><td>Diverge : chaque pas aggrave le précédent</td><td>La loss explose ou devient <code>NaN</code>. Il faut arrêter et la baisser</td></tr>
</table>

<h3>5. De 1 paramètre à 7 milliards</h3>
<p>Un LLM fait exactement cela, avec trois différences d'échelle :</p>
<ul>
<li>Au lieu d'un paramètre <code>w</code>, il en a des milliards.</li>
<li>Au lieu de mètres carrés et de prix, les données sont des tokens, et la loss s'appelle <b>cross-entropy</b> : elle mesure à quel point la probabilité donnée au bon token était faible. Si le modèle a donné 94 % à « Paris », la loss vaut 0,06 (très bonne). S'il lui a donné 2 %, elle vaut 3,9 (mauvaise).</li>
<li>Le gradient de chaque paramètre est calculé automatiquement par <b>backpropagation</b>, et des bibliothèques comme PyTorch le font pour vous.</li>
</ul>

<h3>6. Les deux erreurs classiques</h3>
<div class="compare">
<div class="callout warn"><b>Overfitting (surapprentissage)</b><br>Le modèle mémorise les exemples d'entraînement au lieu d'apprendre la règle. C'est comme un étudiant qui apprend par cœur les anciens examens. <b>Comment le détecter :</b> la loss baisse à l'entraînement mais monte sur des données de validation que le modèle n'a pas vues.</div>
<div class="callout warn"><b>Underfitting (sous-apprentissage)</b><br>Le modèle est trop simple ou trop peu entraîné et ne capte même pas les données d'entraînement. <b>Comment le détecter :</b> la loss reste élevée sur les deux ensembles.</div>
</div>
<p><b>C'est pourquoi on sépare toujours des données de validation</b> : c'est l'examen surprise qui révèle si le modèle a vraiment appris.</p>

<div class="callout"><b>À retenir :</b> « entraîner » n'a rien de magique. C'est une boucle de correction avec un nombre (la loss) que vous devez apprendre à lire. Dans les blocs 1 et 2, vous la programmerez vous-même, ligne par ligne.</div>
`,
  quiz: [
    { q: "Vous entraînez un modèle et la loss devient NaN après quelques pas. Que soupçonnez-vous d'abord ?", o: ["Un learning rate trop élevé", "Que le modèle a fini d'apprendre", "Qu'il y a peu de données de validation"], e: "Un learning rate excessif fait diverger l'entraînement, comme dans le simulateur quand vous avez choisi 0.001." },
    { q: "La loss d'entraînement baisse, mais celle de validation monte. Que se passe-t-il ?", o: ["Overfitting", "Underfitting", "Tout va bien"], e: "Le modèle mémorise l'entraînement et échoue sur de nouvelles données." },
  ],
});

tr("fr", "F-5", {
  body: `
<p class="lead">Avant de faire du fine-tuning, il faut se demander si on en a vraiment besoin. Beaucoup de problèmes se résolvent avec un bon prompt ou avec du RAG, plus économiques et plus rapides. Cette leçon vous donne le critère pour décider.</p>

<h3>1. Trois façons d'adapter un modèle à votre problème</h3>
<table>
<tr><th>Technique</th><th>Ce que vous faites</th><th>Quand l'utiliser</th><th>Coût</th></tr>
<tr><td><b>Prompt engineering</b></td><td>Vous écrivez de meilleures instructions et exemples dans le prompt</td><td>Toujours le premier essai</td><td>Quasi nul</td></tr>
<tr><td><b>RAG</b></td><td>Vous cherchez des documents pertinents et les donnez au modèle avec la question</td><td>Le modèle a besoin de <b>connaissances</b> qu'il n'a pas : manuels, politiques, données récentes ou privées</td><td>Faible</td></tr>
<tr><td><b>Fine-tuning</b></td><td>Vous continuez à entraîner le modèle avec vos exemples</td><td>Vous devez changer son <b>comportement</b> : style, format, ton, une tâche très précise</td><td>Moyen</td></tr>
</table>
<div class="callout"><b>Règle pratique :</b> le RAG apporte des connaissances ; le fine-tuning apporte un comportement. Si votre modèle ne connaît pas le manuel de vos routeurs, utilisez le RAG. S'il répond bien mais dans le mauvais format ou avec un ton qui n'est pas celui de votre entreprise, faites du fine-tuning.</div>

<h3>2. Des exemples réels pour décider</h3>
<table>
<tr><th>Besoin</th><th>Meilleure option</th><th>Pourquoi</th></tr>
<tr><td>Répondre à des questions sur la documentation interne, qui change chaque mois</td><td>RAG</td><td>La connaissance change ; réentraîner chaque mois serait cher et lent</td></tr>
<tr><td>Toujours répondre dans un JSON au schéma exact</td><td>Fine-tuning (ou sortie structurée)</td><td>C'est un comportement, pas une connaissance</td></tr>
<tr><td>Classer des e-mails en 12 catégories internes</td><td>Fine-tuning d'un petit modèle</td><td>Tâche précise avec beaucoup d'exemples étiquetés ; un petit modèle ajusté coûte moins cher en production</td></tr>
<tr><td>Résumer des comptes rendus de réunion</td><td>Prompt engineering</td><td>Les modèles actuels le font déjà bien avec de bonnes instructions</td></tr>
<tr><td>Un assistant qui parle exactement avec le ton de votre marque</td><td>Fine-tuning (SFT)</td><td>C'est du style ; difficile à maintenir uniquement avec de longs prompts</td></tr>
</table>

<h3>3. Le problème du fine-tuning complet</h3>
<p>Un modèle de 7 milliards de paramètres en 16 bits occupe environ 14 Go rien que pour les poids. Pour l'entraîner, il faut aussi stocker les gradients et l'état de l'optimiseur, ce qui multiplie la mémoire. Souvent il ne tient pas sur un seul GPU, et chaque version ajustée serait une copie de plus de 14 Go.</p>

<h3>4. LoRA : ne réécrivez pas le livre, collez des post-it</h3>
<p><b>Idée :</b> vous gelez tous les poids d'origine et ajoutez de petites matrices entraînables à certaines couches. Vous n'entraînez que ces petites matrices, en général moins de 1 % des paramètres.</p>
<p><b>Les maths en une ligne :</b> au lieu de modifier une grande matrice <code>W</code> de d×d, vous apprenez deux petites matrices <code>A</code> et <code>B</code> de rang <code>r</code> et vous utilisez <code>W + B·A</code>. Avec d = 4096 et r = 8 : 65 536 paramètres au lieu de 16 777 216, soit 0,39 %.</p>
<p><b>Avantages pratiques :</b></p>
<ul>
<li>Vous entraînez avec beaucoup moins de mémoire.</li>
<li>Le résultat est un <b>adaptateur</b> de quelques Mo, pas une copie de 14 Go. Vous pouvez avoir un adaptateur par client et les charger sur le même modèle de base.</li>
<li>Le modèle d'origine ne change pas, donc il est facile de revenir en arrière.</li>
</ul>

<h3>5. QLoRA : LoRA sur un modèle compressé</h3>
<p>QLoRA stocke les poids gelés en <b>4 bits</b> (quantification) au lieu de 16, et entraîne les adaptateurs LoRA par-dessus. C'est ce qui permet d'ajuster de gros modèles sur un seul GPU. Utilisez le simulateur pour voir la mémoire occupée par le seul modèle :</p>
<div class="widget" data-widget="mem"></div>
<p>Un modèle 7B passe de 14 Go (16 bits) à 3,5 Go (4 bits). Un modèle 70B passe de 140 Go à 35 Go. Quantifier fait perdre un peu de précision, mais avec QLoRA la perte de qualité est généralement faible.</p>

<h3>6. Les risques du fine-tuning</h3>
<ul>
<li><b>Mauvaises données, mauvais modèle :</b> le modèle apprend vos erreurs, vos biais et vos fautes de frappe.</li>
<li><b>Oubli catastrophique :</b> en le spécialisant, il peut perdre des capacités générales.</li>
<li><b>Fuites :</b> si vous mettez des données confidentielles dans l'entraînement, le modèle peut les répéter.</li>
<li><b>Fausse impression d'amélioration :</b> sans jeu d'évaluation bien fait, vous ne savez pas s'il s'est amélioré ou dégradé.</li>
</ul>

<div class="callout ok"><b>Flux professionnel :</b> (1) essayez avec un prompt ; (2) ajoutez du RAG s'il manque des connaissances ; (3) évaluez ; (4) seulement si cela échoue encore pour des raisons de <i>comportement</i>, préparez des données et faites du fine-tuning avec LoRA/QLoRA ; (5) réévaluez face à la version précédente.</div>
`,
  quiz: [
    { q: "Votre assistant répond bien, mais ne connaît pas les prix qui ont changé la semaine dernière. Que choisissez-vous ?", o: ["Du RAG sur le tarif à jour", "Du fine-tuning chaque semaine", "Augmenter la temperature"], e: "C'est un problème de connaissance qui change souvent. Le RAG le résout sans réentraîner." },
    { q: "Qu'entraîne LoRA ?", o: ["De petites matrices ajoutées ; le modèle de base reste gelé", "Tous les poids du modèle", "Uniquement le tokenizer"], e: "C'est ce qui explique qu'il demande peu de mémoire et produise des adaptateurs de quelques Mo." },
  ],
});

tr("fr", "F-6", {
  body: `
<p class="lead">Apprendre l'IA sans savoir ce qu'on va construire démotive. Voici des projets réels, avec la technique utilisée, la manière de les construire et le niveau requis. Tous sont réalisables avec les outils de ce cours.</p>

<h3>Projets par type</h3>
<table>
<tr><th>Projet</th><th>Ce qu'il fait</th><th>Technique</th><th>Blocs</th><th>Niveau</th></tr>
<tr><td><b>Assistant de documentation technique</b></td><td>Répond aux questions sur des manuels en citant la source</td><td>Embeddings + base vectorielle + RAG</td><td>3, 4</td><td>Moyen</td></tr>
<tr><td><b>Classifieur de tickets ou de logs</b></td><td>Étiquette chaque entrée (urgent, type de panne, composant)</td><td>Fine-tuning d'un petit modèle ou prompts avec sortie structurée</td><td>1, 2, 3</td><td>Moyen</td></tr>
<tr><td><b>Détecteur d'anomalies dans la télémétrie</b></td><td>Signale des comportements inhabituels dans des signaux ou métriques réseau</td><td>ML non supervisé, Pandas</td><td>1, 2</td><td>Basique</td></tr>
<tr><td><b>Assistant avec un style propre</b></td><td>Répond avec le ton et le format exacts d'une organisation</td><td>SFT + LoRA</td><td>3</td><td>Moyen-élevé</td></tr>
<tr><td><b>Agent qui utilise des outils</b></td><td>Interroge une API, exécute une requête SQL et rédige un rapport</td><td>Tool calling, LangGraph, MCP</td><td>4</td><td>Élevé</td></tr>
<tr><td><b>Framework d'évaluation de l'IA</b></td><td>Mesure la qualité, détecte régressions et hallucinations, bloque une mauvaise version</td><td>Datasets, métriques, LLM-juge, CI/CD</td><td>5</td><td>Moyen-élevé</td></tr>
</table>

<h3>Un projet de bout en bout : assistant de support technique pour modems</h3>
<div class="flow">
  <div class="step"><b>1. Données</b>PDF de manuels et anciens tickets</div><div class="arrow">→</div>
  <div class="step"><b>2. Traiter</b>Nettoyer, découper en morceaux (chunking)</div><div class="arrow">→</div>
  <div class="step"><b>3. Indexer</b>Calculer les embeddings, stocker dans une base vectorielle</div><div class="arrow">→</div>
  <div class="step"><b>4. Répondre</b>Récupérer les morceaux pertinents, générer la réponse avec le LLM</div><div class="arrow">→</div>
  <div class="step"><b>5. Évaluer</b>200 questions de test, mesurer réussites et hallucinations</div><div class="arrow">→</div>
  <div class="step"><b>6. Déployer</b>API avec FastAPI dans un conteneur, avec supervision</div>
</div>
<p><b>Défis que vous rencontrerez :</b> documents mal formatés, morceaux qui coupent une idée en deux, questions ambiguës, réponses qui sonnent bien mais citent la mauvaise page, coûts qui explosent avec l'usage et changements de version du modèle qui cassent ce qui fonctionnait.</p>

<h3>Pourquoi votre profil est un atout</h3>
<p>La plupart des personnes qui apprennent l'IA savent construire des démos. Très peu savent démontrer qu'un système <b>fonctionne de façon fiable</b>. Votre expérience en télécommunications (signaux, protocoles, logs) et en QA logiciel et matériel (cas de test, régression, couverture, analyse de défaillances) est exactement ce qui manque quand ces systèmes passent de la démo au produit. Le cours se termine à ce point.</p>
`,
  quiz: [
    { q: "Vous voulez un assistant qui répond sur vos manuels et cite la source. Quelle architecture de base choisissez-vous ?", o: ["RAG : embeddings + base vectorielle + LLM", "Pré-entraîner un modèle à partir de zéro", "Un modèle sans contexte externe"], e: "C'est le schéma standard pour répondre avec ses propres documents et pouvoir citer les sources." },
  ],
});

tr("fr", "F-7", {
  body: `
<p class="lead">« Travailler dans l'IA » recouvre des rôles très différents. Les connaître vous aide à choisir quoi apprendre et à comprendre les offres d'emploi.</p>

<h3>Les rôles principaux</h3>
<table>
<tr><th>Rôle</th><th>Se consacre à</th><th>Outils typiques</th></tr>
<tr><td><b>Research Scientist</b></td><td>Inventer de nouvelles méthodes et publier</td><td>PyTorch, maths avancées, clusters de GPU</td></tr>
<tr><td><b>ML / Training Engineer</b></td><td>Entraîner et ajuster des modèles de façon fiable et efficace</td><td>PyTorch, Hugging Face, DeepSpeed/FSDP, GPU</td></tr>
<tr><td><b>AI Engineer (appliqué)</b></td><td>Construire des produits avec des modèles existants : RAG, agents, API</td><td>Python, LangChain/LangGraph, FastAPI, bases vectorielles</td></tr>
<tr><td><b>Data Engineer</b></td><td>Obtenir, nettoyer et déplacer des données à grande échelle</td><td>SQL, Spark, pipelines</td></tr>
<tr><td><b>MLOps</b></td><td>Déployer, surveiller et versionner des modèles en production</td><td>Docker, Kubernetes, CI/CD, observabilité</td></tr>
<tr><td><b>AI Quality / Evaluation Engineer</b></td><td>Mesurer si le système fonctionne, détecter régressions, hallucinations et failles de sécurité</td><td>Jeux d'évaluation, métriques, LLM-juge, tests automatisés</td></tr>
</table>

<h3>Que fait un Training Engineer au quotidien ?</h3>
<ol>
<li><b>Il examine les données.</b> L'essentiel du temps n'est pas passé sur le modèle mais sur les données : doublons, étiquettes erronées, exemples mal formatés, données sensibles.</li>
<li><b>Il configure une expérience.</b> Il choisit le modèle de base, la méthode (SFT/LoRA/DPO), le learning rate, la taille de batch, le nombre d'époques.</li>
<li><b>Il lance l'entraînement</b> sur un ou plusieurs GPU et surveille les courbes de loss.</li>
<li><b>Il diagnostique les problèmes :</b> mémoire insuffisante, loss qui diverge, entraînement trop lent, résultats non reproductibles.</li>
<li><b>Il évalue</b> le nouveau modèle face au précédent avec un jeu de tests fixe.</li>
<li><b>Il documente et enregistre</b> chaque expérience pour pouvoir la répéter et la comparer.</li>
</ol>

<h3>Les vrais défis du métier</h3>
<table>
<tr><th>Défi</th><th>Exemple</th></tr>
<tr><td>Mémoire GPU</td><td>« CUDA out of memory » : le modèle ou le batch ne tient pas. Solutions : LoRA/QLoRA, batch plus petit, gradient checkpointing.</td></tr>
<tr><td>Instabilité</td><td>La loss explose en plein entraînement. Solutions : baisser le learning rate, écrêter les gradients.</td></tr>
<tr><td>Qualité des données</td><td>3 % des réponses du dataset sont dans une autre langue et le modèle commence à mélanger les langues.</td></tr>
<tr><td>Évaluation trompeuse</td><td>Le modèle « s'améliore » parce que le jeu de test s'est glissé dans l'entraînement (data leakage).</td></tr>
<tr><td>Reproductibilité</td><td>« Ça a marché mardi mais je n'arrive pas à le refaire » : graine, version des données et du code non enregistrées.</td></tr>
<tr><td>Coût</td><td>Une expérience mal planifiée peut dépenser des centaines d'euros de GPU sans apporter d'information.</td></tr>
</table>

<h3>Ce que vous saurez faire à la fin du cours</h3>
<ul>
<li>Expliquer clairement, à une personne technique ou non, ce qu'est un LLM, comment il s'entraîne et où il échoue.</li>
<li>Préparer et nettoyer un dataset pour le SFT et le DPO.</li>
<li>Comprendre et modifier un script d'entraînement sans dépendre de code que vous ne comprenez pas.</li>
<li>Construire un RAG et un agent simple, et les amener vers une API déployable.</li>
<li>Concevoir un jeu d'évaluation, mesurer la qualité, détecter régressions et hallucinations, et mettre un <i>quality gate</i> en CI.</li>
</ul>
<div class="callout warn"><b>Réalisme :</b> ce cours vous donne des bases solides et un portfolio, pas l'expérience de plusieurs années d'entraînement de grands modèles. Les postes de Training Engineer dans les laboratoires exigent en plus des systèmes distribués et de l'expérience avec des clusters. Votre voie la plus forte et la plus différenciante est <b>AI Quality / Evaluation Engineer</b> ou <b>AI Engineer axé qualité</b>.</div>
`,
  quiz: [
    { q: "Un entraînement échoue avec « CUDA out of memory ». Quelle option est raisonnable ?", o: ["Utiliser LoRA/QLoRA ou réduire la taille du batch", "Augmenter le learning rate", "Ajouter plus de données de validation"], e: "Les deux réduisent la mémoire nécessaire. Le learning rate n'a pas d'effet sur la mémoire." },
  ],
});

tr("fr", "F-8", {
  body: `
<p class="lead">Un seul langage domine l'IA : <b>Python</b>. Non pas parce qu'il est rapide, mais parce qu'il est facile à lire et que presque toutes les bibliothèques d'IA sont faites pour lui. Le code lourd tourne en réalité en C++ et CUDA en dessous.</p>

<h3>La pile technique, couche par couche</h3>
<table>
<tr><th>Couche</th><th>Outil</th><th>À quoi il sert</th></tr>
<tr><td>Langage</td><td><b>Python</b></td><td>Le liant de tout : données, entraînement, API</td></tr>
<tr><td>Données</td><td><b>NumPy, Pandas, SQL</b></td><td>Tableaux numériques, tables, interrogation de bases de données</td></tr>
<tr><td>Visualisation</td><td><b>Matplotlib</b></td><td>Courbes de loss, distributions, rapports</td></tr>
<tr><td>Exploration</td><td><b>Jupyter Notebooks</b></td><td>Carnet interactif de code + texte + graphiques</td></tr>
<tr><td>Deep learning</td><td><b>PyTorch</b></td><td>Tenseurs sur GPU et calcul automatique des gradients</td></tr>
<tr><td>Modèles et entraînement</td><td><b>Hugging Face</b> (transformers, datasets, peft, trl)</td><td>Charger des modèles, tokeniser, faire du SFT/LoRA/DPO/GRPO</td></tr>
<tr><td>Recherche sémantique</td><td><b>Embeddings + base vectorielle</b> (FAISS, Chroma, pgvector)</td><td>Retrouver des documents par le sens</td></tr>
<tr><td>Agents et API</td><td><b>LangChain/LangGraph, FastAPI, MCP</b></td><td>Orchestrer des outils et exposer le service</td></tr>
<tr><td>Déploiement</td><td><b>Docker, cloud</b></td><td>Empaqueter et exécuter n'importe où</td></tr>
<tr><td>Suivi</td><td><b>Git/GitHub, MLflow, W&amp;B, Langfuse</b></td><td>Versions, expériences et traces</td></tr>
</table>

<h3>Pourquoi PyTorch ?</h3>
<p>Sans PyTorch, vous devriez dériver à la main le gradient de chaque couche. PyTorch offre des <b>tenseurs</b> (comme les tableaux NumPy, mais qui tournent sur GPU) et <b>autograd</b>, qui calcule tous les gradients automatiquement. Presque toute la recherche et les modèles ouverts sont en PyTorch.</p>

<h3>Matériel : où s'exécute chaque chose</h3>
<table>
<tr><th>Matériel</th><th>Ce que vous pouvez faire</th></tr>
<tr><td><b>Votre Mac (Apple Silicon)</b></td><td>Tout l'apprentissage, les données, RAG, agents et API. Inférence de petits modèles. Fine-tuning de petits modèles (0,5B à 3B) avec LoRA.</td></tr>
<tr><td><b>Google Colab (GPU gratuit ou payant)</b></td><td>Exercices avec PyTorch et fine-tuning de modèles petits et moyens avec QLoRA.</td></tr>
<tr><td><b>GPU dans le cloud (location à l'heure)</b></td><td>Modèles de 7B à 70B avec QLoRA ; entraînements longs.</td></tr>
<tr><td><b>Clusters de GPU</b></td><td>Pré-entraînement. Vous n'en avez pas besoin pour ce cours.</td></tr>
</table>
<p><b>Pourquoi le GPU :</b> entraîner, c'est multiplier d'énormes matrices. Un CPU a peu de cœurs très puissants ; un GPU a des milliers de cœurs simples qui effectuent ces multiplications en parallèle, bien plus vite.</p>

<h3>Comment ce cours est organisé</h3>
<div class="flow">
  <div class="step"><b>Commencez ici</b>Comprendre l'IA (ce que vous lisez)</div><div class="arrow">→</div>
  <div class="step"><b>Bloc 0</b>Maths avec intuition</div><div class="arrow">→</div>
  <div class="step"><b>Bloc 1</b>Python et données</div><div class="arrow">→</div>
  <div class="step"><b>Bloc 2</b>ML et deep learning</div><div class="arrow">→</div>
  <div class="step"><b>Bloc 3</b>LLM et fine-tuning</div><div class="arrow">→</div>
  <div class="step"><b>Bloc 4</b>Agents et systèmes</div><div class="arrow">→</div>
  <div class="step"><b>Bloc 5</b>Évaluation et qualité</div>
</div>
<div class="callout ok"><b>Comment étudier :</b> lisez la théorie, répondez au quiz (il explique pourquoi chaque réponse est correcte ou non) et faites l'exercice. Si vous ne comprenez pas une ligne de code, n'avancez pas : posez la question. L'objectif est qu'à la fin vous ne dépendiez plus de code que vous ne comprenez pas.</div>
`,
  quiz: [
    { q: "Pourquoi entraîne-t-on sur GPU et non sur CPU ?", o: ["Entraîner, ce sont des multiplications de matrices massives qui se parallélisent sur des milliers de cœurs", "Parce que les GPU ont plus d'espace disque", "Parce que Python ne fonctionne que sur GPU"], e: "Le GPU effectue énormément d'opérations simples à la fois, exactement ce que demande un réseau de neurones." },
  ],
});
