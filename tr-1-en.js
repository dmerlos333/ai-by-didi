// English translation, block 1
tr("en", "1-0", {
  title: "Python for AI: work environment and how a project is organized",
  body: `
<p class="lead">Before writing AI code it helps to understand <b>where that code lives</b>: an isolated environment, a set of libraries and a tidy project folder. Most beginner problems ("it doesn't work on my machine") come from here, not from the model.</p>

<h3>1. Why Python</h3>
<p>Python is not fast, but it is <b>readable</b>, and almost the whole AI ecosystem is built around it. The trick: Python only gives the orders; the heavy computation is done by libraries written in C++ or CUDA. It is like a conductor: it does not play every instrument, but it knows who should play what and when.</p>

<h3>2. Libraries and the virtual environment</h3>
<p>A <b>library</b> is someone else's code that you reuse: <code>numpy</code> for numbers, <code>pandas</code> for tables, <code>torch</code> for training. They are installed with <code>pip</code>. The problem: project A needs version 1 of a library and project B needs version 2. The solution is a <b>virtual environment</b>: an isolated box per project.</p>
<pre><code>python3 -m venv .venv          # creates the box
source .venv/bin/activate      # you step into it
pip install numpy pandas       # installs only inside the box
pip freeze > requirements.txt  # records which versions you used</code></pre>
<p><b>Analogy:</b> it is like having one workshop per project, each with its own tools, instead of mixing everything in a single drawer.</p>

<h3>3. How an AI project is organized</h3>
<pre><code>my-project/
├── README.md            what it does, how to run it
├── requirements.txt     the libraries and versions
├── .gitignore           what NOT to commit (heavy data, keys)
├── data/                data (almost never goes into Git)
├── notebooks/           exploration and charts
├── src/                 reusable code (.py)
└── tests/               automated tests</code></pre>
<p>Rule of thumb: <b>explore in notebooks, consolidate in <code>src/</code></b>. A notebook is a lab notebook; <code>src/</code> is the validated procedure.</p>

<h3>4. How to read a Python error (the most profitable skill)</h3>
<pre><code>Traceback (most recent call last):
  File "analysis.py", line 12, in &lt;module&gt;
    mean = total / n
ZeroDivisionError: division by zero</code></pre>
<p>Read it <b>from the bottom up</b>: the last line says <i>what</i> happened; the one before says <i>where</i>. The errors you will see most:</p>
<table>
<tr><th>Error</th><th>Means</th><th>Typical cause</th></tr>
<tr><td><code>ModuleNotFoundError</code></td><td>The library is not installed</td><td>Virtual environment not activated</td></tr>
<tr><td><code>KeyError</code></td><td>The key does not exist in a dictionary</td><td>Misspelled column name</td></tr>
<tr><td><code>IndexError</code></td><td>Position outside the list</td><td>Empty list or off-by-one error</td></tr>
<tr><td><code>TypeError</code></td><td>Wrong type</td><td>Adding text to a number</td></tr>
<tr><td><code>ValueError</code></td><td>Right type, invalid value</td><td>Converting "abc" to a number</td></tr>
</table>

<h3>5. Reproducibility: the habit that sets you apart</h3>
<p>A result nobody can repeat is not a result. Fix random seeds, record library versions, note which data you used and push the code to Git. As a QA engineer you already know it: <b>a defect that cannot be reproduced cannot be fixed</b>. With models it is the same.</p>

<div class="callout"><b>Takeaway:</b> an AI project is three things versioned together: <b>code + data + environment</b>. If one changes without being recorded, you lose the ability to explain a result.</div>
`,
  quiz: [
    { q: "You run your script and see \"ModuleNotFoundError: No module named 'pandas'\" even though you installed it yesterday. What do you check first?", o: ["Whether the virtual environment is activated", "Whether the model is too big", "Whether Git is up to date"], e: "The usual cause is that pip installed into a different environment from the one running the script." },
    { q: "What is a virtual environment for?", o: ["Speeding up code", "Isolating each project's libraries", "Storing data"], e: "It avoids version conflicts between projects." },
    { q: "A traceback ends with \"KeyError: 'respuesta'\". What happened?", o: ["A library is missing", "A key that does not exist in the dictionary was requested", "There was a division by zero"], e: "Check the key or column name. It is usually a typo." },
  ],
});

