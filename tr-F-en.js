// English translation, block F (fundamentals)
tr("en", "F-1", {
  body: `
<p class="lead">If you remember only one idea from this lesson: <b>classic programming means writing the rules; modern AI means letting the system discover the rules from examples.</b></p>

<h3>1. The problem classic programming cannot solve</h3>
<p>Imagine you must write a program that detects whether an email is spam. With classic programming you write rules by hand:</p>
<pre><code>if the subject contains "YOU WON A PRIZE" → spam
if the sender is not in your contacts and there is a link → spam</code></pre>
<p>It works for a few weeks. Then spammers write "Y0U W0N a pr1ze" and your rules fail. Every new trick needs a new rule, and you never finish.</p>
<p>Now imagine the opposite approach: you show the system <b>100,000 emails already labeled</b> as spam or not spam, and it figures out on its own which patterns tell them apart. When a new trick appears, you retrain it with new examples. That is the idea behind modern AI.</p>

<div class="compare">
  <div><b>Classic programming</b><br>Input + <b>rules</b> → output<br><span class="muted">You write the rules. Ideal when the rules are clear: computing a tax, sorting a list.</span></div>
  <div><b>Machine learning</b><br>Input + <b>correct outputs</b> → the system <b>learns the rules</b><br><span class="muted">Ideal when the rules are impossible to write: recognizing a face, understanding a sentence, detecting a fault in a signal.</span></div>
</div>

<h3>2. The terms people confuse: AI, ML, Deep Learning, generative AI</h3>
<p>They are circles that contain one another:</p>
<div class="nest">Artificial Intelligence <small>Any technique that makes a machine seem intelligent. Includes old rule-based systems.</small>
  <div class="nest">Machine Learning <small>The machine learns from data instead of following hand-written rules. E.g.: predicting a house price, detecting fraud.</small>
    <div class="nest">Deep Learning <small>ML with neural networks that have many layers. E.g.: recognizing images, transcribing speech.</small>
      <div class="nest">Generative AI and LLMs <small>Deep learning that <b>creates</b> new content: text, images, code. E.g.: ChatGPT, Claude, Llama.</small></div>
    </div>
  </div>
</div>
<p>When someone says "AI" today, they almost always mean the smallest circle. This course walks through all four, from the outside in, and takes you to building systems with the last one.</p>

<h3>3. The three types of learning</h3>
<table>
<tr><th>Type</th><th>What it receives</th><th>Real example</th></tr>
<tr><td><b>Supervised</b></td><td>Examples with the correct answer</td><td>Photos labeled "cat" or "dog"; tickets labeled "urgent" or "normal"</td></tr>
<tr><td><b>Unsupervised</b></td><td>Data without labels; it looks for structure</td><td>Grouping customers with similar habits; finding unusual patterns in logs</td></tr>
<tr><td><b>Reinforcement</b></td><td>A reward after acting</td><td>A robot learning to walk; a model that improves by solving math problems and gets a point when it is right</td></tr>
</table>

<h3>4. Examples you already use without noticing</h3>
<ul>
<li><b>Your iPhone</b> unlocks with your face (computer vision), corrects text as you type (language model) and groups photos by person (unsupervised).</li>
<li><b>A mobile network</b> uses models to predict congestion and detect cells behaving abnormally.</li>
<li><b>A bank</b> detects suspicious payments in milliseconds.</li>
<li><b>A chat assistant</b> answers questions, summarizes documents and writes code.</li>
</ul>

<div class="callout"><b>Takeaway:</b> AI does not "think" or "understand" like a person. It is a statistical system that learned patterns from a huge number of examples. That is why it is very powerful and can also fail in surprising ways. This tension is the reason AI quality engineers exist, which is the profile this course aims at.</div>
`,
  quiz: [
    { q: "You want to detect whether an image contains a cat. Why is ML usually better than hand-written rules?", o: ["Because it is impossible to describe with exact rules every pixel of every cat", "Because ML does not need data", "Because rules are slower"], e: "Rules would fail with another breed, other lighting or another angle. With examples, the model learns patterns you could not write down." },
    { q: "A model receives 50,000 emails labeled as spam or not spam. What type of learning is this?", o: ["Supervised", "Unsupervised", "Reinforcement"], e: "Each example comes with the correct answer (the label); that defines supervised learning." },
  ],
});

