// English translation, block 4
tr("en", "4-0", {
  title: "From a notebook to a system: what \"production\" means",
  body: `
<p class="lead">A notebook that works on your laptop is a <b>demo</b>. A production system is something <b>other people use every day, that does not go down, that costs what was planned and that someone can maintain</b>. This block covers the distance between the two.</p>

<h3>1. Everyday image: the recipe versus the restaurant</h3>
<p>Cooking a dish well at home is a notebook. Serving 200 meals every night, with hygiene, timing, costs, suppliers and a plan for when a cook is missing, is production. The recipe is a small part of the business.</p>

<h3>2. What changes between demo and production</h3>
<table>
<tr><th>Demo</th><th>Production</th></tr>
<tr><td>One user (you)</td><td>Hundreds or thousands, at the same time</td></tr>
<tr><td>Works "almost always"</td><td>Must fail in a controlled way</td></tr>
<tr><td>Cost is irrelevant</td><td>Every request has a price</td></tr>
<tr><td>Runs by hand</td><td>Is deployed, versioned, restarts itself</td></tr>
<tr><td>If it fails, you look at it</td><td>If it fails at 3 a.m., someone must be told</td></tr>
<tr><td>Test data</td><td>Unpredictable, hostile or huge inputs</td></tr></table>

<h3>3. The typical architecture of an AI system</h3>
<div class="flow">
  <div class="step"><b>Client</b>Web app, mobile or another service</div><div class="arrow">→</div>
  <div class="step"><b>API</b>FastAPI: validates and routes</div><div class="arrow">→</div>
  <div class="step"><b>AI logic</b>RAG, agent, tools</div><div class="arrow">→</div>
  <div class="step"><b>Model</b>External or own API</div>
</div>
<div class="flow">
  <div class="step"><b>Data</b>Vector DB, SQL, files</div><div class="arrow">·</div>
  <div class="step"><b>Observability</b>Logs, metrics, traces</div><div class="arrow">·</div>
  <div class="step"><b>Deployment</b>Docker + cloud + CI/CD</div><div class="arrow">·</div>
  <div class="step"><b>Security</b>Keys, permissions, validation</div>
</div>

<h3>4. The five risks specific to a system with an LLM</h3>
<table>
<tr><th>Risk</th><th>Example</th><th>Mitigation</th></tr>
<tr><td><b>Cost</b></td><td>An unbounded agent loop consumes hundreds of euros</td><td>Step and budget limit, token metrics</td></tr>
<tr><td><b>Latency</b></td><td>A response takes 20 s</td><td>Streaming, cache, smaller model</td></tr>
<tr><td><b>Availability</b></td><td>The provider returns 429/503</td><td>Retries with backoff, alternatives</td></tr>
<tr><td><b>Security</b></td><td>A prompt injection runs a dangerous tool</td><td>Least privilege, validation, human confirmation</td></tr>
<tr><td><b>Quality</b></td><td>A model update changes the behavior</td><td>Pinned versions, regression tests</td></tr></table>

<h3>5. Engineering mindset</h3>
<ul>
<li><b>Everything external fails:</b> the network, the model, the user, your data.</li>
<li><b>What you do not measure, you do not control.</b></li>
<li><b>What is not tested breaks</b> on the next update.</li>
</ul>
<div class="callout ok"><b>Your advantage:</b> telecommunications engineering is the engineering of reliable systems (availability, latency, fault tolerance). Here you apply the same framework to a probabilistic component.</div>
`,
  quiz: [
    { q: "What is the main difference between a demo and a production system?", o: ["Production must handle failures, costs and maintenance in a controlled way", "It uses a bigger model", "It is in a notebook"], e: "Reliability and operations are the key, not the model." },
    { q: "An agent gets into a loop and spends hundreds of euros. Which control was missing?", o: ["A step and budget limit", "More validation data", "A lower temperature"], e: "It is the equivalent of a timeout in a test." },
  ],
});