tr("en", "1-1", {
  body: `
<p class="lead">An AI dataset looks like something sophisticated, but in Python it is a very simple structure: <b>a list of dictionaries</b>. Mastering this means you can open any dataset, understand it and clean it with no magic.</p>

<h3>1. The two structures you will use every day</h3>
<div class="compare">
<div><b>list</b> — a row of numbered boxes<br><code>[3, 1, 4]</code><br><span class="muted">Ordered. Accessed by position: <code>list[0]</code> is the first, <code>list[-1]</code> the last.</span></div>
<div><b>dict</b> — a card with labels<br><code>{"name": "Ana", "age": 31}</code><br><span class="muted">Accessed by label: <code>card["name"]</code>. No positional order.</span></div>
</div>
<p><b>Everyday image:</b> the list is a filing cabinet with numbered folders; each folder (dictionary) holds labeled papers ("instruction", "response").</p>

<h3>2. This is what a real dataset looks like</h3>
<pre><code>dataset = [
    {"instruction": "Summarize: the router restarts every hour...", "response": "Firmware fault."},
    {"instruction": "Translate to Spanish: good morning",           "response": "Buenos días."},
    {"instruction": "Summarize: the router restarts every hour...", "response": "   "},
]
dataset[0]["response"]   # 'Firmware fault.'
len(dataset)             # 3</code></pre>
<p>Each dictionary is a <b>training example</b> and the list is the whole set. For SFT this is literally what the trainer reads. It is stored on disk as <b>JSONL</b>: one JSON per line. It is the standard format because it can be read line by line without loading everything in memory.</p>

<h3>3. Looping and transforming: the list comprehension</h3>
<pre><code># "for each example d, give me the length of its response"
lengths = [len(d["response"]) for d in dataset]

# with a filter: only non-empty responses
good = [d for d in dataset if d["response"].strip()]</code></pre>
<p>It reads almost like English. It is the Pythonic way of saying "build a new list from another one".</p>

<h3>4. The three problems the dataset above already has</h3>
<table>
<tr><th>Problem</th><th>Where it is</th><th>What it would do to the model</th></tr>
<tr><td><b>Empty response</b></td><td>Example 3 (only spaces)</td><td>Teaches it to answer nothing</td></tr>
<tr><td><b>Duplicate instruction</b></td><td>Examples 1 and 3</td><td>Gives one case more weight; with contradictory responses, it gets confused</td></tr>
<tr><td><b>Unreviewed data</b></td><td>Everything</td><td>"Garbage in, garbage out"</td></tr>
</table>
<p>In the exercise you solve the first two with <code>clean(dataset)</code>. To detect duplicates you will use a <b>set</b>: checking whether something is already in it is almost instant, even with millions of elements.</p>

<h3>5. Classic traps</h3>
<ul>
<li><b>Modifying the list while looping over it:</b> causes skips and strange results. Build a new list.</li>
<li><b>Mutating the input data:</b> if your function changes the original list, you break the caller. Return a clean copy.</li>
<li><b>Forgotten <code>strip()</code>:</b> a response made of spaces "looks" non-empty. Always compare after stripping whitespace.</li>
<li><b>Deciding which duplicate to keep:</b> the first is the simple rule; with real data it is better to review by hand.</li>
</ul>
<div class="callout"><b>QA idea:</b> a dataset is a set of test cases for a model. The same quality criteria apply: no duplicates, no empty cases, the expected output correct and coverage of hard cases.</div>
`,
  quiz: [
    { q: "What does dataset[1][\"response\"] return?", o: ["The response of the second example", "The response of the first example", "An error"], e: "Index 1 is the second element. Then you access by key." },
    { q: "Why use a set to detect duplicates?", o: ["Because it sorts the data", "Because checking whether an element is already there is very fast", "Because it removes nulls"], e: "A set allows membership tests in almost constant time." },
    { q: "A response is \"   \" (only spaces). How do you detect it as empty?", o: ["len(response) == 0", "not response.strip()", "response is None"], e: "strip() removes the spaces. Without it the string has length 3 and does not look empty." },
  ],
});

tr("en", "1-2", {
  body: `
<p class="lead">A <b>function</b> is a reusable recipe. A <b>decorator</b> is a function that wraps another one to add behavior without touching its code. In AI systems you will use them constantly: retries, timing, logging and web routes.</p>

<h3>1. Functions: what matters for AI</h3>
<pre><code>def summarize(text, max_words=50, *extras, **options):
    ...</code></pre>
<ul>
<li><b>Default values</b> (<code>max_words=50</code>): optional parameters.</li>
<li><b><code>*args</code></b> collects the extra positional arguments into a tuple.</li>
<li><b><code>**kwargs</code></b> collects the extra named arguments into a dictionary.</li>
</ul>
<p>You will see them in every library because they allow saying "forward everything you receive".</p>

<h3>2. A function is an object: it can be passed around as data</h3>
<p>Just as you pass a number, you can pass a function to another one. It is the basis of decorators and of things like <code>metric(output, expected)</code> in an evaluation framework: you decide which metric function to use.</p>

<h3>3. Everyday image of a decorator: the protective case</h3>
<p>Your phone works the same with a case, but now it survives drops. The decorator is a case: the original function does not change, but now it <i>also</i> does something before or after.</p>
<pre><code>def count_calls(fn):
    def wrapper(*args, **kwargs):        # forwards any argument
        wrapper.calls += 1               # added behavior
        return fn(*args, **kwargs)       # runs the original function
    wrapper.calls = 0
    return wrapper

@count_calls                              # equivalent to: add = count_calls(add)
def add(a, b=1):
    return a + b

add(1); add(2, b=5)
add.calls    # 2</code></pre>

<h3>4. The most useful decorator in AI: retry with waiting</h3>
<p>Model APIs fail transiently (error 429 or 503). Instead of repeating <code>try/except</code> in a hundred places, you write it once:</p>
<pre><code>def retry(times):
    def decorator(fn):
        def wrapper(*args, **kwargs):
            for attempt in range(times):
                try:
                    return fn(*args, **kwargs)
                except Exception:
                    if attempt == times - 1:
                        raise
        return wrapper
    return decorator</code></pre>
<p>Where you will see it already done: <code>@app.post("/generate")</code> in FastAPI registers a function as a web route; <code>@tool</code> in LangChain turns a function into a tool for an agent.</p>

<h3>5. Typical mistakes</h3>
<ul>
<li><b>Forgetting the <code>return</code> of the original function:</b> the decorated function returns <code>None</code>. A classic.</li>
<li><b>Not accepting <code>*args, **kwargs</code> in the wrapper:</b> it breaks anyone who passes arguments.</li>
<li><b>Losing the function's name:</b> fixed with <code>functools.wraps</code> (you will see it in professional code).</li>
</ul>
<div class="callout"><b>In the exercise</b> you will write <code>count_calls</code>: after calling the function twice, <code>.calls</code> must be 2 and the result of each call must still be correct.</div>
`,
  quiz: [
    { q: "What does @count_calls above def add do?", o: ["Deletes the function add", "Replaces add with the wrapped version", "Runs add when it is defined"], e: "It is equivalent to add = count_calls(add)." },
    { q: "Your decorator forgets the return fn(*args, **kwargs). What happens?", o: ["The decorated function returns None", "It runs twice", "Syntax error"], e: "The wrapper runs the function but does not return its result." },
    { q: "What is **kwargs for in the wrapper?", o: ["To forward named arguments to the original function", "To increase speed", "To validate types"], e: "Without it, a call like add(2, b=5) would fail." },
  ],
});

