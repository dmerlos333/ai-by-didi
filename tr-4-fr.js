// French translation, block 4
tr("fr", "4-0", {
  title: "D'un notebook à un système : ce que signifie « production »",
  body: `
<p class="lead">Un notebook qui fonctionne sur votre portable est une <b>démonstration</b>. Un système de production est quelque chose que <b>d'autres personnes utilisent au quotidien, qui ne tombe pas, qui coûte ce qui était prévu et que quelqu'un peut maintenir</b>. Ce bloc couvre la distance entre les deux.</p>

<h3>1. Image du quotidien : la recette contre le restaurant</h3>
<p>Bien cuisiner un plat chez soi, c'est un notebook. Servir 200 repas chaque soir, avec hygiène, délais, coûts, fournisseurs et un plan pour le jour où un cuisinier manque, c'est la production. La recette n'est qu'une petite partie de l'entreprise.</p>

<h3>2. Ce qui change entre démo et production</h3>
<table>
<tr><th>Démo</th><th>Production</th></tr>
<tr><td>Un utilisateur (vous)</td><td>Des centaines ou des milliers, en même temps</td></tr>
<tr><td>Marche « presque toujours »</td><td>Doit échouer de façon contrôlée</td></tr>
<tr><td>Le coût est sans importance</td><td>Chaque requête a un prix</td></tr>
<tr><td>S'exécute à la main</td><td>Se déploie, se versionne, redémarre toute seule</td></tr>
<tr><td>Si ça échoue, vous regardez</td><td>Si ça échoue à 3 h du matin, quelqu'un doit être prévenu</td></tr>
<tr><td>Données de test</td><td>Entrées imprévisibles, hostiles ou énormes</td></tr></table>

<h3>3. L'architecture typique d'un système d'IA</h3>
<div class="flow">
  <div class="step"><b>Client</b>Application web, mobile ou autre service</div><div class="arrow">→</div>
  <div class="step"><b>API</b>FastAPI : valide et route</div><div class="arrow">→</div>
  <div class="step"><b>Logique d'IA</b>RAG, agent, outils</div><div class="arrow">→</div>
  <div class="step"><b>Modèle</b>API externe ou propre</div>
</div>
<div class="flow">
  <div class="step"><b>Données</b>Base vectorielle, SQL, fichiers</div><div class="arrow">·</div>
  <div class="step"><b>Observabilité</b>Logs, métriques, traces</div><div class="arrow">·</div>
  <div class="step"><b>Déploiement</b>Docker + cloud + CI/CD</div><div class="arrow">·</div>
  <div class="step"><b>Sécurité</b>Clés, permissions, validation</div>
</div>

<h3>4. Les cinq risques propres à un système avec LLM</h3>
<table>
<tr><th>Risque</th><th>Exemple</th><th>Parade</th></tr>
<tr><td><b>Coût</b></td><td>Une boucle d'agent sans limite consomme des centaines d'euros</td><td>Limite d'étapes et de budget, métriques de tokens</td></tr>
<tr><td><b>Latence</b></td><td>Une réponse met 20 s</td><td>Streaming, cache, modèle plus petit</td></tr>
<tr><td><b>Disponibilité</b></td><td>Le fournisseur renvoie 429/503</td><td>Réessais avec backoff, alternatives</td></tr>
<tr><td><b>Sécurité</b></td><td>Une prompt injection exécute un outil dangereux</td><td>Moindre privilège, validation, confirmation humaine</td></tr>
<tr><td><b>Qualité</b></td><td>Une mise à jour du modèle change le comportement</td><td>Versions figées, tests de régression</td></tr></table>

<h3>5. Mentalité d'ingénieur</h3>
<ul>
<li><b>Tout ce qui est externe échoue :</b> le réseau, le modèle, l'utilisateur, vos données.</li>
<li><b>Ce que vous ne mesurez pas, vous ne le contrôlez pas.</b></li>
<li><b>Ce qui n'est pas testé se casse</b> à la prochaine mise à jour.</li>
</ul>
<div class="callout ok"><b>Votre atout :</b> l'ingénierie des télécommunications est de l'ingénierie de systèmes fiables (disponibilité, latence, tolérance aux pannes). Ici vous appliquez le même cadre à un composant probabiliste.</div>
`,
  quiz: [
    { q: "Quelle différence principale y a-t-il entre une démo et un système de production ?", o: ["La production doit traiter pannes, coûts et maintenance de façon contrôlée", "Elle utilise un modèle plus gros", "Elle est dans un notebook"], e: "La fiabilité et l'exploitation sont la clé, pas le modèle." },
    { q: "Un agent entre dans une boucle et dépense des centaines d'euros. Quel contrôle manquait ?", o: ["Une limite d'étapes et de budget", "Plus de données de validation", "Une temperature plus basse"], e: "C'est l'équivalent d'un timeout dans un test." },
  ],
});

