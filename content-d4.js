// Block 4 rewritten in depth. Exercises stay as verified in content-b4.js.
addBefore("4-1", {
  id: "4-0", block: 4, min: 15,
  title: "De un notebook a un sistema: qué significa «producción»",
  body: `
<p class="lead">Un notebook que funciona en tu portátil es una <b>demostración</b>. Un sistema de producción es algo que <b>otras personas usan a diario, que no se cae, que cuesta lo previsto y que alguien puede mantener</b>. Este bloque cubre la distancia entre ambos.</p>

<h3>1. Imagen cotidiana: la receta frente al restaurante</h3>
<p>Cocinar bien un plato en casa es un notebook. Servir 200 comidas cada noche, con higiene, tiempos, costes, proveedores y un plan para cuando falte un cocinero, es producción. La receta es una parte pequeña del negocio.</p>

<h3>2. Qué cambia entre demo y producción</h3>
<table>
<tr><th>Demo</th><th>Producción</th></tr>
<tr><td>Un usuario (tú)</td><td>Cientos o miles, a la vez</td></tr>
<tr><td>Funciona «casi siempre»</td><td>Debe fallar de forma controlada</td></tr>
<tr><td>Coste irrelevante</td><td>Cada petición tiene un precio</td></tr>
<tr><td>Se ejecuta a mano</td><td>Se despliega, se versiona, se reinicia sola</td></tr>
<tr><td>Si falla, lo miras</td><td>Si falla a las 3 a. m., alguien debe enterarse</td></tr>
<tr><td>Datos de prueba</td><td>Entradas imprevisibles, hostiles o enormes</td></tr></table>

<h3>3. La arquitectura típica de un sistema de IA</h3>
<div class="flow">
  <div class="step"><b>Cliente</b>App web, móvil u otro servicio</div><div class="arrow">→</div>
  <div class="step"><b>API</b>FastAPI: valida y enruta</div><div class="arrow">→</div>
  <div class="step"><b>Lógica de IA</b>RAG, agente, herramientas</div><div class="arrow">→</div>
  <div class="step"><b>Modelo</b>API externa o propio</div>
</div>
<div class="flow">
  <div class="step"><b>Datos</b>Base vectorial, SQL, ficheros</div><div class="arrow">·</div>
  <div class="step"><b>Observabilidad</b>Logs, métricas, trazas</div><div class="arrow">·</div>
  <div class="step"><b>Despliegue</b>Docker + nube + CI/CD</div><div class="arrow">·</div>
  <div class="step"><b>Seguridad</b>Claves, permisos, validación</div>
</div>

<h3>4. Los cinco riesgos específicos de un sistema con LLM</h3>
<table>
<tr><th>Riesgo</th><th>Ejemplo</th><th>Mitigación</th></tr>
<tr><td><b>Coste</b></td><td>Un bucle de agente sin límite consume cientos de euros</td><td>Límite de pasos y presupuesto, métricas de tokens</td></tr>
<tr><td><b>Latencia</b></td><td>Una respuesta tarda 20 s</td><td>Streaming, caché, modelo más pequeño</td></tr>
<tr><td><b>Disponibilidad</b></td><td>El proveedor devuelve 429/503</td><td>Reintentos con backoff, alternativas</td></tr>
<tr><td><b>Seguridad</b></td><td>Prompt injection ejecuta una herramienta peligrosa</td><td>Mínimo privilegio, validación, confirmación humana</td></tr>
<tr><td><b>Calidad</b></td><td>Una actualización del modelo cambia el comportamiento</td><td>Versiones fijadas, pruebas de regresión</td></tr></table>

<h3>5. Mentalidad de ingeniería</h3>
<ul>
<li><b>Todo lo externo falla:</b> la red, el modelo, el usuario, tus datos.</li>
<li><b>Todo lo que no mides, no lo controlas.</b></li>
<li><b>Todo lo que no se prueba, se rompe</b> en la siguiente actualización.</li>
</ul>
<div class="callout ok"><b>Tu ventaja:</b> la ingeniería de telecomunicaciones es ingeniería de sistemas fiables (disponibilidad, latencia, tolerancia a fallos). Aquí aplicas el mismo marco a un componente probabilístico.</div>
`,
  quiz: [
    Q("¿Qué diferencia principal hay entre una demo y un sistema de producción?", ["Que producción debe tratar fallos, costes y mantenimiento de forma controlada", "Que usa un modelo más grande", "Que está en un notebook"], 0, "La fiabilidad y la operación son la clave, no el modelo."),
    Q("Un agente entra en un bucle y gasta cientos de euros. ¿Qué control faltaba?", ["Límite de pasos y de presupuesto", "Más datos de validación", "Una temperature más baja"], 0, "Es el equivalente a un timeout en un test."),
  ],
});

