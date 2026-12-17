// English translation, block 2
tr("en", "2-0", {
  title: "The life cycle of a Machine Learning project",
  body: `
<p class="lead">An ML project does not start with a model: it starts with a <b>business question</b> and ends with a monitored system in production. The model is only a step in the middle.</p>

<h3>1. The full cycle</h3>
<div class="flow">
  <div class="step"><b>1. Define the problem</b>Which decision improves? How will success be measured?</div><div class="arrow">→</div>
  <div class="step"><b>2. Data</b>Collect, clean, label, split</div><div class="arrow">→</div>
  <div class="step"><b>3. Baseline</b>A trivial solution to compare against</div><div class="arrow">→</div>
  <div class="step"><b>4. Train</b>Try models and configurations</div><div class="arrow">→</div>
  <div class="step"><b>5. Evaluate</b>The right metrics, on unseen data</div><div class="arrow">→</div>
  <div class="step"><b>6. Deploy and monitor</b>Supervise and retrain</div>
</div>

<h3>2. A real case: predicting network equipment failures</h3>
<table>
<tr><th>Step</th><th>In this case</th></tr>
<tr><td>Problem</td><td>Warn 24 h before a device fails so it can be replaced without cutting service. <b>Success:</b> detect at least 80% of real failures without more than half the alerts being false.</td></tr>
<tr><td>Data</td><td>Historical telemetry (temperature, restarts, errors) with the label "failed / did not fail within 24 h". Only 1% of cases are failures.</td></tr>
<tr><td>Baseline</td><td>"Always say it will not fail": 99% accuracy and useless. If your model does not beat it on the right metric, it adds no value.</td></tr>
<tr><td>Train</td><td>Try a logistic regression, a tree, a small network. Compare.</td></tr>
<tr><td>Evaluate</td><td>Precision and recall on data from a period <b>after</b> the training one.</td></tr>
<tr><td>Monitor</td><td>Devices and usage change: quality degrades (<i>drift</i>). You measure weekly and retrain.</td></tr></table>

<h3>3. The three habits that separate a professional from an amateur</h3>
<ul>
<li><b>Start with the baseline.</b> If a two-line rule performs almost as well as the neural network, use the rule: it is cheaper, explainable and easy to test.</li>
<li><b>Choose the metric before training.</b> If you choose it afterward, you will tend to pick the one that favors you.</li>
<li><b>Split the data before looking at it too much.</b> Test data is a surprise exam; if you look at it, it stops being one.</li>
</ul>

<h3>4. Classic ML or deep learning</h3>
<table>
<tr><th></th><th>Classic ML (regression, trees)</th><th>Deep learning (neural networks)</th></tr>
<tr><td>Tabular data (spreadsheets)</td><td><b>Often wins</b></td><td>Rarely worth it</td></tr>
<tr><td>Images, audio, text</td><td>Limited</td><td><b>Dominates</b></td></tr>
<tr><td>Little data</td><td>Works well</td><td>Tends to overfit</td></tr>
<tr><td>Explainability</td><td>High</td><td>Low</td></tr></table>
<div class="callout"><b>Takeaway:</b> the model is the most eye-catching part and the one that takes the least time. Most of the value is in defining the problem well, having good data and measuring honestly.</div>
`,
  quiz: [
    { q: "A detector that always answers \"will not fail\" scores 99% in a problem with 1% failures. What do you conclude?", o: ["It is an excellent model", "Accuracy is misleading; you need precision and recall", "You must raise the learning rate"], e: "With imbalanced classes, accuracy hides the fact that it detects no failures at all." },
    { q: "Why create a baseline first?", o: ["To have a reference that shows the model adds value", "To train faster", "To avoid using validation data"], e: "Without a reference you do not know whether your complex model improves anything." },
  ],
});