tr("fr", "4-1", {
  body: `
<p class="lead">Une <b>API</b> est le contrat qui permet à un programme de demander des choses à un autre. Presque tous les modèles de langage s'utilisent via une API, et il est normal, non exceptionnel, que cet appel échoue de façon prévisible.</p>

<h3>1. Image du quotidien : commander au restaurant</h3>
<p>Vous (le client) n'entrez pas en cuisine. Vous remettez une demande au serveur (l'API) dans un format clair (le menu) et recevez une réponse ou une explication de pourquoi elle ne peut pas être servie. La cuisine, c'est le serveur.</p>

<h3>2. Anatomie d'une requête HTTP</h3>
<pre><code>POST https://api.exemple.com/v1/chat
Headers:  Authorization: Bearer sk-...   Content-Type: application/json
Body:     {"model": "x", "messages": [{"role": "user", "content": "Bonjour"}]}

→ 200 OK
{"choices": [{"message": {"content": "Bonjour !"}}], "usage": {"input_tokens": 9, "output_tokens": 4}}</code></pre>
<table>
<tr><th>Partie</th><th>Ce que c'est</th></tr>
<tr><td><b>Méthode</b></td><td><code>GET</code> lire · <code>POST</code> créer ou envoyer des données</td></tr>
<tr><td><b>URL</b></td><td>Où</td></tr>
<tr><td><b>Headers</b></td><td>Métadonnées et identifiants</td></tr>
<tr><td><b>Body</b></td><td>Les données, normalement du JSON</td></tr>
<tr><td><b>Code de statut</b></td><td>Le résultat en un nombre</td></tr></table>

<h3>3. Les codes de statut, regroupés selon ce qu'il faut faire</h3>
<table>
<tr><th>Code</th><th>Signifie</th><th>Réessayer ?</th></tr>
<tr><td><b>200</b></td><td>Tout va bien</td><td>—</td></tr>
<tr><td><b>400</b></td><td>Requête mal formée</td><td>Non : corrigez votre requête</td></tr>
<tr><td><b>401 / 403</b></td><td>Non autorisé</td><td>Non : vérifiez la clé</td></tr>
<tr><td><b>404</b></td><td>Inexistant</td><td>Non</td></tr>
<tr><td><b>429</b></td><td>Trop de requêtes (limite d'usage)</td><td><b>Oui</b>, avec attente</td></tr>
<tr><td><b>500 / 502 / 503</b></td><td>Défaillance du serveur</td><td><b>Oui</b>, avec attente</td></tr></table>
<p>Règle : <b>ne réessayez que ce qui est transitoire</b> (429 et 5xx). Réessayer un 401 ne le règle pas et ne fait que perdre du temps.</p>

<h3>4. Backoff exponentiel : attendre de plus en plus</h3>
<p>Si mille clients réessaient en même temps chaque seconde, ils écrasent le service. On attend 1 s, puis 2, 4, 8… : <code>[1.0, 2.0, 4.0, 8.0]</code>. On ajoute souvent un petit <b>jitter</b> aléatoire pour que les clients ne se synchronisent pas. Et on fixe un nombre maximal de tentatives.</p>
<p>C'est ce qu'on fait en réseau avec les retransmissions et le contrôle de congestion.</p>

<h3>5. Autres bonnes pratiques avec les API de LLM</h3>
<ul>
<li><b>Toujours un timeout :</b> un appel sans limite de temps peut bloquer tout votre système.</li>
<li><b>Jamais la clé dans le code :</b> variable d'environnement ou gestionnaire de secrets.</li>
<li><b>Enregistrez l'usage</b> (tokens d'entrée et de sortie) pour maîtriser le coût.</li>
<li><b>Respectez les limites</b> d'usage du fournisseur.</li>
<li><b>Préparez la dégradation :</b> que voit l'utilisateur si le modèle ne répond pas ?</li>
</ul>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>is_retryable(status)</code> (True pour 429 et 5xx) et <code>backoff_delays(retries, base)</code>. Avec 4 tentatives, il doit donner <code>[1.0, 2.0, 4.0, 8.0]</code>.</div>
`,
  quiz: [
    { q: "Vous recevez un 401. Que faites-vous ?", o: ["Vérifier la clé : réessayer ne le règle pas", "Réessayer avec backoff", "Augmenter le timeout"], e: "C'est une erreur du client, pas un incident transitoire." },
    { q: "Vous recevez un 429. Que faites-vous ?", o: ["Attendre et réessayer avec backoff", "Changer immédiatement de modèle", "L'ignorer"], e: "C'est une limite d'usage transitoire." },
    { q: "À quoi sert d'ajouter du jitter au backoff ?", o: ["À ce que de nombreux clients ne réessaient pas en même temps", "À réduire le coût", "À chiffrer la requête"], e: "Cela évite les ruées synchronisées contre le service." },
  ],
});