tr("en", "F-2", {
  body: `
<p class="lead">An LLM (Large Language Model) is a giant neural network trained for a single task: <b>given a text, predict the next piece of text</b>. From that very simple task comes almost everything you see in an AI chat.</p>

<h3>1. The example that explains everything</h3>
<p>We give the model the beginning of a sentence:</p>
<pre><code>"The capital of France is"</code></pre>
<p>The model does not "look up the answer" in any database. It computes <b>a probability for every possible next token</b> in its vocabulary. A typical result:</p>
<div class="widget" data-widget="temp"></div>
<p>The model picks one (normally one of the most likely ones), appends it to the text and repeats the process with the longer sentence: <code>"The capital of France is Paris"</code> → what comes next? Probably a period. That is how entire answers are built, <b>token by token</b>. This kind of model is called <b>autoregressive</b>.</p>
<p>Try the simulator: with a low <b>temperature</b> the model almost always says "Paris"; with a high temperature it sometimes says "Lyon" or "a". Temperature controls how much variety (and how much risk) you accept.</p>

<h3>2. What is a token?</h3>
<p>The model does not read letters or whole words. It reads <b>tokens</b>: pieces of text, often words or parts of words. Each token is an integer in a vocabulary of roughly 30,000 to 200,000 entries.</p>
<pre><code>"Unfortunately" → ["Un", "fortun", "ately"]   (3 tokens)
"cat"           → ["cat"]                       (1 token)</code></pre>
<p>Why it matters: the <b>cost</b> and the <b>memory limit</b> of an LLM are measured in tokens, not words. As a rough rule, 1,000 tokens equal about 700 words in English. Spanish and French use a bit more.</p>

<h3>3. How can it predict so well?</h3>
<p>During training, the model read a huge fraction of the internet, books and code: trillions of tokens. On every snippet it ran the same test: hide the next word, guess it and correct itself when wrong. To succeed consistently on such varied text, the model had to learn, as a side effect, <b>grammar, facts, styles and reasoning patterns</b>. Nobody taught it "the capital of France" as a rule: it appeared often enough in different contexts.</p>

<h3>4. The pieces you should know</h3>
<table>
<tr><th>Concept</th><th>What it is</th><th>Why it matters</th></tr>
<tr><td><b>Parameters</b></td><td>The internal "dials" the model adjusted during training. A "7B" model has 7 billion.</td><td>More parameters usually mean more capacity, but also more memory and cost. A 7B model in 16 bits takes about 14 GB.</td></tr>
<tr><td><b>Context window</b></td><td>How many tokens it can "see" at once (your question + history + documents).</td><td>If the text is longer, the model does not see the excess. It is its working memory.</td></tr>
<tr><td><b>Weights</b></td><td>The parameter values, stored in files.</td><td>Downloading an "open" model means downloading its weights.</td></tr>
<tr><td><b>Temperature</b></td><td>Controls the randomness when choosing the next token.</td><td>0 = very stable and repeatable, useful for tests. High = creative but less reliable.</td></tr>
</table>

<h3>5. What an LLM does well and what it does not</h3>
<div class="compare">
<div class="callout ok"><b>Very good at</b><ul><li>Summarizing, rewriting, translating</li><li>Extracting data from messy text</li><li>Writing and explaining code</li><li>Classifying text (urgent / normal)</li><li>Discussing documents you give it</li></ul></div>
<div class="callout warn"><b>Weak or dangerous at</b><ul><li><b>Hallucinating</b>: inventing data with a confident tone</li><li>Long arithmetic without tools</li><li>Information after its training cutoff</li><li>Private data it never saw</li><li>Repeating exactly the same answer (it is probabilistic)</li></ul></div>
</div>
<p><b>Why it hallucinates:</b> the model is trained to produce <i>plausible</i> text, not <i>true</i> text. If it does not know something, the most plausible continuation is often an answer that looks like an answer. Almost everything you will see in this course (RAG, evaluation, guardrails) exists to control this problem.</p>

<div class="callout"><b>Real-life example:</b> a telecom company deploys a chatbot to answer questions about modems. As is, the LLM confidently gives steps for a modem model that does not exist. With <b>RAG</b> (lesson 5) you give it the real manual and require it to answer only from it. With <b>evaluation</b> (block 5) you check, with a battery of questions, that it does not make things up. That is the job.</div>
`,
  quiz: [
    { q: "The model finishes generating \"The capital of France is Paris\". How did it do it?", o: ["It predicted tokens one by one, each time based on all the previous text", "It looked up the answer in a database of capitals", "It ran a rule written for France"], e: "A pure LLM generates token by token. It does not query a database unless you connect one (RAG, tools)." },
    { q: "Why can an LLM \"hallucinate\"?", o: ["It is trained to produce plausible text, not necessarily true text", "Because it has few parameters", "Because temperature is always high"], e: "Plausible is not the same as true. Without reliable information, it completes with whatever sounds good." },
    { q: "What goes up when you raise the temperature?", o: ["The variety of the answer and the risk of errors", "The available memory", "The factual accuracy"], e: "It spreads more probability over less likely options, as you saw in the simulator." },
  ],
});