tr("en", "2-1", {
  body: `
<p class="lead"><b>Regression</b> means predicting a <b>number</b>. It is the simplest model in which you can see the whole learning mechanism: predict, measure the error, compute the gradient and correct. What you learn here is the same loop that trains an LLM.</p>

<h3>1. Everyday image: adjusting a taxi fare</h3>
<p>A taxi charges a fixed fee plus a price per kilometer: <code>price = w·km + b</code>. If you do not know the rates but have rides written down, you can <b>discover</b> w and b from the data. That is a linear regression. Data: 1 km → €3, 2 km → €5, 3 km → €7. The hidden rule is <code>w = 2</code>, <code>b = 1</code>.</p>

<h3>2. How does the model measure the error?</h3>
<p>The most common <b>loss</b> in regression is the <b>mean squared error (MSE)</b>: the mean of the squared errors. If the model predicts <code>[100, 200]</code> and the real values are <code>[110, 190]</code>, the errors are −10 and +10, squared 100 and 100, and the mean is <b>100</b>. Why squared? So positive and negative errors do not cancel, and to punish large errors harder.</p>

<h3>3. The loop, with the derivatives already worked out</h3>
<pre><code>err = w*x + b - y
dMSE/dw = mean(2 * err * x)
dMSE/db = mean(2 * err)
w = w - lr * dMSE/dw
b = b - lr * dMSE/db</code></pre>
<p>Starting at <code>w = b = 0</code>, the model predicts 0 for everything and the error is maximal; the gradient tells it to raise w and b. In a few hundred iterations it converges to <code>w ≈ 2</code> and <code>b ≈ 1</code>.</p>

<h3>4. What changes in real life</h3>
<table>
<tr><th>Toy world</th><th>Real world</th></tr>
<tr><td>One feature (km)</td><td>Dozens or thousands (hour, zone, weather, traffic…)</td></tr>
<tr><td>A straight line</td><td>Often curves: more capacity is needed (trees, networks)</td></tr>
<tr><td>Clean data</td><td>Noise, extreme values, missing data</td></tr>
<tr><td>A single safe learning rate</td><td>Tuning it is part of the job</td></tr></table>

<h3>5. How to know whether it works</h3>
<ul>
<li>Compare with a <b>baseline</b>: always predict the mean. If your model does not improve that MSE, it learned nothing useful.</li>
<li>Evaluate on <b>validation data</b>, not training data.</li>
<li>Look at <b>individual errors</b>, not only the mean: a good MSE can hide serious failures in a subgroup.</li>
</ul>

<h3>6. Typical mistakes</h3>
<ul>
<li><b>Features on very different scales:</b> the gradient becomes unbalanced. Standardize (lesson 1-4).</li>
<li><b>Learning rate too high:</b> the loss grows or gives NaN.</li>
<li><b>Too few iterations:</b> the model does not manage to converge.</li>
<li><b>Extrapolating:</b> a linear model trained between 1 and 10 km is not reliable for 500 km.</li>
</ul>
<div class="callout"><b>In the exercise</b> you will write <code>fit_line</code>. With data from <code>y = 2x + 1</code> it must return w ≈ 2 and b ≈ 1.</div>
`,
  quiz: [
    { q: "Your model predicts [100, 200] and the real values are [110, 190]. What is the MSE?", o: ["10", "100", "20"], e: "Errors of −10 and +10, squared 100 and 100; the mean is 100." },
    { q: "Why is the error squared?", o: ["So positives and negatives do not cancel and large errors are punished more", "To speed up the computation", "To avoid overfitting"], e: "It is a useful property: always positive and it penalizes large errors." },
    { q: "Your model does not improve on the MSE of \"always predict the mean\". What does that mean?", o: ["That it learned well", "That it learned nothing useful about the data", "That the learning rate is perfect"], e: "The mean is the simplest baseline." },
  ],
});

tr("en", "2-2", {
  body: `
<p class="lead"><b>Classifying</b> means predicting a <b>category</b>: spam or not, fault or not, urgent or normal. Instead of a number, the model gives a <b>probability</b>, and you decide from which value you act.</p>

<h3>1. Everyday image: the spam filter</h3>
<p>The model does not say "it is spam". It says "there is a 92% probability that it is spam". You set a <b>threshold</b> (for example 50%) and decide: above it, it goes to the spam folder. Changing the threshold changes the behavior without retraining anything.</p>

<h3>2. The sigmoid: turning a score into a probability</h3>
<p>The model first computes a score <code>z = w·x + b</code> that can be any number. The <b>sigmoid</b> turns it into a probability between 0 and 1:</p>
<table><tr><th>z</th><th>sigmoid(z)</th><th>Reading</th></tr>
<tr><td>−4</td><td>0.018</td><td>Almost certainly not</td></tr><tr><td>0</td><td>0.5</td><td>Undecided</td></tr><tr><td>+4</td><td>0.982</td><td>Almost certainly yes</td></tr></table>

<h3>3. The loss: binary cross-entropy</h3>
<p>If the true class is 1, the penalty is <code>−log(p)</code>. With the numbers you already computed in block 0:</p>
<table><tr><th>Probability given to the correct class</th><th>Loss</th></tr>
<tr><td>0.90</td><td>0.105</td></tr><tr><td>0.60</td><td>0.511</td></tr><tr><td>0.10</td><td>2.303</td></tr><tr><td>0.01</td><td>4.605</td></tr></table>
<p><b>Why not use squared error?</b> With cross-entropy the penalty shoots up when the model is <b>sure and wrong</b>, which gives strong gradients exactly when they are most needed. With MSE, learning would be slower in those cases.</p>

<h3>4. Important technical detail: clipping with epsilon</h3>
<p><code>log(0)</code> is −infinity. If the model gives exactly probability 0 to the correct class, the loss blows up. That is why, in real code, <code>p</code> is clipped between <code>ε</code> and <code>1−ε</code> (for example <code>ε = 1e-12</code>).</p>

<h3>5. More than two classes</h3>
<p>With several categories (urgent, normal, spam), <b>softmax</b> is used instead of sigmoid: it spreads the probabilities across all of them. It is what an LLM does over the whole vocabulary.</p>

<h3>6. Where it is used (and what to watch)</h3>
<table>
<tr><th>Case</th><th>Watch out for</th></tr>
<tr><td>Fraud detection</td><td>Very imbalanced classes</td></tr>
<tr><td>Classifying tickets by urgency</td><td>The cost of an error is not symmetric: marking a normal ticket urgent is annoying, not marking a critical one urgent is serious</td></tr>
<tr><td>Medical diagnosis</td><td>The threshold must be tuned according to the cost of each error type</td></tr></table>
<div class="callout"><b>In the exercise</b> you will write <code>sigmoid</code> and <code>bce</code>. Check by hand: with <code>y = [1, 0]</code> and <code>p = [0.9, 0.1]</code> the loss is <code>−log(0.9) ≈ 0.105</code>.</div>
`,
  quiz: [
    { q: "Why is p clipped with an epsilon before computing the logarithm?", o: ["To avoid log(0), which is infinite", "To speed up training", "To balance the classes"], e: "A probability of exactly 0 would give an infinite loss and unusable gradients." },
    { q: "Your classifier gives 0.45 probability of \"spam\". With a 0.5 threshold, what do you decide?", o: ["Not spam", "Spam", "Retrain"], e: "0.45 is below the threshold. Changing the threshold changes the decision without retraining." },
    { q: "To classify into three categories, which function do you use at the end?", o: ["Sigmoid", "Softmax", "ReLU"], e: "Softmax spreads the probabilities across all the classes." },
  ],
});