tr("fr", "4-2", {
  body: `
<p class="lead"><b>FastAPI</b> transforme des fonctions Python en service web avec très peu de code. Son grand avantage pour l'IA : il <b>valide automatiquement les entrées</b> et documente le service pour vous.</p>

<h3>1. Image du quotidien : le contrôle de sécurité d'un aéroport</h3>
<p>Avant de laisser passer quiconque, le contrôle vérifie billet, pièce d'identité et bagages. Ce qui ne satisfait pas aux règles n'entre pas. Votre API doit faire de même avec chaque requête : <b>valider avant de traiter</b>. Ne faites jamais confiance à ce qui arrive.</p>

<h3>2. Un service complet en quelques lignes</h3>
<pre><code>from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI()

class GenerateRequest(BaseModel):
    prompt: str = Field(min_length=1, max_length=2000)
    temperature: float = Field(default=0.7, ge=0, le=2)

@app.post("/generate")
def generate(req: GenerateRequest):
    return {"text": f"echo: {req.prompt}"}

@app.get("/health")
def health():
    return {"status": "ok"}</code></pre>
<p>On l'exécute avec <code>uvicorn main:app --reload</code>. Sur <code>http://localhost:8000/docs</code> vous avez une interface pour tester chaque route sans écrire de client.</p>

<h3>3. Ce que Pydantic fait pour vous</h3>
<table>
<tr><th>Entrée</th><th>Résultat</th></tr>
<tr><td><code>{"prompt": "bonjour"}</code></td><td>Valide ; temperature = 0,7 par défaut</td></tr>
<tr><td><code>{"prompt": ""}</code></td><td>Erreur 422 : trop court</td></tr>
<tr><td><code>{"prompt": "bonjour", "temperature": 3}</code></td><td>Erreur 422 : hors plage</td></tr>
<tr><td><code>{}</code></td><td>Erreur 422 : <code>prompt</code> manquant</td></tr></table>
<p>Le code <b>422</b> (« entité non traitable ») est le standard pour des données de format valide mais qui enfreignent les règles.</p>

<h3>4. Pourquoi valider est une question de sécurité et de coût</h3>
<ul>
<li><b>Longueur maximale :</b> un utilisateur qui envoie 10 millions de caractères vous coûte de l'argent et peut faire tomber le service.</li>
<li><b>Plages :</b> une valeur absurde de temperature ou de max_tokens génère des sorties inutiles ou coûteuses.</li>
<li><b>Types :</b> évite des erreurs internes difficiles à déboguer.</li>
</ul>

<h3>5. Autres bonnes pratiques</h3>
<ul>
<li><b>Route de santé (<code>/health</code>) :</b> les orchestrateurs l'utilisent pour savoir si votre service est vivant.</li>
<li><b>Réponses d'erreur claires</b> sans divulguer de détails internes.</li>
<li><b>Fonctions asynchrones</b> (<code>async def</code>) quand vous attendez de l'E/S : pendant que le modèle répond, le serveur en sert d'autres.</li>
<li><b>Streaming :</b> envoyer les tokens au fur et à mesure améliore la sensation de rapidité.</li>
<li><b>Tests automatiques</b> avec le client de test de FastAPI.</li>
</ul>

<h3>6. Erreurs typiques</h3>
<ul>
<li><code>len(prompt)</code> mesure des <b>caractères</b>, pas des tokens : ajoutez aussi une limite de tokens, car c'est ce qui coûte réellement.</li>
<li>Oublier que <code>True</code> est un entier en Python (<code>isinstance(True, int)</code> est vrai) : une validation numérique naïve accepte les booléens.</li>
<li>Renvoyer au client des erreurs avec des traces internes.</li>
</ul>
<div class="callout"><b>Laboratoire :</b> enregistrez le code en <code>main.py</code>, exécutez-le et essayez les quatre cas du tableau sur <code>/docs</code>.</div>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>validate_request</code> avec la même logique en Python pur. Il doit renvoyer une liste d'erreurs (vide si tout est valide).</div>
`,
  quiz: [
    { q: "Quel code FastAPI renvoie-t-il quand l'entrée ne respecte pas les règles de Pydantic ?", o: ["422", "200", "500"], e: "422 signifie que les données ont un format valide mais enfreignent les contraintes." },
    { q: "Pourquoi limiter la longueur du prompt dans l'API ?", o: ["Cela contrôle le coût et évite abus ou pannes", "Cela améliore la précision", "C'est obligatoire en HTTP"], e: "Une entrée illimitée est un risque de coût et de disponibilité." },
    { q: "À quoi sert une route /health ?", o: ["À ce qu'un orchestrateur vérifie que le service est vivant", "À authentifier des utilisateurs", "À enregistrer des logs"], e: "C'est une convention d'exploitation." },
  ],
});

tr("fr", "4-3", {
  body: `
<p class="lead">Avec le <b>tool calling</b>, un LLM peut <b>demander</b> l'exécution d'une fonction (interroger une base de données, appeler une API, faire un calcul). C'est ce qui transforme un chatbot qui parle en un système qui agit.</p>

<h3>1. Image du quotidien : le chef qui ne touche pas au clavier</h3>
<p>Un chef dit à son assistant : « consulte l'état de la commande 4521 ». Il ne le fait pas lui-même : il le demande, l'assistant l'exécute et lui rapporte le résultat. Le LLM est le chef ; <b>votre code est l'assistant</b>. C'est essentiel : <b>le modèle n'exécute rien, il demande seulement</b>.</p>

<h3>2. Le cycle d'un appel</h3>
<div class="flow">
  <div class="step"><b>1.</b> Vous donnez au modèle la question et la liste des outils disponibles</div><div class="arrow">→</div>
  <div class="step"><b>2.</b> Le modèle répond par une demande : <code>{"tool": "get_weather", "args": {"city": "Paris"}}</code></div><div class="arrow">→</div>
  <div class="step"><b>3.</b> <b>Votre code</b> valide et exécute la fonction</div><div class="arrow">→</div>
  <div class="step"><b>4.</b> Vous renvoyez le résultat au modèle, qui rédige la réponse finale</div>
</div>

<h3>3. Comment le modèle sait quels outils existent</h3>
<p>Vous décrivez chacun avec un <b>nom</b>, une <b>description</b> et un <b>schéma d'arguments</b> :</p>
<pre><code>{"name": "get_weather",
 "description": "Renvoie la météo actuelle d'une ville.",
 "parameters": {"type": "object", "properties": {"city": {"type": "string"}}, "required": ["city"]}}</code></pre>
<p>La <b>description est le plus important</b> : c'est la seule chose que le modèle lit pour décider quand l'utiliser. Une description vague produit un mauvais usage.</p>

<h3>4. Le répartiteur (dispatcher)</h3>
<pre><code>registre = {"add": lambda a, b: a + b}

def dispatch(call, registre):
    nom = call["tool"]
    if nom not in registre:                    # n'exécutez jamais ce qui n'est pas listé
        return {"ok": False, "error": f"unknown tool: {nom}"}
    try:
        return {"ok": True, "result": registre[nom](**call["args"])}
    except Exception as e:                     # arguments incorrects, défaillances internes
        return {"ok": False, "error": str(e)}</code></pre>

<h3>5. Sécurité : le principe le plus important de tout le bloc</h3>
<div class="callout warn"><b>Le modèle peut se tromper ou être manipulé</b> (par exemple par un document contenant une instruction cachée). C'est pourquoi :<ul>
<li><b>Liste blanche :</b> seuls les outils enregistrés sont exécutés. N'exécutez jamais un nom arbitraire avec <code>eval</code> ou <code>getattr</code>.</li>
<li><b>Validez les arguments</b> comme s'ils venaient d'un utilisateur hostile.</li>
<li><b>Moindre privilège :</b> un outil de lecture ne doit pas pouvoir écrire. Une requête SQL doit utiliser un compte en lecture seule.</li>
<li><b>Confirmation humaine</b> avant les actions irréversibles (supprimer, payer, envoyer).</li>
<li><b>Renvoyez les erreurs au modèle</b> plutôt que de planter : il peut corriger et réessayer.</li></ul></div>

<h3>6. Échecs typiques d'un LLM avec des outils</h3>
<table>
<tr><th>Échec</th><th>Exemple</th></tr>
<tr><td>Choisit le mauvais outil</td><td>Descriptions qui se recoupent ou ambiguës</td></tr>
<tr><td>Invente des arguments</td><td>Demande un identifiant de commande que l'utilisateur n'a pas donné</td></tr>
<tr><td>N'utilise pas un outil qu'il aurait dû</td><td>Répond de mémoire avec des données obsolètes</td></tr>
<tr><td>Appelle en boucle</td><td>Répète le même appel qui a déjà échoué</td></tr></table>
<div class="callout"><b>Idée de QA :</b> tester un système avec outils, c'est tester le <b>comportement</b> (« a-t-il appelé le bon outil avec les bons arguments ? ») en plus de la réponse finale.</div>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>dispatch</code>. Il doit gérer trois cas : outil inconnu, exception interne et arguments manquants.</div>
`,
  quiz: [
    { q: "Qui exécute réellement l'outil dans le tool calling ?", o: ["Votre code", "Le LLM", "Le tokenizer"], e: "Le modèle ne renvoie qu'une demande structurée." },
    { q: "Le modèle demande un outil nommé « tout_supprimer » que vous n'avez pas enregistré. Que faites-vous ?", o: ["Renvoyer une erreur d'outil inconnu", "L'exécuter quand même", "Le créer à la volée"], e: "Liste blanche : n'exécutez jamais ce qui n'est pas enregistré." },
    { q: "Qu'est-ce qui détermine le plus que le modèle choisisse bien l'outil ?", o: ["Une description claire", "Un nom court", "L'ordre alphabétique"], e: "La description est ce qu'il lit pour décider." },
  ],
});