tr("en", "F-3", {
  body: `
<p class="lead">A model like the one behind a chat assistant is not trained just once. It goes through <b>successive stages</b>, each with a different goal, data and cost. Understanding this chain is understanding the craft.</p>

<div class="flow">
  <div class="step"><b>1. Pre-training</b>Learns language and general knowledge</div><div class="arrow">→</div>
  <div class="step"><b>2. SFT</b>Learns to follow instructions</div><div class="arrow">→</div>
  <div class="step"><b>3. Alignment</b>DPO / GRPO / RLHF: learns which answers are better</div><div class="arrow">→</div>
  <div class="step"><b>4. Evaluation and deployment</b>Measured, released, monitored</div>
</div>

<h3>Stage 1 · Pre-training: "going to school"</h3>
<p><b>Goal:</b> for the model to learn how language works and accumulate general knowledge.<br>
<b>Data:</b> trillions of tokens from the web, books, code and papers, unlabeled.<br>
<b>Task:</b> predict the next token, millions of times.<br>
<b>Cost:</b> thousands of GPUs for weeks or months, millions of dollars. <b>Only a few organizations do it.</b></p>
<p><b>Result:</b> a <i>base model</i>. It knows a great deal, but behaves like an autocomplete. If you type "What is the capital of France?", it may continue with "And what is the capital of Germany?" instead of answering, because on the internet questions are often followed by more questions.</p>

<h3>Stage 2 · SFT (Supervised Fine-Tuning): "learning with solved examples"</h3>
<p><b>Goal:</b> turn the autocomplete into an assistant that answers.<br>
<b>Data:</b> thousands or tens of thousands of <b>instruction → ideal response</b> pairs, written or reviewed by people.<br>
<b>Example of one data point:</b></p>
<pre><code>Instruction: Summarize in one sentence: "The router restarts every hour because of a firmware bug..."
Response:    The router restarts every hour due to a firmware error.</code></pre>
<p><b>Cost:</b> hours or days on a few GPUs. <b>This is where you can work.</b><br>
<b>Key:</b> <b>quality</b> matters more than quantity. 2,000 excellent examples often beat 200,000 mediocre ones.</p>

<h3>Stage 3 · Alignment: "learning which answer is better"</h3>
<p>After SFT the model answers, but sometimes with the wrong tone, too long, or with inappropriate content. Alignment refines this using <b>preferences</b>, not single answers.</p>
<table>
<tr><th>Method</th><th>What it uses</th><th>Idea</th><th>Example</th></tr>
<tr><td><b>RLHF</b></td><td>People rank answers; a reward model is trained</td><td>Reinforce what people prefer</td><td>General-purpose assistants</td></tr>
<tr><td><b>DPO</b></td><td><i>Good answer / bad answer</i> pairs</td><td>Raise the probability of the good one over the bad one, without a separate reward model</td><td>Making it prefer concise, polite answers</td></tr>
<tr><td><b>GRPO</b></td><td>A <b>verifiable reward</b> (is the result correct?)</td><td>Generate several answers, score them automatically and reinforce the ones above the group average</td><td>Math and code, where results can be checked</td></tr>
</table>

<h3>Stage 4 · Evaluation, deployment and monitoring</h3>
<p>A model that "looks good in manual tests" is not ready. It is measured on test sets, compared with the previous version, released behind an API and watched in production (latency, cost, errors, quality). <b>This stage never ends</b> and it is where the QA profile is most valuable.</p>

<h3>At which stage will you work?</h3>
<table>
<tr><th>Stage</th><th>Who does it?</th><th>You?</th></tr>
<tr><td>Pre-training</td><td>Labs with thousands of GPUs</td><td>Understand it, not do it</td></tr>
<tr><td>SFT, DPO, GRPO with LoRA</td><td>Applied teams and startups; feasible on one GPU</td><td><b>Yes: your building zone</b></td></tr>
<tr><td>Evaluation, regression, quality</td><td>AI evaluation / QA engineers</td><td><b>Yes: your specialization zone</b></td></tr>
</table>

<div class="callout"><b>Full analogy:</b> pre-training is the university degree (broad knowledge), SFT is hands-on company training with solved cases, alignment is a mentor's feedback ("this wording is better than that one"), and evaluation is the exam and the periodic audits.</div>
`,
  quiz: [
    { q: "A base model answers \"Capital of France?\" with \"Capital of Germany?\". What is it missing?", o: ["SFT: learning to answer instructions", "More parameters", "A lower temperature"], e: "A base model only completes text. SFT teaches it the question → answer format." },
    { q: "You want to improve a model on math problems where the answer can be checked automatically. Which method fits best?", o: ["GRPO", "Pre-training from scratch", "Prompt engineering only"], e: "GRPO needs a verifiable reward. In math and code it can be computed automatically." },
  ],
});