tr("en", "2-3", {
  body: `
<p class="lead">The default metric, <b>accuracy</b>, can be <b>misleading</b>. In problems where what matters is rare (failures, fraud, disease), you must look at <b>precision</b> and <b>recall</b>. Choosing the metric well is a business decision, not a technical one.</p>

<h3>1. The accuracy trap, with a real case</h3>
<p>A production line tests 1,000 devices and <b>only 10 are actually faulty</b>. Three detectors:</p>
<table>
<tr><th>Detector</th><th>What it does</th><th>Accuracy</th><th>Precision</th><th>Recall</th><th>F1</th></tr>
<tr><td><b>A</b></td><td>Always says "OK"</td><td><b>99.0%</b></td><td>—</td><td><b>0%</b></td><td>—</td></tr>
<tr><td><b>B</b></td><td>Alarmist: detects 8 faults and gives 20 false alarms</td><td>97.8%</td><td>28.6%</td><td>80%</td><td>0.42</td></tr>
<tr><td><b>C</b></td><td>Balanced: detects 6 with 1 false alarm</td><td>99.5%</td><td>85.7%</td><td>60%</td><td>0.71</td></tr></table>
<p>Detector A "wins" on accuracy and is <b>useless</b>: it does not detect a single fault. Check it yourself:</p>
<div class="widget" data-widget="metrics"></div>

<h3>2. The four boxes (confusion matrix)</h3>
<table>
<tr><th></th><th>Reality: fault</th><th>Reality: good</th></tr>
<tr><td><b>Said: fault</b></td><td>TP · hit (true positive)</td><td>FP · false alarm</td></tr>
<tr><td><b>Said: OK</b></td><td>FN · fault that slipped through</td><td>TN · hit (true negative)</td></tr></table>

<h3>3. What each metric measures, in everyday language</h3>
<table>
<tr><th>Metric</th><th>Question it answers</th><th>Formula</th></tr>
<tr><td><b>Precision</b></td><td>Of everything I flagged as faulty, how much really was? ("Can I trust my alarms?")</td><td>TP / (TP + FP)</td></tr>
<tr><td><b>Recall</b></td><td>Of all the real faults, how many did I find? ("Is anything slipping through?")</td><td>TP / (TP + FN)</td></tr>
<tr><td><b>F1</b></td><td>A single number balancing both (harmonic mean)</td><td>2·P·R / (P + R)</td></tr></table>

<h3>4. Which to prioritize depends on the cost of the error</h3>
<table>
<tr><th>Situation</th><th>Costliest error</th><th>Prioritize</th></tr>
<tr><td>Detecting a serious security flaw</td><td>Letting it slip through (FN)</td><td><b>Recall</b></td></tr>
<tr><td>Blocking a customer's account for fraud</td><td>Blocking an innocent one (FP)</td><td><b>Precision</b></td></tr>
<tr><td>Spam filter</td><td>Losing an important email (FP)</td><td><b>Precision</b></td></tr>
<tr><td>Initial medical screening</td><td>Missing the disease (FN)</td><td><b>Recall</b></td></tr></table>
<p>There is no universally better metric. You have to ask "which error costs me more?". Changing the decision threshold moves the balance: low threshold → more recall and less precision; high threshold → the opposite.</p>

<h3>5. Edge cases your code must handle</h3>
<ul>
<li>If the model <b>predicts no positives</b>, TP + FP = 0 and precision is undefined. Return 0 by convention (or report "no data"), never an error.</li>
<li>If there are <b>no real positives</b>, recall is undefined.</li>
<li>With few positives, a single prediction changes the metric a lot: report how many examples there are.</li>
</ul>
<div class="callout"><b>QA idea:</b> it is exactly the false positive and false negative reasoning in testing: an alert that fires too often gets ignored (loses precision) and an undetected fault reaches the customer (loses recall).</div>
<div class="callout"><b>In the exercise</b> you will write <code>prf(y_true, y_pred)</code>. With <code>[1,1,1,0,0,0]</code> and <code>[1,1,0,1,0,0]</code>: TP=2, FP=1, FN=1, so precision = recall = F1 = 2/3.</div>
`,
  quiz: [
    { q: "A detector that always answers \"OK\" has 99% accuracy with 1% faulty. Which metric reveals the problem?", o: ["Recall (0%)", "Accuracy", "Loss"], e: "It finds no real fault, so its recall is 0." },
    { q: "Blocking an innocent customer's account is very costly. What do you prioritize?", o: ["Precision", "Recall", "Neither"], e: "You want that, when you block, you are almost always right: few false alarms." },
    { q: "You lower the decision threshold from 0.5 to 0.2. What usually happens?", o: ["Recall goes up and precision goes down", "Precision goes up and recall goes down", "Nothing changes"], e: "You flag more cases as positive: you find more faults but with more false alarms." },
  ],
});