tr("en", "4-1", {
  body: `
<p class="lead">An <b>API</b> is the contract that lets one program ask another for things. Almost all language models are used through an API, and it is normal, not exceptional, for that call to fail in predictable ways.</p>

<h3>1. Everyday image: ordering at a restaurant</h3>
<p>You (the customer) do not walk into the kitchen. You give a request to the waiter (the API) in a clear format (the menu) and receive an answer or an explanation of why it cannot be served. The kitchen is the server.</p>

<h3>2. Anatomy of an HTTP request</h3>
<pre><code>POST https://api.example.com/v1/chat
Headers:  Authorization: Bearer sk-...   Content-Type: application/json
Body:     {"model": "x", "messages": [{"role": "user", "content": "Hello"}]}

→ 200 OK
{"choices": [{"message": {"content": "Hello!"}}], "usage": {"input_tokens": 9, "output_tokens": 4}}</code></pre>
<table>
<tr><th>Part</th><th>What it is</th></tr>
<tr><td><b>Method</b></td><td><code>GET</code> read · <code>POST</code> create or send data</td></tr>
<tr><td><b>URL</b></td><td>Where</td></tr>
<tr><td><b>Headers</b></td><td>Metadata and credentials</td></tr>
<tr><td><b>Body</b></td><td>The data, normally JSON</td></tr>
<tr><td><b>Status code</b></td><td>The result as a number</td></tr></table>

<h3>3. Status codes, grouped by what to do</h3>
<table>
<tr><th>Code</th><th>Means</th><th>Retry?</th></tr>
<tr><td><b>200</b></td><td>All good</td><td>—</td></tr>
<tr><td><b>400</b></td><td>Malformed request</td><td>No: fix your request</td></tr>
<tr><td><b>401 / 403</b></td><td>Unauthorized</td><td>No: check the key</td></tr>
<tr><td><b>404</b></td><td>Does not exist</td><td>No</td></tr>
<tr><td><b>429</b></td><td>Too many requests (usage limit)</td><td><b>Yes</b>, with waiting</td></tr>
<tr><td><b>500 / 502 / 503</b></td><td>Server failure</td><td><b>Yes</b>, with waiting</td></tr></table>
<p>Rule: <b>retry only what is transient</b> (429 and 5xx). Retrying a 401 does not fix it and just wastes time.</p>

<h3>4. Exponential backoff: waiting longer each time</h3>
<p>If a thousand clients retry at the same time every second, they sink the service. You wait 1 s, then 2, 4, 8…: <code>[1.0, 2.0, 4.0, 8.0]</code>. A small random <b>jitter</b> is often added so clients do not synchronize. And a maximum number of attempts is set.</p>
<p>It is what is done in networking with retransmissions and congestion control.</p>

<h3>5. Other best practices with LLM APIs</h3>
<ul>
<li><b>Always a timeout:</b> a call with no time limit can hang your whole system.</li>
<li><b>Never the key in the code:</b> environment variable or secrets manager.</li>
<li><b>Record usage</b> (input and output tokens) to control cost.</li>
<li><b>Respect the provider's</b> usage limits.</li>
<li><b>Plan the degradation:</b> what does the user see if the model does not respond?</li>
</ul>
<div class="callout"><b>In the exercise</b> you will write <code>is_retryable(status)</code> (True for 429 and 5xx) and <code>backoff_delays(retries, base)</code>. With 4 attempts it must give <code>[1.0, 2.0, 4.0, 8.0]</code>.</div>
`,
  quiz: [
    { q: "You get a 401. What do you do?", o: ["Check the key: retrying will not fix it", "Retry with backoff", "Increase the timeout"], e: "It is a client error, not a transient one." },
    { q: "You get a 429. What do you do?", o: ["Wait and retry with backoff", "Switch model immediately", "Ignore it"], e: "It is a transient usage limit." },
    { q: "What is jitter added to backoff for?", o: ["So many clients do not retry at the same time", "To reduce cost", "To encrypt the request"], e: "It avoids synchronized stampedes against the service." },
  ],
});