tr("en", "F-4", {
  body: `
<p class="lead">Training a model means repeating a four-step cycle millions of times: <b>predict → measure the error → compute which way to correct → correct a tiny bit</b>. It is easier to see with a tiny example than with a giant one.</p>

<h3>1. The smallest possible problem</h3>
<p>A real-estate agency has three houses sold. We want a model that predicts the price from the square meters:</p>
<table><tr><th>m²</th><th>Real price (k€)</th></tr><tr><td>30</td><td>90</td></tr><tr><td>50</td><td>150</td></tr><tr><td>80</td><td>240</td></tr></table>
<p>The simplest model: <code>price = w × m²</code>. It has <b>only one parameter</b>, <code>w</code>. We start with <code>w = 0</code>: the model knows nothing and predicts 0 € for everything. (The hidden rule is 3 k€ per m², but the model does not know it.)</p>

<h3>2. The four steps</h3>
<div class="flow">
  <div class="step"><b>1. Predict</b>With w = 0 it predicts 0 € for 50 m²</div><div class="arrow">→</div>
  <div class="step"><b>2. Measure the error (loss)</b>Real 150, predicted 0: huge error</div><div class="arrow">→</div>
  <div class="step"><b>3. Gradient</b>"If you raise w, the error goes down"</div><div class="arrow">→</div>
  <div class="step"><b>4. Correct</b>w goes up a little (the step = learning rate)</div>
</div>
<ul>
<li><b>Loss:</b> a single number saying how wrong the model is. Lower is better.</li>
<li><b>Gradient:</b> the direction in which to move the parameter so the loss goes down. It is like feeling which way the ground slopes while walking down a mountain in fog.</li>
<li><b>Learning rate:</b> the size of the step. It is the most delicate decision in training.</li>
</ul>

<h3>3. Try it yourself</h3>
<p>Press "1 step" several times and watch <code>w</code> approach 3 and the loss drop. Then change the learning rate to "high" and "too high" and watch what happens.</p>
<div class="widget" data-widget="gd"></div>

<h3>4. What you just saw and why it matters</h3>
<table>
<tr><th>Learning rate</th><th>What happens</th><th>How you recognize it in a real training run</th></tr>
<tr><td>Small</td><td>Converges smoothly but slowly</td><td>The loss drops slowly; you waste GPU time and money</td></tr>
<tr><td>Somewhat high</td><td>Overshoots at every step and oscillates</td><td>The loss goes up and down without settling</td></tr>
<tr><td>Too high</td><td>Diverges: each step makes the previous one worse</td><td>The loss blows up or becomes <code>NaN</code>. You must stop and lower it</td></tr>
</table>

<h3>5. From 1 parameter to 7 billion</h3>
<p>An LLM does exactly this, with three differences of scale:</p>
<ul>
<li>Instead of one parameter <code>w</code>, it has billions.</li>
<li>Instead of square meters and prices, the data are tokens, and the loss is called <b>cross-entropy</b>: it measures how low the probability given to the correct token was. If the model gave 94% to "Paris", the loss is 0.06 (very good). If it gave 2%, it is 3.9 (bad).</li>
<li>The gradient of each parameter is computed automatically with <b>backpropagation</b>, and libraries such as PyTorch do it for you.</li>
</ul>

<h3>6. The two classic mistakes</h3>
<div class="compare">
<div class="callout warn"><b>Overfitting</b><br>The model memorizes the training examples instead of learning the rule. It is like a student who memorizes past exams. <b>How to detect it:</b> the loss goes down on training but up on validation data the model has not seen.</div>
<div class="callout warn"><b>Underfitting</b><br>The model is too simple or undertrained and does not even capture the training data. <b>How to detect it:</b> the loss stays high on both sets.</div>
</div>
<p><b>That is why validation data is always kept apart</b>: it is the surprise exam that reveals whether the model really learned.</p>

<div class="callout"><b>Takeaway:</b> "training" is not magic. It is a correction loop with a number (the loss) you must learn to read. In blocks 1 and 2 you will program it yourself, line by line.</div>
`,
  quiz: [
    { q: "You train a model and the loss becomes NaN after a few steps. What do you suspect first?", o: ["A learning rate that is too high", "That the model has finished learning", "That there is little validation data"], e: "An excessive learning rate makes training diverge, as in the simulator when you picked 0.001." },
    { q: "The training loss goes down, but the validation loss goes up. What is happening?", o: ["Overfitting", "Underfitting", "Everything is fine"], e: "The model memorizes the training set and fails on new data." },
  ],
});