tr("fr", "4-4", {
  body: `
<p class="lead">Un <b>agent</b> est un LLM dans une <b>boucle</b> : il raisonne, agit avec un outil, observe le résultat et décide de l'étape suivante, jusqu'à pouvoir donner une réponse finale. Cette autonomie est sa puissance et son risque.</p>

<h3>1. Image du quotidien : un technicien qui résout une panne</h3>
<p>Le technicien ne suit pas un script fixe. Il pense (« est-ce le câble ? »), agit (change le câble), observe (« ça échoue encore ») et reformule (« essayons le port »). C'est un agent. Un <b>flux fixe</b> (toujours étape 1, 2, 3) ressemble plus à une procédure de montage.</p>

<h3>2. La boucle ReAct (Reason + Act)</h3>
<div class="flow">
  <div class="step"><b>Penser</b>De quoi ai-je besoin ?</div><div class="arrow">→</div>
  <div class="step"><b>Agir</b>Appeler un outil</div><div class="arrow">→</div>
  <div class="step"><b>Observer</b>Lire le résultat</div><div class="arrow">↻</div>
  <div class="step"><b>Répondre</b>Quand cela suffit</div>
</div>
<p>Exemple : « Combien font 2 + 3 ? ». Premier tour : le modèle demande <code>add(2, 3)</code> ; il s'exécute et renvoie <code>5</code>. Deuxième tour : avec ce résultat, le modèle répond « La réponse est 5 ». Fin.</p>

<h3>3. Le contrôle le plus important : la limite d'étapes</h3>
<p>Un agent qui n'obtient pas ce qu'il cherche peut répéter indéfiniment la même action. Sans limite, il consomme argent et temps sans fin. <b>C'est l'équivalent d'un timeout dans un test.</b> Dans l'exercice, si les étapes sont épuisées, on renvoie <code>"STOPPED: max steps"</code>.</p>
<table>
<tr><th>Contrôle</th><th>Protège de</th></tr>
<tr><td>Maximum d'étapes</td><td>Boucles infinies</td></tr>
<tr><td>Budget de tokens/coût</td><td>Factures inattendues</td></tr>
<tr><td>Temps maximal</td><td>Réponses qui n'arrivent jamais</td></tr>
<tr><td>Détection de répétition</td><td>Réessayer la même chose sans changement</td></tr>
<tr><td>Confirmation humaine</td><td>Actions irréversibles</td></tr></table>

<h3>4. Agent ou flux fixe ?</h3>
<table>
<tr><th>Utilisez un flux fixe quand…</th><th>Utilisez un agent quand…</th></tr>
<tr><td>Les étapes sont connues et toujours identiques</td><td>La séquence dépend de ce qu'on découvre en chemin</td></tr>
<tr><td>Il vous faut un maximum de prévisibilité et de facilité de test</td><td>Le problème est ouvert et variable</td></tr>
<tr><td>Le coût par requête doit être prévisible</td><td>Vous acceptez plus de coût et de variabilité</td></tr></table>
<p><b>Conseil d'ingénierie :</b> commencez par le système le plus simple qui résout le problème. N'ajoutez de l'autonomie que si vous en avez besoin : chaque degré d'autonomie multiplie la difficulté de tester et de contrôler le coût.</p>

<h3>5. LangChain et LangGraph</h3>
<p><b>LangChain</b> propose des intégrations prêtes (modèles, outils, bases vectorielles). <b>LangGraph</b> modélise l'agent comme un <b>graphe</b> :</p>
<ul>
<li><b>Nœuds :</b> étapes (appeler le modèle, exécuter un outil).</li>
<li><b>Arêtes :</b> quelle étape vient ensuite, avec des conditions.</li>
<li><b>État :</b> la mémoire partagée tout au long du parcours.</li>
</ul>
<p>Il apporte ce qu'il est fastidieux de faire à la main : persistance (reprendre après une panne), réessais, branches parallèles et <b>human-in-the-loop</b> (faire une pause pour demander une approbation). Apprenez d'abord la boucle à la main, comme dans l'exercice ; ensuite le framework n'est qu'un confort.</p>

<h3>6. Mémoire</h3>
<table>
<tr><th>Type</th><th>Ce que c'est</th><th>Attention</th></tr>
<tr><td>À court terme</td><td>L'historique dans le contexte</td><td>Il grossit et coûte des tokens ; il faut le couper ou le résumer</td></tr>
<tr><td>À long terme</td><td>Information stockée à l'extérieur (base vectorielle, SQL)</td><td>Données personnelles : vie privée et suppression</td></tr></table>

<h3>7. Fiabilité : le problème des longues chaînes</h3>
<p>Si chaque étape réussit à 95 %, une tâche de 10 étapes réussit à <b>60 %</b> et une de 20 étapes à <b>36 %</b> (0,95¹⁰ et 0,95²⁰). Les agents longs sont fragiles par pure arithmétique : ils ont besoin d'étapes vérifiables, de points de contrôle et de la possibilité de réessayer une étape précise.</p>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>run_agent</code>. Il doit résoudre « 2+3 » en deux tours et arrêter un agent qui répète la même action.</div>
`,
  quiz: [
    { q: "Un agent répète sans cesse le même appel qui échoue. Quel contrôle devrait l'arrêter ?", o: ["Une limite d'étapes", "Plus de temperature", "Un prompt plus long"], e: "C'est le timeout des agents." },
    { q: "Chaque étape d'un agent réussit à 95 %. Quelle est approximativement la probabilité de réussir une chaîne de 10 étapes ?", o: ["60 %", "95 %", "85 %"], e: "0,95 puissance 10 ≈ 0,60." },
    { q: "Votre processus a toujours les mêmes 4 étapes. Que choisissez-vous ?", o: ["Un flux fixe", "Un agent autonome", "Les deux se valent"], e: "C'est plus prévisible, moins cher et plus facile à tester." },
  ],
});