tr("en", "2-4", {
  body: `
<p class="lead">The most important question in all of ML: <b>will it work on data it has never seen?</b> A model that only succeeds on what it memorized is useless. That is why data is split <b>before</b> training.</p>

<h3>1. Everyday image: the surprise exam</h3>
<p>A student memorizes the 100 questions in the textbook. In an exam with those same questions they score 10; in one with new questions, 4. The first exam does not measure learning, it measures memory. With models it is the same: they must be evaluated with questions <b>they have not seen</b>.</p>

<h3>2. The three sets</h3>
<table>
<tr><th>Set</th><th>What it is for</th><th>When you use it</th><th>Typical size</th></tr>
<tr><td><b>Train</b></td><td>The model learns from it</td><td>During training</td><td>70–80%</td></tr>
<tr><td><b>Validation</b></td><td>Tuning decisions: learning rate, when to stop, which model</td><td>Many times during development</td><td>10–15%</td></tr>
<tr><td><b>Test</b></td><td>The final, honest grade</td><td><b>Only once</b>, at the end</td><td>10–15%</td></tr></table>
<p>If you use the test set to make decisions, it stops being a surprise exam: you end up tuning the model to it without realizing.</p>

<h3>3. Requirements of a good split</h3>
<ul>
<li><b>Random but reproducible:</b> you shuffle the data with a <b>fixed seed</b> so anyone gets the same split.</li>
<li><b>No overlap:</b> no example in two sets.</li>
<li><b>No loss:</b> train + validation = all the data.</li>
<li><b>Without modifying the original data.</b></li>
</ul>
<p>With 10 items and 20% validation: 8 to train and 2 to validate. The size is computed with <code>int(len(data) * val_frac)</code>.</p>

<h3>4. The silent enemy: data leakage</h3>
<p>It happens when information from the test set slips into training, and the result looks better than it really is. Real examples:</p>
<table>
<tr><th>Leak</th><th>Example</th><th>How to avoid it</th></tr>
<tr><td><b>Duplicates across sets</b></td><td>The same question appears in train and in test</td><td>Deduplicate <i>before</i> splitting</td></tr>
<tr><td><b>Normalizing with the whole dataset</b></td><td>Computing the mean using the test data too</td><td>Compute statistics only from train</td></tr>
<tr><td><b>Mixed temporal data</b></td><td>Training with June data to "predict" May</td><td>Split by time: train = past, test = future</td></tr>
<tr><td><b>The same user in both</b></td><td>Photos of the same person in train and test</td><td>Split by user, not by photo</td></tr></table>
<div class="callout warn"><b>Alarm signal:</b> if your model scores 99% on a hard problem, suspect a leak before celebrating.</div>

<h3>5. Cross-validation (preview)</h3>
<p>With little data, a single split is unreliable. <b>Cross-validation</b> divides into k parts and rotates which one is the validation set; you average the results. It is more reliable but k times more expensive.</p>
<div class="callout"><b>In the exercise</b> you will write <code>split(data, val_frac, seed)</code>. Check that no element is lost or repeated and that the same seed always gives the same split.</div>
`,
  quiz: [
    { q: "A colleague uses the test set to choose the best learning rate. What is the problem?", o: ["The test set is no longer independent and the final grade is inflated", "None, it is correct", "That it uses too much data"], e: "You have tuned decisions to that set. The test set must be used only once, at the end." },
    { q: "Your model predicts a very hard problem with 99% accuracy. What do you suspect first?", o: ["Data leakage", "That it is a genius", "That you must raise the temperature"], e: "Results that are too good often point to duplicates or leaked information." },
    { q: "You predict equipment failures with 12 months of data. How do you split?", o: ["Randomly, mixing dates", "Train with the first months and test with the last ones", "Only with the last month"], e: "With temporal data, the test set must be the future relative to train." },
  ],
});

tr("en", "2-5", {
  body: `
<p class="lead">A model with a lot of capacity can <b>memorize</b> the training data instead of learning the rule. Regularization techniques are the seat belt against that.</p>

<h3>1. Everyday image: the student who memorizes</h3>
<p>Memorizing each answer scores 10 on known exercises and fails at the first new problem. The one who understood the concept solves both. Regularization pushes the model to <b>understand</b>, not to memorize.</p>

<h3>2. What overfitting looks like</h3>
<table>
<tr><th>Epoch</th><th>Training loss</th><th>Validation loss</th><th>Reading</th></tr>
<tr><td>1</td><td>1.00</td><td>1.05</td><td>Learning</td></tr><tr><td>5</td><td>0.40</td><td>0.50</td><td>Learning well</td></tr>
<tr><td><b>10</b></td><td>0.20</td><td><b>0.42</b></td><td><b>Best moment</b></td></tr>
<tr><td>20</td><td>0.05</td><td>0.60</td><td>Memorizing: validation gets worse</td></tr></table>
<p>The growing gap between the two curves is the fingerprint of overfitting.</p>

<h3>3. The defenses, from the cheapest to the most expensive</h3>
<table>
<tr><th>Technique</th><th>What it does</th><th>Analogy</th></tr>
<tr><td><b>More data</b></td><td>More variety: harder to memorize</td><td>Studying with more different exercises</td></tr>
<tr><td><b>Simpler model</b></td><td>Less capacity to memorize</td><td>A small notebook forces you to summarize</td></tr>
<tr><td><b>Early stopping</b></td><td>Stop when validation stops improving</td><td>Stop studying when you are no longer learning</td></tr>
<tr><td><b>L2 regularization</b></td><td>Penalizes large weights</td><td>A fine for "extreme" solutions</td></tr>
<tr><td><b>Dropout</b></td><td>Randomly turns off neurons during training</td><td>Practicing with part of the team absent: nobody can depend on a single teammate</td></tr></table>

<h3>4. L2 with numbers</h3>
<p>A penalty for large weights is added to the loss: <code>total_loss = loss + λ · Σw²</code>. With a base loss of 1.0, weights <code>[1, 2]</code> and λ = 0.1: <code>1.0 + 0.1·(1 + 4) = 1.5</code>. If the model wants to reduce the total loss, it has to <b>keep weights small</b>, which gives smoother functions that fit the noise less.</p>

<h3>5. Early stopping with numbers</h3>
<p>Validation per epoch: <code>[1.0, 0.8, 0.7, 0.75, 0.8, 0.9, 0.5]</code> with <b>patience = 2</b>. The best is epoch 2 (0.7). Epochs 3 and 4 do not improve: that is 2 in a row without improvement, so it stops and keeps epoch 2. <b>Even though epoch 6 would have given 0.5</b>, it is never reached: that is the trade-off of stopping early (and why patience must not be too small).</p>

<h3>6. Typical mistakes</h3>
<ul>
<li><b>Regularizing without diagnosing:</b> if there is underfitting, regularizing makes everything worse.</li>
<li><b>Patience too small:</b> it stops early because of a normal oscillation.</li>
<li><b>Not saving the best model:</b> if you stop but keep the model from the last epoch, you have lost the benefit. Save the checkpoint of the best one.</li>
<li><b>λ too high:</b> the weights get squashed and the model does not learn.</li>
</ul>
<div class="callout"><b>In the exercise</b> you will write <code>l2_loss</code> and <code>early_stop_epoch</code>. Check the second one with the sequence above: it must return 2.</div>
`,
  quiz: [
    { q: "The training loss keeps going down; the validation loss has been rising for 5 epochs. Which technique fits?", o: ["Early stopping", "Raising the learning rate", "Removing validation data"], e: "It detects that validation is getting worse and keeps the best point." },
    { q: "What does L2 regularization penalize?", o: ["Large weights", "Large datasets", "Long epochs"], e: "It adds λ·Σw² to the loss." },
    { q: "You apply a huge λ and the model learns nothing. What happened?", o: ["The weights were squashed toward 0: underfitting", "Overfitting", "Data leakage"], e: "Too much regularization prevents fitting even the training data." },
  ],
});