deepen("4-1", `
<p class="lead">Una <b>API</b> es el contrato que permite que un programa le pida cosas a otro. Casi todos los modelos de lenguaje se usan a través de una API, y que esa llamada falle de formas predecibles es la norma, no la excepción.</p>

<h3>1. Imagen cotidiana: pedir en un restaurante</h3>
<p>Tú (cliente) no entras a la cocina. Le das una petición al camarero (la API) con un formato claro (el menú) y recibes una respuesta o una explicación de por qué no puede servirse. La cocina es el servidor.</p>

<h3>2. Anatomía de una petición HTTP</h3>
<pre><code>POST https://api.ejemplo.com/v1/chat
Headers:  Authorization: Bearer sk-...   Content-Type: application/json
Body:     {"model": "x", "messages": [{"role": "user", "content": "Hola"}]}

→ 200 OK
{"choices": [{"message": {"content": "¡Hola!"}}], "usage": {"input_tokens": 9, "output_tokens": 4}}</code></pre>
<table>
<tr><th>Parte</th><th>Qué es</th></tr>
<tr><td><b>Método</b></td><td><code>GET</code> leer · <code>POST</code> crear o enviar datos</td></tr>
<tr><td><b>URL</b></td><td>Dónde</td></tr>
<tr><td><b>Headers</b></td><td>Metadatos y credenciales</td></tr>
<tr><td><b>Body</b></td><td>Los datos, normalmente JSON</td></tr>
<tr><td><b>Código de estado</b></td><td>El resultado en un número</td></tr></table>

<h3>3. Los códigos de estado, agrupados por qué hacer</h3>
<table>
<tr><th>Código</th><th>Significa</th><th>¿Reintentar?</th></tr>
<tr><td><b>200</b></td><td>Todo bien</td><td>—</td></tr>
<tr><td><b>400</b></td><td>Petición mal formada</td><td>No: arregla tu petición</td></tr>
<tr><td><b>401 / 403</b></td><td>Sin autorización</td><td>No: revisa la clave</td></tr>
<tr><td><b>404</b></td><td>No existe</td><td>No</td></tr>
<tr><td><b>429</b></td><td>Demasiadas peticiones (límite de uso)</td><td><b>Sí</b>, con espera</td></tr>
<tr><td><b>500 / 502 / 503</b></td><td>Fallo del servidor</td><td><b>Sí</b>, con espera</td></tr></table>
<p>Regla: <b>reintenta solo lo transitorio</b> (429 y 5xx). Reintentar un 401 no lo arregla y solo desperdicia tiempo.</p>

<h3>4. Backoff exponencial: esperar cada vez más</h3>
<p>Si mil clientes reintentan a la vez cada segundo, hunden el servicio. Se espera 1 s, luego 2, 4, 8…: <code>[1.0, 2.0, 4.0, 8.0]</code>. Se suele añadir un pequeño <b>jitter</b> aleatorio para que los clientes no se sincronicen. Y se pone un número máximo de intentos.</p>
<p>Es lo mismo que se hace en redes con retransmisiones y control de congestión.</p>

<h3>5. Otras buenas prácticas con APIs de LLM</h3>
<ul>
<li><b>Timeout siempre:</b> una llamada sin límite de tiempo puede colgar todo tu sistema.</li>
<li><b>La clave jamás en el código:</b> variable de entorno o gestor de secretos.</li>
<li><b>Registra el uso</b> (tokens de entrada y salida) para controlar el coste.</li>
<li><b>Respeta los límites</b> de uso del proveedor.</li>
<li><b>Prepara la degradación:</b> ¿qué ve el usuario si el modelo no responde?</li>
</ul>
<div class="callout"><b>En el ejercicio</b> escribirás <code>is_retryable(status)</code> (True para 429 y 5xx) y <code>backoff_delays(retries, base)</code>. Con 4 intentos debe dar <code>[1.0, 2.0, 4.0, 8.0]</code>.</div>
`, [
  Q("Recibes un 401. ¿Qué haces?", ["Revisar la clave: reintentar no lo arregla", "Reintentar con backoff", "Subir el timeout"], 0, "Es un error del cliente, no transitorio."),
  Q("Recibes un 429. ¿Qué haces?", ["Esperar y reintentar con backoff", "Cambiar el modelo inmediatamente", "Ignorarlo"], 0, "Es un límite de uso transitorio."),
  Q("¿Para qué añadir jitter al backoff?", ["Para que muchos clientes no reintenten a la vez", "Para reducir el coste", "Para cifrar la petición"], 0, "Evita estampidas sincronizadas contra el servicio."),
]);