tr("fr", "4-5", {
  body: `
<p class="lead">Le <b>MCP</b> (Model Context Protocol) est un <b>standard ouvert</b> pour connecter des modèles à des outils et des données. Ce que l'USB-C a fait pour les câbles, le MCP le fait pour les intégrations d'IA : vous écrivez l'outil une fois et il fonctionne avec n'importe quel client compatible.</p>

<h3>1. Image du quotidien : la prise universelle</h3>
<p>Avant, chaque application d'IA avait besoin de sa propre intégration avec chaque service : N applications × M services = N·M connexions sur mesure. Avec un standard commun, chaque service publie <b>un</b> serveur MCP et chaque application parle <b>un</b> protocole : N + M pièces.</p>

<h3>2. Les trois acteurs</h3>
<table>
<tr><th>Acteur</th><th>Ce que c'est</th><th>Exemple</th></tr>
<tr><td><b>Host / client</b></td><td>L'application qui contient le LLM</td><td>Un assistant de bureau ou un IDE</td></tr>
<tr><td><b>Serveur MCP</b></td><td>Programme qui expose des outils et des données</td><td>Un qui interroge votre base d'incidents</td></tr>
<tr><td><b>Protocole</b></td><td>Le « langage » commun : messages JSON-RPC 2.0</td><td><code>tools/list</code>, <code>tools/call</code></td></tr></table>

<h3>3. Ce qu'un serveur peut exposer</h3>
<ul>
<li><b>Tools (outils) :</b> fonctions que le modèle peut invoquer.</li>
<li><b>Resources (ressources) :</b> données que le client peut lire (fichiers, enregistrements).</li>
<li><b>Prompts :</b> modèles réutilisables.</li>
</ul>

<h3>4. Une vraie conversation MCP</h3>
<pre><code>// Le client demande quels outils existent
→ {"jsonrpc":"2.0","id":1,"method":"tools/list"}
← {"jsonrpc":"2.0","id":1,"result":{"tools":["add","word_count"]}}

// Le client en invoque un
→ {"jsonrpc":"2.0","id":2,"method":"tools/call",
   "params":{"name":"word_count","arguments":{"text":"a b c"}}}
← {"jsonrpc":"2.0","id":2,"result":3}

// Quelque chose d'invalide
← {"jsonrpc":"2.0","id":3,"error":{"code":-32602,"message":"unknown tool"}}</code></pre>
<table>
<tr><th>Code JSON-RPC</th><th>Signification</th></tr>
<tr><td><code>-32601</code></td><td>Méthode introuvable</td></tr>
<tr><td><code>-32602</code></td><td>Paramètres invalides (ici, outil inconnu)</td></tr></table>
<p>Chaque requête porte un <code>id</code> et la réponse le renvoie, pour les apparier.</p>

<h3>5. Comment on crée un serveur (laboratoire)</h3>
<pre><code>from mcp.server.fastmcp import FastMCP
mcp = FastMCP("demo")

@mcp.tool()
def word_count(text: str) -> int:
    """Compte les mots d'un texte."""
    return len(text.split())

mcp.run()</code></pre>
<p>Le <b>docstring</b> et les <b>annotations de type</b> deviennent la description et le schéma que le modèle lit. Rédigez-les avec soin.</p>

<h3>6. Sécurité : même principe, plus grande portée</h3>
<div class="callout warn">Un serveur MCP donne un accès réel à des systèmes. Chaque outil que vous exposez est une surface d'attaque :<ul>
<li><b>Moindre privilège</b> et identifiants à la portée juste nécessaire.</li>
<li><b>Validez les entrées</b> du modèle comme celles d'un utilisateur.</li>
<li><b>N'installez que des serveurs de confiance :</b> un serveur malveillant peut tenter de manipuler le modèle avec des descriptions ou des résultats trompeurs.</li>
<li><b>Relisez et confirmez</b> les actions avec effets.</li></ul></div>

<h3>7. Quand utiliser le MCP et quand non</h3>
<table>
<tr><th>Utilisez le MCP si…</th><th>Peut-être pas si…</th></tr>
<tr><td>Vous voulez réutiliser des outils dans plusieurs clients ou équipes</td><td>Votre système est une seule application avec deux fonctions</td></tr>
<tr><td>Vous consommez des serveurs déjà faits pour des services courants</td><td>Il vous faut un contrôle maximal et une complexité minimale</td></tr></table>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>handle(request, tools)</code> : un mini serveur qui traite <code>tools/list</code> et <code>tools/call</code> avec les bons codes d'erreur.</div>
`,
  quiz: [
    { q: "Quel problème le MCP résout-il ?", o: ["Il évite de créer une intégration sur mesure pour chaque couple application–service", "Il rend le modèle plus précis", "Il réduit la latence du GPU"], e: "Il passe de N·M intégrations à N + M avec un standard commun." },
    { q: "Quel format de messages le MCP utilise-t-il ?", o: ["JSON-RPC 2.0", "XML", "CSV"], e: "Chaque message porte méthode, paramètres et id." },
    { q: "Vous installez un serveur MCP d'un auteur inconnu. Quel risque prenez-vous ?", o: ["Qu'il manipule le modèle ou accède à des données avec les permissions que vous lui donnez", "Aucun, c'est en lecture seule", "Qu'il consomme plus de GPU"], e: "Il ne faut faire confiance qu'à des serveurs relus et aux permissions minimales." },
  ],
});