tr("en", "2-6", {
  body: `
<p class="lead">In <b>unsupervised</b> learning there are no correct answers: you give data without labels and the algorithm looks for <b>structure</b> on its own. It is the tool for exploring, segmenting and finding the unusual.</p>

<h3>1. Everyday image: sorting a sock drawer</h3>
<p>Nobody told you which groups exist. You dump the drawer and group by similarity: the black ones together, the sports ones apart… That is <b>clustering</b>. K-means does the same with numbers: it groups points that are close.</p>

<h3>2. K-means, step by step with numbers</h3>
<p>Four points on a plane: <code>(0,0), (0,1), (10,10), (10,11)</code>. We ask for <b>k = 2 groups</b> and place two initial centers at <code>(0,0)</code> and <code>(10,10)</code>.</p>
<div class="flow">
  <div class="step"><b>1. Assign</b>Each point goes to the nearest center</div><div class="arrow">→</div>
  <div class="step"><b>2. Move</b>Each center moves to the mean of its points</div><div class="arrow">→</div>
  <div class="step"><b>3. Repeat</b>Until the centers stop moving</div>
</div>
<table>
<tr><th>Group</th><th>Assigned points</th><th>New center (mean)</th></tr>
<tr><td>A</td><td>(0,0), (0,1)</td><td><b>(0, 0.5)</b></td></tr>
<tr><td>B</td><td>(10,10), (10,11)</td><td><b>(10, 10.5)</b></td></tr></table>
<p>It is already stable: repeating changes nothing. It is what your <code>kmeans_step</code> function computes in one iteration.</p>

<h3>3. Real cases</h3>
<table>
<tr><th>Application</th><th>What you group</th></tr>
<tr><td>Customer segmentation</td><td>Users by usage habits</td></tr>
<tr><td>Logs and telemetry</td><td>Network behavior patterns; the tiny, distant group is a candidate <b>anomaly</b></td></tr>
<tr><td>Compression</td><td>Reducing an image's colors to k representatives</td></tr>
<tr><td>Exploring text datasets</td><td>Grouping documents by topic using embeddings</td></tr></table>

<h3>4. Limitations (important so you do not fool yourself)</h3>
<ul>
<li><b>You must choose k:</b> the algorithm does not discover it. You try several values and inspect the result.</li>
<li><b>Initialization matters:</b> different initial centers can give different groups. You repeat several times.</li>
<li><b>It assumes "round" groups of similar size:</b> it fails with elongated or very unequal shapes.</li>
<li><b>Sensitive to scale:</b> a feature with large values dominates the distance. Standardize first (lesson 1-4).</li>
<li><b>Empty group:</b> if no point is assigned to a center, there is no mean to compute. You keep the center (as in the exercise) or reinitialize it.</li>
</ul>
<div class="callout warn"><b>Careful:</b> the algorithm always returns k groups, even if the data has no structure. That clusters exist does not mean they are <i>meaningful</i>: they must be interpreted with someone who knows the domain.</div>
<div class="callout"><b>In the exercise</b> you will write <code>kmeans_step</code>. With the points above it must return the centers <code>[[0, 0.5], [10, 10.5]]</code>.</div>
`,
  quiz: [
    { q: "What is the fundamental difference between supervised and unsupervised?", o: ["The data has no labels in the second", "Unsupervised uses more data", "Supervised does not need training"], e: "In unsupervised learning you look for structure without correct answers." },
    { q: "In k-means, what do you do in the \"move\" step?", o: ["Remove the distant points", "Place each center at the mean of its assigned points", "Add a new group"], e: "Each centroid is recomputed as the mean of its group." },
    { q: "One feature ranges from 0 to 1 and another from 0 to 100,000. What do you do before k-means?", o: ["Standardize", "Nothing", "Remove the first one"], e: "Without standardizing, the large-scale one dominates the distances." },
  ],
});