deepen("4-2", `
<p class="lead"><b>FastAPI</b> convierte funciones de Python en un servicio web con muy poco código. Su gran ventaja para IA: <b>valida automáticamente las entradas</b> y documenta el servicio por ti.</p>

<h3>1. Imagen cotidiana: el control de seguridad de un aeropuerto</h3>
<p>Antes de dejar pasar a nadie, el control comprueba billete, documento y equipaje. Lo que no cumple, no entra. Tu API debe hacer lo mismo con cada petición: <b>validar antes de procesar</b>. Nunca confíes en lo que llega.</p>

<h3>2. Un servicio completo en pocas líneas</h3>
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
<p>Se ejecuta con <code>uvicorn main:app --reload</code>. En <code>http://localhost:8000/docs</code> tienes una interfaz para probar cada ruta sin escribir ningún cliente.</p>

<h3>3. Lo que hace Pydantic por ti</h3>
<table>
<tr><th>Entrada</th><th>Resultado</th></tr>
<tr><td><code>{"prompt": "hola"}</code></td><td>Válida; temperature = 0,7 por defecto</td></tr>
<tr><td><code>{"prompt": ""}</code></td><td>Error 422: demasiado corto</td></tr>
<tr><td><code>{"prompt": "hola", "temperature": 3}</code></td><td>Error 422: fuera de rango</td></tr>
<tr><td><code>{}</code></td><td>Error 422: falta <code>prompt</code></td></tr></table>
<p>El código <b>422</b> («entidad no procesable») es el estándar para datos válidos en formato pero que incumplen las reglas.</p>

<h3>4. Por qué validar es una cuestión de seguridad y coste</h3>
<ul>
<li><b>Longitud máxima:</b> un usuario que envía 10 millones de caracteres te cuesta dinero y puede tumbar el servicio.</li>
<li><b>Rangos:</b> un valor absurdo de temperature o max_tokens genera salidas inútiles o costosas.</li>
<li><b>Tipos:</b> evita errores internos difíciles de depurar.</li>
</ul>

<h3>5. Más buenas prácticas</h3>
<ul>
<li><b>Ruta de salud (<code>/health</code>):</b> la usan los orquestadores para saber si tu servicio está vivo.</li>
<li><b>Respuestas de error claras</b> sin filtrar detalles internos.</li>
<li><b>Funciones asíncronas</b> (<code>async def</code>) cuando esperas I/O: mientras el modelo responde, el servidor atiende a otros.</li>
<li><b>Streaming:</b> enviar tokens según se generan mejora la sensación de rapidez.</li>
<li><b>Pruebas automáticas</b> con el cliente de pruebas de FastAPI.</li>
</ul>

<h3>6. Errores típicos</h3>
<ul>
<li><code>len(prompt)</code> mide <b>caracteres</b>, no tokens: añade también un límite de tokens, que es lo que realmente cuesta.</li>
<li>Olvidar que <code>True</code> es un entero en Python (<code>isinstance(True, int)</code> es verdadero): una validación numérica ingenua acepta booleanos.</li>
<li>Devolver errores con trazas internas al cliente.</li>
</ul>
<div class="callout"><b>Laboratorio:</b> guarda el código como <code>main.py</code>, ejecútalo y prueba los cuatro casos de la tabla en <code>/docs</code>.</div>
<div class="callout"><b>En el ejercicio</b> escribirás <code>validate_request</code> con la misma lógica en Python puro. Debe devolver una lista de errores (vacía si todo es válido).</div>
`, [
  Q("¿Qué código devuelve FastAPI cuando la entrada no cumple las reglas de Pydantic?", ["422", "200", "500"], 0, "422 significa que los datos tienen formato válido pero incumplen las restricciones."),
  Q("¿Por qué limitar la longitud del prompt en la API?", ["Controla coste y evita abusos o caídas", "Mejora la precisión", "Es obligatorio en HTTP"], 0, "Una entrada ilimitada es un riesgo de coste y de disponibilidad."),
  Q("¿Para qué sirve una ruta /health?", ["Para que un orquestador compruebe que el servicio está vivo", "Para autenticar usuarios", "Para guardar logs"], 0, "Es una convención de operación."),
]);

deepen("4-3", `
<p class="lead">Con <b>tool calling</b>, un LLM puede <b>pedir</b> que se ejecute una función (consultar una base de datos, llamar a una API, hacer un cálculo). Es lo que convierte un chatbot que habla en un sistema que actúa.</p>

<h3>1. Imagen cotidiana: el jefe que no toca el teclado</h3>
<p>Un jefe le dice a su asistente: «consulta el estado del pedido 4521». No lo hace él: lo pide, el asistente lo ejecuta y le trae el resultado. El LLM es el jefe; <b>tu código es el asistente</b>. Esto es clave: <b>el modelo no ejecuta nada, solo pide</b>.</p>

<h3>2. El ciclo de una llamada</h3>
<div class="flow">
  <div class="step"><b>1.</b> Le das al modelo la pregunta y la lista de herramientas disponibles</div><div class="arrow">→</div>
  <div class="step"><b>2.</b> El modelo responde con una petición: <code>{"tool": "get_weather", "args": {"city": "Paris"}}</code></div><div class="arrow">→</div>
  <div class="step"><b>3.</b> <b>Tu código</b> valida y ejecuta la función</div><div class="arrow">→</div>
  <div class="step"><b>4.</b> Devuelves el resultado al modelo, que redacta la respuesta final</div>
</div>

<h3>3. Cómo sabe el modelo qué herramientas existen</h3>
<p>Le describes cada una con <b>nombre</b>, <b>descripción</b> y <b>esquema de argumentos</b>:</p>
<pre><code>{"name": "get_weather",
 "description": "Devuelve el tiempo actual de una ciudad.",
 "parameters": {"type": "object", "properties": {"city": {"type": "string"}}, "required": ["city"]}}</code></pre>
<p>La <b>descripción es lo más importante</b>: es lo único que el modelo lee para decidir cuándo usarla. Una descripción vaga produce un uso erróneo.</p>

<h3>4. El despachador (dispatcher)</h3>
<pre><code>registro = {"add": lambda a, b: a + b}

def dispatch(call, registro):
    nombre = call["tool"]
    if nombre not in registro:                 # nunca ejecutes algo que no esté listado
        return {"ok": False, "error": f"unknown tool: {nombre}"}
    try:
        return {"ok": True, "result": registro[nombre](**call["args"])}
    except Exception as e:                     # argumentos incorrectos, fallos internos
        return {"ok": False, "error": str(e)}</code></pre>

<h3>5. Seguridad: el principio más importante de todo el bloque</h3>
<div class="callout warn"><b>El modelo puede equivocarse o ser manipulado</b> (por ejemplo, por un documento con una instrucción oculta). Por eso:<ul>
<li><b>Lista blanca:</b> solo se ejecutan herramientas registradas. Nunca ejecutes un nombre arbitrario con <code>eval</code> o <code>getattr</code>.</li>
<li><b>Valida los argumentos</b> como si vinieran de un usuario hostil.</li>
<li><b>Mínimo privilegio:</b> una herramienta de lectura no debe poder escribir. Una consulta SQL debe usar una cuenta de solo lectura.</li>
<li><b>Confirmación humana</b> antes de acciones irreversibles (borrar, pagar, enviar).</li>
<li><b>Devuelve errores al modelo</b> en lugar de caer: puede corregir y reintentar.</li></ul></div>

<h3>6. Fallos típicos de un LLM con herramientas</h3>
<table>
<tr><th>Fallo</th><th>Ejemplo</th></tr>
<tr><td>Elige la herramienta equivocada</td><td>Descripciones solapadas o ambiguas</td></tr>
<tr><td>Inventa argumentos</td><td>Pide un ID de pedido que el usuario no dio</td></tr>
<tr><td>No usa una herramienta que debía</td><td>Responde de memoria con datos obsoletos</td></tr>
<tr><td>Llama en bucle</td><td>Repite la misma llamada que ya falló</td></tr></table>
<div class="callout"><b>Idea de QA:</b> probar un sistema con herramientas es probar el <b>comportamiento</b> («¿llamó a la herramienta correcta con los argumentos correctos?») además de la respuesta final.</div>
<div class="callout"><b>En el ejercicio</b> escribirás <code>dispatch</code>. Debe manejar tres casos: herramienta desconocida, excepción interna y argumentos que faltan.</div>
`, [
  Q("¿Quién ejecuta realmente una herramienta en tool calling?", ["Tu código", "El LLM", "El tokenizer"], 0, "El modelo solo devuelve una petición estructurada."),
  Q("El modelo pide una herramienta llamada «borrar_todo» que no registraste. ¿Qué haces?", ["Devolver un error de herramienta desconocida", "Ejecutarla igualmente", "Crearla al vuelo"], 0, "Lista blanca: nunca ejecutes lo que no esté registrado."),
  Q("¿Qué es lo más determinante para que el modelo elija bien la herramienta?", ["Una descripción clara", "Un nombre corto", "El orden alfabético"], 0, "La descripción es lo que lee para decidir."),
]);