tr("fr", "4-6", {
  body: `
<p class="lead"><b>Docker</b> résout l'éternel « ça marche chez moi » : il empaquette votre application avec tout ce dont elle a besoin dans une <b>image</b> qui s'exécute de la même manière n'importe où. C'est l'unité standard de déploiement dans le cloud.</p>

<h3>1. Image du quotidien : le conteneur de transport</h3>
<p>Avant le conteneur standard, chaque marchandise demandait une manutention spéciale. Avec un conteneur aux dimensions fixes, n'importe quel navire, camion ou grue le déplace sans savoir ce qu'il contient. Docker fait de même avec le logiciel.</p>

<h3>2. Les concepts, dans l'ordre</h3>
<table>
<tr><th>Concept</th><th>Ce que c'est</th><th>Analogie</th></tr>
<tr><td><b>Dockerfile</b></td><td>La recette pour construire l'image</td><td>Plan de montage</td></tr>
<tr><td><b>Image</b></td><td>Le paquet construit (lecture seule)</td><td>Le produit emballé</td></tr>
<tr><td><b>Conteneur</b></td><td>Une image en cours d'exécution</td><td>Une unité allumée</td></tr>
<tr><td><b>Registry</b></td><td>Entrepôt d'images (Docker Hub, GitHub, Azure, AWS)</td><td>Entrepôt central</td></tr></table>

<h3>3. Un Dockerfile, ligne à ligne</h3>
<pre><code>FROM python:3.12-slim            # point de départ : Python déjà installé
WORKDIR /app                     # dossier de travail dans le conteneur
COPY requirements.txt .          # d'abord seulement les dépendances...
RUN pip install --no-cache-dir -r requirements.txt   # ...ainsi le cache est réutilisé
COPY . .                         # puis le code (change plus souvent)
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]</code></pre>
<p>L'ordre compte : Docker met des couches en cache. Si vous copiez le code avant d'installer les dépendances, chaque changement réinstalle tout.</p>
<pre><code>docker build -t ai-api .
docker run -p 8000:8000 -e API_KEY=$API_KEY ai-api</code></pre>
<p><code>-p 8000:8000</code> relie le port du conteneur à celui de votre machine.</p>

<h3>4. Configuration et secrets : le principe 12-factor</h3>
<div class="callout warn"><b>La clé ne va pas dans l'image.</b> Quiconque a l'image aurait la clé. On la passe par des <b>variables d'environnement</b> au démarrage. Votre code doit les lire et échouer avec un message clair si elles manquent : <code>ValueError("API_KEY is required")</code>, plutôt que de planter plus tard avec une erreur confuse. Échouez tôt et clairement.</div>

<h3>5. Du conteneur au cloud</h3>
<div class="flow">
  <div class="step"><b>1.</b> Construire l'image</div><div class="arrow">→</div>
  <div class="step"><b>2.</b> La pousser dans un registry</div><div class="arrow">→</div>
  <div class="step"><b>3.</b> Un service managé l'exécute (Cloud Run, Azure Container Apps, AWS App Runner)</div><div class="arrow">→</div>
  <div class="step"><b>4.</b> Vous obtenez une URL, avec mise à l'échelle et redémarrages automatiques</div>
</div>
<table>
<tr><th>Option</th><th>Pour quoi</th></tr>
<tr><td>Service managé de conteneurs</td><td>Le plus simple pour une API ; commencez ici</td></tr>
<tr><td>Kubernetes</td><td>Nombreux services et équipes ; plus grande complexité</td></tr>
<tr><td>Machine virtuelle</td><td>Contrôle total, maintenance à votre charge</td></tr></table>

<h3>6. Ce qu'il faut pour bien exploiter</h3>
<ul>
<li><b>Health check</b> (<code>/health</code>) pour que la plateforme sache s'il faut redémarrer.</li>
<li><b>Logs vers la sortie standard</b>, que la plateforme collecte.</li>
<li><b>Images petites et versions figées</b> des dépendances.</li>
<li><b>Limites de CPU et de mémoire.</b></li>
<li><b>CI/CD :</b> construire, tester et déployer automatiquement à chaque changement.</li>
</ul>
<div class="callout"><b>Gros modèles :</b> une API qui appelle un modèle externe est légère. Si vous hébergez votre propre modèle, il vous faut une machine avec GPU et une pile d'inférence (par exemple vLLM) ; c'est une autre ligue de coût et d'exploitation.</div>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>load_config(env)</code> : il lit <code>API_KEY</code> (obligatoire), <code>PORT</code> et <code>DEBUG</code> avec le comportement décrit.</div>
`,
  quiz: [
    { q: "Où passez-vous la clé d'API à un conteneur ?", o: ["En variable d'environnement à l'exécution", "Dans l'image", "Dans le README"], e: "L'image peut être partagée ; les secrets ne doivent pas y figurer." },
    { q: "Dans le Dockerfile, pourquoi copier requirements.txt avant le code ?", o: ["Pour profiter du cache de couches et ne pas réinstaller les dépendances à chaque changement de code", "Par ordre alphabétique", "Pour qu'il pèse moins"], e: "Les dépendances changent moins que le code." },
    { q: "Votre application démarre sans API_KEY et échoue 10 minutes plus tard avec une erreur confuse. Quel principe avez-vous enfreint ?", o: ["Échouer tôt et avec un message clair", "Utiliser plus de threads", "Mieux mettre en cache"], e: "Validez la configuration au démarrage." },
  ],
});

