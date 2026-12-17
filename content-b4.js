LESSONS.push(
{
  id: "4-1", block: 4, min: 12,
  title: ["APIs y HTTP: lo esencial", "APIs et HTTP : l'essentiel", "APIs and HTTP essentials"],
  intro: [
    `Una <b>API</b> permite que un programa hable con otro. En la web usa <b>HTTP</b>: un <b>método</b> (<code>GET</code> leer, <code>POST</code> crear), una <b>URL</b>, <b>headers</b>, un <b>body</b> JSON y un <b>código de estado</b>: <code>200</code> OK, <code>400</code> petición inválida, <code>401</code> sin autorización, <code>404</code> no existe, <code>429</code> demasiadas peticiones, <code>500</code> error del servidor. Las APIs de LLM fallan a menudo con 429 y 5xx: la solución estándar es reintentar con <b>backoff exponencial</b> (esperar 1, 2, 4… segundos) y solo cuando el error es transitorio.`,
    `Une <b>API</b> permet à un programme de parler à un autre. Sur le web elle utilise <b>HTTP</b> : une <b>méthode</b> (<code>GET</code> lire, <code>POST</code> créer), une <b>URL</b>, des <b>headers</b>, un <b>body</b> JSON et un <b>code de statut</b> : <code>200</code> OK, <code>400</code> requête invalide, <code>401</code> non autorisé, <code>404</code> inexistant, <code>429</code> trop de requêtes, <code>500</code> erreur serveur. Les API de LLM échouent souvent avec 429 et 5xx : la solution standard est de réessayer avec un <b>backoff exponentiel</b> (attendre 1, 2, 4… secondes) et seulement pour les erreurs transitoires.`,
    `An <b>API</b> lets one program talk to another. On the web it uses <b>HTTP</b>: a <b>method</b> (<code>GET</code> read, <code>POST</code> create), a <b>URL</b>, <b>headers</b>, a JSON <b>body</b> and a <b>status code</b>: <code>200</code> OK, <code>400</code> bad request, <code>401</code> unauthorized, <code>404</code> not found, <code>429</code> too many requests, <code>500</code> server error. LLM APIs often fail with 429 and 5xx: the standard fix is retrying with <b>exponential backoff</b> (wait 1, 2, 4… seconds) and only for transient errors.`],
  quiz: { q: ["¿Qué error NO conviene reintentar?", "Quelle erreur ne faut-il PAS réessayer ?", "Which error should NOT be retried?"], o: ["401", "429", "503"], a: 0 },
  ex: {
    p: ["Escribe <code>is_retryable(status)</code> (True para 429 y 500-599) y <code>backoff_delays(retries, base=1.0)</code> que devuelva la lista <code>[base, 2·base, 4·base, …]</code> de longitud <code>retries</code>.", "Écrivez <code>is_retryable(status)</code> (True pour 429 et 500-599) et <code>backoff_delays(retries, base=1.0)</code> renvoyant la liste <code>[base, 2·base, 4·base, …]</code> de longueur <code>retries</code>.", "Write <code>is_retryable(status)</code> (True for 429 and 500-599) and <code>backoff_delays(retries, base=1.0)</code> returning the list <code>[base, 2·base, 4·base, …]</code> of length <code>retries</code>."],
    start: R`def is_retryable(status):
    # your code here
    pass

def backoff_delays(retries, base=1.0):
    # your code here
    pass
`,
    sol: R`def is_retryable(status):
    return status == 429 or 500 <= status <= 599

def backoff_delays(retries, base=1.0):
    return [base * 2 ** i for i in range(retries)]
`,
    test: R`assert is_retryable(429) and is_retryable(500) and is_retryable(503), "429 and 5xx are retryable"
assert not is_retryable(200) and not is_retryable(401) and not is_retryable(404), "200/401/404 must not be retried"
assert backoff_delays(4) == [1.0, 2.0, 4.0, 8.0], f"got {backoff_delays(4)}"
assert backoff_delays(3, base=0.5) == [0.5, 1.0, 2.0], f"got {backoff_delays(3, 0.5)}"`,
  },
},
{
  id: "4-2", block: 4, min: 12,
  title: ["FastAPI: validar entradas con modelos", "FastAPI : valider les entrées avec des modèles", "FastAPI: validating input with models"],
  intro: [
    `<b>FastAPI</b> crea APIs en Python con muy poco código. Los datos de entrada se declaran con modelos <b>Pydantic</b> (tipos + restricciones) y FastAPI valida solo, respondiendo <code>422</code> si algo no cumple. Una API de IA es una función <code>POST /generate</code> que recibe un prompt y devuelve texto. <b>Laboratorio</b>: guarda el código como <code>main.py</code> y lanza <code>uvicorn main:app --reload</code>; abre <code>/docs</code> para probarlo. Aquí practicas la idea central: <b>validar antes de procesar</b>.`,
    `<b>FastAPI</b> crée des API Python avec très peu de code. Les données d'entrée se déclarent avec des modèles <b>Pydantic</b> (types + contraintes) et FastAPI valide seul, en répondant <code>422</code> en cas d'erreur. Une API d'IA est une fonction <code>POST /generate</code> qui reçoit un prompt et renvoie du texte. <b>Labo</b> : enregistrez le code en <code>main.py</code> et lancez <code>uvicorn main:app --reload</code> ; ouvrez <code>/docs</code> pour tester. Ici vous pratiquez l'idée centrale : <b>valider avant de traiter</b>.`,
    `<b>FastAPI</b> builds Python APIs with very little code. Input data is declared with <b>Pydantic</b> models (types + constraints) and FastAPI validates automatically, answering <code>422</code> on failure. An AI API is a <code>POST /generate</code> function that takes a prompt and returns text. <b>Lab</b>: save the code as <code>main.py</code> and run <code>uvicorn main:app --reload</code>; open <code>/docs</code> to try it. Here you practice the core idea: <b>validate before processing</b>.`],
  code: R`# Lab: main.py
from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI()

class GenerateRequest(BaseModel):
    prompt: str = Field(min_length=1, max_length=2000)
    temperature: float = Field(default=0.7, ge=0, le=2)

@app.post("/generate")
def generate(req: GenerateRequest):
    return {"text": f"echo: {req.prompt}"}`,
  quiz: { q: ["¿Qué código devuelve FastAPI si la entrada no valida?", "Quel code FastAPI renvoie-t-il si l'entrée est invalide ?", "Which code does FastAPI return when input is invalid?"], o: ["422", "200", "404"], a: 0 },
  ex: {
    p: ["Escribe <code>validate_request(data)</code> que devuelva una lista de errores: <code>prompt</code> debe ser un str no vacío de máx. 2000 caracteres; <code>temperature</code> (opcional, por defecto 0.7) un número entre 0 y 2.", "Écrivez <code>validate_request(data)</code> renvoyant une liste d'erreurs : <code>prompt</code> doit être un str non vide de 2000 caractères max ; <code>temperature</code> (optionnel, 0.7 par défaut) un nombre entre 0 et 2.", "Write <code>validate_request(data)</code> returning a list of errors: <code>prompt</code> must be a non-empty str of at most 2000 chars; <code>temperature</code> (optional, default 0.7) a number between 0 and 2."],
    start: R`def validate_request(data):
    # your code here
    pass
`,
    sol: R`def validate_request(data):
    errors = []
    prompt = data.get("prompt")
    if not isinstance(prompt, str) or not prompt.strip():
        errors.append("prompt must be a non-empty string")
    elif len(prompt) > 2000:
        errors.append("prompt too long")
    temp = data.get("temperature", 0.7)
    if isinstance(temp, bool) or not isinstance(temp, (int, float)) or not 0 <= temp <= 2:
        errors.append("temperature must be between 0 and 2")
    return errors
`,
    test: R`assert validate_request({"prompt": "hi"}) == [], "defaults must be valid"
assert validate_request({"prompt": "hi", "temperature": 1.5}) == [], "temperature 1.5 is valid"
assert len(validate_request({"prompt": ""})) == 1, "empty prompt is invalid"
assert len(validate_request({})) == 1, "missing prompt is invalid"
assert len(validate_request({"prompt": "x" * 2001})) == 1, "too long prompt is invalid"
assert len(validate_request({"prompt": "hi", "temperature": 3})) == 1, "temperature 3 is invalid"`,
  },
},
{
  id: "4-3", block: 4, min: 15,
  title: ["Tool calling: de la intención a la función", "Tool calling : de l'intention à la fonction", "Tool calling: from intent to function"],
  intro: [
    `Con <b>tool calling</b> el LLM no ejecuta nada: devuelve un JSON que dice <i>qué herramienta</i> quiere usar y <i>con qué argumentos</i>, por ejemplo <code>{"tool": "get_weather", "args": {"city": "Paris"}}</code>. <b>Tu código</b> valida, ejecuta la función y devuelve el resultado al modelo. Un <b>registro de herramientas</b> (dict nombre → función) permite despacharlas. <b>Seguridad</b>: nunca ejecutes una herramienta que no esté en la lista y valida siempre los argumentos; el modelo puede equivocarse o ser manipulado.`,
    `Avec le <b>tool calling</b> le LLM n'exécute rien : il renvoie un JSON indiquant <i>quel outil</i> utiliser et <i>avec quels arguments</i>, par exemple <code>{"tool": "get_weather", "args": {"city": "Paris"}}</code>. <b>Votre code</b> valide, exécute la fonction et renvoie le résultat au modèle. Un <b>registre d'outils</b> (dict nom → fonction) permet de les distribuer. <b>Sécurité</b> : n'exécutez jamais un outil absent de la liste et validez toujours les arguments ; le modèle peut se tromper ou être manipulé.`,
    `With <b>tool calling</b> the LLM executes nothing: it returns JSON saying <i>which tool</i> it wants and <i>with which arguments</i>, e.g. <code>{"tool": "get_weather", "args": {"city": "Paris"}}</code>. <b>Your code</b> validates, runs the function and returns the result to the model. A <b>tool registry</b> (dict name → function) dispatches calls. <b>Security</b>: never run a tool that is not on the list and always validate arguments; the model can be wrong or manipulated.`],
  quiz: { q: ["¿Quién ejecuta realmente la herramienta?", "Qui exécute réellement l'outil ?", "Who actually runs the tool?"], o: [["Tu código", "Votre code", "Your code"], ["El LLM", "Le LLM", "The LLM"]], a: 0 },
  ex: {
    p: ["Escribe <code>dispatch(call, registry)</code>: <code>call</code> es un dict <code>{'tool', 'args'}</code>. Devuelve <code>{'ok': True, 'result': ...}</code>; si la herramienta no existe, <code>{'ok': False, 'error': 'unknown tool: NAME'}</code>; si la función lanza excepción o los argumentos no coinciden, <code>{'ok': False, 'error': ...}</code>.", "Écrivez <code>dispatch(call, registry)</code> : <code>call</code> est un dict <code>{'tool', 'args'}</code>. Renvoie <code>{'ok': True, 'result': ...}</code> ; si l'outil n'existe pas, <code>{'ok': False, 'error': 'unknown tool: NAME'}</code> ; si la fonction lève une exception ou si les arguments ne correspondent pas, <code>{'ok': False, 'error': ...}</code>.", "Write <code>dispatch(call, registry)</code>: <code>call</code> is a dict <code>{'tool', 'args'}</code>. Return <code>{'ok': True, 'result': ...}</code>; for an unknown tool <code>{'ok': False, 'error': 'unknown tool: NAME'}</code>; if the function raises or arguments do not match, <code>{'ok': False, 'error': ...}</code>."],
    start: R`def dispatch(call, registry):
    # your code here
    pass
`,
    sol: R`def dispatch(call, registry):
    name = call.get("tool")
    if name not in registry:
        return {"ok": False, "error": f"unknown tool: {name}"}
    try:
        return {"ok": True, "result": registry[name](**call.get("args", {}))}
    except Exception as e:
        return {"ok": False, "error": str(e)}
`,
    test: R`reg = {"add": lambda a, b: a + b, "boom": lambda: 1 / 0}
assert dispatch({"tool": "add", "args": {"a": 1, "b": 2}}, reg) == {"ok": True, "result": 3}, "valid call must succeed"
r = dispatch({"tool": "rm_rf", "args": {}}, reg)
assert r == {"ok": False, "error": "unknown tool: rm_rf"}, f"got {r}"
assert dispatch({"tool": "boom", "args": {}}, reg)["ok"] is False, "exceptions must be caught"
assert dispatch({"tool": "add", "args": {"a": 1}}, reg)["ok"] is False, "missing arguments must be caught"`,
  },
},
{
  id: "4-4", block: 4, min: 15,
  title: ["El bucle del agente (ReAct) y LangGraph", "La boucle de l'agent (ReAct) et LangGraph", "The agent loop (ReAct) and LangGraph"],
  intro: [
    `Un <b>agente</b> es un LLM dentro de un bucle: <b>pensar → actuar (tool) → observar → repetir</b> hasta tener respuesta final. Hay que poner un <b>límite de pasos</b> para evitar bucles infinitos y registrar cada paso. <b>LangGraph</b> modela esto como un <b>grafo</b>: nodos (modelo, herramientas), aristas (qué sigue) y un <b>estado</b> compartido; añade persistencia, reintentos y <i>human-in-the-loop</i>. <b>LangChain</b> aporta integraciones. Primero entiende el bucle a mano y luego usa el framework. Aquí el modelo está simulado por una función.`,
    `Un <b>agent</b> est un LLM dans une boucle : <b>penser → agir (outil) → observer → répéter</b> jusqu'à la réponse finale. Il faut une <b>limite d'étapes</b> pour éviter les boucles infinies et journaliser chaque étape. <b>LangGraph</b> modélise cela comme un <b>graphe</b> : nœuds (modèle, outils), arêtes (la suite) et un <b>état</b> partagé ; il ajoute persistance, reprises et <i>human-in-the-loop</i>. <b>LangChain</b> apporte les intégrations. Comprenez d'abord la boucle à la main, puis utilisez le framework. Ici le modèle est simulé par une fonction.`,
    `An <b>agent</b> is an LLM inside a loop: <b>think → act (tool) → observe → repeat</b> until it has a final answer. You need a <b>step limit</b> to prevent infinite loops and you should log each step. <b>LangGraph</b> models this as a <b>graph</b>: nodes (model, tools), edges (what comes next) and shared <b>state</b>; it adds persistence, retries and <i>human-in-the-loop</i>. <b>LangChain</b> provides integrations. Understand the loop by hand first, then use the framework. Here the model is simulated by a function.`],
  qa: ["Un agente sin límite de pasos es como un test sin timeout: puede quedarse colgado y costar dinero.", "Un agent sans limite d'étapes est comme un test sans timeout : il peut se bloquer et coûter cher.", "An agent without a step limit is like a test without a timeout: it can hang and cost money."],
  quiz: { q: ["¿Por qué limitar los pasos de un agente?", "Pourquoi limiter les étapes d'un agent ?", "Why cap an agent's steps?"], o: [["Evitar bucles infinitos y costes", "Éviter boucles infinies et coûts", "Avoid infinite loops and cost"], ["Hacerlo más creativo", "Le rendre plus créatif", "Make it more creative"]], a: 0 },
  ex: {
    p: ["Escribe <code>run_agent(model, tools, question, max_steps=5)</code>. <code>model(history)</code> devuelve <code>{'tool','args'}</code> o <code>{'final': texto}</code>. Si hay <code>final</code>, devuélvelo como str. Si pide una herramienta, ejecútala y añade <code>(tool, resultado)</code> al historial. Si se agotan los pasos, devuelve <code>'STOPPED: max steps'</code>.", "Écrivez <code>run_agent(model, tools, question, max_steps=5)</code>. <code>model(history)</code> renvoie <code>{'tool','args'}</code> ou <code>{'final': texte}</code>. S'il y a <code>final</code>, renvoyez-le en str. Si un outil est demandé, exécutez-le et ajoutez <code>(tool, résultat)</code> à l'historique. Si les étapes sont épuisées, renvoyez <code>'STOPPED: max steps'</code>.", "Write <code>run_agent(model, tools, question, max_steps=5)</code>. <code>model(history)</code> returns <code>{'tool','args'}</code> or <code>{'final': text}</code>. If <code>final</code>, return it as a str. If a tool is requested, run it and append <code>(tool, result)</code> to history. If steps run out, return <code>'STOPPED: max steps'</code>."],
    start: R`def run_agent(model, tools, question, max_steps=5):
    history = [("user", question)]
    # your code here
    pass
`,
    sol: R`def run_agent(model, tools, question, max_steps=5):
    history = [("user", question)]
    for _ in range(max_steps):
        action = model(history)
        if "final" in action:
            return str(action["final"])
        result = tools[action["tool"]](**action.get("args", {}))
        history.append((action["tool"], result))
    return "STOPPED: max steps"
`,
    test: R`tools = {"add": lambda a, b: a + b}
def smart(history):
    if len(history) == 1:
        return {"tool": "add", "args": {"a": 2, "b": 3}}
    return {"final": f"The answer is {history[-1][1]}"}
assert run_agent(smart, tools, "2+3?") == "The answer is 5", f"got {run_agent(smart, tools, '2+3?')}"
looping = lambda history: {"tool": "add", "args": {"a": 1, "b": 1}}
assert run_agent(looping, tools, "x", max_steps=3) == "STOPPED: max steps", "must stop looping agents"`,
  },
},
{
  id: "4-5", block: 4, min: 15,
  title: ["MCP: exponer herramientas de forma estándar", "MCP : exposer des outils de façon standard", "MCP: exposing tools in a standard way"],
  intro: [
    `<b>MCP</b> (Model Context Protocol) es un estándar abierto para conectar LLMs con herramientas y datos: un <b>servidor MCP</b> expone herramientas con un <b>nombre</b>, una <b>descripción</b> y un <b>esquema JSON</b> de entrada; un <b>cliente</b> (la app con el LLM) las lista (<code>tools/list</code>) y las invoca (<code>tools/call</code>). Los mensajes son <b>JSON-RPC 2.0</b>. Ventaja: escribes la herramienta una vez y funciona con cualquier cliente compatible. Una buena <b>descripción</b> es clave: es lo que el modelo lee para decidir cuándo usarla. <b>Laboratorio</b>: crea un servidor con el SDK de Python <code>mcp</code> (<code>FastMCP</code>).`,
    `Le <b>MCP</b> (Model Context Protocol) est un standard ouvert pour connecter les LLM à des outils et des données : un <b>serveur MCP</b> expose des outils avec un <b>nom</b>, une <b>description</b> et un <b>schéma JSON</b> d'entrée ; un <b>client</b> (l'application avec le LLM) les liste (<code>tools/list</code>) et les appelle (<code>tools/call</code>). Les messages sont en <b>JSON-RPC 2.0</b>. Avantage : on écrit l'outil une fois et il fonctionne avec tout client compatible. Une bonne <b>description</b> est essentielle : c'est ce que le modèle lit pour décider quand l'utiliser. <b>Labo</b> : créez un serveur avec le SDK Python <code>mcp</code> (<code>FastMCP</code>).`,
    `<b>MCP</b> (Model Context Protocol) is an open standard to connect LLMs to tools and data: an <b>MCP server</b> exposes tools with a <b>name</b>, a <b>description</b> and a JSON <b>input schema</b>; a <b>client</b> (the app with the LLM) lists them (<code>tools/list</code>) and calls them (<code>tools/call</code>). Messages are <b>JSON-RPC 2.0</b>. Benefit: write a tool once and it works with any compatible client. A good <b>description</b> is key: it is what the model reads to decide when to use it. <b>Lab</b>: build a server with the Python <code>mcp</code> SDK (<code>FastMCP</code>).`],
  code: R`# Lab: server.py
from mcp.server.fastmcp import FastMCP
mcp = FastMCP("demo")

@mcp.tool()
def word_count(text: str) -> int:
    """Count the words in a text."""
    return len(text.split())

if __name__ == "__main__":
    mcp.run()`,
  quiz: { q: ["¿Qué formato de mensajes usa MCP?", "Quel format de messages utilise MCP ?", "Which message format does MCP use?"], o: ["JSON-RPC 2.0", "XML", "CSV"], a: 0 },
  ex: {
    p: ["Escribe <code>handle(request, tools)</code> para JSON-RPC. <code>tools</code> es <code>{nombre: función}</code>. Método <code>tools/list</code> → <code>{'jsonrpc':'2.0','id':id,'result':{'tools':[nombres ordenados]}}</code>. Método <code>tools/call</code> con <code>params {'name','arguments'}</code> → <code>result</code> con la salida de la función. Herramienta desconocida → <code>{'jsonrpc':'2.0','id':id,'error':{'code':-32602,'message':'unknown tool'}}</code>. Método desconocido → error con código <code>-32601</code>.", "Écrivez <code>handle(request, tools)</code> pour JSON-RPC. <code>tools</code> est <code>{nom: fonction}</code>. Méthode <code>tools/list</code> → <code>{'jsonrpc':'2.0','id':id,'result':{'tools':[noms triés]}}</code>. Méthode <code>tools/call</code> avec <code>params {'name','arguments'}</code> → <code>result</code> avec la sortie de la fonction. Outil inconnu → <code>{'jsonrpc':'2.0','id':id,'error':{'code':-32602,'message':'unknown tool'}}</code>. Méthode inconnue → erreur de code <code>-32601</code>.", "Write <code>handle(request, tools)</code> for JSON-RPC. <code>tools</code> is <code>{name: function}</code>. Method <code>tools/list</code> → <code>{'jsonrpc':'2.0','id':id,'result':{'tools':[sorted names]}}</code>. Method <code>tools/call</code> with <code>params {'name','arguments'}</code> → <code>result</code> holding the function output. Unknown tool → <code>{'jsonrpc':'2.0','id':id,'error':{'code':-32602,'message':'unknown tool'}}</code>. Unknown method → error code <code>-32601</code>."],
    start: R`def handle(request, tools):
    # your code here
    pass
`,
    sol: R`def handle(request, tools):
    rid = request.get("id")
    method = request.get("method")
    if method == "tools/list":
        return {"jsonrpc": "2.0", "id": rid, "result": {"tools": sorted(tools)}}
    if method == "tools/call":
        params = request.get("params", {})
        name = params.get("name")
        if name not in tools:
            return {"jsonrpc": "2.0", "id": rid, "error": {"code": -32602, "message": "unknown tool"}}
        return {"jsonrpc": "2.0", "id": rid, "result": tools[name](**params.get("arguments", {}))}
    return {"jsonrpc": "2.0", "id": rid, "error": {"code": -32601, "message": "method not found"}}
`,
    test: R`tools = {"word_count": lambda text: len(text.split()), "add": lambda a, b: a + b}
r = handle({"jsonrpc": "2.0", "id": 1, "method": "tools/list"}, tools)
assert r == {"jsonrpc": "2.0", "id": 1, "result": {"tools": ["add", "word_count"]}}, f"got {r}"
r = handle({"jsonrpc": "2.0", "id": 2, "method": "tools/call", "params": {"name": "word_count", "arguments": {"text": "a b c"}}}, tools)
assert r == {"jsonrpc": "2.0", "id": 2, "result": 3}, f"got {r}"
r = handle({"jsonrpc": "2.0", "id": 3, "method": "tools/call", "params": {"name": "nope", "arguments": {}}}, tools)
assert r["error"]["code"] == -32602, f"unknown tool must give -32602, got {r}"
assert handle({"jsonrpc": "2.0", "id": 4, "method": "foo"}, tools)["error"]["code"] == -32601, "unknown method must give -32601"`,
  },
},
{
  id: "4-6", block: 4, min: 15,
  title: ["Docker y despliegue en la nube", "Docker et déploiement cloud", "Docker and cloud deployment"],
  intro: [
    `<b>Docker</b> empaqueta tu app con todas sus dependencias en una <b>imagen</b>; un <b>contenedor</b> es una imagen en ejecución. Así "funciona en mi máquina" pasa a "funciona en cualquier sitio". Un <b>Dockerfile</b> describe la imagen. Despliegue en la nube: construyes la imagen, la subes a un <b>registry</b> y un servicio gestionado (Cloud Run, Azure Container Apps, AWS App Runner…) la ejecuta, escala y expone una URL. Buenas prácticas: <b>secretos por variables de entorno</b> (nunca en la imagen), un <b>health check</b> (<code>/health</code>) y configuración externa (<b>12-factor</b>). <b>Laboratorio</b>: contenedoriza la API de la lección 4-2 y ejecútala con <code>docker run -p 8000:8000</code>.`,
    `<b>Docker</b> empaquette votre app avec toutes ses dépendances dans une <b>image</b> ; un <b>conteneur</b> est une image en cours d'exécution. Ainsi « ça marche chez moi » devient « ça marche partout ». Un <b>Dockerfile</b> décrit l'image. Déploiement cloud : vous construisez l'image, la poussez dans un <b>registry</b> et un service managé (Cloud Run, Azure Container Apps, AWS App Runner…) l'exécute, la met à l'échelle et expose une URL. Bonnes pratiques : <b>secrets par variables d'environnement</b> (jamais dans l'image), un <b>health check</b> (<code>/health</code>) et une configuration externe (<b>12-factor</b>). <b>Labo</b> : conteneurisez l'API de la leçon 4-2 et lancez-la avec <code>docker run -p 8000:8000</code>.`,
    `<b>Docker</b> packages your app with all its dependencies into an <b>image</b>; a <b>container</b> is a running image. "Works on my machine" becomes "works anywhere". A <b>Dockerfile</b> describes the image. Cloud deployment: build the image, push it to a <b>registry</b> and a managed service (Cloud Run, Azure Container Apps, AWS App Runner…) runs it, scales it and exposes a URL. Best practices: <b>secrets via environment variables</b> (never in the image), a <b>health check</b> (<code>/health</code>) and external configuration (<b>12-factor</b>). <b>Lab</b>: containerize the API from lesson 4-2 and run it with <code>docker run -p 8000:8000</code>.`],
  code: R`# Dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]

# build and run
docker build -t ai-api .
docker run -p 8000:8000 -e API_KEY=$API_KEY ai-api`,
  quiz: { q: ["¿Dónde deben ir las claves de API en un contenedor?", "Où mettre les clés d'API dans un conteneur ?", "Where should API keys go in a container?"], o: [["Variables de entorno", "Variables d'environnement", "Environment variables"], ["Dentro de la imagen", "Dans l'image", "Inside the image"]], a: 0 },
  ex: {
    p: ["Escribe <code>load_config(env)</code> que lea del dict <code>env</code>: <code>API_KEY</code> (obligatoria; si falta lanza <code>ValueError('API_KEY is required')</code>), <code>PORT</code> (int, por defecto 8000) y <code>DEBUG</code> (True solo si vale <code>'1'</code> o <code>'true'</code>, sin distinguir mayúsculas). Devuelve un dict.", "Écrivez <code>load_config(env)</code> lisant le dict <code>env</code> : <code>API_KEY</code> (obligatoire ; si absente, levez <code>ValueError('API_KEY is required')</code>), <code>PORT</code> (int, 8000 par défaut) et <code>DEBUG</code> (True seulement si <code>'1'</code> ou <code>'true'</code>, insensible à la casse). Renvoie un dict.", "Write <code>load_config(env)</code> reading from dict <code>env</code>: <code>API_KEY</code> (required; if missing raise <code>ValueError('API_KEY is required')</code>), <code>PORT</code> (int, default 8000) and <code>DEBUG</code> (True only for <code>'1'</code> or <code>'true'</code>, case-insensitive). Return a dict."],
    start: R`def load_config(env):
    # your code here
    pass
`,
    sol: R`def load_config(env):
    if not env.get("API_KEY"):
        raise ValueError("API_KEY is required")
    return {
        "api_key": env["API_KEY"],
        "port": int(env.get("PORT", 8000)),
        "debug": env.get("DEBUG", "").lower() in ("1", "true"),
    }
`,
    test: R`cfg = load_config({"API_KEY": "k"})
assert cfg == {"api_key": "k", "port": 8000, "debug": False}, f"got {cfg}"
cfg = load_config({"API_KEY": "k", "PORT": "9000", "DEBUG": "TRUE"})
assert cfg["port"] == 9000 and cfg["debug"] is True, f"got {cfg}"
try:
    load_config({})
    raise AssertionError("must raise ValueError when API_KEY is missing")
except ValueError as e:
    assert str(e) == "API_KEY is required", f"wrong message: {e}"`,
  },
},
{
  id: "4-7", block: 4, min: 15,
  title: ["Observabilidad: trazas, latencia y coste", "Observabilité : traces, latence et coût", "Observability: traces, latency and cost"],
  intro: [
    `Un sistema de IA en producción falla de formas sutiles, así que necesitas <b>observabilidad</b>: <b>logs</b> (qué pasó), <b>métricas</b> (cuánto y con qué frecuencia) y <b>trazas</b> (el recorrido de una petición por cada paso: retrieval, LLM, herramientas). Para LLMs, registra siempre: <b>latencia</b>, <b>tokens</b> de entrada y salida, <b>coste</b>, versión del modelo y del prompt, y errores. Para latencia, mira los <b>percentiles</b> (p50, p95) y no la media: unas pocas peticiones lentas arruinan la experiencia. Herramientas: OpenTelemetry, Langfuse, LangSmith, Prometheus + Grafana.`,
    `Un système d'IA en production échoue de façons subtiles : il faut de l'<b>observabilité</b> : <b>logs</b> (ce qui s'est passé), <b>métriques</b> (combien, à quelle fréquence) et <b>traces</b> (le parcours d'une requête à chaque étape : retrieval, LLM, outils). Pour les LLM, enregistrez toujours : <b>latence</b>, <b>tokens</b> d'entrée et de sortie, <b>coût</b>, version du modèle et du prompt, et erreurs. Pour la latence, regardez les <b>percentiles</b> (p50, p95) et non la moyenne : quelques requêtes lentes ruinent l'expérience. Outils : OpenTelemetry, Langfuse, LangSmith, Prometheus + Grafana.`,
    `An AI system in production fails in subtle ways, so you need <b>observability</b>: <b>logs</b> (what happened), <b>metrics</b> (how much, how often) and <b>traces</b> (a request's path through each step: retrieval, LLM, tools). For LLMs always record: <b>latency</b>, input and output <b>tokens</b>, <b>cost</b>, model and prompt version, and errors. For latency, watch <b>percentiles</b> (p50, p95), not the mean: a few slow requests ruin the experience. Tools: OpenTelemetry, Langfuse, LangSmith, Prometheus + Grafana.`],
  qa: ["Es como la telemetría de un equipo de red: sin métricas por percentil no ves los picos.", "C'est comme la télémétrie d'un équipement réseau : sans métriques par percentile, on ne voit pas les pics.", "Like telemetry on network equipment: without percentile metrics you miss the spikes."],
  quiz: { q: ["¿Por qué mirar p95 y no solo la media de latencia?", "Pourquoi regarder p95 et pas seulement la latence moyenne ?", "Why look at p95 rather than only mean latency?"], o: [["La media oculta las peticiones lentas", "La moyenne cache les requêtes lentes", "The mean hides slow requests"], ["p95 es más barato de calcular", "p95 est moins cher à calculer", "p95 is cheaper to compute"]], a: 0 },
  ex: {
    p: ["Escribe <code>percentile(values, p)</code> (método <i>nearest-rank</i>: ordena y toma el elemento en la posición <code>ceil(p/100·n)</code>, base 1) y <code>cost_usd(in_tokens, out_tokens, price_in, price_out)</code> con precios <b>por millón</b> de tokens.", "Écrivez <code>percentile(values, p)</code> (méthode <i>nearest-rank</i> : trier et prendre l'élément à la position <code>ceil(p/100·n)</code>, base 1) et <code>cost_usd(in_tokens, out_tokens, price_in, price_out)</code> avec des prix <b>par million</b> de tokens.", "Write <code>percentile(values, p)</code> (<i>nearest-rank</i> method: sort and take the item at position <code>ceil(p/100·n)</code>, 1-based) and <code>cost_usd(in_tokens, out_tokens, price_in, price_out)</code> with prices <b>per million</b> tokens."],
    start: R`import math

def percentile(values, p):
    # your code here
    pass

def cost_usd(in_tokens, out_tokens, price_in, price_out):
    # your code here
    pass
`,
    sol: R`import math

def percentile(values, p):
    s = sorted(values)
    rank = max(1, math.ceil(p / 100 * len(s)))
    return s[rank - 1]

def cost_usd(in_tokens, out_tokens, price_in, price_out):
    return (in_tokens * price_in + out_tokens * price_out) / 1_000_000
`,
    test: R`lat = [100, 120, 110, 105, 2000, 115, 108, 112, 109, 111]
assert percentile(lat, 50) == 110, f"p50 should be 110, got {percentile(lat, 50)}"
assert percentile(lat, 95) == 2000, f"p95 should expose the slow request, got {percentile(lat, 95)}"
assert percentile([5], 99) == 5, "single value"
assert abs(cost_usd(1000, 500, 3.0, 15.0) - 0.0105) < 1e-12, f"got {cost_usd(1000, 500, 3.0, 15.0)}"`,
  },
},
);