tr("en", "1-3", {
  body: `
<p class="lead">A <b>class</b> bundles data and behavior in an object. It is the mold of almost everything in PyTorch: datasets, models and optimizers are classes. If you understand three methods, you understand the pattern.</p>

<h3>1. Everyday image: the cookie cutter</h3>
<p>The class is the cutter; each object is a cookie made with it. They all have the same shape but can have different flavors (different data).</p>
<pre><code>class Counter:
    def __init__(self):        # runs when the object is created
        self.n = 0             # self = "this particular object"
    def add(self):
        self.n += 1

c = Counter(); c.add(); c.add()
c.n    # 2</code></pre>

<h3>2. The three methods that let you treat an object like a collection</h3>
<table>
<tr><th>Method</th><th>Enables</th><th>Example</th></tr>
<tr><td><code>__init__</code></td><td>Creating the object with its data</td><td><code>ds = TextDataset(texts)</code></td></tr>
<tr><td><code>__len__</code></td><td><code>len(object)</code></td><td><code>len(ds)</code> → 5</td></tr>
<tr><td><code>__getitem__</code></td><td><code>object[i]</code></td><td><code>ds[1]</code> → the second text</td></tr>
</table>
<p>That contract is exactly what <b>PyTorch</b> requires of a <code>Dataset</code>. When you meet it, PyTorch knows how to walk through your data without knowing anything about it.</p>

<h3>3. Batches and generators: not everything fits in memory</h3>
<p>The model does not learn with one example at a time (too noisy and slow) or with all of them at once (it does not fit in memory). <b>Batches</b> are used: groups of, say, 32 examples. A <b>generator</b> (<code>yield</code>) produces one batch at a time without loading them all:</p>
<pre><code>def batches(self, size):
    for i in range(0, len(self.rows), size):
        yield self.rows[i:i+size]

list(TextDataset(list("abcde")).batches(2))   # [['a','b'], ['c','d'], ['e']]</code></pre>
<p><b>Everyday image:</b> a conveyor belt: the generator delivers one box at a time; you do not pile the whole factory on the floor.</p>
<p>Notice the last batch: <code>['e']</code> is smaller. It is normal and it is a typical source of bugs, because some layers assume the same size every time.</p>

<h3>4. Preview: this is a model in PyTorch</h3>
<pre><code>class MyNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer = nn.Linear(10, 2)      # the parameters live in the object
    def forward(self, x):                  # how data flows
        return self.layer(x)</code></pre>
<p>Same structure: <code>__init__</code> creates the pieces and <code>forward</code> defines the computation.</p>

<h3>5. Typical mistakes</h3>
<ul>
<li><b>Forgetting <code>self</code></b> as the first parameter of a method.</li>
<li><b>Forgetting <code>self.</code></b> when using an attribute: <code>n</code> is not <code>self.n</code>.</li>
<li><b>Mutable default value</b> (<code>def f(x=[])</code>): it is shared between calls. Use <code>None</code>.</li>
<li><b>Incomplete last batch</b> not handled.</li>
</ul>
<div class="callout"><b>In the exercise</b> you will write <code>TextDataset</code> with <code>__len__</code>, <code>__getitem__</code> and <code>batches</code>. With 5 elements and a batch of 2 it must give 3 batches: 2, 2 and 1.</div>
`,
  quiz: [
    { q: "Which method lets you write ds[3]?", o: ["__len__", "__getitem__", "__init__"], e: "It defines what the object returns when you index it." },
    { q: "You have 5 examples and a batch of 2. How many batches come out and of what sizes?", o: ["2 batches of 2", "3 batches: 2, 2 and 1", "5 batches of 1"], e: "The last one holds the remainder. You have to handle it." },
    { q: "What advantage does a generator (yield) have over building the list of all batches?", o: ["It is more readable", "It does not load everything in memory at once", "It sorts the data"], e: "It produces one batch at a time, useful with large datasets." },
  ],
});