deepen("4-4", `
<p class="lead">Un <b>agente</b> es un LLM dentro de un <b>bucle</b>: razona, actúa con una herramienta, observa el resultado y decide el siguiente paso, hasta que puede dar una respuesta final. Esa autonomía es su potencia y su riesgo.</p>

<h3>1. Imagen cotidiana: un técnico resolviendo una avería</h3>
<p>El técnico no sigue un guion fijo. Piensa («¿será el cable?»), actúa (cambia el cable), observa («sigue fallando»), y replantea («probemos el puerto»). Eso es un agente. Un <b>flujo fijo</b> (siempre paso 1, 2, 3) es más como un procedimiento de montaje.</p>

<h3>2. El bucle ReAct (Reason + Act)</h3>
<div class="flow">
  <div class="step"><b>Pensar</b>¿Qué necesito saber?</div><div class="arrow">→</div>
  <div class="step"><b>Actuar</b>Llamar a una herramienta</div><div class="arrow">→</div>
  <div class="step"><b>Observar</b>Leer el resultado</div><div class="arrow">↻</div>
  <div class="step"><b>Responder</b>Cuando ya basta</div>
</div>
<p>Ejemplo: «¿Cuánto es 2 + 3?». Primera vuelta: el modelo pide <code>add(2, 3)</code>; se ejecuta y vuelve <code>5</code>. Segunda vuelta: con ese resultado, el modelo responde «La respuesta es 5». Fin.</p>

<h3>3. El control más importante: el límite de pasos</h3>
<p>Un agente que no consigue lo que busca puede repetir la misma acción indefinidamente. Sin límite, consume dinero y tiempo sin fin. <b>Es el equivalente a un timeout en un test.</b> En el ejercicio, si se agotan los pasos se devuelve <code>"STOPPED: max steps"</code>.</p>
<table>
<tr><th>Control</th><th>Protege de</th></tr>
<tr><td>Máximo de pasos</td><td>Bucles infinitos</td></tr>
<tr><td>Presupuesto de tokens/coste</td><td>Facturas inesperadas</td></tr>
<tr><td>Tiempo máximo</td><td>Respuestas que nunca llegan</td></tr>
<tr><td>Detección de repetición</td><td>Reintentar lo mismo sin cambios</td></tr>
<tr><td>Confirmación humana</td><td>Acciones irreversibles</td></tr></table>

<h3>4. ¿Agente o flujo fijo?</h3>
<table>
<tr><th>Usa un flujo fijo cuando…</th><th>Usa un agente cuando…</th></tr>
<tr><td>Los pasos son conocidos y siempre iguales</td><td>La secuencia depende de lo que se vaya descubriendo</td></tr>
<tr><td>Necesitas máxima previsibilidad y facilidad de prueba</td><td>El problema es abierto y variable</td></tr>
<tr><td>El coste por petición debe ser predecible</td><td>Aceptas más coste y variabilidad</td></tr></table>
<p><b>Consejo de ingeniería:</b> empieza con el sistema más simple que resuelva el problema. Añade autonomía solo si la necesitas: cada grado de autonomía multiplica la dificultad de probar y de controlar el coste.</p>

<h3>5. LangChain y LangGraph</h3>
<p><b>LangChain</b> ofrece integraciones listas (modelos, herramientas, bases vectoriales). <b>LangGraph</b> modela el agente como un <b>grafo</b>:</p>
<ul>
<li><b>Nodos:</b> pasos (llamar al modelo, ejecutar herramienta).</li>
<li><b>Aristas:</b> qué paso viene después, con condiciones.</li>
<li><b>Estado:</b> la memoria compartida a lo largo del recorrido.</li>
</ul>
<p>Aporta lo que hacer a mano es tedioso: persistencia (reanudar tras un fallo), reintentos, ramas paralelas y <b>human-in-the-loop</b> (pausar para pedir aprobación). Aprende primero el bucle a mano, como en el ejercicio; luego el framework es solo comodidad.</p>

<h3>6. Memoria</h3>
<table>
<tr><th>Tipo</th><th>Qué es</th><th>Cuidado</th></tr>
<tr><td>A corto plazo</td><td>El historial dentro del contexto</td><td>Crece y cuesta tokens; hay que recortar o resumir</td></tr>
<tr><td>A largo plazo</td><td>Información guardada fuera (base vectorial, SQL)</td><td>Datos personales: privacidad y borrado</td></tr></table>

<h3>7. Fiabilidad: el problema de las cadenas largas</h3>
<p>Si cada paso acierta el 95 %, una tarea de 10 pasos acierta <b>el 60 %</b> y una de 20 pasos, <b>el 36 %</b> (0,95¹⁰ y 0,95²⁰). Los agentes largos son frágiles por pura aritmética: necesitan pasos verificables, puntos de control y la posibilidad de reintentar un paso concreto.</p>
<div class="callout"><b>En el ejercicio</b> escribirás <code>run_agent</code>. Debe resolver «2+3» en dos vueltas y detener a un agente que repite la misma acción.</div>
`, [
  Q("Un agente repite la misma llamada fallida sin parar. ¿Qué control debería detenerlo?", ["Límite de pasos", "Más temperature", "Un prompt más largo"], 0, "Es el timeout de los agentes."),
  Q("Cada paso de un agente acierta el 95 %. ¿Cuál es aproximadamente la probabilidad de acertar una cadena de 10 pasos?", ["60 %", "95 %", "85 %"], 0, "0,95 elevado a 10 ≈ 0,60."),
  Q("Tu proceso tiene siempre los mismos 4 pasos. ¿Qué eliges?", ["Un flujo fijo", "Un agente autónomo", "Ambos son iguales"], 0, "Es más previsible, más barato y más fácil de probar."),
]);

