// English translation, block 0
tr("en", "0-0", {
  title: "The math you do need (and the math you don't)",
  body: `
<p class="lead">You do not need to be a mathematician to work in AI. You need <b>intuition about four ideas</b> and to be able to read formulas without fear. With that you understand 90% of what happens inside a model.</p>

<h3>The four ideas, in everyday language</h3>
<table>
<tr><th>Idea</th><th>Everyday image</th><th>Where it shows up in AI</th></tr>
<tr><td><b>Vector</b></td><td>A video-game character sheet: strength 8, speed 3, magic 5 → <code>[8, 3, 5]</code></td><td>A text, an image or a signal is turned into a list of numbers</td></tr>
<tr><td><b>Matrix</b></td><td>A factory with a recipe table: ingredients go in, mixed products come out</td><td>Every layer of a neural network is a matrix that transforms data</td></tr>
<tr><td><b>Probability</b></td><td>"There is a 70% chance of rain": certainty in degrees, not yes or no</td><td>The model does not answer "Paris": it gives probabilities for every possible word</td></tr>
<tr><td><b>Derivative / gradient</b></td><td>The slope of the ground under your feet when walking down a mountain in fog</td><td>It is how the model knows which way to correct its parameters</td></tr>
</table>

<h3>How to read a formula without panicking</h3>
<p>A formula is a very compressed sentence. Translate it word by word:</p>
<pre><code>ŷ = w · x + b
"the prediction (ŷ) is the weight (w) multiplied by the input (x), plus a bias (b)"</code></pre>
<table>
<tr><th>Symbol</th><th>Read as</th><th>Example</th></tr>
<tr><td><code>Σ</code></td><td>"sum of all"</td><td><code>Σ x</code> with x = [3,1,4] gives 8</td></tr>
<tr><td><code>‖a‖</code></td><td>"length of vector a"</td><td>‖[3,4]‖ = 5</td></tr>
<tr><td><code>ŷ</code></td><td>"y hat": what the model predicts (y is the real value)</td><td>Real 150, ŷ = 143</td></tr>
<tr><td><code>∂L/∂w</code></td><td>"how much L changes if I move w a little"</td><td>If it is +3, raising w makes L worse</td></tr>
</table>

<h3>What you do NOT need</h3>
<p>Proofs, advanced integral calculus, abstract algebra. An applied engineer almost never derives by hand: PyTorch computes the gradients. What you do need is to be able to <b>reason</b>: "if the loss is not going down, is it the learning rate? the matrix shapes? the data?".</p>

<div class="callout"><b>How to use this block:</b> each lesson starts from an everyday image, works an example with small numbers you can check with a calculator, and ends with a coding exercise. If the number you get matches the one in the text, you have understood.</div>
`,
  quiz: [
    { q: "In the formula ŷ = w·x + b, what does ŷ represent?", o: ["The real value that should come out", "The model's prediction", "The model's error"], e: "The hat means \"estimated by the model\". The real value is written y; the difference between them is the error." },
    { q: "What should you be able to do yourself, even though PyTorch computes the gradients?", o: ["Derive each layer by hand", "Reason about why a loss is not going down", "Memorize formulas"], e: "The professional value is in diagnosis: learning rate, shapes, data. The mechanical derivation is done by the library." },
  ],
});