tr("en", "1-4", {
  body: `
<p class="lead"><b>NumPy</b> is the numeric array library that Pandas, scikit-learn and PyTorch rest on. Its central idea is to operate on <b>all the data at once</b> instead of with loops.</p>

<h3>1. Everyday image: adding VAT to the whole price table</h3>
<p>With a Python list you loop over each price. With NumPy you write <code>prices * 1.21</code> and it applies to all at once. It is shorter, more readable and much faster (often dozens of times on large arrays), because the loop runs in compiled code.</p>
<pre><code>import numpy as np
prices = np.array([10.0, 20.0, 30.0])
prices * 1.21        # [12.1, 24.2, 36.3]</code></pre>

<h3>2. Shape and axis: 80% of the errors</h3>
<pre><code>X = np.array([[1., 10.],
              [2., 20.],
              [3., 30.]])
X.shape    # (3, 2)   3 rows (examples), 2 columns (features)</code></pre>
<p>Think of a table: <b>rows = examples, columns = features</b>. The <code>axis</code> parameter says in which direction you operate:</p>
<table>
<tr><th>Operation</th><th>Result</th><th>Reading</th></tr>
<tr><td><code>X.mean(axis=0)</code></td><td><code>[2., 20.]</code></td><td>One mean <b>per column</b> (collapses the rows)</td></tr>
<tr><td><code>X.mean(axis=1)</code></td><td><code>[5.5, 11., 16.5]</code></td><td>One mean <b>per row</b></td></tr></table>
<p>Mental trick: <code>axis=0</code> means "along the rows, for each column".</p>

<h3>3. Broadcasting: NumPy stretches the small one</h3>
<p>Subtracting each column's mean: <code>X - X.mean(axis=0)</code> mixes a (3,2) matrix with a (2,) vector. NumPy repeats the vector on each row automatically. It is useful magic, but if shapes do not match, the error is yours.</p>

<h3>4. Why standardize the data?</h3>
<p>Imagine predicting whether a device will fail with two features: temperature (30–90 °C) and number of restarts (0–3). One column has values 30 times larger and would dominate learning. Standardizing (subtracting the mean and dividing by the standard deviation) puts both on a comparable scale:</p>
<table>
<tr><th>Column</th><th>Values</th><th>Mean</th><th>Std. dev.</th><th>Standardized</th></tr>
<tr><td>A</td><td>1, 2, 3</td><td>2</td><td>0.816</td><td>−1.225 · 0 · 1.225</td></tr>
<tr><td>B</td><td>10, 20, 30</td><td>20</td><td>8.165</td><td>−1.225 · 0 · 1.225</td></tr></table>
<p>After standardizing, A and B are <b>identical</b>: it no longer matters that one had values ten times larger. This is called the z-score.</p>

<h3>5. Filtering with conditions</h3>
<pre><code>data = np.array([10, 25, 3, 40, 18])
data[data > 15]    # [25, 40, 18]</code></pre>
<p>It is what you will use to keep the examples that meet a criterion.</p>

<h3>6. Typical mistakes</h3>
<ul>
<li><b>Zero standard deviation:</b> if a column is constant, dividing gives infinity or NaN. You must handle it.</li>
<li><b>Mixing up <code>axis</code>:</b> standardizing by rows instead of columns ruins the data without an error.</li>
<li><b>Integer types:</b> dividing integer arrays can surprise you; convert to <code>float</code>.</li>
<li><b>Randomness without a seed:</b> use <code>np.random.default_rng(42)</code> for reproducible results.</li>
</ul>
<div class="callout"><b>Telecommunications:</b> normalizing a signal's power before comparing it with another is the same concept as the z-score.</div>
<div class="callout"><b>In the exercise</b> you will write <code>standardize(X)</code>. The check: each resulting column has mean 0 and standard deviation 1.</div>
`,
  quiz: [
    { q: "X has shape (100, 5): 100 customers and 5 features. What does X.mean(axis=0) compute?", o: ["5 means, one per feature", "100 means, one per customer", "A single global mean"], e: "axis=0 collapses the rows and leaves one value per column." },
    { q: "Why standardize before training?", o: ["So features with large values do not dominate", "To reduce the number of rows", "To remove duplicates"], e: "It puts all features on a comparable scale." },
    { q: "A column has values 5, 5, 5. What problem does it cause when standardizing?", o: ["The standard deviation is 0 and you divide by zero", "The mean is negative", "None"], e: "Constant columns must be handled separately." },
  ],
});

tr("en", "1-5", {
  body: `
<p class="lead"><b>Pandas</b> is Excel with superpowers and no mouse: tables (<b>DataFrame</b>) you can inspect, clean and transform with repeatable code. 60–80% of real AI work is this: preparing data.</p>

<h3>1. Everyday image: a programmable spreadsheet</h3>
<pre><code>import pandas as pd
df = pd.DataFrame({"text": ["hello", "hello", None, "ab", "world"]})</code></pre>
<table><tr><th></th><th>text</th></tr><tr><td>0</td><td>hello</td></tr><tr><td>1</td><td>hello</td></tr><tr><td>2</td><td>None</td></tr><tr><td>3</td><td>ab</td></tr><tr><td>4</td><td>world</td></tr></table>
<p>Each <b>row</b> is an example and each <b>column</b> a feature. With a new dataset, the first thing is to look at it:</p>
<ul><li><code>df.head()</code>: the first rows.</li><li><code>df.info()</code>: column types and how many nulls.</li><li><code>df.describe()</code>: basic statistics.</li></ul>

<h3>2. Cleaning step by step, with the table above</h3>
<table>
<tr><th>Step</th><th>Code</th><th>What remains</th></tr>
<tr><td>Remove nulls</td><td><code>df.dropna()</code></td><td>hello, hello, ab, world</td></tr>
<tr><td>Remove duplicates</td><td><code>.drop_duplicates()</code></td><td>hello, ab, world</td></tr>
<tr><td>Measure length</td><td><code>df["n_chars"] = df["text"].str.len()</code></td><td>5, 2, 5</td></tr>
<tr><td>Filter short ones</td><td><code>df[df["n_chars"] >= 3]</code></td><td>hello, world</td></tr></table>
<p>It is the recipe of the exercise. With a 100,000-row dataset it is written the same way.</p>

<h3>3. Deciding what to do with bad data (not everything is deleted)</h3>
<table>
<tr><th>Problem</th><th>Options</th><th>When</th></tr>
<tr><td>Null values</td><td>Drop the row · fill (<code>fillna</code>) · investigate the source</td><td>Drop if they are few and random; if there are many, ask why they are missing</td></tr>
<tr><td>Duplicates</td><td>Drop · keep the most recent</td><td>Exact duplicates are almost always surplus</td></tr>
<tr><td>Extreme values</td><td>Review by hand · cap</td><td>A "999999" may be an error or a real important case</td></tr>
<tr><td>Very short/long text</td><td>Filter by length</td><td>Responses of 2 characters or 50,000 are often noise</td></tr></table>
<div class="callout warn"><b>Careful:</b> cleaning too much can delete exactly the rare cases you need to test. Document what you removed and why.</div>

<h3>4. Two very common traps</h3>
<ul>
<li><b>SettingWithCopyWarning:</b> modifying a filtered slice may not affect the original or may raise a warning. Fix it with <code>.copy()</code> when you create a derived table.</li>
<li><b><code>drop_duplicates()</code> without <code>subset</code>:</b> only treats a row as a duplicate if it is identical in every column. If two rows have the same question but a different answer, it is not detected. Use <code>subset=["instruction"]</code> if that is your criterion.</li>
</ul>

<h3>5. A real case</h3>
<p>You receive 500 support tickets to train a classifier. When you run <code>describe()</code> you see that the minimum length is 0 and the maximum 48,000. On inspection: 12 empty tickets, 31 duplicates and 3 that are an entire pasted log. Without Pandas you would have found out when the model was already trained and failing.</p>
<div class="callout"><b>In the exercise</b> you will write <code>prepare(df)</code> with exactly the four steps in the table. The expected result is <code>["hello", "world"]</code>.</div>
`,
  quiz: [
    { q: "What does df.dropna() do?", o: ["Removes rows with null values", "Removes duplicate columns", "Fills nulls with 0"], e: "By default it removes rows that have at least one null value." },
    { q: "Two rows have the same question but different answers. Does df.drop_duplicates() with no arguments detect them?", o: ["Yes, always", "No, only rows identical in all columns", "Only if they are adjacent"], e: "You need subset=[\"question\"] for that criterion." },
    { q: "Why use .copy() when creating a derived table?", o: ["To avoid warnings and ambiguous changes on a slice of the original", "To save memory", "To sort the rows"], e: "It avoids the SettingWithCopyWarning." },
  ],
});