tr("en", "4-2", {
  body: `
<p class="lead"><b>FastAPI</b> turns Python functions into a web service with very little code. Its big advantage for AI: it <b>validates inputs automatically</b> and documents the service for you.</p>

<h3>1. Everyday image: airport security</h3>
<p>Before letting anyone through, security checks the ticket, ID and luggage. What does not comply does not get in. Your API must do the same with every request: <b>validate before processing</b>. Never trust what arrives.</p>

<h3>2. A complete service in a few lines</h3>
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
<p>It is run with <code>uvicorn main:app --reload</code>. At <code>http://localhost:8000/docs</code> you get an interface to test each route without writing any client.</p>

<h3>3. What Pydantic does for you</h3>
<table>
<tr><th>Input</th><th>Result</th></tr>
<tr><td><code>{"prompt": "hello"}</code></td><td>Valid; temperature = 0.7 by default</td></tr>
<tr><td><code>{"prompt": ""}</code></td><td>Error 422: too short</td></tr>
<tr><td><code>{"prompt": "hello", "temperature": 3}</code></td><td>Error 422: out of range</td></tr>
<tr><td><code>{}</code></td><td>Error 422: <code>prompt</code> missing</td></tr></table>
<p>The <b>422</b> code ("unprocessable entity") is the standard for data that is valid in format but breaks the rules.</p>

<h3>4. Why validating is a matter of security and cost</h3>
<ul>
<li><b>Maximum length:</b> a user sending 10 million characters costs you money and can bring the service down.</li>
<li><b>Ranges:</b> an absurd value of temperature or max_tokens produces useless or costly outputs.</li>
<li><b>Types:</b> avoids internal errors that are hard to debug.</li>
</ul>

<h3>5. More best practices</h3>
<ul>
<li><b>Health route (<code>/health</code>):</b> orchestrators use it to know whether your service is alive.</li>
<li><b>Clear error responses</b> without leaking internal details.</li>
<li><b>Asynchronous functions</b> (<code>async def</code>) when you wait on I/O: while the model responds, the server handles others.</li>
<li><b>Streaming:</b> sending tokens as they are generated improves the feeling of speed.</li>
<li><b>Automated tests</b> with FastAPI's test client.</li>
</ul>

<h3>6. Typical mistakes</h3>
<ul>
<li><code>len(prompt)</code> measures <b>characters</b>, not tokens: also add a token limit, which is what actually costs money.</li>
<li>Forgetting that <code>True</code> is an integer in Python (<code>isinstance(True, int)</code> is true): a naive numeric validation accepts booleans.</li>
<li>Returning errors with internal traces to the client.</li>
</ul>
<div class="callout"><b>Lab:</b> save the code as <code>main.py</code>, run it and try the four cases in the table at <code>/docs</code>.</div>
<div class="callout"><b>In the exercise</b> you will write <code>validate_request</code> with the same logic in plain Python. It must return a list of errors (empty if everything is valid).</div>
`,
  quiz: [
    { q: "Which code does FastAPI return when the input does not meet Pydantic's rules?", o: ["422", "200", "500"], e: "422 means the data has a valid format but breaks the constraints." },
    { q: "Why limit the prompt length in the API?", o: ["It controls cost and prevents abuse or outages", "It improves accuracy", "It is mandatory in HTTP"], e: "Unbounded input is a cost and availability risk." },
    { q: "What is a /health route for?", o: ["For an orchestrator to check that the service is alive", "To authenticate users", "To store logs"], e: "It is an operations convention." },
  ],
});

tr("en", "4-3", {
  body: `
<p class="lead">With <b>tool calling</b>, an LLM can <b>request</b> that a function be run (query a database, call an API, do a calculation). It is what turns a chatbot that talks into a system that acts.</p>

<h3>1. Everyday image: the boss who does not touch the keyboard</h3>
<p>A boss tells their assistant: "check the status of order 4521". They do not do it themselves: they ask, the assistant runs it and brings back the result. The LLM is the boss; <b>your code is the assistant</b>. This is key: <b>the model executes nothing, it only asks</b>.</p>

<h3>2. The cycle of a call</h3>
<div class="flow">
  <div class="step"><b>1.</b> You give the model the question and the list of available tools</div><div class="arrow">→</div>
  <div class="step"><b>2.</b> The model answers with a request: <code>{"tool": "get_weather", "args": {"city": "Paris"}}</code></div><div class="arrow">→</div>
  <div class="step"><b>3.</b> <b>Your code</b> validates and runs the function</div><div class="arrow">→</div>
  <div class="step"><b>4.</b> You return the result to the model, which writes the final answer</div>
</div>

<h3>3. How the model knows which tools exist</h3>
<p>You describe each one with a <b>name</b>, a <b>description</b> and an <b>argument schema</b>:</p>
<pre><code>{"name": "get_weather",
 "description": "Returns the current weather of a city.",
 "parameters": {"type": "object", "properties": {"city": {"type": "string"}}, "required": ["city"]}}</code></pre>
<p>The <b>description is the most important part</b>: it is the only thing the model reads to decide when to use it. A vague description leads to wrong usage.</p>

<h3>4. The dispatcher</h3>
<pre><code>registry = {"add": lambda a, b: a + b}

def dispatch(call, registry):
    name = call["tool"]
    if name not in registry:                   # never run anything that is not listed
        return {"ok": False, "error": f"unknown tool: {name}"}
    try:
        return {"ok": True, "result": registry[name](**call["args"])}
    except Exception as e:                     # wrong arguments, internal failures
        return {"ok": False, "error": str(e)}</code></pre>

<h3>5. Security: the most important principle of the whole block</h3>
<div class="callout warn"><b>The model can be wrong or be manipulated</b> (for example by a document with a hidden instruction). That is why:<ul>
<li><b>Allow-list:</b> only registered tools run. Never run an arbitrary name with <code>eval</code> or <code>getattr</code>.</li>
<li><b>Validate arguments</b> as if they came from a hostile user.</li>
<li><b>Least privilege:</b> a read tool must not be able to write. A SQL query must use a read-only account.</li>
<li><b>Human confirmation</b> before irreversible actions (delete, pay, send).</li>
<li><b>Return errors to the model</b> instead of crashing: it can correct and retry.</li></ul></div>

<h3>6. Typical failures of an LLM with tools</h3>
<table>
<tr><th>Failure</th><th>Example</th></tr>
<tr><td>Picks the wrong tool</td><td>Overlapping or ambiguous descriptions</td></tr>
<tr><td>Invents arguments</td><td>Asks for an order ID the user did not give</td></tr>
<tr><td>Does not use a tool it should have</td><td>Answers from memory with outdated data</td></tr>
<tr><td>Calls in a loop</td><td>Repeats the same call that already failed</td></tr></table>
<div class="callout"><b>QA idea:</b> testing a system with tools means testing the <b>behavior</b> ("did it call the right tool with the right arguments?") in addition to the final answer.</div>
<div class="callout"><b>In the exercise</b> you will write <code>dispatch</code>. It must handle three cases: unknown tool, internal exception and missing arguments.</div>
`,
  quiz: [
    { q: "Who actually runs the tool in tool calling?", o: ["Your code", "The LLM", "The tokenizer"], e: "The model only returns a structured request." },
    { q: "The model asks for a tool called \"delete_everything\" that you did not register. What do you do?", o: ["Return an unknown-tool error", "Run it anyway", "Create it on the fly"], e: "Allow-list: never run what is not registered." },
    { q: "What matters most for the model to choose the tool well?", o: ["A clear description", "A short name", "Alphabetical order"], e: "The description is what it reads to decide." },
  ],
});