tr("en", "0-1", {
  body: `
<p class="lead">A <b>vector</b> is a list of numbers that describes something. Almost everything in AI starts by converting things from the world (texts, photos, signals, users) into vectors, because with numbers you can compute similarities.</p>

<h3>1. An everyday image: a player's character sheet</h3>
<p>In a video game, each character is a list of attributes:</p>
<table><tr><th>Character</th><th>Strength</th><th>Speed</th><th>Magic</th><th>Vector</th></tr>
<tr><td>Warrior</td><td>9</td><td>3</td><td>1</td><td><code>[9, 3, 1]</code></td></tr>
<tr><td>Paladin</td><td>8</td><td>2</td><td>3</td><td><code>[8, 2, 3]</code></td></tr>
<tr><td>Mage</td><td>1</td><td>4</td><td>9</td><td><code>[1, 4, 9]</code></td></tr></table>
<p>At a glance, Warrior and Paladin are similar and Mage is different. The question for AI is: <b>how do you compute that "similarity" with a formula?</b></p>

<h3>2. The dot product: how much they coincide</h3>
<p>You multiply position by position and add up. With <code>[1,2,3]</code> and <code>[2,0,1]</code>: <code>1·2 + 2·0 + 3·1 = 5</code>. If two vectors have large values in the same positions, the result is large; if one is large where the other is zero, it contributes little.</p>
<p><b>Problem:</b> the dot product also grows with <i>magnitude</i>. A long text and a short text on the same topic would give different results just because of length.</p>

<h3>3. Cosine similarity: only direction matters</h3>
<p>You divide the dot product by the lengths of both vectors. The result goes from −1 to 1 and measures the <b>angle</b> between them:</p>
<ul>
<li><code>1</code> → same direction (same meaning)</li>
<li><code>0</code> → perpendicular (unrelated)</li>
<li><code>−1</code> → opposite directions</li>
</ul>
<p>Check with numbers: <code>[3,4]</code> and <code>[6,8]</code> give a cosine of <b>1.0</b> (one is double the other, same direction). <code>[2,1]</code> and <code>[1,2]</code> give <b>0.8</b>: similar but not identical. Move the slider:</p>
<div class="widget" data-widget="cos"></div>

<h3>4. Why this is the basis of modern AI</h3>
<p>An <b>embedding</b> model converts a sentence into a vector of hundreds of numbers, so that sentences with similar meaning point in similar directions. Then:</p>
<pre><code>"my router won't connect"   → [0.21, -0.40, 0.88, ...]
"the modem has no internet" → [0.19, -0.38, 0.90, ...]   cosine ≈ 0.95
"paella recipe"             → [-0.70, 0.55, 0.02, ...]   cosine ≈ 0.05</code></pre>
<p>This is how you build search engines by meaning and <b>RAG</b> systems (block 3). In telecommunications you already know the idea: the <b>correlation between two signals</b> is a normalized dot product.</p>

<h3>5. Typical mistakes</h3>
<ul>
<li><b>Confusing dot product with cosine:</b> the first depends on magnitude, the second does not.</li>
<li><b>Zero vector:</b> its length is 0 and dividing fails. You must decide what to do in that case.</li>
<li><b>Vectors of different lengths:</b> they cannot be compared. It is the first shape error ("shape mismatch") you will see.</li>
</ul>
<div class="callout"><b>In the exercise</b> you will write <code>cosine(a, b)</code> with NumPy. Verify by hand that <code>[1,0]</code> with <code>[1,0]</code> gives 1 and that <code>[1,0]</code> with <code>[0,1]</code> gives 0.</div>
`,
  quiz: [
    { q: "Two texts have embeddings with cosine 0.96. What do you conclude?", o: ["They have very similar meanings", "They have the same length", "One contradicts the other"], e: "A cosine close to 1 means an almost identical direction, that is, a similar meaning." },
    { q: "Why use cosine instead of the dot product to compare texts?", o: ["Because it is faster", "Because it ignores magnitude (text length)", "Because it is always positive"], e: "The dot product grows with magnitude. Cosine compares only direction." },
    { q: "A vector has all its values at 0. What problem appears when computing the cosine?", o: ["It gives exactly 1", "You divide by zero", "It gives −1"], e: "Its length is 0 and the quotient is not defined. In a real system you must handle that case." },
  ],
});