tr("en", "1-6", {
  body: `
<p class="lead"><code>groupby</code> answers the most frequent question in data analysis: <b>"how does this behave, broken down by category?"</b>. It is the way to go from thousands of rows to a conclusion.</p>

<h3>1. Everyday image: separating receipts by month</h3>
<p>You have a pile of receipts. You split them into piles by month (<b>split</b>), add up each pile (<b>apply</b>) and write each total on a sheet (<b>combine</b>). That is the <i>split–apply–combine</i> pattern.</p>

<h3>2. With numbers</h3>
<table><tr><th>category</th><th>length</th></tr><tr><td>a</td><td>10</td></tr><tr><td>a</td><td>20</td></tr><tr><td>b</td><td>5</td></tr></table>
<pre><code>df.groupby("category")["length"].mean()
# a    15.0
# b     5.0

df.groupby("category").size()    # a: 2, b: 1  (rows per group)</code></pre>
<p>For several metrics at once:</p>
<pre><code>df.groupby("category").agg(n=("length", "size"), mean=("length", "mean"))</code></pre>

<h3>3. What it is for in AI projects</h3>
<table>
<tr><th>Question</th><th>Grouping</th></tr>
<tr><td>Which ticket category has the most model errors?</td><td><code>groupby("category")["failed"].mean()</code></td></tr>
<tr><td>Which firmware version concentrates the most faults?</td><td><code>groupby("version").size()</code></td></tr>
<tr><td>Is the dataset balanced across classes?</td><td><code>groupby("label").size()</code></td></tr>
<tr><td>Does response length depend on the language?</td><td><code>groupby("language")["n_chars"].describe()</code></td></tr></table>

<h3>4. Why it is key to evaluating a model</h3>
<p>A model with 90% overall success can be a disaster in one category. Example: <b>security</b> succeeds 40% and <b>trivial</b> 99%. The global average hides it; groupby reveals it. It is the same principle as breaking down a QA campaign by module instead of looking only at the total percentage.</p>

<h3>5. Typical mistakes</h3>
<ul>
<li><b>Average of averages:</b> averaging the means of groups of different sizes gives a different result from the global mean.</li>
<li><b><code>size</code> versus <code>count</code>:</b> <code>size</code> counts rows; <code>count</code> counts non-nulls.</li>
<li><b>Very small groups:</b> a mean over 2 examples is not a conclusion. Always show the group size.</li>
<li><b>Nulls in the grouping key:</b> those rows are silently dropped by default.</li>
</ul>
<div class="callout"><b>In the exercise</b> you will write <code>avg_by_category(df)</code>. With the table above it must return <code>{"a": 15.0, "b": 5.0}</code>.</div>
`,
  quiz: [
    { q: "Your model scores 90% overall. What do you do to find out whether a category is weak?", o: ["Compute the success rate per category with groupby", "Raise the temperature", "Retrain with more epochs"], e: "The global average can hide categories that fail a lot." },
    { q: "What does df.groupby('a').size() return?", o: ["The number of rows in each group", "The sum of column a", "The column names"], e: "It counts rows per key value." },
    { q: "A group has only 2 examples and its success rate is 100%. What do you conclude?", o: ["That the category is solved", "Very little: the sample is too small", "That the model is perfect"], e: "With 2 examples there is no statistical basis. Always report the group size." },
  ],
});