tr("en", "4-4", {
  body: `
<p class="lead">An <b>agent</b> is an LLM inside a <b>loop</b>: it reasons, acts with a tool, observes the result and decides the next step, until it can give a final answer. That autonomy is its power and its risk.</p>

<h3>1. Everyday image: a technician fixing a fault</h3>
<p>The technician does not follow a fixed script. They think ("could it be the cable?"), act (swap the cable), observe ("still failing") and rethink ("let's try the port"). That is an agent. A <b>fixed flow</b> (always step 1, 2, 3) is more like an assembly procedure.</p>

<h3>2. The ReAct loop (Reason + Act)</h3>
<div class="flow">
  <div class="step"><b>Think</b>What do I need to know?</div><div class="arrow">→</div>
  <div class="step"><b>Act</b>Call a tool</div><div class="arrow">→</div>
  <div class="step"><b>Observe</b>Read the result</div><div class="arrow">↻</div>
  <div class="step"><b>Answer</b>When it is enough</div>
</div>
<p>Example: "What is 2 + 3?". First turn: the model requests <code>add(2, 3)</code>; it runs and returns <code>5</code>. Second turn: with that result, the model answers "The answer is 5". End.</p>

<h3>3. The most important control: the step limit</h3>
<p>An agent that cannot get what it is looking for can repeat the same action forever. Without a limit, it burns money and time without end. <b>It is the equivalent of a timeout in a test.</b> In the exercise, if steps run out it returns <code>"STOPPED: max steps"</code>.</p>
<table>
<tr><th>Control</th><th>Protects against</th></tr>
<tr><td>Maximum steps</td><td>Infinite loops</td></tr>
<tr><td>Token/cost budget</td><td>Unexpected bills</td></tr>
<tr><td>Maximum time</td><td>Responses that never arrive</td></tr>
<tr><td>Repetition detection</td><td>Retrying the same thing unchanged</td></tr>
<tr><td>Human confirmation</td><td>Irreversible actions</td></tr></table>

<h3>4. Agent or fixed flow?</h3>
<table>
<tr><th>Use a fixed flow when…</th><th>Use an agent when…</th></tr>
<tr><td>The steps are known and always the same</td><td>The sequence depends on what is discovered along the way</td></tr>
<tr><td>You need maximum predictability and ease of testing</td><td>The problem is open and variable</td></tr>
<tr><td>The cost per request must be predictable</td><td>You accept more cost and variability</td></tr></table>
<p><b>Engineering advice:</b> start with the simplest system that solves the problem. Add autonomy only if you need it: each degree of autonomy multiplies the difficulty of testing and of controlling cost.</p>

<h3>5. LangChain and LangGraph</h3>
<p><b>LangChain</b> offers ready-made integrations (models, tools, vector databases). <b>LangGraph</b> models the agent as a <b>graph</b>:</p>
<ul>
<li><b>Nodes:</b> steps (call the model, run a tool).</li>
<li><b>Edges:</b> which step comes next, with conditions.</li>
<li><b>State:</b> the memory shared along the path.</li>
</ul>
<p>It provides what is tedious to do by hand: persistence (resuming after a failure), retries, parallel branches and <b>human-in-the-loop</b> (pausing to ask for approval). Learn the loop by hand first, as in the exercise; then the framework is just convenience.</p>

<h3>6. Memory</h3>
<table>
<tr><th>Type</th><th>What it is</th><th>Watch out</th></tr>
<tr><td>Short-term</td><td>The history within the context</td><td>It grows and costs tokens; it must be trimmed or summarized</td></tr>
<tr><td>Long-term</td><td>Information stored outside (vector DB, SQL)</td><td>Personal data: privacy and deletion</td></tr></table>

<h3>7. Reliability: the problem of long chains</h3>
<p>If each step succeeds 95% of the time, a 10-step task succeeds <b>60%</b> of the time and a 20-step task <b>36%</b> (0.95¹⁰ and 0.95²⁰). Long agents are fragile by pure arithmetic: they need verifiable steps, checkpoints and the ability to retry a specific step.</p>
<div class="callout"><b>In the exercise</b> you will write <code>run_agent</code>. It must solve "2+3" in two turns and stop an agent that repeats the same action.</div>
`,
  quiz: [
    { q: "An agent keeps repeating the same failing call. Which control should stop it?", o: ["A step limit", "More temperature", "A longer prompt"], e: "It is the timeout of agents." },
    { q: "Each step of an agent succeeds 95% of the time. About what is the probability of succeeding a 10-step chain?", o: ["60%", "95%", "85%"], e: "0.95 to the power of 10 ≈ 0.60." },
    { q: "Your process always has the same 4 steps. What do you choose?", o: ["A fixed flow", "An autonomous agent", "Both are the same"], e: "It is more predictable, cheaper and easier to test." },
  ],
});