tr("en", "0-2", {
  body: `
<p class="lead">A <b>matrix</b> is a table of numbers that <b>transforms</b> vectors. Each layer of a neural network is a matrix (plus a small adjustment), and an LLM is a huge stack of them.</p>

<h3>1. An everyday image: the recipe table</h3>
<p>A bakery has 2 ingredients (flour and sugar) and makes 3 products. Each row of the table says how much of each ingredient goes into each product:</p>
<table><tr><th></th><th>Bread</th><th>Cookie</th><th>Cake</th></tr>
<tr><td>Flour</td><td>1</td><td>0</td><td>1</td></tr><tr><td>Sugar</td><td>0</td><td>1</td><td>1</td></tr></table>
<p>If today you have <code>x = [1, 2]</code> (1 of flour, 2 of sugar), the result of <code>x @ W</code> is <code>[1, 2, 3]</code>. That table is the matrix <code>W</code>: it <b>mixes the inputs</b> to produce new outputs. If you also add a bias <code>b = [0.5, 0.5, 0.5]</code> (a "fixed extra"), you get <code>[1.5, 2.5, 3.5]</code>.</p>

<h3>2. The golden rule: shapes must match</h3>
<pre><code>x       has shape (2,)      →  2 inputs
W       has shape (2, 3)    →  2 inputs, 3 outputs
x @ W   has shape (3,)      →  3 outputs

The middle dimension (2 and 2) must match. If not: shape error.</code></pre>
<p><b>Batch:</b> processing many examples at once means stacking them as rows. With 32 examples, <code>x</code> has shape <code>(32, 2)</code> and the result <code>(32, 3)</code>, with the same matrix. That is why GPUs are so useful: they do these giant multiplications in parallel.</p>

<h3>3. And where do the "parameters" come from?</h3>
<p>The numbers in <code>W</code> and <code>b</code> are the <b>parameters</b> that training adjusts. Quick count: a layer turning 4096 inputs into 4096 outputs has <code>4096 × 4096 + 4096 = 16,781,312</code> parameters. A 7-billion model equals hundreds of layers of that size. When someone says "7B model", this is what they mean.</p>

<h3>4. Why a single matrix is not enough</h3>
<p>Multiplying by one matrix and then another equals multiplying by a single one. For stacking layers to make sense, a <b>non-linear</b> function is placed between them (lesson 2-7). That is what allows learning complex patterns.</p>

<h3>5. Typical mistakes</h3>
<ul>
<li><b>Shape error:</b> the most frequent one in AI. Before running, write the shapes in a comment.</li>
<li><b>Order matters:</b> <code>A @ B</code> is not <code>B @ A</code>.</li>
<li><b>Confusing <code>*</code> with <code>@</code>:</b> <code>*</code> multiplies element by element; <code>@</code> is the matrix product.</li>
</ul>
<div class="callout"><b>Telecommunications:</b> a matrix that mixes input channels to produce outputs is the same idea as a precoding matrix in MIMO.</div>
<div class="callout"><b>In the exercise</b> you will write <code>layer(x, W, b)</code>. The check result is the bakery one: with <code>x=[1,2]</code> it must give <code>[1.5, 2.5, 3.5]</code>.</div>
`,
  quiz: [
    { q: "x has shape (4,) and W has shape (4, 3). What shape is x @ W?", o: ["(4, 3)", "(3,)", "It cannot be multiplied"], e: "The inner dimension (4 with 4) disappears and the 3 outputs remain." },
    { q: "A 1000 → 500 layer with bias, how many parameters does it have?", o: ["500,000", "500,500", "1,500"], e: "1000×500 weights plus 500 biases = 500,500." },
    { q: "What is the advantage of processing a batch of 32 examples?", o: ["It uses a different matrix per example", "One big multiplication that the GPU parallelizes", "The model learns faster per example"], e: "The same matrix is reused and hardware parallelism is exploited." },
  ],
});