tr("en", "2-7", {
  body: `
<p class="lead">A <b>neural network</b> is a stack of the layers you already know (matrix + bias), with a small non-linear function between them. That function is what turns a linear calculator into something able to learn complex patterns.</p>

<h3>1. Everyday image: a team of reviewers</h3>
<p>To decide whether to approve a loan, several reviewers look at the same data, each focusing on something different (income, debts, tenure). A coordinator combines their opinions. Each reviewer is a <b>neuron</b>; the group of reviewers, a <b>layer</b>; the coordinator, the next layer.</p>

<h3>2. A neuron, in one line</h3>
<pre><code>output = activation( input · weights + bias )</code></pre>
<p>It is what you were already doing with <code>layer(x, W, b)</code>, plus an <b>activation</b>.</p>

<h3>3. The ReLU activation and why it is essential</h3>
<p><code>ReLU(z) = max(0, z)</code>: it lets the positive pass and zeroes the negative. It seems trivial, but without it stacking layers is pointless: <b>two linear transformations in a row equal a single one</b> (multiplying by A and then by B is multiplying by A·B). Non-linearity is what allows learning curves, corners and complex relationships.</p>

<h3>4. A full forward pass with numbers</h3>
<p>Network with 2 inputs → 2 hidden neurons → 1 output, with <code>x = [1, −1]</code>:</p>
<table>
<tr><th>Step</th><th>Computation</th><th>Result</th></tr>
<tr><td>Layer 1: <code>x @ W1 + b1</code></td><td><code>W1 = [[1,0],[0,1]]</code>, <code>b1 = [0,0]</code></td><td><code>[1, −1]</code></td></tr>
<tr><td>ReLU</td><td>zeroes the negatives</td><td><code>[1, 0]</code></td></tr>
<tr><td>Layer 2: <code>h @ W2 + b2</code></td><td><code>W2 = [[2],[3]]</code>, <code>b2 = [1]</code></td><td><code>1·2 + 0·3 + 1 = </code><b>3</b></td></tr></table>
<p>That is the model's output for that input. <b>Forward pass</b> = computing the output from input to output.</p>

<h3>5. "Deep" and scale</h3>
<p>"Deep learning" means many layers. Each layer extracts more abstract features: in an image, edges → shapes → objects. An LLM stacks dozens of blocks (attention + feed-forward network) with billions of parameters, but each piece is what you just computed.</p>

<h3>6. What a network needs to work well</h3>
<table>
<tr><th>Ingredient</th><th>Why</th></tr>
<tr><td>Enough data</td><td>Many parameters can memorize with few examples</td></tr>
<tr><td>Standardized inputs</td><td>Prevents some features from dominating</td></tr>
<tr><td>Reasonable initialization</td><td>Weights that are all equal or huge block learning</td></tr>
<tr><td>Suitable learning rate</td><td>It is the most sensitive hyperparameter</td></tr></table>

<h3>7. Typical mistakes</h3>
<ul>
<li><b>Forgetting the activation between layers:</b> the network behaves like a single linear layer.</li>
<li><b>Applying ReLU to the last layer of a regression:</b> it would prevent predicting negative values.</li>
<li><b>Shape errors</b> between layers: the output of one must match the input of the next.</li>
<li><b>Believing bigger is better:</b> with little data, a small network often wins.</li>
</ul>
<div class="callout"><b>In the exercise</b> you will write <code>relu</code> and <code>mlp_forward</code>. With the network above and <code>x = [1, −1]</code> the result must be <code>[3.0]</code>.</div>
`,
  quiz: [
    { q: "What happens if you remove the activation between two linear layers?", o: ["They behave like a single linear layer", "The model learns faster", "The number of parameters increases"], e: "Multiplying by two matrices in a row equals multiplying by their product." },
    { q: "ReLU applied to [1, −1] gives…", o: ["[1, −1]", "[1, 0]", "[0, 1]"], e: "It lets the positive pass and zeroes the negative." },
    { q: "You are predicting temperatures that can be negative. Where do you NOT put ReLU?", o: ["In the output layer", "In the hidden layers", "Nowhere"], e: "It would zero the negative values that you must be able to predict." },
  ],
});