deepen("4-5", `
<p class="lead"><b>MCP</b> (Model Context Protocol) es un <b>estándar abierto</b> para conectar modelos con herramientas y datos. Lo que el USB-C hizo con los cables, MCP lo hace con las integraciones de IA: escribes la herramienta una vez y funciona con cualquier cliente compatible.</p>

<h3>1. Imagen cotidiana: el enchufe universal</h3>
<p>Antes, cada aplicación de IA necesitaba su propia integración con cada servicio: N aplicaciones × M servicios = N·M conexiones a medida. Con un estándar común, cada servicio publica <b>un</b> servidor MCP y cada aplicación habla <b>un</b> protocolo: N + M piezas.</p>

<h3>2. Los tres actores</h3>
<table>
<tr><th>Actor</th><th>Qué es</th><th>Ejemplo</th></tr>
<tr><td><b>Host / cliente</b></td><td>La aplicación que contiene el LLM</td><td>Un asistente de escritorio o un IDE</td></tr>
<tr><td><b>Servidor MCP</b></td><td>Programa que expone herramientas y datos</td><td>Uno que consulta tu base de incidencias</td></tr>
<tr><td><b>Protocolo</b></td><td>El «idioma» común: mensajes JSON-RPC 2.0</td><td><code>tools/list</code>, <code>tools/call</code></td></tr></table>

<h3>3. Qué puede exponer un servidor</h3>
<ul>
<li><b>Tools (herramientas):</b> funciones que el modelo puede invocar.</li>
<li><b>Resources (recursos):</b> datos que el cliente puede leer (archivos, registros).</li>
<li><b>Prompts:</b> plantillas reutilizables.</li>
</ul>

<h3>4. Una conversación MCP real</h3>
<pre><code>// El cliente pregunta qué herramientas hay
→ {"jsonrpc":"2.0","id":1,"method":"tools/list"}
← {"jsonrpc":"2.0","id":1,"result":{"tools":["add","word_count"]}}

// El cliente invoca una
→ {"jsonrpc":"2.0","id":2,"method":"tools/call",
   "params":{"name":"word_count","arguments":{"text":"a b c"}}}
← {"jsonrpc":"2.0","id":2,"result":3}

// Algo no válido
← {"jsonrpc":"2.0","id":3,"error":{"code":-32602,"message":"unknown tool"}}</code></pre>
<table>
<tr><th>Código JSON-RPC</th><th>Significado</th></tr>
<tr><td><code>-32601</code></td><td>Método no encontrado</td></tr>
<tr><td><code>-32602</code></td><td>Parámetros inválidos (aquí, herramienta desconocida)</td></tr></table>
<p>Cada petición lleva un <code>id</code> y la respuesta lo devuelve, para emparejarlas.</p>

<h3>5. Cómo se crea un servidor (laboratorio)</h3>
<pre><code>from mcp.server.fastmcp import FastMCP
mcp = FastMCP("demo")

@mcp.tool()
def word_count(text: str) -> int:
    """Cuenta las palabras de un texto."""
    return len(text.split())

mcp.run()</code></pre>
<p>El <b>docstring</b> y las <b>anotaciones de tipo</b> se convierten en la descripción y el esquema que lee el modelo. Redáctalos con cuidado.</p>

<h3>6. Seguridad: mismo principio, mayor alcance</h3>
<div class="callout warn">Un servidor MCP da acceso real a sistemas. Cada herramienta que expones es una superficie de ataque:<ul>
<li><b>Mínimo privilegio</b> y credenciales con el alcance justo.</li>
<li><b>Valida las entradas</b> del modelo como las de un usuario.</li>
<li><b>Instala solo servidores de confianza:</b> un servidor malicioso puede intentar manipular al modelo con descripciones o resultados engañosos.</li>
<li><b>Revisa y confirma</b> las acciones con efectos.</li></ul></div>

<h3>7. Cuándo usar MCP y cuándo no</h3>
<table>
<tr><th>Usa MCP si…</th><th>Quizá no si…</th></tr>
<tr><td>Quieres reutilizar herramientas en varios clientes o equipos</td><td>Tu sistema es una sola aplicación con dos funciones</td></tr>
<tr><td>Consumes servidores ya hechos para servicios habituales</td><td>Necesitas máximo control y mínima complejidad</td></tr></table>
<div class="callout"><b>En el ejercicio</b> escribirás <code>handle(request, tools)</code>: un mini servidor que atiende <code>tools/list</code> y <code>tools/call</code> con los códigos de error correctos.</div>
`, [
  Q("¿Qué problema resuelve MCP?", ["Evita crear una integración a medida por cada pareja aplicación–servicio", "Hace al modelo más preciso", "Reduce la latencia de la GPU"], 0, "Pasa de N·M integraciones a N + M con un estándar común."),
  Q("¿Qué formato de mensajes usa MCP?", ["JSON-RPC 2.0", "XML", "CSV"], 0, "Cada mensaje lleva método, parámetros e id."),
  Q("Instalas un servidor MCP de un autor desconocido. ¿Qué riesgo asumes?", ["Que manipule al modelo o acceda a datos con los permisos que le des", "Ninguno, es solo lectura", "Que consuma más GPU"], 0, "Solo debes confiar en servidores revisados y con permisos mínimos."),
]);