tr("en", "F-5", {
  body: `
<p class="lead">Before doing fine-tuning you should ask whether you truly need it. Many problems are solved with a good prompt or with RAG, which are cheaper and faster. This lesson gives you the criterion to decide.</p>

<h3>1. Three ways to adapt a model to your problem</h3>
<table>
<tr><th>Technique</th><th>What you do</th><th>When to use it</th><th>Cost</th></tr>
<tr><td><b>Prompt engineering</b></td><td>You write better instructions and examples in the prompt</td><td>Always the first attempt</td><td>Almost zero</td></tr>
<tr><td><b>RAG</b></td><td>You search for relevant documents and give them to the model with the question</td><td>The model needs <b>knowledge</b> it lacks: manuals, policies, recent or private data</td><td>Low</td></tr>
<tr><td><b>Fine-tuning</b></td><td>You keep training the model with your examples</td><td>You need to change its <b>behavior</b>: style, format, tone, a very specific task</td><td>Medium</td></tr>
</table>
<div class="callout"><b>Rule of thumb:</b> RAG gives knowledge; fine-tuning gives behavior. If your model does not know your routers' manual, use RAG. If it answers well but in the wrong format or in a tone that is not your company's, do fine-tuning.</div>

<h3>2. Real examples to decide</h3>
<table>
<tr><th>Need</th><th>Best option</th><th>Why</th></tr>
<tr><td>Answer questions about internal documentation that changes every month</td><td>RAG</td><td>The knowledge changes; retraining every month would be expensive and slow</td></tr>
<tr><td>Always answer in JSON with an exact schema</td><td>Fine-tuning (or structured output)</td><td>It is a behavior, not knowledge</td></tr>
<tr><td>Classify emails into 12 internal categories</td><td>Fine-tuning a small model</td><td>A specific task with many labeled examples; a small tuned model is cheaper in production</td></tr>
<tr><td>Summarize meeting minutes</td><td>Prompt engineering</td><td>Current models already do it well with good instructions</td></tr>
<tr><td>An assistant that speaks in your brand's exact tone</td><td>Fine-tuning (SFT)</td><td>It is style; hard to maintain with long prompts alone</td></tr>
</table>

<h3>3. The problem with full fine-tuning</h3>
<p>A 7-billion-parameter model in 16 bits takes about 14 GB for the weights alone. To train it you also need to store gradients and optimizer state, which multiplies the memory several times. Often it does not fit on a single GPU, and each tuned version would be another 14 GB copy.</p>

<h3>4. LoRA: do not rewrite the book, stick on notes</h3>
<p><b>Idea:</b> you freeze all the original weights and add small trainable matrices to some layers. You only train those small matrices, usually less than 1% of the parameters.</p>
<p><b>The math in one line:</b> instead of modifying a large d×d matrix <code>W</code>, you learn two small matrices <code>A</code> and <code>B</code> of rank <code>r</code> and use <code>W + B·A</code>. With d = 4096 and r = 8: 65,536 parameters instead of 16,777,216, that is 0.39%.</p>
<p><b>Practical advantages:</b></p>
<ul>
<li>You train with much less memory.</li>
<li>The result is an <b>adapter</b> of a few MB, not a 14 GB copy. You can have one adapter per customer and load them on top of the same base model.</li>
<li>The original model does not change, so it is easy to roll back.</li>
</ul>

<h3>5. QLoRA: LoRA on a compressed model</h3>
<p>QLoRA stores the frozen weights in <b>4 bits</b> (quantization) instead of 16, and trains the LoRA adapters on top. It is what makes it possible to tune big models on a single GPU. Use the simulator to see how much memory the model alone takes:</p>
<div class="widget" data-widget="mem"></div>
<p>A 7B model drops from 14 GB (16 bits) to 3.5 GB (4 bits). A 70B model drops from 140 GB to 35 GB. Quantizing loses a little precision, but with QLoRA the quality loss is usually small.</p>

<h3>6. The risks of fine-tuning</h3>
<ul>
<li><b>Bad data, bad model:</b> the model learns your mistakes, biases and typos.</li>
<li><b>Catastrophic forgetting:</b> when specialized, it can lose general abilities.</li>
<li><b>Leaks:</b> if you put confidential data in training, the model may repeat it.</li>
<li><b>A false sense of improvement:</b> without a well-built evaluation set, you do not know whether it improved or got worse.</li>
</ul>

<div class="callout ok"><b>Professional workflow:</b> (1) try a prompt; (2) add RAG if knowledge is missing; (3) evaluate; (4) only if it still fails on <i>behavior</i>, prepare data and fine-tune with LoRA/QLoRA; (5) evaluate again against the previous version.</div>
`,
  quiz: [
    { q: "Your assistant answers well, but does not know the prices that changed last week. What do you choose?", o: ["RAG over the updated price list", "Fine-tuning every week", "Raising the temperature"], e: "It is a knowledge problem that changes often. RAG solves it without retraining." },
    { q: "What does LoRA train?", o: ["Small added matrices; the base model stays frozen", "All the model's weights", "Only the tokenizer"], e: "That explains why it needs little memory and produces adapters of a few MB." },
  ],
});