tr("en", "1-7", {
  body: `
<p class="lead">A chart detects in seconds what a 10,000-row table hides. In AI you constantly plot two things: <b>the distribution of your data</b> and <b>the training curves</b>.</p>

<h3>1. Histogram: seeing the shape of your data</h3>
<p>A histogram divides the range of values into intervals (<b>bins</b>) and counts how many values fall in each one. With the values <code>[1, 2, 2, 3, 9]</code> and 5 intervals between 0 and 10 the result is <code>[1, 3, 0, 0, 1]</code>: three values in [2,4), one in [0,2) and one in [8,10].</p>
<p>What it reveals in a dataset:</p>
<table>
<tr><th>Shape</th><th>Reading</th></tr>
<tr><td>A bell</td><td>"Normal" data, no surprises</td></tr>
<tr><td>A huge spike at 0</td><td>Many empty responses or default values</td></tr>
<tr><td>Very long tail on the right</td><td>A few gigantic texts: check before training</td></tr>
<tr><td>Two humps</td><td>Two mixed populations (for example two languages)</td></tr></table>

<h3>2. The training curve: the model's electrocardiogram</h3>
<p>While training, you record the <b>training</b> loss and the <b>validation</b> loss at each epoch. Move the slider and observe:</p>
<div class="widget" data-widget="curves"></div>
<table>
<tr><th>What you see</th><th>Diagnosis</th><th>What you do</th></tr>
<tr><td>Both go down and flatten together</td><td>Learning well</td><td>Continue or finish</td></tr>
<tr><td>Training goes down, validation goes up</td><td><b>Overfitting</b></td><td>Stop earlier (early stopping), more data, regularize</td></tr>
<tr><td>Both high and flat</td><td>Underfitting</td><td>More capacity, more training, check the data</td></tr>
<tr><td>Violent jumps or NaN</td><td>Learning rate too high</td><td>Lower it</td></tr>
<tr><td>One goes down and the other does not move</td><td>Possible data leakage or a code error</td><td>Review the pipeline</td></tr></table>

<h3>3. Code in Matplotlib</h3>
<pre><code>import matplotlib.pyplot as plt
plt.plot(epochs, loss_train, label="training")
plt.plot(epochs, loss_val, label="validation")
plt.xlabel("epoch"); plt.ylabel("loss"); plt.legend(); plt.show()</code></pre>
<p>This editor does not display figures, so here you practice the histogram <b>computation</b> with NumPy. You will draw it in the lab with Jupyter.</p>

<h3>4. Rules of a good chart</h3>
<ul><li><b>Title and axes with names and units.</b> A chart without axes is an opinion.</li>
<li><b>Legend</b> when there is more than one series.</li>
<li><b>Same scale</b> to compare. Changing the scale can make a tiny difference look huge.</li></ul>
<div class="callout"><b>In the exercise</b> you will write <code>hist(values, bins, lo, hi)</code>. With <code>[1,2,2,3,9]</code> it must give <code>[1, 3, 0, 0, 1]</code>.</div>
`,
  quiz: [
    { q: "The training loss keeps going down but the validation loss has been rising for 10 epochs. What do you do?", o: ["Keep training", "Stop earlier: there is overfitting", "Raise the learning rate"], e: "It is the moment early stopping detects: validation gets worse." },
    { q: "A histogram of response lengths shows a huge spike at 0. What do you suspect?", o: ["Many empty responses", "Excellent responses", "More epochs are needed"], e: "A spike at zero indicates empties or default values." },
    { q: "Both curves are high and flat. What is likely?", o: ["Overfitting", "Underfitting or a data problem", "Everything is fine"], e: "The model is not learning even on training data." },
  ],
});

tr("en", "1-8", {
  body: `
<p class="lead">A <b>Jupyter Notebook</b> is an executable lab notebook: code, results, charts and notes, all together. It is the exploration tool par excellence and it has a trap worth knowing from the start.</p>

<h3>1. What it looks like inside</h3>
<p>An <code>.ipynb</code> file is simply <b>JSON</b>: a list of <b>cells</b>, each of type <code>code</code> or <code>markdown</code>, with its saved outputs.</p>
<pre><code>{"cells": [
  {"cell_type": "markdown", "source": ["# Ticket analysis"]},
  {"cell_type": "code", "source": ["df = pd.read_csv('t.csv')"], "outputs": []}
]}</code></pre>
<p>That is why you can open it with Python and count its cells, as you will do in the exercise.</p>

<h3>2. What it is ideal for (and what not)</h3>
<div class="compare">
<div class="callout ok"><b>Ideal</b><ul><li>Exploring data and seeing charts instantly</li><li>Trying ideas quickly</li><li>Documenting an analysis with text</li><li>Sharing results</li></ul></div>
<div class="callout warn"><b>Not as good</b><ul><li>Production code</li><li>Automated tests</li><li>Clean version control</li><li>Long, reliable processes</li></ul></div>
</div>

<h3>3. The trap: hidden state</h3>
<p>Cells can be run in <b>any order</b>, and the notebook remembers variables. You can have a correct result on screen produced by a cell you have already deleted.</p>
<pre><code>Cell 3:  df = df.dropna()        ← you run it
Cell 3:  you edit and delete it
Cell 7:  df.shape                ← still shows the "cleaned" result</code></pre>
<p><b>QA analogy:</b> it is a test bench with shared state between tests: it passes today, fails in a clean environment. The defense is the same: <b>Kernel → Restart &amp; Run All</b> before sharing. If it does not run top to bottom, it is not reproducible.</p>

<h3>4. Professional best practices</h3>
<ul>
<li><b>Order it:</b> imports at the top, data, analysis, conclusions.</li>
<li><b>Write markdown:</b> what question you answer and what you conclude.</li>
<li><b>Never store keys</b> in a cell: they will end up in Git.</li>
<li><b>Clear heavy outputs</b> before committing, or the file weighs hundreds of MB.</li>
<li><b>Move stable code to <code>.py</code></b> and import it. The notebook stays for exploring.</li>
</ul>

<h3>5. Where to run it</h3>
<table>
<tr><th>Option</th><th>Advantage</th><th>Limit</th></tr>
<tr><td><code>jupyter lab</code> on your Mac</td><td>Your files, no time limits</td><td>No powerful GPU</td></tr>
<tr><td>Google Colab</td><td>Free GPU, nothing to install</td><td>Sessions that expire; you must upload the data</td></tr>
<tr><td>VS Code</td><td>Full editor with notebooks</td><td>Requires configuring the environment</td></tr></table>
<div class="callout"><b>In the exercise</b> you will write <code>count_cells(nb)</code>. With 2 code cells and 1 markdown cell it must return <code>{"code": 2, "markdown": 1}</code>.</div>
`,
  quiz: [
    { q: "What format is an .ipynb file?", o: ["JSON", "CSV", "Proprietary binary"], e: "It is JSON text with a list of cells." },
    { q: "A notebook shows you a correct result, but it fails for a colleague. What is the most likely cause?", o: ["Hidden state from cells run out of order", "That Python changed", "That the notebook is very long"], e: "The kernel remembers variables from cells that have since been modified or deleted." },
    { q: "Before sharing a notebook you should…", o: ["Delete all comments", "Restart the kernel and run everything top to bottom", "Convert it to an image"], e: "That is how you check it is reproducible." },
  ],
});