deepen("4-6", `
<p class="lead"><b>Docker</b> resuelve el eterno «en mi máquina funciona»: empaqueta tu aplicación con todo lo que necesita en una <b>imagen</b> que se ejecuta igual en cualquier lugar. Es la unidad estándar de despliegue en la nube.</p>

<h3>1. Imagen cotidiana: el contenedor de transporte</h3>
<p>Antes del contenedor estándar, cada mercancía requería manejo especial. Con un contenedor de medidas fijas, cualquier barco, camión o grúa lo mueve sin saber qué lleva dentro. Docker hace lo mismo con el software.</p>

<h3>2. Los conceptos, en orden</h3>
<table>
<tr><th>Concepto</th><th>Qué es</th><th>Analogía</th></tr>
<tr><td><b>Dockerfile</b></td><td>La receta para construir la imagen</td><td>Plano de montaje</td></tr>
<tr><td><b>Imagen</b></td><td>El paquete construido (solo lectura)</td><td>El producto empaquetado</td></tr>
<tr><td><b>Contenedor</b></td><td>Una imagen en ejecución</td><td>Una unidad encendida</td></tr>
<tr><td><b>Registry</b></td><td>Almacén de imágenes (Docker Hub, GitHub, Azure, AWS)</td><td>Almacén central</td></tr></table>

<h3>3. Un Dockerfile, línea a línea</h3>
<pre><code>FROM python:3.12-slim            # punto de partida: Python ya instalado
WORKDIR /app                     # carpeta de trabajo dentro del contenedor
COPY requirements.txt .          # primero solo las dependencias...
RUN pip install --no-cache-dir -r requirements.txt   # ...así se reutiliza la caché
COPY . .                         # luego el código (cambia más a menudo)
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]</code></pre>
<p>El orden importa: Docker guarda capas en caché. Si copias el código antes de instalar dependencias, cada cambio reinstala todo.</p>
<pre><code>docker build -t ai-api .
docker run -p 8000:8000 -e API_KEY=$API_KEY ai-api</code></pre>
<p><code>-p 8000:8000</code> conecta el puerto del contenedor con el de tu máquina.</p>

<h3>4. Configuración y secretos: el principio 12-factor</h3>
<div class="callout warn"><b>La clave no va dentro de la imagen.</b> Quien tenga la imagen tendría la clave. Se pasa en <b>variables de entorno</b> al arrancar. Tu código debe leerlas y fallar con un mensaje claro si faltan: <code>ValueError("API_KEY is required")</code>, en lugar de caer más tarde con un error confuso. Falla pronto y con claridad.</div>

<h3>5. Del contenedor a la nube</h3>
<div class="flow">
  <div class="step"><b>1.</b> Construir la imagen</div><div class="arrow">→</div>
  <div class="step"><b>2.</b> Subirla a un registry</div><div class="arrow">→</div>
  <div class="step"><b>3.</b> Un servicio gestionado la ejecuta (Cloud Run, Azure Container Apps, AWS App Runner)</div><div class="arrow">→</div>
  <div class="step"><b>4.</b> Obtienes una URL, con escalado y reinicios automáticos</div>
</div>
<table>
<tr><th>Opción</th><th>Para qué</th></tr>
<tr><td>Servicio gestionado de contenedores</td><td>Lo más sencillo para una API; empieza aquí</td></tr>
<tr><td>Kubernetes</td><td>Muchos servicios y equipos; mayor complejidad</td></tr>
<tr><td>Máquina virtual</td><td>Control total, mantenimiento propio</td></tr></table>

<h3>6. Qué hace falta para operar bien</h3>
<ul>
<li><b>Health check</b> (<code>/health</code>) para que la plataforma sepa si reiniciar.</li>
<li><b>Logs a la salida estándar</b>, que la plataforma recoge.</li>
<li><b>Imágenes pequeñas y versiones fijadas</b> de las dependencias.</li>
<li><b>Límites de CPU y memoria.</b></li>
<li><b>CI/CD:</b> construir, probar y desplegar automáticamente en cada cambio.</li>
</ul>
<div class="callout"><b>Modelos grandes:</b> una API que llama a un modelo externo es ligera. Si alojas tu propio modelo necesitas una máquina con GPU y una pila de inferencia (por ejemplo vLLM); es otra liga de coste y operación.</div>
<div class="callout"><b>En el ejercicio</b> escribirás <code>load_config(env)</code>: lee <code>API_KEY</code> (obligatoria), <code>PORT</code> y <code>DEBUG</code> con el comportamiento descrito.</div>
`, [
  Q("¿Dónde pasas la clave de API a un contenedor?", ["Como variable de entorno al ejecutarlo", "Dentro de la imagen", "En el README"], 0, "La imagen puede compartirse; los secretos no deben ir en ella."),
  Q("En el Dockerfile, ¿por qué copiar requirements.txt antes del código?", ["Para aprovechar la caché de capas y no reinstalar dependencias en cada cambio de código", "Por orden alfabético", "Para que pese menos"], 0, "Las dependencias cambian menos que el código."),
  Q("Tu app arranca sin API_KEY y falla 10 minutos después con un error confuso. ¿Qué principio incumpliste?", ["Fallar pronto y con un mensaje claro", "Usar más hilos", "Cachear mejor"], 0, "Valida la configuración al arrancar."),
]);