tr("en", "F-6", {
  body: `
<p class="lead">Learning AI without knowing what you will build is demotivating. Here are real projects, with the technique they use, how they are built and the level they require. All of them are doable with the tools in this course.</p>

<h3>Projects by type</h3>
<table>
<tr><th>Project</th><th>What it does</th><th>Technique</th><th>Blocks</th><th>Level</th></tr>
<tr><td><b>Technical documentation assistant</b></td><td>Answers questions about manuals and cites the source</td><td>Embeddings + vector DB + RAG</td><td>3, 4</td><td>Medium</td></tr>
<tr><td><b>Ticket or log classifier</b></td><td>Labels each entry (urgent, fault type, component)</td><td>Fine-tuning a small model or prompts with structured output</td><td>1, 2, 3</td><td>Medium</td></tr>
<tr><td><b>Telemetry anomaly detector</b></td><td>Warns about unusual behavior in network signals or metrics</td><td>Unsupervised ML, Pandas</td><td>1, 2</td><td>Basic</td></tr>
<tr><td><b>Assistant with its own style</b></td><td>Answers with an organization's exact tone and format</td><td>SFT + LoRA</td><td>3</td><td>Medium-high</td></tr>
<tr><td><b>Agent that uses tools</b></td><td>Queries an API, runs a SQL query and writes a report</td><td>Tool calling, LangGraph, MCP</td><td>4</td><td>High</td></tr>
<tr><td><b>AI evaluation framework</b></td><td>Measures quality, detects regressions and hallucinations, blocks a bad version</td><td>Datasets, metrics, LLM judge, CI/CD</td><td>5</td><td>Medium-high</td></tr>
</table>

<h3>An end-to-end project: a technical support assistant for modems</h3>
<div class="flow">
  <div class="step"><b>1. Data</b>PDF manuals and old tickets</div><div class="arrow">→</div>
  <div class="step"><b>2. Process</b>Clean, split into pieces (chunking)</div><div class="arrow">→</div>
  <div class="step"><b>3. Index</b>Compute embeddings, store in a vector DB</div><div class="arrow">→</div>
  <div class="step"><b>4. Answer</b>Retrieve relevant pieces, generate the answer with the LLM</div><div class="arrow">→</div>
  <div class="step"><b>5. Evaluate</b>200 test questions, measure hits and hallucinations</div><div class="arrow">→</div>
  <div class="step"><b>6. Deploy</b>API with FastAPI in a container, with monitoring</div>
</div>
<p><b>Challenges you will meet:</b> badly formatted documents, pieces that cut an idea in half, ambiguous questions, answers that sound good but cite the wrong page, costs that skyrocket with usage and model version changes that break what used to work.</p>

<h3>Why your profile is an advantage</h3>
<p>Most people learning AI know how to build demos. Very few know how to demonstrate that a system <b>works reliably</b>. Your experience in telecommunications (signals, protocols, logs) and in software and hardware QA (test cases, regression, coverage, failure analysis) is exactly what is missing when these systems move from demo to product. The course ends at that point.</p>
`,
  quiz: [
    { q: "You want an assistant that answers about your manuals and cites the source. Which base architecture do you choose?", o: ["RAG: embeddings + vector database + LLM", "Pre-train a model from scratch", "A model with no external context"], e: "It is the standard pattern for answering with your own documents and being able to cite sources." },
  ],
});