tr("fr", "4-7", {
  body: `
<p class="lead">Un système d'IA en production échoue de façon subtile : il ne « tombe » pas, il <b>répond moins bien, plus lentement, plus cher ou avec des données inventées</b> sans qu'aucune erreur ne s'affiche. L'<b>observabilité</b> est ce qui vous permet de vous en rendre compte.</p>

<h3>1. Image du quotidien : le tableau de bord d'une voiture</h3>
<p>Vitesse, carburant, température, voyants d'alerte. Sans eux, vous rouleriez à l'aveugle jusqu'à vous retrouver à l'arrêt. L'observabilité est le tableau de bord de votre système.</p>

<h3>2. Les trois piliers</h3>
<table>
<tr><th>Pilier</th><th>Répond à</th><th>Exemple</th></tr>
<tr><td><b>Logs</b></td><td>Que s'est-il passé ?</td><td>« L'appel à l'outil X a échoué avec 503 »</td></tr>
<tr><td><b>Métriques</b></td><td>Combien et à quelle fréquence ?</td><td>Requêtes par minute, latence p95, coût par heure</td></tr>
<tr><td><b>Traces</b></td><td>Par où est passée cette requête et où a-t-elle mis du temps ?</td><td>Récupération 120 ms → LLM 2,3 s → outil 400 ms</td></tr></table>

<h3>3. Que journaliser dans un système avec LLM</h3>
<ul>
<li><b>Latence</b> totale et par étape.</li>
<li><b>Tokens</b> d'entrée et de sortie.</li>
<li><b>Coût</b> estimé par requête.</li>
<li><b>Version du modèle et du prompt.</b> Sans cela, vous ne pouvez pas expliquer un changement de qualité.</li>
<li><b>Outils appelés</b> et leurs résultats.</li>
<li><b>Erreurs et réessais.</b></li>
<li><b>Qualité :</b> notes des utilisateurs et vérifications automatiques.</li>
</ul>
<div class="callout warn"><b>Vie privée :</b> les prompts peuvent contenir des données personnelles ou confidentielles. Décidez ce que vous journalisez, anonymisez et définissez combien de temps vous le conservez.</div>

<h3>4. Pourquoi des percentiles et non la moyenne</h3>
<p>Dix requêtes : <code>[100, 120, 110, 105, 2000, 115, 108, 112, 109, 111]</code> ms. La <b>moyenne</b> est 299 ms et le <b>p50</b> (nearest-rank) 110 ms. Elles décrivent mal ce que voit l'utilisateur : le <b>p95 est 2000 ms</b>, ce qui révèle qu'une requête sur dix attend deux secondes. Un système avec une bonne moyenne et un mauvais p95 a des utilisateurs mécontents que la moyenne ne voit pas.</p>
<p>Méthode <i>nearest-rank</i> : on trie et on prend la position <code>⌈p/100 · n⌉</code>. Avec n = 10 et p = 95, la position est 10, la valeur maximale.</p>

<h3>5. Le coût, calculé</h3>
<p>Les prix typiques s'expriment <b>par million de tokens</b>. Avec 3 $ par million en entrée et 15 $ par million en sortie, une requête de 1 000 tokens d'entrée et 500 de sortie coûte <code>(1000·3 + 500·15) / 1 000 000 = 0,0105 $</code>. Cela semble dérisoire, mais <b>un million de requêtes par mois, c'est 10 500 $</b>. C'est pourquoi on surveille, on fixe un budget et on optimise (modèles plus petits pour les tâches faciles, cache, prompts plus courts).</p>

<h3>6. Alertes utiles (et éviter le bruit)</h3>
<table>
<tr><th>Alerte</th><th>Seuil d'exemple</th></tr>
<tr><td>Latence p95</td><td>&gt; 5 s pendant 10 min</td></tr>
<tr><td>Taux d'erreurs</td><td>&gt; 2 %</td></tr>
<tr><td>Coût quotidien</td><td>&gt; 150 % du prévu</td></tr>
<tr><td>Qualité (évaluation automatique continue)</td><td>Tombe sous le seuil convenu</td></tr></table>
<p>Trop d'alertes sont ignorées. Chaque alerte doit impliquer une action.</p>

<h3>7. Outils</h3>
<p><b>OpenTelemetry</b> (standard ouvert de traces et métriques), <b>Prometheus + Grafana</b> (métriques et tableaux de bord), <b>Langfuse</b> et <b>LangSmith</b> (traces spécifiques aux LLM).</p>
<div class="callout"><b>Télécommunications :</b> c'est la même discipline que la télémétrie et les SLA d'un réseau : latence par percentile, disponibilité et alarmes à seuil.</div>
<div class="callout"><b>Dans l'exercice</b>, vous écrirez <code>percentile</code> (nearest-rank) et <code>cost_usd</code>. Avec les données ci-dessus, le p95 vaut 2000 et la requête coûte 0,0105.</div>
`,
  quiz: [
    { q: "La latence moyenne est de 300 ms, mais le p95 est de 2 s. Qu'est-ce que cela indique ?", o: ["Qu'un utilisateur sur 20 attend bien plus que la moyenne", "Que le système est rapide", "Qu'il y a une erreur de mesure"], e: "La moyenne cache les queues lentes." },
    { q: "Une requête utilise 1 000 tokens d'entrée et 500 de sortie, avec des prix de 3 $ et 15 $ par million. Coût approximatif ?", o: ["0,0105 $", "0,105 $", "1,05 $"], e: "(1000·3 + 500·15) / 1 000 000 = 0,0105 $." },
    { q: "Vous remarquez que la qualité des réponses a baissé la semaine dernière. Quelle donnée journalisée vous aide le plus à l'expliquer ?", o: ["Version du modèle et du prompt", "L'heure de la journée", "La taille du serveur"], e: "Elle permet de corréler le changement avec un déploiement précis." },
  ],
});