deepen("4-7", `
<p class="lead">Un sistema de IA en producción falla de forma sutil: no «se cae», sino que <b>responde peor, más lento, más caro o con datos inventados</b> sin que nada dé error. La <b>observabilidad</b> es lo que te permite enterarte.</p>

<h3>1. Imagen cotidiana: el cuadro de mandos de un coche</h3>
<p>Velocidad, combustible, temperatura, testigos de aviso. Sin ellos conducirías a ciegas hasta quedarte parado. La observabilidad es el cuadro de mandos de tu sistema.</p>

<h3>2. Los tres pilares</h3>
<table>
<tr><th>Pilar</th><th>Responde a</th><th>Ejemplo</th></tr>
<tr><td><b>Logs</b></td><td>¿Qué ocurrió?</td><td>«Llamada a la herramienta X falló con 503»</td></tr>
<tr><td><b>Métricas</b></td><td>¿Cuánto y con qué frecuencia?</td><td>Peticiones por minuto, latencia p95, coste por hora</td></tr>
<tr><td><b>Trazas</b></td><td>¿Por dónde pasó esta petición y dónde tardó?</td><td>Recuperación 120 ms → LLM 2,3 s → herramienta 400 ms</td></tr></table>

<h3>3. Qué registrar en un sistema con LLM</h3>
<ul>
<li><b>Latencia</b> total y por paso.</li>
<li><b>Tokens</b> de entrada y salida.</li>
<li><b>Coste</b> estimado por petición.</li>
<li><b>Versión del modelo y del prompt.</b> Sin esto no puedes explicar un cambio de calidad.</li>
<li><b>Herramientas llamadas</b> y sus resultados.</li>
<li><b>Errores y reintentos.</b></li>
<li><b>Calidad:</b> valoraciones de usuarios y comprobaciones automáticas.</li>
</ul>
<div class="callout warn"><b>Privacidad:</b> los prompts pueden contener datos personales o confidenciales. Decide qué registras, anonimiza y define cuánto tiempo se conserva.</div>

<h3>4. Por qué percentiles y no la media</h3>
<p>Diez peticiones: <code>[100, 120, 110, 105, 2000, 115, 108, 112, 109, 111]</code> ms. La <b>media</b> es 299 ms y el <b>p50</b> (nearest-rank) 110 ms. Describen mal lo que ve el usuario: el <b>p95 es 2000 ms</b>, que revela que 1 de cada 10 espera dos segundos. Un sistema con buena media y mal p95 tiene usuarios descontentos que la media no ve.</p>
<p>Método <i>nearest-rank</i>: ordenas y tomas la posición <code>⌈p/100 · n⌉</code>. Con n = 10 y p = 95, la posición es 10, el valor máximo.</p>

<h3>5. El coste, calculado</h3>
<p>Precios típicos se expresan <b>por millón de tokens</b>. Con 3 $ por millón de entrada y 15 $ por millón de salida, una petición de 1.000 tokens de entrada y 500 de salida cuesta <code>(1000·3 + 500·15) / 1.000.000 = 0,0105 $</code>. Parece nada, pero <b>un millón de peticiones al mes son 10.500 $</b>. Por eso se monitoriza, se pone presupuesto y se optimiza (modelos más pequeños para tareas fáciles, caché, prompts más cortos).</p>

<h3>6. Alertas útiles (y evitar el ruido)</h3>
<table>
<tr><th>Alerta</th><th>Umbral de ejemplo</th></tr>
<tr><td>Latencia p95</td><td>&gt; 5 s durante 10 min</td></tr>
<tr><td>Tasa de errores</td><td>&gt; 2 %</td></tr>
<tr><td>Coste diario</td><td>&gt; 150 % de lo previsto</td></tr>
<tr><td>Calidad (evaluación automática continua)</td><td>Cae bajo el umbral acordado</td></tr></table>
<p>Demasiadas alertas se ignoran. Cada alerta debe implicar una acción.</p>

<h3>7. Herramientas</h3>
<p><b>OpenTelemetry</b> (estándar abierto de trazas y métricas), <b>Prometheus + Grafana</b> (métricas y paneles), <b>Langfuse</b> y <b>LangSmith</b> (trazas específicas de LLM).</p>
<div class="callout"><b>Telecomunicaciones:</b> es la misma disciplina que la telemetría y los SLAs de una red: latencia por percentil, disponibilidad y alarmas con umbral.</div>
<div class="callout"><b>En el ejercicio</b> escribirás <code>percentile</code> (nearest-rank) y <code>cost_usd</code>. Con los datos de arriba el p95 es 2000 y la petición cuesta 0,0105.</div>
`, [
  Q("La latencia media es 300 ms, pero el p95 es 2 s. ¿Qué indica?", ["Que 1 de cada 20 usuarios espera mucho más que la media", "Que el sistema es rápido", "Que hay un error de medición"], 0, "La media oculta las colas lentas."),
  Q("Una petición usa 1.000 tokens de entrada y 500 de salida, con precios de 3 $ y 15 $ por millón. ¿Coste aproximado?", ["0,0105 $", "0,105 $", "1,05 $"], 0, "(1000·3 + 500·15) / 1.000.000 = 0,0105 $."),
  Q("Notas que la calidad de las respuestas cayó la semana pasada. ¿Qué dato registrado te ayuda más a explicarlo?", ["Versión del modelo y del prompt", "La hora del día", "El tamaño del servidor"], 0, "Permite correlacionar el cambio con un despliegue concreto."),
]);