tr("en", "F-7", {
  body: `
<p class="lead">"Working in AI" covers very different roles. Knowing them helps you choose what to learn and understand job postings.</p>

<h3>The main roles</h3>
<table>
<tr><th>Role</th><th>Focuses on</th><th>Typical tools</th></tr>
<tr><td><b>Research Scientist</b></td><td>Inventing new methods and publishing</td><td>PyTorch, advanced math, GPU clusters</td></tr>
<tr><td><b>ML / Training Engineer</b></td><td>Training and tuning models reliably and efficiently</td><td>PyTorch, Hugging Face, DeepSpeed/FSDP, GPUs</td></tr>
<tr><td><b>AI Engineer (applied)</b></td><td>Building products with existing models: RAG, agents, APIs</td><td>Python, LangChain/LangGraph, FastAPI, vector DBs</td></tr>
<tr><td><b>Data Engineer</b></td><td>Getting, cleaning and moving data at scale</td><td>SQL, Spark, pipelines</td></tr>
<tr><td><b>MLOps</b></td><td>Deploying, monitoring and versioning models in production</td><td>Docker, Kubernetes, CI/CD, observability</td></tr>
<tr><td><b>AI Quality / Evaluation Engineer</b></td><td>Measuring whether the system works, detecting regressions, hallucinations and security failures</td><td>Evaluation datasets, metrics, LLM judge, automated testing</td></tr>
</table>

<h3>What does a Training Engineer do on a normal day?</h3>
<ol>
<li><b>Reviews the data.</b> Most of the time is not spent on the model but on the data: duplicates, wrong labels, badly formatted examples, sensitive data.</li>
<li><b>Sets up an experiment.</b> Picks the base model, method (SFT/LoRA/DPO), learning rate, batch size, number of epochs.</li>
<li><b>Launches the training</b> on one or more GPUs and watches the loss curves.</li>
<li><b>Diagnoses problems:</b> insufficient memory, a diverging loss, training that is too slow, results that do not reproduce.</li>
<li><b>Evaluates</b> the new model against the previous one with a fixed test set.</li>
<li><b>Documents and records</b> each experiment so it can be repeated and compared.</li>
</ol>

<h3>The real challenges of the job</h3>
<table>
<tr><th>Challenge</th><th>Example</th></tr>
<tr><td>GPU memory</td><td>"CUDA out of memory": the model or batch does not fit. Fixes: LoRA/QLoRA, smaller batch, gradient checkpointing.</td></tr>
<tr><td>Instability</td><td>The loss spikes mid-training. Fixes: lower the learning rate, clip gradients.</td></tr>
<tr><td>Data quality</td><td>3% of the dataset's responses are in another language and the model starts mixing languages.</td></tr>
<tr><td>Misleading evaluation</td><td>The model "improves" because the test set leaked into training (data leakage).</td></tr>
<tr><td>Reproducibility</td><td>"It worked on Tuesday but I cannot repeat it": seed, data version and code were not recorded.</td></tr>
<tr><td>Cost</td><td>A badly planned experiment can burn hundreds of euros of GPU without yielding information.</td></tr>
</table>

<h3>What you will be able to do at the end of the course</h3>
<ul>
<li>Explain clearly, to a technical or non-technical person, what an LLM is, how it is trained and where it fails.</li>
<li>Prepare and clean a dataset for SFT and DPO.</li>
<li>Understand and modify a training script without depending on code you do not understand.</li>
<li>Build a RAG and a simple agent, and take them to a deployable API.</li>
<li>Design an evaluation set, measure quality, detect regressions and hallucinations, and put a <i>quality gate</i> in CI.</li>
</ul>
<div class="callout warn"><b>Realism:</b> this course gives you solid foundations and a portfolio, not the experience of years training large models. Training Engineer roles in labs also demand distributed systems and cluster experience. Your strongest and most differentiated path is <b>AI Quality / Evaluation Engineer</b> or <b>AI Engineer with a quality focus</b>.</div>
`,
  quiz: [
    { q: "A training run fails with \"CUDA out of memory\". Which option is reasonable?", o: ["Use LoRA/QLoRA or reduce the batch size", "Raise the learning rate", "Add more validation data"], e: "Both reduce the memory needed. The learning rate does not affect memory." },
  ],
});