tr("en", "2-8", {
  body: `
<p class="lead"><b>Backpropagation</b> is the algorithm that computes how much each parameter contributed to the error, so all of them can be corrected at once. It is the chain rule applied backwards. You will not have to write it on the job (PyTorch does it), but understanding it once removes the mystery.</p>

<h3>1. Everyday image: assigning blame along a production line</h3>
<p>A three-station factory produces a defective part. To know whom to correct, you go <b>backwards</b> from the defect: how much did the last station contribute? And the previous one, given what it received? Each station receives a proportional share of the responsibility.</p>

<h3>2. The minimal network</h3>
<pre><code>h = w1 · x          (layer 1)
a = ReLU(h)         (activation)
ŷ = w2 · a          (layer 2)
L = (ŷ − y)²        (error)</code></pre>

<h3>3. Forward with numbers: <code>w1=0.5, w2=1.5, x=2, y=1</code></h3>
<table>
<tr><th>Variable</th><th>Computation</th><th>Value</th></tr>
<tr><td>h</td><td>0.5 · 2</td><td>1.0</td></tr><tr><td>a</td><td>ReLU(1.0)</td><td>1.0</td></tr>
<tr><td>ŷ</td><td>1.5 · 1.0</td><td>1.5</td></tr><tr><td>L</td><td>(1.5 − 1)²</td><td>0.25</td></tr></table>

<h3>4. Backward: from the loss to the weights</h3>
<table>
<tr><th>Gradient</th><th>How</th><th>Value</th></tr>
<tr><td>dL/dŷ</td><td>2(ŷ − y) = 2 · 0.5</td><td>1.0</td></tr>
<tr><td><b>dL/dw2</b></td><td>dL/dŷ · a = 1.0 · 1.0</td><td><b>1.0</b></td></tr>
<tr><td>dL/da</td><td>dL/dŷ · w2 = 1.0 · 1.5</td><td>1.5</td></tr>
<tr><td>dL/dh</td><td>dL/da · (h &gt; 0 ? 1 : 0)</td><td>1.5</td></tr>
<tr><td><b>dL/dw1</b></td><td>dL/dh · x = 1.5 · 2</td><td><b>3.0</b></td></tr></table>
<p>Reading: raising <code>w1</code> would increase the error at a rate of 3 per unit; raising <code>w2</code>, at a rate of 1. To reduce it, both must go <b>down</b>. The gradient of w1 is larger because its effect propagates along the whole chain.</p>

<h3>5. How to check you did it right: gradient checking</h3>
<p>Compute the numeric gradient by moving each weight by a thousandth and observing how much L changes: it gives 3.0 and 1.0, the same as the analytic calculation. If they match, your backprop is correct. It is an automatic test with an oracle, in the style of the ones you write in QA.</p>

<h3>6. What PyTorch does for you</h3>
<p>PyTorch builds a graph of each forward operation and, when you call <code>loss.backward()</code>, walks that graph backwards applying the chain rule automatically. This is called <b>autograd</b>. You only write the forward.</p>

<h3>7. Known problems in deep networks</h3>
<ul>
<li><b>Vanishing gradients:</b> by multiplying many numbers smaller than 1, the gradient reaches the first layers almost at 0 and they do not learn. Residual connections and ReLU help.</li>
<li><b>Exploding gradients:</b> the opposite case. Mitigated by clipping the gradient (<i>gradient clipping</i>).</li>
<li><b>"Dead" ReLUs:</b> if a neuron stays negative forever, its gradient is 0 and it stops learning.</li>
</ul>
<div class="callout"><b>In the exercise</b> you will write <code>loss</code> and <code>grads</code>. With <code>(0.5, 1.5, 2, 1)</code> you must obtain <code>dw1 = 3.0</code> and <code>dw2 = 1.0</code>, and the test checks them against the numeric calculation.</div>
`,
  quiz: [
    { q: "Which mathematical rule does backpropagation apply?", o: ["The chain rule", "Bayes' theorem", "The law of large numbers"], e: "It multiplies the effects along the chain of operations, from back to front." },
    { q: "What does loss.backward() do in PyTorch?", o: ["Computes the gradients of all parameters", "Updates the weights", "Evaluates the model"], e: "It only computes gradients. Updating the weights is done by optimizer.step()." },
    { q: "A deep network does not learn in its first layers because the gradient reaches them almost at 0. What is the problem called?", o: ["Vanishing gradients", "Overfitting", "Data leakage"], e: "Many factors smaller than 1 are multiplied and the signal fades." },
  ],
});

tr("en", "2-9", {
  body: `
<p class="lead"><b>PyTorch</b> is the library used to train almost all modern models. It automates two tedious things: computing gradients and running on GPU. <b>The training loop is always the same</b>, from a single neuron to an LLM.</p>

<h3>1. Everyday image: a gym trainer</h3>
<p>In each set: (1) you do the exercise, (2) the trainer measures how you did it, (3) tells you what to correct, (4) you adjust your posture. You repeat hundreds of times. That is how a model is trained:</p>
<div class="flow">
  <div class="step"><b>1. Forward</b><code>pred = model(x)</code></div><div class="arrow">→</div>
  <div class="step"><b>2. Loss</b><code>loss = loss_fn(pred, y)</code></div><div class="arrow">→</div>
  <div class="step"><b>3. Backward</b><code>loss.backward()</code></div><div class="arrow">→</div>
  <div class="step"><b>4. Update</b><code>optimizer.step()</code></div>
</div>
<p>And before each iteration: <code>optimizer.zero_grad()</code>.</p>

<h3>2. Why zero_grad() exists</h3>
<p>PyTorch <b>accumulates</b> gradients: each <code>backward()</code> adds to what was already there. That is useful in some advanced cases, but by default it would make the previous iteration's gradients contaminate the current one. That is why they are zeroed before each step. <b>Forgetting it is one of the most typical silent bugs</b>: the model trains, but badly.</p>

<h3>3. Tensors</h3>
<p>A <b>tensor</b> is like a NumPy array that can live on the GPU and remember how it was computed in order to differentiate. Same vocabulary of shapes and axes that you already master.</p>
<pre><code>device = "mps" if torch.backends.mps.is_available() else "cuda" if torch.cuda.is_available() else "cpu"
x = torch.linspace(-1, 1, 100).unsqueeze(1)    # (100, 1)
y = 2 * x + 1</code></pre>
<p>On a Mac with Apple Silicon the accelerator is called <code>"mps"</code>.</p>

<h3>4. The complete loop (lab)</h3>
<pre><code>model = nn.Linear(1, 1)
opt = torch.optim.SGD(model.parameters(), lr=0.1)
for epoch in range(200):
    pred = model(x)
    loss = nn.functional.mse_loss(pred, y)
    opt.zero_grad()
    loss.backward()
    opt.step()
print(model.weight.item(), model.bias.item())   # ≈ 2 and ≈ 1</code></pre>
<p>The same problem as lesson 2-1, but PyTorch does the gradient computation.</p>

<h3>5. What is inside optimizer.step()</h3>
<p>In SGD, for each parameter: <code>value ← value − lr · grad</code>. The exercise makes you write that minimal optimizer to remove the mystery. With a parameter of value 1.0, gradient 2.0 and lr 0.1: <code>1.0 − 0.1·2.0 = 0.8</code>. Optimizers such as <b>Adam</b> add a "memory" of past gradients to adapt the step, and it is the most widely used today.</p>

<h3>6. Vocabulary that will appear constantly</h3>
<table>
<tr><th>Term</th><th>Meaning</th></tr>
<tr><td><b>Epoch</b></td><td>One full pass over all the data</td></tr>
<tr><td><b>Batch</b></td><td>Group of examples processed in one step</td></tr>
<tr><td><b>Step</b></td><td>One forward + backward + update</td></tr>
<tr><td><b>Checkpoint</b></td><td>Saved copy of the model at a given moment</td></tr>
<tr><td><b>model.train() / model.eval()</b></td><td>Turns behaviors such as dropout on or off</td></tr></table>

<h3>7. Typical mistakes</h3>
<ul>
<li><b>Forgetting <code>zero_grad()</code>.</b></li>
<li><b>Forgetting <code>model.eval()</code> when evaluating</b> (dropout stays active) or <code>torch.no_grad()</code> (wastes memory).</li>
<li><b>Data and model on different devices</b> (one on CPU, the other on GPU).</li>
<li><b>Mixing <code>loss</code> as a tensor and as a number:</b> to log it, use <code>loss.item()</code>.</li>
</ul>
<div class="callout"><b>In the exercise</b> you will complete <code>zero_grad()</code> and <code>step()</code> of a minimal optimizer. Check that after <code>zero_grad</code>, a <code>step</code> does not move the parameter.</div>
`,
  quiz: [
    { q: "You forget optimizer.zero_grad() on each iteration. What happens?", o: ["Gradients accumulate across iterations and training goes wrong", "The model learns nothing at all", "Immediate error"], e: "It does not fail with an error, which is exactly what makes it dangerous: it trains, but with contaminated gradients." },
    { q: "What does loss.backward() do?", o: ["Computes the gradients", "Updates the weights", "Computes the loss"], e: "The update is done by optimizer.step()." },
    { q: "You evaluate the model and the results vary between runs with the same data. What did you probably forget?", o: ["model.eval() to disable dropout", "Raising the learning rate", "More epochs"], e: "With dropout active, each pass turns off different neurons." },
  ],
});