addAfter("4-7", {
  id: "4-8", block: 4, min: 25,
  title: "Proyecto integrador del Bloque 4: un sistema de IA desplegable",
  body: `
<p class="lead">Objetivo del bloque: <b>desarrollar un sistema de IA funcional, no solo un notebook</b>. Este proyecto convierte tu RAG del bloque 3 en un servicio completo.</p>

<h3>El escenario</h3>
<p>Tu asistente de manuales debe estar accesible por API, con una herramienta que consulta el estado de un ticket, desplegado en un contenedor y con paneles básicos.</p>

<h3>Plan de trabajo</h3>
<table>
<tr><th>#</th><th>Qué construyes</th><th>Lección</th></tr>
<tr><td>1</td><td>API con FastAPI: <code>POST /ask</code> (valida longitud y parámetros) y <code>GET /health</code></td><td>4-2</td></tr>
<tr><td>2</td><td>Una herramienta <code>get_ticket(id)</code> expuesta como función registrada, con validación y solo lectura</td><td>4-3</td></tr>
<tr><td>3</td><td>Un bucle de agente con límite de pasos y de presupuesto</td><td>4-4</td></tr>
<tr><td>4</td><td>(Opcional) Exponer la herramienta como servidor MCP</td><td>4-5</td></tr>
<tr><td>5</td><td>Llamadas al modelo con timeout, reintentos con backoff y manejo de 429/5xx</td><td>4-1</td></tr>
<tr><td>6</td><td>Registro por petición: latencia, tokens, coste, versión del prompt; panel con p50 y p95</td><td>4-7</td></tr>
<tr><td>7</td><td>Dockerfile, configuración por variables de entorno y despliegue en un servicio gestionado</td><td>4-6</td></tr>
<tr><td>8</td><td>Pruebas automáticas: validación, herramienta desconocida, tope de pasos</td><td>4-2, 4-3, 4-4</td></tr></table>

<h3>Criterios de «listo para producción» (tu lista de verificación)</h3>
<ul>
<li>☐ La API rechaza entradas inválidas con un código claro.</li>
<li>☐ Ninguna clave en el código ni en la imagen.</li>
<li>☐ El agente no puede ejecutar herramientas no registradas.</li>
<li>☐ Hay límites de pasos, tiempo y coste.</li>
<li>☐ Los fallos del proveedor se reintentan solo cuando tiene sentido.</li>
<li>☐ Puedes responder: ¿cuánto cuesta una petición? ¿cuál es el p95?</li>
<li>☐ Se despliega con un comando y se reinicia sola.</li>
</ul>
<div class="callout ok">Con esta lista, tu proyecto se diferencia de la mayoría de demos: demuestra que piensas como ingeniera de sistemas.</div>
`,
  quiz: [
    Q("¿Qué diferencia a este sistema de un notebook?", ["Validación, límites, observabilidad y despliegue reproducible", "Que usa un modelo distinto", "Que tiene más gráficos"], 0, "La ingeniería alrededor del modelo es lo que lo hace fiable."),
    Q("Tu herramienta get_ticket accede a una base de datos. ¿Qué cuenta usas?", ["Una de solo lectura con permisos mínimos", "La de administrador", "La de tu usuario personal"], 0, "Mínimo privilegio ante la posibilidad de que el modelo sea manipulado."),
  ],
});