tr("en", "F-8", {
  body: `
<p class="lead">One language dominates AI: <b>Python</b>. Not because it is fast, but because it is easy to read and almost all AI libraries are built for it. The heavy code actually runs in C++ and CUDA underneath.</p>

<h3>The stack, layer by layer</h3>
<table>
<tr><th>Layer</th><th>Tool</th><th>What it is for</th></tr>
<tr><td>Language</td><td><b>Python</b></td><td>The glue for everything: data, training, APIs</td></tr>
<tr><td>Data</td><td><b>NumPy, Pandas, SQL</b></td><td>Numeric arrays, tables, querying databases</td></tr>
<tr><td>Visualization</td><td><b>Matplotlib</b></td><td>Loss curves, distributions, reports</td></tr>
<tr><td>Exploration</td><td><b>Jupyter Notebooks</b></td><td>Interactive notebook of code + text + charts</td></tr>
<tr><td>Deep learning</td><td><b>PyTorch</b></td><td>Tensors on GPU and automatic gradient computation</td></tr>
<tr><td>Models and training</td><td><b>Hugging Face</b> (transformers, datasets, peft, trl)</td><td>Loading models, tokenizing, doing SFT/LoRA/DPO/GRPO</td></tr>
<tr><td>Semantic search</td><td><b>Embeddings + vector DB</b> (FAISS, Chroma, pgvector)</td><td>Finding documents by meaning</td></tr>
<tr><td>Agents and APIs</td><td><b>LangChain/LangGraph, FastAPI, MCP</b></td><td>Orchestrating tools and exposing the service</td></tr>
<tr><td>Deployment</td><td><b>Docker, cloud</b></td><td>Packaging and running anywhere</td></tr>
<tr><td>Tracking</td><td><b>Git/GitHub, MLflow, W&amp;B, Langfuse</b></td><td>Versions, experiments and traces</td></tr>
</table>

<h3>Why PyTorch?</h3>
<p>Without PyTorch you would have to derive each layer's gradient by hand. PyTorch offers <b>tensors</b> (like NumPy arrays, but able to run on GPU) and <b>autograd</b>, which computes all gradients automatically. Almost all research and open models are in PyTorch.</p>

<h3>Hardware: where each thing runs</h3>
<table>
<tr><th>Hardware</th><th>What you can do</th></tr>
<tr><td><b>Your Mac (Apple Silicon)</b></td><td>All the learning, data, RAG, agents and APIs. Inference of small models. Fine-tuning small models (0.5B to 3B) with LoRA.</td></tr>
<tr><td><b>Google Colab (free or paid GPU)</b></td><td>PyTorch exercises and fine-tuning small and medium models with QLoRA.</td></tr>
<tr><td><b>Cloud GPU (hourly rental)</b></td><td>7B to 70B models with QLoRA; long training runs.</td></tr>
<tr><td><b>GPU clusters</b></td><td>Pre-training. You do not need it for this course.</td></tr>
</table>
<p><b>Why the GPU:</b> training means multiplying enormous matrices. A CPU has a few very powerful cores; a GPU has thousands of simple cores that perform those multiplications in parallel, much faster.</p>

<h3>How this course is organized</h3>
<div class="flow">
  <div class="step"><b>Start here</b>Understanding AI (what you are reading)</div><div class="arrow">→</div>
  <div class="step"><b>Block 0</b>Math with intuition</div><div class="arrow">→</div>
  <div class="step"><b>Block 1</b>Python and data</div><div class="arrow">→</div>
  <div class="step"><b>Block 2</b>ML and deep learning</div><div class="arrow">→</div>
  <div class="step"><b>Block 3</b>LLMs and fine-tuning</div><div class="arrow">→</div>
  <div class="step"><b>Block 4</b>Agents and systems</div><div class="arrow">→</div>
  <div class="step"><b>Block 5</b>Evaluation and quality</div>
</div>
<div class="callout ok"><b>How to study:</b> read the theory, answer the quiz (it explains why each answer is right or wrong) and do the exercise. If you do not understand a line of code, do not move on: ask. The goal is that by the end you no longer depend on code you do not understand.</div>
`,
  quiz: [
    { q: "Why is training done on GPU and not on CPU?", o: ["Training is massive matrix multiplication that parallelizes over thousands of cores", "Because GPUs have more disk space", "Because Python only works on GPU"], e: "The GPU performs a huge number of simple operations at once, exactly what a neural network needs." },
  ],
});