tr("en", "0-3", {
  body: `
<p class="lead">The model does not answer "Paris": it computes <b>scores</b> for each option. <b>Softmax</b> turns those scores into probabilities that add up to 100%. It is the last piece before an LLM chooses its next word.</p>

<h3>1. An everyday image: sharing out 100 points of confidence</h3>
<p>A jury scores three candidates with 2, 1 and 0.1 points. Those scores are called <b>logits</b>. They are not probabilities: they can be negative and they do not add up to 1. Softmax transforms them like this:</p>
<pre><code>softmax([2.0, 1.0, 0.1]) = [65.9%, 24.2%, 9.9%]</code></pre>
<p>How: compute <code>e^z</code> for each value (always positive, and it amplifies differences) and divide each by the total. The candidate with 2 points takes almost two thirds of the confidence.</p>

<h3>2. Temperature, explained with numbers</h3>
<p>Before softmax each logit is divided by <code>T</code>. With the same logits <code>[2, 1, 0.1]</code>:</p>
<table><tr><th>Temperature</th><th>Probabilities</th><th>Behavior</th></tr>
<tr><td>0.5</td><td>86.4% · 11.7% · 1.9%</td><td>Very sure, almost always option 1</td></tr>
<tr><td>1.0</td><td>65.9% · 24.2% · 9.9%</td><td>Balanced</td></tr>
<tr><td>2.0</td><td>50.2% · 30.4% · 19.4%</td><td>More spread: more variety and more risk</td></tr></table>
<p>For reproducible tests of an LLM, temperature 0 is used (always the most likely option).</p>

<h3>3. The stability trick you will see in all serious code</h3>
<p><code>e^1000</code> overflows the maximum number a computer can represent and returns infinity. Since softmax gives the same result if you subtract the largest value from all of them, standard practice is <code>z - max(z)</code> before exponentiating. With <code>[1000, 1000]</code> the correct result is <code>[0.5, 0.5]</code>; without the trick, a <code>NaN</code>.</p>

<h3>4. Softmax and the model's error (cross-entropy)</h3>
<p>To know how wrong a model is, you look at the probability it gave to the correct answer and apply <code>−log(p)</code>:</p>
<table><tr><th>Probability given to the correct answer</th><th>Loss</th><th>Reading</th></tr>
<tr><td>0.90</td><td>0.105</td><td>Very good</td></tr><tr><td>0.60</td><td>0.511</td><td>Acceptable</td></tr>
<tr><td>0.10</td><td>2.303</td><td>Bad</td></tr><tr><td>0.01</td><td>4.605</td><td>Very bad: it was sure and wrong</td></tr></table>
<p>The penalty grows without limit when the model is <b>sure and wrong</b>. That is desirable: it forces caution when the model does not know.</p>

<h3>5. Where it is used</h3>
<ul><li>At the end of an <b>LLM</b>: probability of each token in the vocabulary.</li>
<li>In multi-category <b>classification</b>: urgent, normal, spam.</li>
<li>Inside a Transformer's <b>attention</b> (lesson 3-2).</li></ul>
<div class="callout"><b>In the exercise</b> you will write a stable <code>softmax(z)</code>. It must do three things: sum to 1, give the largest probability to the largest logit and not fail with huge values.</div>
`,
  quiz: [
    { q: "The logits are [3, 3]. What does softmax return?", o: ["[1, 0]", "[0.5, 0.5]", "[3, 3]"], e: "Equal values get the same probability." },
    { q: "You raise the temperature from 0.5 to 2. What happens?", o: ["The distribution becomes more spread out", "The model always picks option 1", "The probabilities stop adding up to 1"], e: "A high temperature flattens the distribution: more variety and more risk." },
    { q: "The model gives 0.01 probability to the correct answer. What is the loss like?", o: ["Very high (≈4.6)", "Close to 0", "Negative"], e: "−log(0.01) ≈ 4.6. Being sure and wrong is penalized heavily." },
  ],
});