tr("en", "4-5", {
  body: `
<p class="lead"><b>MCP</b> (Model Context Protocol) is an <b>open standard</b> for connecting models to tools and data. What USB-C did for cables, MCP does for AI integrations: you write the tool once and it works with any compatible client.</p>

<h3>1. Everyday image: the universal plug</h3>
<p>Before, each AI application needed its own integration with each service: N applications × M services = N·M custom connections. With a common standard, each service publishes <b>one</b> MCP server and each application speaks <b>one</b> protocol: N + M pieces.</p>

<h3>2. The three actors</h3>
<table>
<tr><th>Actor</th><th>What it is</th><th>Example</th></tr>
<tr><td><b>Host / client</b></td><td>The application that contains the LLM</td><td>A desktop assistant or an IDE</td></tr>
<tr><td><b>MCP server</b></td><td>A program that exposes tools and data</td><td>One that queries your incident database</td></tr>
<tr><td><b>Protocol</b></td><td>The common "language": JSON-RPC 2.0 messages</td><td><code>tools/list</code>, <code>tools/call</code></td></tr></table>

<h3>3. What a server can expose</h3>
<ul>
<li><b>Tools:</b> functions the model can invoke.</li>
<li><b>Resources:</b> data the client can read (files, records).</li>
<li><b>Prompts:</b> reusable templates.</li>
</ul>

<h3>4. A real MCP conversation</h3>
<pre><code>// The client asks which tools exist
→ {"jsonrpc":"2.0","id":1,"method":"tools/list"}
← {"jsonrpc":"2.0","id":1,"result":{"tools":["add","word_count"]}}

// The client invokes one
→ {"jsonrpc":"2.0","id":2,"method":"tools/call",
   "params":{"name":"word_count","arguments":{"text":"a b c"}}}
← {"jsonrpc":"2.0","id":2,"result":3}

// Something invalid
← {"jsonrpc":"2.0","id":3,"error":{"code":-32602,"message":"unknown tool"}}</code></pre>
<table>
<tr><th>JSON-RPC code</th><th>Meaning</th></tr>
<tr><td><code>-32601</code></td><td>Method not found</td></tr>
<tr><td><code>-32602</code></td><td>Invalid parameters (here, unknown tool)</td></tr></table>
<p>Each request carries an <code>id</code> and the response returns it, to match them up.</p>

<h3>5. How a server is created (lab)</h3>
<pre><code>from mcp.server.fastmcp import FastMCP
mcp = FastMCP("demo")

@mcp.tool()
def word_count(text: str) -> int:
    """Counts the words in a text."""
    return len(text.split())

mcp.run()</code></pre>
<p>The <b>docstring</b> and the <b>type annotations</b> become the description and schema the model reads. Write them carefully.</p>

<h3>6. Security: same principle, wider reach</h3>
<div class="callout warn">An MCP server gives real access to systems. Every tool you expose is an attack surface:<ul>
<li><b>Least privilege</b> and credentials with just the right scope.</li>
<li><b>Validate the model's inputs</b> like a user's.</li>
<li><b>Install only trusted servers:</b> a malicious server can try to manipulate the model with misleading descriptions or results.</li>
<li><b>Review and confirm</b> actions with effects.</li></ul></div>

<h3>7. When to use MCP and when not</h3>
<table>
<tr><th>Use MCP if…</th><th>Maybe not if…</th></tr>
<tr><td>You want to reuse tools across several clients or teams</td><td>Your system is a single application with two functions</td></tr>
<tr><td>You consume ready-made servers for common services</td><td>You need maximum control and minimum complexity</td></tr></table>
<div class="callout"><b>In the exercise</b> you will write <code>handle(request, tools)</code>: a mini server that handles <code>tools/list</code> and <code>tools/call</code> with the right error codes.</div>
`,
  quiz: [
    { q: "What problem does MCP solve?", o: ["It avoids building a custom integration for every application–service pair", "It makes the model more accurate", "It reduces GPU latency"], e: "It goes from N·M integrations to N + M with a common standard." },
    { q: "Which message format does MCP use?", o: ["JSON-RPC 2.0", "XML", "CSV"], e: "Each message carries method, parameters and id." },
    { q: "You install an MCP server from an unknown author. What risk do you take?", o: ["That it manipulates the model or accesses data with the permissions you give it", "None, it is read-only", "That it consumes more GPU"], e: "You should only trust reviewed servers with minimal permissions." },
  ],
});