tr("en", "1-9", {
  body: `
<p class="lead"><b>SQL</b> is the language for <b>asking questions of a database</b>. A company's data is almost never in a CSV: it lives in relational databases, and SQL is how you extract exactly what you need.</p>

<h3>1. Everyday image: a cabinet with several linked Excel sheets</h3>
<p>A relational database is a set of <b>tables</b> connected by identifiers. Instead of repeating the user's data in every ticket, the ticket keeps only the user number.</p>
<table><tr><th colspan="3">tickets</th><th></th><th colspan="2">users</th></tr>
<tr><th>id</th><th>user_id</th><th>category</th><td></td><th>id</th><th>name</th></tr>
<tr><td>1</td><td>7</td><td>support</td><td></td><td>7</td><td>Ana</td></tr>
<tr><td>2</td><td>8</td><td>sales</td><td></td><td>8</td><td>Luc</td></tr></table>

<h3>2. The six clauses that cover 90%</h3>
<pre><code>SELECT category, COUNT(*) AS total       -- which columns or calculations I want
FROM tickets                             -- from which table
WHERE user_id &lt; 100                      -- filter rows BEFORE grouping
GROUP BY category                        -- I group
ORDER BY total DESC, category            -- I sort
LIMIT 2;                                 -- I keep 2</code></pre>
<p>With six tickets of categories <code>support, sales, support, support, sales, billing</code> the result is: <b>support 3</b>, <b>sales 2</b> (and billing, which falls out with LIMIT 2). Notice the alphabetical tie-break: without it, the order among ties is not guaranteed.</p>

<h3>3. JOIN: combining tables</h3>
<pre><code>SELECT t.category, u.name
FROM tickets t
JOIN users u ON t.user_id = u.id;</code></pre>
<p>Each row of <code>tickets</code> is joined with the row of <code>users</code> that has the same id. Result: <i>support – Ana</i>, <i>sales – Luc</i>.</p>

<h3>4. Security: never paste text into a query</h3>
<div class="callout warn"><b>SQL injection.</b> If you build <code>"... WHERE name = '" + input + "'"</code> and someone types <code>'; DROP TABLE tickets; --</code>, you run their code. It is one of the oldest security flaws and still current.<br><br><b>Solution:</b> parameters. <code>con.execute("... WHERE name = ?", (input,))</code>. The database treats the input as data, never as code. This applies doubly to LLMs: if a model generates SQL, validate and parameterize.</div>

<h3>5. SQL or Pandas, which do I use?</h3>
<table>
<tr><th>Situation</th><th>Use</th></tr>
<tr><td>The data is in a large database; you need only a subset</td><td>SQL to extract</td></tr>
<tr><td>You already have the table in memory and want to explore, clean or plot</td><td>Pandas</td></tr>
<tr><td>Typical flow</td><td>SQL to bring what you need → Pandas to analyze</td></tr></table>

<h3>6. Typical mistakes</h3>
<ul>
<li><b>NULL equals nothing:</b> <code>WHERE x = NULL</code> does not work; you write <code>x IS NULL</code>.</li>
<li><b>WHERE versus HAVING:</b> WHERE filters rows before grouping; HAVING filters groups afterward.</li>
<li><b>SELECT *</b> on huge tables: brings everything and saturates memory.</li>
<li><b>JOIN without a condition:</b> multiplies every row by every row (Cartesian product).</li>
</ul>
<div class="callout"><b>In the exercise</b> you will write <code>top_categories(con, n)</code> with parameters (<code>?</code>). With the six tickets above and <code>n = 2</code> it must return <code>[("support", 3), ("sales", 2)]</code>.</div>
`,
  quiz: [
    { q: "How do you write a condition on null values?", o: ["WHERE x = NULL", "WHERE x IS NULL", "WHERE x == 0"], e: "NULL is not compared with equality; you use IS NULL." },
    { q: "A user types '; DROP TABLE tickets; -- into a field. How do you protect yourself?", o: ["Parameterized queries with ?", "Converting the text to lowercase", "Increasing the LIMIT"], e: "With parameters the input is treated as data and not executed." },
    { q: "Which clause filters rows before grouping?", o: ["WHERE", "HAVING", "ORDER BY"], e: "HAVING filters afterward, on the groups already computed." },
  ],
});