tr("en", "2-10", {
  title: "Block 2 capstone project: training and evaluating honestly",
  body: `
<p class="lead">The goal of the block is met when you can <b>train a model and demonstrate, with evidence, that it really works</b>. This project brings all the lessons together.</p>

<h3>The scenario</h3>
<p>You have telemetry from 2,000 network devices with 6 features (mean temperature, restarts, errors per hour…) and a label "failed within the next 24 h". Only <b>5%</b> failed. You must build a failure detector and decide whether it is ready for use.</p>

<h3>Project steps</h3>
<table>
<tr><th>#</th><th>What you do</th><th>Lesson</th></tr>
<tr><td>1</td><td>Load the data with Pandas, look at nulls and the distribution of each column</td><td>1-5, 1-7</td></tr>
<tr><td>2</td><td>Split into train / validation / test <b>by time</b> (no leakage) with a fixed seed</td><td>2-4</td></tr>
<tr><td>3</td><td>Standardize using <b>only</b> the mean and standard deviation of train</td><td>1-4, 2-4</td></tr>
<tr><td>4</td><td>Establish the baseline: "never fails" and measure precision/recall</td><td>2-0, 2-3</td></tr>
<tr><td>5</td><td>Train a logistic regression and a small network with PyTorch</td><td>2-2, 2-7, 2-9</td></tr>
<tr><td>6</td><td>Plot the train and validation curves; apply early stopping if needed</td><td>1-7, 2-5</td></tr>
<tr><td>7</td><td>Tune the decision threshold according to the cost of each error</td><td>2-3</td></tr>
<tr><td>8</td><td>Evaluate <b>only once</b> on test and report precision, recall and F1</td><td>2-3, 2-4</td></tr>
<tr><td>9</td><td>Try clustering the failures with k-means to see whether there are failure types</td><td>2-6</td></tr></table>

<h3>What your report must answer</h3>
<ul>
<li>Does the model improve on the baseline in the chosen metric, and by how much?</li>
<li>Is there overfitting? Show the curves.</li>
<li>Which threshold do you choose and why (cost of an undetected failure versus a false alarm)?</li>
<li>What do you <b>not</b> know yet? (Honesty about the limits: few failure samples, a single period, etc.)</li>
</ul>
<div class="callout warn"><b>Traps to avoid:</b> using accuracy as the metric, mixing dates when splitting, standardizing with the whole dataset, looking at the test set to choose the threshold, and reporting only the best of several attempts without saying how many you made.</div>
<div class="callout ok"><b>This project demonstrates what employers look for:</b> that you can evaluate a model without fooling yourself. Publish it on GitHub with the report as the README.</div>
`,
  quiz: [
    { q: "Your model improves the baseline from 0% to 55% recall on test, but you had to try 40 configurations. What must you report?", o: ["Only the best result", "The best result, stating that you tried 40 configurations", "Nothing, it is internal information"], e: "Trying many times and keeping the best inflates the score. It must be declared." },
    { q: "With which data do you compute the mean to standardize?", o: ["With the whole dataset", "Only with train", "Only with test"], e: "Using test in the computation is a data leak." },
  ],
});