tr("fr", "4-8", {
  title: "Projet intégrateur du Bloc 4 : un système d'IA déployable",
  body: `
<p class="lead">Objectif du bloc : <b>développer un système d'IA fonctionnel, pas seulement un notebook</b>. Ce projet transforme votre RAG du bloc 3 en service complet.</p>

<h3>Le scénario</h3>
<p>Votre assistant de manuels doit être accessible par API, avec un outil qui consulte l'état d'un ticket, déployé dans un conteneur et avec des tableaux de bord de base.</p>

<h3>Plan de travail</h3>
<table>
<tr><th>#</th><th>Ce que vous construisez</th><th>Leçon</th></tr>
<tr><td>1</td><td>API avec FastAPI : <code>POST /ask</code> (valide longueur et paramètres) et <code>GET /health</code></td><td>4-2</td></tr>
<tr><td>2</td><td>Un outil <code>get_ticket(id)</code> exposé comme fonction enregistrée, avec validation et en lecture seule</td><td>4-3</td></tr>
<tr><td>3</td><td>Une boucle d'agent avec limite d'étapes et de budget</td><td>4-4</td></tr>
<tr><td>4</td><td>(Facultatif) Exposer l'outil comme serveur MCP</td><td>4-5</td></tr>
<tr><td>5</td><td>Appels au modèle avec timeout, réessais avec backoff et gestion des 429/5xx</td><td>4-1</td></tr>
<tr><td>6</td><td>Journalisation par requête : latence, tokens, coût, version du prompt ; tableau de bord avec p50 et p95</td><td>4-7</td></tr>
<tr><td>7</td><td>Dockerfile, configuration par variables d'environnement et déploiement sur un service managé</td><td>4-6</td></tr>
<tr><td>8</td><td>Tests automatiques : validation, outil inconnu, plafond d'étapes</td><td>4-2, 4-3, 4-4</td></tr></table>

<h3>Critères de « prêt pour la production » (votre liste de contrôle)</h3>
<ul>
<li>☐ L'API rejette les entrées invalides avec un code clair.</li>
<li>☐ Aucune clé dans le code ni dans l'image.</li>
<li>☐ L'agent ne peut pas exécuter d'outils non enregistrés.</li>
<li>☐ Il y a des limites d'étapes, de temps et de coût.</li>
<li>☐ Les pannes du fournisseur ne sont réessayées que lorsque c'est pertinent.</li>
<li>☐ Vous pouvez répondre : combien coûte une requête ? quel est le p95 ?</li>
<li>☐ Il se déploie en une commande et redémarre seul.</li>
</ul>
<div class="callout ok">Avec cette liste, votre projet se distingue de la plupart des démos : il démontre que vous pensez en ingénieure de systèmes.</div>
`,
  quiz: [
    { q: "Qu'est-ce qui distingue ce système d'un notebook ?", o: ["Validation, limites, observabilité et déploiement reproductible", "Qu'il utilise un autre modèle", "Qu'il a plus de graphiques"], e: "L'ingénierie autour du modèle est ce qui le rend fiable." },
    { q: "Votre outil get_ticket accède à une base de données. Quel compte utilisez-vous ?", o: ["Un compte en lecture seule aux permissions minimales", "Celui d'administrateur", "Votre compte personnel"], e: "Moindre privilège face à la possibilité que le modèle soit manipulé." },
  ],
});