tr("en", "1-10", {
  body: `
<p class="lead"><b>Git</b> records your project's history so you can go back, try ideas without risk and collaborate. <b>GitHub</b> is where that history lives on the internet, and it becomes your <b>professional portfolio</b>.</p>

<h3>1. Everyday image: saving a game in a video game</h3>
<p>Before a hard boss, you save. If it goes badly, you load the previous one. Each <b>commit</b> is a saved game of your project, with a message saying what changed.</p>

<h3>2. The mental model: three zones</h3>
<div class="flow">
  <div class="step"><b>Working folder</b>Your files as you edit them</div><div class="arrow">git add →</div>
  <div class="step"><b>Staging</b>What you prepare to save</div><div class="arrow">git commit →</div>
  <div class="step"><b>Local history</b>The "saved games"</div><div class="arrow">git push →</div>
  <div class="step"><b>GitHub</b>Copy on the internet</div>
</div>
<p>Staging seems like a pointless step until you change 10 files and want to save the ones for one idea in separate commits.</p>

<h3>3. The everyday commands</h3>
<pre><code>git status                      # what has changed?
git add src/cleaning.py         # I prepare this file
git commit -m "Remove duplicates by instruction"
git push                        # I upload it

git switch -c feature/eval      # new branch to experiment without risk
git log --oneline               # summarized history</code></pre>

<h3>4. Branches and pull requests</h3>
<p>A <b>branch</b> is a parallel line of work. The main one (<code>main</code>) is the stable one. You try your idea on a branch; if it works, you open a <b>pull request</b> so others (or your automated tests) review it before merging. In AI projects, the pull request is where your <i>quality gate</i> runs (block 5).</p>

<h3>5. What to commit and what NOT to</h3>
<table>
<tr><th>Yes</th><th>No</th></tr>
<tr><td>Code, clean notebooks, README, <code>requirements.txt</code></td><td><b>API keys</b> and passwords</td></tr>
<tr><td>Small and sample data</td><td>Large datasets, private or personal data</td></tr>
<tr><td>Configuration scripts</td><td>Heavy models (<code>*.pt</code>, <code>*.safetensors</code>)</td></tr></table>
<pre><code># .gitignore
.venv/
__pycache__/
*.pt
.env
data/raw/</code></pre>
<div class="callout warn"><b>Real case:</b> someone accidentally pushes their API key to a public repository. Within minutes, bots that scan GitHub find it and start using it, running up bills of thousands of euros. Deleting the file afterwards is <b>not enough</b>: it stays in the history. The right action is to <b>revoke the key immediately</b> and create another. That is why <code>.env</code> always goes in <code>.gitignore</code>.</div>

<h3>6. Good commit messages</h3>
<table>
<tr><th>Bad</th><th>Good</th></tr>
<tr><td>"changes"</td><td>"Remove empty responses from the SFT dataset"</td></tr>
<tr><td>"fix"</td><td>"Fix division by zero in standardize"</td></tr></table>
<p>Six months from now, the message is the only explanation of why that change was made.</p>
<div class="callout"><b>In the exercise</b> you will write <code>is_ignored(path, patterns)</code>: the logic that decides whether a file is ignored. It is a simplified version of what Git does with your <code>.gitignore</code>.</div>
`,
  quiz: [
    { q: "You pushed an API key to a repository and deleted it in the next commit. Is it safe?", o: ["Yes, it is no longer there", "No: it is still in the history; you must revoke the key", "Yes, if the repo is private and nobody looks"], e: "History keeps everything. The only correct answer is to revoke and rotate the key." },
    { q: "What is a branch for?", o: ["Trying changes without affecting the stable version", "Compressing the project", "Deleting the history"], e: "It isolates a change until it is reviewed." },
    { q: "Which file keeps .env out of Git?", o: [".gitignore", "README.md", "requirements.txt"], e: "It lists patterns of files Git must ignore." },
  ],
});

tr("en", "1-11", {
  title: "Block 1 capstone project: auditing an SFT dataset",
  body: `
<p class="lead">Here you bring the whole block together in a real project that will go on your GitHub. The goal matches what you asked for: <b>being able to develop without depending on code you do not understand</b>.</p>

<h3>The scenario</h3>
<p>A company hands you a file of <b>500 examples</b> of questions and answers to train a support assistant. Training costs GPU time and money. <b>Your job: decide, with evidence, whether the dataset is ready.</b> This is exactly what an AI data or quality engineer does before spending a euro of compute.</p>

<h3>Repository structure</h3>
<pre><code>dataset-audit/
├── README.md             conclusions, how to reproduce
├── .gitignore
├── requirements.txt
├── data/dataset.jsonl    (small sample data)
├── notebooks/01_analysis.ipynb
└── src/cleaning.py       reusable functions</code></pre>

<h3>The steps, and which lesson serves each</h3>
<table>
<tr><th>Step</th><th>What you do</th><th>Lesson</th></tr>
<tr><td>1</td><td>Set up the virtual environment and the repository structure</td><td>1-0, 1-10</td></tr>
<tr><td>2</td><td>Load the JSONL into a list of dictionaries and into a DataFrame</td><td>1-1, 1-5</td></tr>
<tr><td>3</td><td>Write <code>clean(df)</code> in <code>src/cleaning.py</code>: nulls, duplicates, impossible lengths</td><td>1-1, 1-5</td></tr>
<tr><td>4</td><td>Standardize the lengths to detect outliers</td><td>1-4</td></tr>
<tr><td>5</td><td>Compute the breakdown by category: examples, mean length, % duplicates</td><td>1-6</td></tr>
<tr><td>6</td><td>Plot the length histogram before and after cleaning</td><td>1-7</td></tr>
<tr><td>7</td><td>Load the result into SQLite and answer three questions with SQL</td><td>1-9</td></tr>
<tr><td>8</td><td>Restart the kernel and run everything top to bottom</td><td>1-8</td></tr>
<tr><td>9</td><td>Make at least 5 commits with clear messages and publish</td><td>1-10</td></tr></table>

<h3>The conclusion your README must contain</h3>
<p>"I cleaned the data" is not enough. You must answer with numbers:</p>
<ul>
<li>How many examples were there and how many remain? Why was each group discarded?</li>
<li>Which categories are underrepresented?</li>
<li>Are there suspicious responses (very short, very long)?</li>
<li><b>Is it ready for SFT? Yes/No and why.</b></li>
</ul>

<h3>Self-assessment rubric</h3>
<table>
<tr><th>Criterion</th><th>Ask yourself</th></tr>
<tr><td>Understanding</td><td>Can I explain every line of my code without looking?</td></tr>
<tr><td>Reproducibility</td><td>Does it run top to bottom in a fresh environment?</td></tr>
<tr><td>Analytical quality</td><td>Do my conclusions have numbers and a decision?</td></tr>
<tr><td>Hygiene</td><td>No keys, no private data, with a <code>.gitignore</code>?</td></tr>
<tr><td>Communication</td><td>Could a colleague follow my README?</td></tr></table>
<div class="callout ok"><b>How to mark it completed:</b> once you have published it on GitHub, press "Mark as completed". This project is your first portfolio piece.</div>
`,
  quiz: [
    { q: "What is the central decision of this project?", o: ["Whether or not to train with that dataset, with evidence", "Which model is best", "How many GPUs to rent"], e: "Auditing the data before spending compute is the project's value." },
    { q: "Your notebook works on your machine but not on another. What do you check first?", o: ["That it runs after restarting the kernel and running everything", "That it has many cells", "That it uses Matplotlib"], e: "It is the way to detect hidden state." },
  ],
});