tr("en", "4-6", {
  body: `
<p class="lead"><b>Docker</b> solves the eternal "it works on my machine": it packages your app with everything it needs into an <b>image</b> that runs the same way anywhere. It is the standard unit of deployment in the cloud.</p>

<h3>1. Everyday image: the shipping container</h3>
<p>Before the standard container, each good needed special handling. With a container of fixed dimensions, any ship, truck or crane moves it without knowing what is inside. Docker does the same with software.</p>

<h3>2. The concepts, in order</h3>
<table>
<tr><th>Concept</th><th>What it is</th><th>Analogy</th></tr>
<tr><td><b>Dockerfile</b></td><td>The recipe to build the image</td><td>Assembly blueprint</td></tr>
<tr><td><b>Image</b></td><td>The built package (read-only)</td><td>The packaged product</td></tr>
<tr><td><b>Container</b></td><td>An image that is running</td><td>A switched-on unit</td></tr>
<tr><td><b>Registry</b></td><td>Image storehouse (Docker Hub, GitHub, Azure, AWS)</td><td>Central warehouse</td></tr></table>

<h3>3. A Dockerfile, line by line</h3>
<pre><code>FROM python:3.12-slim            # starting point: Python already installed
WORKDIR /app                     # working folder inside the container
COPY requirements.txt .          # first only the dependencies...
RUN pip install --no-cache-dir -r requirements.txt   # ...so the cache is reused
COPY . .                         # then the code (changes more often)
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]</code></pre>
<p>Order matters: Docker caches layers. If you copy the code before installing dependencies, every change reinstalls everything.</p>
<pre><code>docker build -t ai-api .
docker run -p 8000:8000 -e API_KEY=$API_KEY ai-api</code></pre>
<p><code>-p 8000:8000</code> connects the container's port to your machine's.</p>

<h3>4. Configuration and secrets: the 12-factor principle</h3>
<div class="callout warn"><b>The key does not go inside the image.</b> Whoever has the image would have the key. It is passed via <b>environment variables</b> at startup. Your code must read them and fail with a clear message if they are missing: <code>ValueError("API_KEY is required")</code>, rather than crashing later with a confusing error. Fail early and clearly.</div>

<h3>5. From the container to the cloud</h3>
<div class="flow">
  <div class="step"><b>1.</b> Build the image</div><div class="arrow">→</div>
  <div class="step"><b>2.</b> Push it to a registry</div><div class="arrow">→</div>
  <div class="step"><b>3.</b> A managed service runs it (Cloud Run, Azure Container Apps, AWS App Runner)</div><div class="arrow">→</div>
  <div class="step"><b>4.</b> You get a URL, with automatic scaling and restarts</div>
</div>
<table>
<tr><th>Option</th><th>What for</th></tr>
<tr><td>Managed container service</td><td>The simplest for an API; start here</td></tr>
<tr><td>Kubernetes</td><td>Many services and teams; greater complexity</td></tr>
<tr><td>Virtual machine</td><td>Full control, maintenance on your side</td></tr></table>

<h3>6. What it takes to operate well</h3>
<ul>
<li><b>Health check</b> (<code>/health</code>) so the platform knows whether to restart.</li>
<li><b>Logs to standard output</b>, which the platform collects.</li>
<li><b>Small images and pinned versions</b> of dependencies.</li>
<li><b>CPU and memory limits.</b></li>
<li><b>CI/CD:</b> build, test and deploy automatically on every change.</li>
</ul>
<div class="callout"><b>Large models:</b> an API that calls an external model is lightweight. If you host your own model you need a machine with a GPU and an inference stack (for example vLLM); it is a different league of cost and operations.</div>
<div class="callout"><b>In the exercise</b> you will write <code>load_config(env)</code>: it reads <code>API_KEY</code> (required), <code>PORT</code> and <code>DEBUG</code> with the described behavior.</div>
`,
  quiz: [
    { q: "Where do you pass the API key to a container?", o: ["As an environment variable when running it", "Inside the image", "In the README"], e: "The image can be shared; secrets must not be in it." },
    { q: "In the Dockerfile, why copy requirements.txt before the code?", o: ["To take advantage of layer caching and not reinstall dependencies on every code change", "Alphabetical order", "So it weighs less"], e: "Dependencies change less often than code." },
    { q: "Your app starts without API_KEY and fails 10 minutes later with a confusing error. Which principle did you break?", o: ["Fail early and with a clear message", "Use more threads", "Cache better"], e: "Validate the configuration at startup." },
  ],
});