tr("en", "0-4", {
  body: `
<p class="lead">The <b>derivative</b> tells you <b>which way and how strongly</b> something changes when you move an input. Training a model means using that information to reduce the error, step by step.</p>

<h3>1. An everyday image: walking down a mountain in fog</h3>
<p>You cannot see the valley, but you feel with your feet which way the ground slopes down and how steep it is. You take a step in that direction and repeat. That feeling is the <b>gradient</b>; the size of the step is the <b>learning rate</b>.</p>

<h3>2. An example with numbers</h3>
<p>Let <code>f(x) = x²</code>. At <code>x = 3</code> it equals 9. If you raise x a little, how much does f rise? The derivative <code>2x</code> says that at 3 the slope is <b>6</b>: for each unit you go up, f rises by about 6. You can check it without formulas using the <b>central difference</b>:</p>
<pre><code>(f(3 + 0.00001) − f(3 − 0.00001)) / 0.00002  ≈  6.0</code></pre>

<h3>3. Gradient descent by hand</h3>
<p>We want the minimum of <code>f(x) = (x − 5)²</code>. We can see it is at x = 5, but the model does not know. Its derivative is <code>2(x − 5)</code>. With <code>lr = 0.1</code> starting at 0:</p>
<table><tr><th>Step</th><th>x</th><th>Slope 2(x−5)</th><th>New x = x − 0.1·slope</th></tr>
<tr><td>0</td><td>0</td><td>−10</td><td>1.0</td></tr><tr><td>1</td><td>1.0</td><td>−8</td><td>1.8</td></tr>
<tr><td>2</td><td>1.8</td><td>−6.4</td><td>2.44</td></tr></table>
<p>Each step shortens the distance to the minimum by 20%. After about 200 steps x is 5 for all practical purposes. <b>If the step were 1.1</b>, it would jump to the other side farther than it was and diverge: you saw it in the simulator from lesson F-4.</p>

<h3>4. Many parameters: the gradient is a vector</h3>
<p>A model has billions of parameters. The <b>gradient</b> is the list of the loss slope with respect to each one. All are updated at once with the same rule: <code>parameter ← parameter − lr · slope</code>.</p>

<h3>5. The chain rule (preview)</h3>
<p>If A affects B and B affects C, then the effect of A on C is the product of the two effects. This is how gradients are computed through many layers: <b>backpropagation</b> (lesson 2-8).</p>

<h3>6. Typical mistakes</h3>
<ul><li><b>Wrong sign:</b> adding the gradient instead of subtracting it makes the error <i>go up</i>.</li>
<li><b>Wrong learning rate:</b> too small is slow; too large diverges.</li>
<li><b>Believing there is always a single minimum:</b> in real networks there are many "good enough" points; in practice it works well.</li></ul>
<div class="callout"><b>QA idea:</b> comparing the numeric gradient with the analytic one is an automatic test that your backprop is correct (<i>gradient checking</i>). It is a test with an oracle, like the ones you already write.</div>
<div class="callout"><b>In the exercise</b> you will write <code>num_grad</code> (central difference) and <code>gradient_descent</code>. It must converge to x=5 with the example above.</div>
`,
  quiz: [
    { q: "In gradient descent, what do you do with the gradient?", o: ["Add it to the parameter", "Subtract it (multiplied by the learning rate)", "Ignore it if it is small"], e: "The gradient points to where the loss grows. To lower it you go the opposite way." },
    { q: "With lr = 1.1 on f(x) = (x−5)², starting at 0, what happens?", o: ["It converges faster", "It jumps to the other side farther each time and diverges", "It stays still"], e: "Each step overshoots the minimum by more than the distance there was. It is the same failure as a learning rate that is too high." },
    { q: "What is gradient checking for?", o: ["To speed up training", "To validate that the analytic gradient is correct", "To choose the learning rate"], e: "It compares against an independent numeric calculation, like a test oracle." },
  ],
});