tr("en", "4-7", {
  body: `
<p class="lead">An AI system in production fails in subtle ways: it does not "go down", it <b>answers worse, slower, costlier or with invented data</b> without any error appearing. <b>Observability</b> is what lets you find out.</p>

<h3>1. Everyday image: a car's dashboard</h3>
<p>Speed, fuel, temperature, warning lights. Without them you would drive blind until you were stopped. Observability is your system's dashboard.</p>

<h3>2. The three pillars</h3>
<table>
<tr><th>Pillar</th><th>Answers</th><th>Example</th></tr>
<tr><td><b>Logs</b></td><td>What happened?</td><td>"Call to tool X failed with 503"</td></tr>
<tr><td><b>Metrics</b></td><td>How much and how often?</td><td>Requests per minute, p95 latency, cost per hour</td></tr>
<tr><td><b>Traces</b></td><td>Where did this request go and where did it take time?</td><td>Retrieval 120 ms → LLM 2.3 s → tool 400 ms</td></tr></table>

<h3>3. What to record in a system with an LLM</h3>
<ul>
<li><b>Latency</b> total and per step.</li>
<li><b>Tokens</b> in and out.</li>
<li>Estimated <b>cost</b> per request.</li>
<li><b>Model and prompt version.</b> Without this you cannot explain a change in quality.</li>
<li><b>Tools called</b> and their results.</li>
<li><b>Errors and retries.</b></li>
<li><b>Quality:</b> user ratings and automatic checks.</li>
</ul>
<div class="callout warn"><b>Privacy:</b> prompts can contain personal or confidential data. Decide what you log, anonymize and define how long you keep it.</div>

<h3>4. Why percentiles and not the mean</h3>
<p>Ten requests: <code>[100, 120, 110, 105, 2000, 115, 108, 112, 109, 111]</code> ms. The <b>mean</b> is 299 ms and the <b>p50</b> (nearest-rank) 110 ms. They describe poorly what the user sees: the <b>p95 is 2000 ms</b>, which reveals that 1 in 10 waits two seconds. A system with a good mean and a bad p95 has unhappy users that the mean does not see.</p>
<p><i>Nearest-rank</i> method: sort and take position <code>⌈p/100 · n⌉</code>. With n = 10 and p = 95, the position is 10, the maximum value.</p>

<h3>5. Cost, calculated</h3>
<p>Typical prices are expressed <b>per million tokens</b>. With $3 per million input and $15 per million output, a request of 1,000 input tokens and 500 output tokens costs <code>(1000·3 + 500·15) / 1,000,000 = $0.0105</code>. It seems like nothing, but <b>a million requests a month is $10,500</b>. That is why you monitor, set a budget and optimize (smaller models for easy tasks, cache, shorter prompts).</p>

<h3>6. Useful alerts (and avoiding noise)</h3>
<table>
<tr><th>Alert</th><th>Example threshold</th></tr>
<tr><td>p95 latency</td><td>&gt; 5 s for 10 min</td></tr>
<tr><td>Error rate</td><td>&gt; 2%</td></tr>
<tr><td>Daily cost</td><td>&gt; 150% of expected</td></tr>
<tr><td>Quality (continuous automatic evaluation)</td><td>Falls below the agreed threshold</td></tr></table>
<p>Too many alerts get ignored. Each alert must imply an action.</p>

<h3>7. Tools</h3>
<p><b>OpenTelemetry</b> (open standard for traces and metrics), <b>Prometheus + Grafana</b> (metrics and dashboards), <b>Langfuse</b> and <b>LangSmith</b> (LLM-specific traces).</p>
<div class="callout"><b>Telecommunications:</b> it is the same discipline as telemetry and SLAs for a network: latency by percentile, availability and threshold alarms.</div>
<div class="callout"><b>In the exercise</b> you will write <code>percentile</code> (nearest-rank) and <code>cost_usd</code>. With the data above the p95 is 2000 and the request costs 0.0105.</div>
`,
  quiz: [
    { q: "Mean latency is 300 ms, but p95 is 2 s. What does it indicate?", o: ["That 1 in 20 users waits far longer than the mean", "That the system is fast", "That there is a measurement error"], e: "The mean hides the slow tails." },
    { q: "A request uses 1,000 input tokens and 500 output tokens, with prices of $3 and $15 per million. Approximate cost?", o: ["$0.0105", "$0.105", "$1.05"], e: "(1000·3 + 500·15) / 1,000,000 = $0.0105." },
    { q: "You notice answer quality dropped last week. Which recorded data helps you explain it most?", o: ["Model and prompt version", "The time of day", "The server size"], e: "It lets you correlate the change with a specific deployment." },
  ],
});

tr("en", "4-8", {
  title: "Block 4 capstone project: a deployable AI system",
  body: `
<p class="lead">Goal of the block: <b>to develop a working AI system, not just a notebook</b>. This project turns your RAG from block 3 into a complete service.</p>

<h3>The scenario</h3>
<p>Your manuals assistant must be reachable through an API, with a tool that checks a ticket's status, deployed in a container and with basic dashboards.</p>

<h3>Work plan</h3>
<table>
<tr><th>#</th><th>What you build</th><th>Lesson</th></tr>
<tr><td>1</td><td>API with FastAPI: <code>POST /ask</code> (validates length and parameters) and <code>GET /health</code></td><td>4-2</td></tr>
<tr><td>2</td><td>A <code>get_ticket(id)</code> tool exposed as a registered function, with validation and read-only</td><td>4-3</td></tr>
<tr><td>3</td><td>An agent loop with a step and budget limit</td><td>4-4</td></tr>
<tr><td>4</td><td>(Optional) Expose the tool as an MCP server</td><td>4-5</td></tr>
<tr><td>5</td><td>Calls to the model with timeout, retries with backoff and handling of 429/5xx</td><td>4-1</td></tr>
<tr><td>6</td><td>Per-request logging: latency, tokens, cost, prompt version; dashboard with p50 and p95</td><td>4-7</td></tr>
<tr><td>7</td><td>Dockerfile, configuration via environment variables and deployment to a managed service</td><td>4-6</td></tr>
<tr><td>8</td><td>Automated tests: validation, unknown tool, step cap</td><td>4-2, 4-3, 4-4</td></tr></table>

<h3>"Production-ready" criteria (your checklist)</h3>
<ul>
<li>☐ The API rejects invalid inputs with a clear code.</li>
<li>☐ No key in the code or in the image.</li>
<li>☐ The agent cannot run unregistered tools.</li>
<li>☐ There are limits on steps, time and cost.</li>
<li>☐ Provider failures are retried only when it makes sense.</li>
<li>☐ You can answer: how much does a request cost? what is the p95?</li>
<li>☐ It deploys with one command and restarts itself.</li>
</ul>
<div class="callout ok">With this list, your project stands out from most demos: it shows that you think like a systems engineer.</div>
`,
  quiz: [
    { q: "What sets this system apart from a notebook?", o: ["Validation, limits, observability and reproducible deployment", "That it uses a different model", "That it has more charts"], e: "The engineering around the model is what makes it reliable." },
    { q: "Your get_ticket tool accesses a database. Which account do you use?", o: ["A read-only one with minimal permissions", "The administrator one", "Your personal user"], e: "Least privilege given the possibility that the model is manipulated." },
  ],
});
