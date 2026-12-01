<!-- .slide: class="titlepage" -->
<div class="titlebox">

# Coding Agents and Software Variability

<p>Threats and Opportunities for Replicability in Science</p>
</div>

<img src="assets/img/fm-logo.svg" alt="" style="height: 64px; margin: 0.5em auto 0.2em">

<p class="author">Mathieu Acher</p>
<p class="institute">INSA Rennes · IRISA · Inria</p>
<p class="date">EnhanceR Symposium 2026 · Keynote · PSI Villigen · 30 November 2026</p>
<p class="titlelinks" style="margin: 0.15em 0 0"><a href="https://symposium.enhancer.ch/timetable/">symposium.enhancer.ch/timetable</a></p>

<div class="logos">
<img src="assets/img/logos/insa-rennes.svg" alt="INSA Rennes">
<img src="assets/img/logos/irisa.png" alt="IRISA">
<img src="assets/img/logos/inria.svg" alt="Inria">
</div>

<p class="titlelinks">www.mathieuacher.com · blog.mathieuacher.com · @acherm</p>

---

<!-- .slide: data-fit-max="1.0" -->
## Who am I?

<div class="cols" style="align-items: center; gap: 1em; margin-top: 0.4em">
<div style="flex: 1.55; text-align: left">
<ul style="font-size: 0.8em; line-height: 1.36; display: block">
<li><b>Full Professor</b> at University of Rennes</li>
<li>Head of an upcoming team (ex Inria/IRISA <b>DiverSE</b> team) about software engineering, AI, and variants</li>
<li>Leading the Inria défi <b>LLM4Code</b> · <b>CodeCommons</b>, with Software Heritage<br><span class="wholinks">project.inria.fr/llm4code · codecommons.org</span></li>
<li>More and more interest in applying <b>SE + AI in computational science</b></li>
</ul>
<p style="margin: 0.45em 0 0; font-size: 0.6em; text-align: left"><span class="whotag">Software lover</span><span class="whotag">Reproducibility advocate</span><span class="whotag">Expert in variability</span></p>
<div style="display: flex; flex-direction: column; gap: 0.35em; margin-top: 0.5em; font-size: 0.68em">
<div style="border-left: 5px solid var(--struct); background: #ebebf7; padding: 0.5em 0.8em"><img class="fmlogo" src="assets/img/fm-logo.svg" alt="feature model"><b>Generating software (variants)</b> for decades</div>
<div style="border-left: 5px solid var(--alert); background: #fbeeee; padding: 0.5em 0.8em"><b>Leveraging AI since day 1</b>: symbolic reasoning (SAT), statistical learning, generative AI</div>
</div>
<p style="margin: 0.55em 0 0; font-size: 0.8em; text-align: left"><b>FIDE Chess Master</b> ♞ · <b>Football lover</b> ⚽</p>
</div>
<div style="flex: 1">
<div style="position: relative">
<img data-inline src="assets/img/rennes-map.svg" alt="A map of France with Rennes, in Brittany, in the north-west; a dashed line to PSI Villigen, in Switzerland" style="max-height: 360px">
<img class="mepic" src="assets/figs/me.jpg" alt="Mathieu Acher">
</div>
<div class="logos" style="margin-top: 0.3em"><img src="assets/img/logos/inria.svg" alt="Inria"><img src="assets/img/logos/irisa.png" alt="IRISA"><img src="assets/img/logos/insa-rennes.svg" alt="INSA Rennes"></div>
</div>
</div>

---

## Abstract <span class="sub">Written by a human… these slides, with a coding agent</span>

<div class="cols" style="align-items: center; gap: 1em">
<div class="abs-text" style="flex: 2.5">
<p>More and more scientific fields are computational and depend on complex, evolving software that encodes hypotheses, models, simulators, datasets, and analyses. In domains such as neuroimaging, climate modelling, or even AI and software engineering themselves, there is a growing need to reproduce papers (re-running the original study to obtain the same or very similar results) and to replicate them (varying its conditions to check whether the findings still hold).</p>
<p>In this talk, I will first introduce the socio-technical challenges of both, based on how I teach reproducibility, from floating-point experiments to replicating research, and on two replication studies conducted without coding agents: metamorphic testing of chess engines and policy testing with MDPFuzz. Every study implicitly defines a large space of variants (code versions, configurations, datasets, environments, platforms). For scientists and engineers, and now for coding agents, the challenge is twofold. First, find at least one executable variant that recovers the original results (reproduction). Second, generate and navigate families of variants to study threats to validity, robustness, sensitivity, and generalization (replication).</p>
<p>I will then show the opportunities coding agents bring: they can reproduce <span class="redact" title="a name hidden for now">Barbara Liskov’s</span> 1968 PhD thesis, redo a football data analysis in a few minutes, or write a chess engine in languages humans never considered for the task (LaTeX, Brainfuck). These opportunities, however, come with responsibilities. When variants become cheap to generate, two major questions emerge, with important impacts in science: <b>Are the variants right? And are they the right variants?</b></p>
</div>
<div class="abs-side" style="flex: 1">
<img class="shot" src="assets/figs/abstract-pangram.png" alt="Pangram 4.1 on the abstract: Human Written, 246 words scanned; we believe that this entire text is human-written; 100% of this text is human written">
<p class="cap">The abstract, checked by Pangram&nbsp;4.1 (27&nbsp;Nov.&nbsp;2026)</p>
<div class="madewith"><b>These slides</b>: prepared with a coding agent (Claude Code), with numerous iterations until finding the good variant of slides ;-)</div>
</div>
</div>

---

<!-- .slide: data-fit-max="1.12" -->
## The big picture, on a fictive study <span class="sub">One published result… and the software variant behind it: which one?</span>

<div class="cols" style="align-items: flex-start; gap: 0.9em">
<div style="flex: 0.78">
<div class="paperbox">
<b>A paper</b> (fictive) · Table 2<br>
<span class="res">mean energy = 0.4213 · p = 0.03</span><br>
<i>“The effect is significant. We used our simulator (code available), with θ = 0.5 on the input data.”</i>
</div>
<pre class="fmx" style="font-size: 0.46em; margin-top: 0.6em"><img class="fmlogo" src="assets/img/fm-logo.svg" alt="feature model"><b>Study</b>   <i>// one choice per line = one variant</i>
  <b>data</b>:       input_v1.csv     <i>// stated</i>
  <b>code</b>:       sim.c @ a1b2     <i>// shared</i>
  <b>parameters</b>: theta = 0.5      <i>// stated</i>
  <b>libraries</b>:  <span class="hot">?</span>
  <b>compiler, flags</b>: <span class="hot">?</span>
  <b>os</b>: <span class="hot">?</span>      <b>hardware</b>: <span class="hot">?</span></pre>
</div>
<div class="fragment" data-fragment-index="0" style="flex: 1.22">
<div class="snips">
<div class="snip"><div class="hd">params.yaml <span>· data, parameters</span></div><pre>data:  input_v1.csv<span class="to2 fragment" data-fragment-index="2">  → input_v2.csv</span>
theta: 0.5
seed:  42             <i># not in the paper</i></pre></div>
<div class="snip" style="position: relative"><div class="hd">sim.c <span>· code</span></div><pre>double energy(const double *x, int n) {
  double s = 0.0;
  for (int i = 0; i &lt; n; i++)
    s += x[i] * x[i];
  return sqrt(s) / n;
}</pre><div class="snip over fragment" data-fragment-index="2"><div class="hd">sim.rs <span>· Rust, another algorithm</span></div><pre>fn energy(x: &amp;[f64]) -&gt; f64 {
  <i>// pairwise summation</i>
  let s = pairwise(x.iter().map(|v| v * v));
  s.sqrt() / x.len() as f64
}</pre></div></div>
<div class="snip"><div class="hd">Makefile <span>· compiler, flags</span></div><pre>CC     = gcc
CFLAGS = <span class="v1">-O3 -ffast-math</span><span class="to fragment" data-fragment-index="1">  → -O2</span>
sim: sim.c
	$(CC) $(CFLAGS) sim.c -lm -o sim</pre></div>
<div class="snip"><div class="hd">Dockerfile <span>· OS, libraries</span></div><pre>FROM <span class="v1">ubuntu:24.04</span><span class="to fragment" data-fragment-index="1">  → ubuntu:20.04</span>
<i># gcc 13, glibc 2.39</i><span class="to fragment" data-fragment-index="1">  → gcc 9, glibc 2.31</span>
RUN apt-get install -y gcc make
COPY . /study
RUN make &amp;&amp; ./sim params.yaml</pre></div>
</div>
<div class="runrow">
<div class="rl repro">Reproduction</div><div class="rr2"><div class="runres ko"><b>Variant 1</b>, our first attempt<br><code>mean = 0.4187 · p = 0.07</code> <b style="color: var(--alert)">✗ not significant</b></div>
<div class="runres ok fragment" data-fragment-index="1"><b>Variant 2</b>, two lines changed<br><code>mean = 0.4213 · p = 0.03</code> <b style="color: #007a00">✓ as published</b></div>
</div>
<div class="rl repli fragment" data-fragment-index="2">Replication</div><div class="rr2"><div class="runres rep fragment" data-fragment-index="2"><b>Variant 3</b>, by a <b style="color: var(--alert)">coding agent</b>: other data, Rust<br><code>mean = 0.4391 · p = 0.01</code> <b style="color: var(--struct)">✓ the effect holds</b></div>
</div>
</div>
</div>
</div>

---

<!-- .slide: class="key-slide merged" -->
<div class="kwrap">
<div class="kimg plain"><img data-inline data-static src="assets/img/iceberg.svg" alt="An iceberg. Above the water, stated, to vary on purpose (replication): hypothesis, dataset, algorithm, programming language. Under the water, never stated, to rediscover (reproduction): seeds and defaults, versions, libraries, compiler and flags, operating system, hardware"></div>
<div class="ktxt">
<span class="ktag">The big picture</span>
<p class="k">One published result… <b>one variant</b> behind it. Most of its choices were <b class="a">never stated</b>… and are <b class="a">threats</b></p>
<p class="k fragment">The holy grail is <b class="g">replication</b>… but <b class="b">reproduction comes first</b></p>
<p class="ksub fragment" data-with-prev="1">Other variants, made <b>on purpose</b>, are replications: they have value (robustness, generalization, new findings)… and <b style="color: var(--alert)">coding agents</b> make variants cheap</p>
</div>
</div>

---

<!-- .slide: class="section-slide" -->
<img src="assets/img/fm-logo.svg" alt="" style="height: 64px; margin: 0 auto 0.5em">

# 1. Why does reproduction matter… and why is it so hard?
## A variability problem: the workflow · four cases across sciences · a method, a vision

---

## Reproducing a paper, with or without AI <span class="sub">Read, dig, make it run, compare… and search</span>

<img data-inline src="assets/img/repro-process.svg" alt="Read the paper (prose, tables, figures, algorithms, claims); dig into the artifacts (code with a SWHID, data, environment); write glue or delta code to make it run (dependencies, paths, missing steps, ports); run and compare with the paper: similar, not equal. Unknowns everywhere: unstated parameters, ambiguous claims, incomplete, unsound or inconsistent artifacts, library versions, seeds, OS. A mismatch means retry: a search. Without AI: weeks of student work; with AI: an agent does every step in minutes to hours" style="max-height: 530px">

<p class="pubs"><span class="pub own">By hand, months: Martin, Khelladi, Matricon, Acher · <b>IST 2025</b> (appendix)</span><span class="pub own">Mazouni, Spieker, Gotlieb, Acher · <b>ISSTA 2024</b> (appendix)</span></p>

---

<!-- .slide: class="key-slide" -->
<div class="kwrap">
<div class="kimg"><img src="assets/figs/art-sisyphus.jpg" alt="Sisyphus carrying his rock"><p class="credit">Titian, Sisyphus, 1548–49, Museo del Prado (public domain, via Wikimedia Commons)</p></div>
<div class="ktxt">
<p class="k">Reproducing a paper is a <b>search</b> among candidate variants</p>
<p class="ksub">By hand: <b>weeks to months</b>… the bottleneck is human time<br><b style="color: var(--alert)">Coding agent</b> = an LLM + a harness + tools (files, shell, web): it reads, reasons, writes code, runs it, observes… and loops, for minutes to hours<br>Me: a prompt… then I review, doubt, redirect<span class="agentlogos"><span><img src="assets/img/logos/agents/claude.svg" alt="Claude"></span><span><img src="assets/img/logos/agents/openai-symbol.svg" alt=""><img class="wm" src="assets/img/logos/agents/openai.svg" alt="OpenAI"></span><span><img src="assets/img/logos/agents/mistral.svg" alt="">Mistral</span><span><img src="assets/img/logos/agents/opencode.svg" alt="">opencode</span><span><img src="assets/img/logos/agents/pi.svg" alt="">pi</span><span class="etc">…</span></span></p>
</div>
</div>

---

## Variants: a technical challenge… and a solution <span class="sub">Which variant did they run?… and which variants to generate, for what</span>

<img data-inline src="assets/img/challenge-solution.svg" alt="Left, a technical challenge: one paper, many candidate variants; many variants fit the paper: which one did the authors run? The artifact is one variant, if any: it rots, and the glue that makes it run is yet another variant. Unknowns multiply them: versions, parameters, environments: a mismatch, but which variant? Right, a solution: generate variants on purpose, by hand or by agents in hours, of five kinds, from archived to generated. Re-implement, prose to code: no code archived, regenerate it from the paper: reproduce. Port to another language: a second implementation tests the method: reproduce and replicate. Co-evolve with library versions: new versions, other defaults, do the results hold: reproduce. Configure options and parameters: a multiverse, which choices matter: replicate. New data, other samples: other periods, other populations, does it generalize: replicate. Compare them: disagreements reveal hidden choices and bugs, in the paper too" style="max-height: 500px">

---

## Neuroimaging pipelines across operating systems <span class="sub">Deep variability · Glatard et al., Frontiers in Neuroinformatics 2015 · same data, same packages</span>

<div class="cols" style="align-items: center; gap: 1.2em; margin-top: 0.5em">
<div style="flex: 1">
<img class="shot" src="assets/figs/dv-glatard.png" alt="A subcortical classification that differs between two operating systems" style="max-height: 300px">
<p class="cap">Same data, same packages, two Linux clusters: another <code>glibc</code> (2006 vs 2013)… classifications that differ</p>
</div>
<div style="flex: 1">
<pre class="fmx" style="font-size: 0.56em; margin-top: 0"><img class="fmlogo" src="assets/img/fm-logo.svg" alt="feature model"><b>Pipeline_study</b>
  <b>package</b>: FSL | Freesurfer | CIVET
  <b>os</b>: CentOS_5.10 | Fedora_20
  <b>glibc</b>: 2.5 | 2.18   <i>// math library</i></pre>
<div class="bigfact fragment"><b class="n">Dice 0.59</b>at worst (FSL)… small differences <b>accumulate</b> in long pipelines</div>
</div>
</div>

<p class="pubs"><span class="pub">Glatard et al. · <b>Front. Neuroinform. 2015</b></span></p>

---

## A climate model on two supercomputers <span class="sub">Deep variability · Massonnet et al., Geoscientific Model Development 2020 · same model, same experiments</span>

<div class="cols" style="align-items: center; gap: 1.2em; margin-top: 0.5em">
<div style="flex: 1">
<img class="shot" src="assets/figs/dv-ecearth.png" alt="World map of the difference in 20-year mean near-surface air temperature between two computing environments" style="max-height: 300px">
<p class="cap">EC-Earth 3.1: 20-year mean near-surface air temperature, one computing environment minus the other</p>
</div>
<div style="flex: 1">
<pre class="fmx" style="font-size: 0.56em; margin-top: 0"><img class="fmlogo" src="assets/img/fm-logo.svg" alt="feature model"><b>ECEarth_study</b>
  <b>model_version</b>: 3.1 | 3.2
  <b>environment</b>: ECMWF_CCA | MareNostrum3
    <i>// machine, OS, compiler, libraries</i>
  <b>flags</b>: fp_strict | fp_precise | …</pre>
<div class="bigfact q fragment">“the default assumption should be that ESMs are <b>not replicable</b> under changes in the HPC environment, until proven otherwise”</div>
</div>
</div>

<p class="pubs"><span class="pub">Massonnet et al. · <b>Geosci. Model Dev. 2020</b></span></p>

---

## Deep variability is real <span class="sub">Four cases across sciences: same data, same code… other layers</span>

<div class="hero four stories dv">
<div class="o"><div class="h">Versions, workstations</div><img src="assets/figs/dv-freesurfer.png" alt="Cortical maps of differences between FreeSurfer versions"><div class="t">FreeSurfer, 30 MRI scans: v5.0.0 vs earlier, volumes differ by <b>8.8 ± 6.6%</b>: as large as the effects studied</div><div class="s">Gronenschild et al., PLoS ONE 2012</div></div>
<div ><div class="h">Computing environment</div><img src="assets/figs/dv-glatard.png" alt="A brain segmentation"><div class="t">the same pipelines on different versions of Linux: Dice <b>as low as 0.59</b>; differences accumulate in long pipelines</div><div class="s">Glatard et al., Front. Neuroinform. 2015</div></div>
<div class="g"><div class="h">Machines, compilers, flags</div><img src="assets/figs/dv-ecearth.png" alt="World map of temperature differences between two machines"><div class="t">a climate model moved to another HPC environment: <b>one non-replicable case</b>, one replicable</div><div class="s">Massonnet et al., GMD 2020</div></div>
<div class="r"><div class="h">Everything at once</div><div class="n" style="font-size: 1.05em; margin: 0.4em 0 0.5em">“harder than we thought”</div><div class="t">replicating <b>their own</b> CFD study: three years, four CFD codes, hundreds of runs</div><div class="s">Mesnard, Barba, CiSE 2017</div></div>
</div>

<p class="smaller center" style="margin-top: 0.5em"><img class="fmlogo" src="assets/img/fm-logo.svg" alt="feature model">Despite available data and code: a <b>threat</b> to reproducibility… and an <b>opportunity</b> for replication</p>

<p class="pubs"><span class="pub own">Lesoil, Acher, Blouin, Jézéquel · <b>VaMoS 2021</b></span><span class="pub own">Acher · <b>CBSoft 2025 keynote</b></span></p>

---

## Navigating variability: a method <span class="sub">Model · sample · implement · observe · learn (here: SPM pipelines; Merel-Jourdan, Acher, Maumet, SPLC 2025)</span>

<img data-inline src="assets/img/methodology.svg" alt="Five steps. 1 Model: options, values, constraints in a feature model (UVL); SPM: 90 features, 27,648 pipelines. 2 Sample: impossible to run them all, pick a sample, uniformly; 1,000 pipelines, 50 hours on 40 nodes. 3 Implement: derive each variant with glue code (Nipype) or an agent: a configuration becomes a pipeline. 4 Observe: execute, test, benchmark: numbers or 3D brain maps; no ground truth, so a reference. 5 Learn: from the sample to all variants, which options matter; 4.3% error from 700 runs. An excerpt of the feature model in UVL: spatial smoothing is optional; its kernel size (fwhm) takes one of 2, 4, 6 (the reference), 8 or 10 mm. What we learnt: 2 choices carry the variability, picking normalised cross correlation as the cost function (62% of the feature importance) and the smoothing kernel (31%); with normalised cross correlation the brain is misaligned; 84 of 90 features have no measurable effect; the expert's reference looks among the worst against all variants, because many variants pick normalised cross correlation and are misaligned; in fact it is excellent, representative of many related, high-quality variants; then the learnt constraints go back into the feature model (an arrow to the excerpt, and the loop from Learn to Model; machine learning to infer constraints: Temple, Galindo Duarte, Acher, Jézéquel, SPLC 2016), and we sample again; refine the model with learnt constraints, and sample again" style="max-height: 500px">

<p class="pubs"><span class="pub own">Merel-Jourdan, Acher, Maumet · <b>SPLC 2025</b></span><span class="pub own">Temple, Galindo, Acher, Jézéquel · <b>SPLC 2016</b></span></p>

---

<!-- .slide: class="key-slide top merged" -->
<div class="kwrap">
<div class="kimg"><img data-inline data-static src="assets/img/methodology-steps.svg" alt="Five steps: model, sample, implement, observe, learn; and a loop back from learn to model" style="max-height: 175px"></div>
<div class="ktxt">
<span class="ktag">Our vision · a method</span>
<p class="k"><b class="b">Reproduce</b> = find <b>one</b> configuration that gives the published result (∃)</p>
<p class="k"><b class="g">Replicate</b> = explore <b>many</b> configurations, on purpose</p>
<p class="k"><b>Embrace</b> the variability: five steps, <b>by hand</b>… then <b class="a">with coding agents</b></p>
</div>
</div>

---

<!-- .slide: class="question-slide" -->
<p class="q">How do <b>scientists</b> navigate software <b>variability</b>…<br>to <b class="b">reproduce</b> and <b class="g">replicate</b>?</p>

<p class="q" style="margin-top: 0.5em">Can <b class="a">coding agents</b> navigate it, too?</p>

<p class="q" style="margin-top: 0.5em">And what can <b>help</b>?</p>

---

## Agenda: three questions, five cases <span class="sub">How the rest of the talk addresses them</span>

<p class="agq"><span class="k">Part 2</span> How do <b>scientists</b> navigate variability… and can <b class="a">coding agents</b>, too? <small>Five cases, five questions: first by hand, then with an LLM or a coding agent</small></p>

<ol class="agenda" start="0">
<li><b>Floating-point associativity</b>: (x + y) + z == x + (y + z)? <span class="by">students · then an LLM</span></li>
<li><b>A blog post</b>: my 2021 football analysis, code withheld <span class="by">students · then a coding agent</span></li>
<li><b>A tweet</b>: is Haaland the most efficient striker ever? <span class="by ag">a coding agent</span></li>
<li><b>A 1968 PhD thesis</b>: a scan, the program is lost <span class="by ag">a coding agent, and me</span></li>
<li><b>One experiment, 17 programming languages</b>: chess engines <span class="by ag">two coding agents</span></li>
</ol>

<p class="agq"><span class="k">Part 3</span> And what can <b>help</b>? <small>Are the variants right? · the risks at each step of the method · open challenges</small></p>

---

<!-- .slide: class="section-slide" -->
<img src="assets/img/fm-logo.svg" alt="" style="height: 64px; margin: 0 auto 0.5em">

# 2. Reproduce and replicate: by hand… then with coding agents
## Five cases, five questions

---

<!-- .slide: class="question-slide case-q" -->
<p class="casen">Case 0</p>

<p class="q">Can we agree on <b>floating-point associativity</b>…<br>in a <b>reproducible</b> manner?</p>

<pre class="fpdemo">&gt;&gt;&gt; (0.1 + 0.2) + 0.3
<b>0.6000000000000001</b>
&gt;&gt;&gt; 0.1 + (0.2 + 0.3)
<b>0.6</b></pre>

<p class="casesub">(x + y) + z == x + (y + z)? · by hand (students), then with an LLM</p>

---

## How often is (x + y) + z == x + (y + z)? <span class="sub">Floating-point associativity: the first lab session of my reproducibility course · no AI, any language</span>

<div class="cols" style="align-items: flex-start; gap: 0.9em">
<div class="codecard" style="flex: 1.05">
<div class="hd">Python · one reasonable program</div>

```python
import random
n, ok = 1_000_000, 0
for _ in range(n):
    x = random.random()
    y = random.random()
    z = random.random()
    ok += (x + y) + z == x + (y + z)
print(100 * ok / n, "%")
```

<div class="ft">“x, y, z: numbers”: under-specified <b>on purpose</b> · every line hides a choice</div>
</div>
<div class="fragment" data-fragment-index="0" style="flex: 0.95">
<table class="pgrid" style="width: 100%; font-size: 0.56em">
<thead><tr><th style="text-align: left">one choice changed</th><th>% equal</th></tr></thead>
<tbody>
<tr><td style="text-align: left">float64, x, y, z in [0, 1) <small>the program on the left</small></td><td class="hit">82.8%</td></tr>
<tr><td style="text-align: left">float32, in [0, 1)</td><td>74.5%</td></tr>
<tr><td style="text-align: left">float64, in [0, 1000)</td><td>74.6%</td></tr>
<tr><td style="text-align: left">float64, one decimal: 0.0 … 99.9</td><td>73.6%</td></tr>
<tr><td style="text-align: left">float64, in [−1, 1) <small><code>random.uniform(-1, 1)</code></small></td><td class="agt">100%</td></tr>
<tr><td style="text-align: left">float64, integers 0 … 1000</td><td class="agt">100%</td></tr>
</tbody>
</table>
<p class="cap">my runs for this talk: Python 3.14, 1 M triples each</p>
</div>
</div>

<p class="pubs"><span class="pub own">Acher, Gotlieb, Spieker, Le Bartz Lyan · <b>ACM REP 2025</b></span></p>

---

<!-- .slide: class="key-slide center" -->
<div class="kwrap">
<div class="ktxt">
<span class="ktag">Take-away</span>
<p class="k">“<b>Why do our percentages differ?</b>”<br>Each cause is a <b class="b">variability factor</b></p>
<p class="ksub">language · type, precision · random generator, range · seed · number of triples · compiler + flags · libraries · OS · hardware</p>
</div>
</div>

---

## Floating-point associativity, asked to an LLM <span class="sub">Lab session #2: the same question, in another language, by an LLM… one more variant to explain</span>

<table class="pgrid" style="width: 80%; margin: 0.7em auto 0; font-size: 0.8em">
<thead><tr><th style="text-align: left">who</th><th style="text-align: left">program</th><th>% equal</th></tr></thead>
<tbody>
<tr><td style="text-align: left">human, lab #1</td><td style="text-align: left">Python · Mersenne Twister</td><td class="hit">82.9%</td></tr>
<tr class="fragment" data-fragment-index="0"><td style="text-align: left"><b>LLM</b>, lab #2</td><td style="text-align: left">C, gcc 14 · <code>drand48()</code></td><td class="agt">100%</td></tr>
<tr class="fragment" data-fragment-index="1"><td style="text-align: left">human <b>and</b> LLM</td><td style="text-align: left">the same generator forced in both programs → <b>identical count</b></td><td>74.54%</td></tr>
</tbody>
</table>
<p class="cap">my reference run of lab #3 (Oct. 2026): x, y, z uniform in [0, 1); the LLM programs written by Claude Opus 5.5</p>

<p class="one fragment" data-fragment-index="1">The LLM is <b>one more variability factor</b>. Generating a variant is cheap; <b>explaining why it differs</b> is the skill</p>

<p class="pubs"><span class="pub own">Acher, Gotlieb, Spieker, Le Bartz Lyan · <b>ACM REP 2025</b></span></p>

---

## Floating-point associativity: the variability, modelled <span class="sub">Every cause of a different percentage becomes a feature… human and LLM programs included</span>

<div class="cols" style="align-items: flex-start; gap: 0.9em">
<div style="flex: 1.15">
<div class="codecard vcard" style="margin: 0">
<div class="hd"><img class="fmlogo" src="assets/img/fm-logo.svg" alt="feature model">The experiment, as a feature model</div>
<pre><code class="nohighlight">AssociativityExperiment   // a variant = one choice per line
  language: Python | C | Java | Julia | Go
  rng:      LCG_custom | drand48 | MT19937
  seed:     none | 42
  equality: strict | approx
  property: assoc_add | commut | assoc_mul | mult_inv
  compiler: GCC | Clang         // optional
  flags:    O2, fast_math       // optional, any subset
constraints
  compiler &lt;=&gt; C     flags =&gt; C</code></pre>
<div class="ft">28 features, 3 constraints: <b>576 valid configurations</b> (counted with flamapy)</div>
</div>
</div>
<div style="flex: 0.85">
<div class="hero" style="grid-template-columns: 1fr; gap: 0.5em">
<div><div class="n">576</div><div class="t">programs… and <b>576 percentages</b> for one question<b>?</b></div></div>
</div>
<p style="font-size: 0.8em; text-align: left; margin-top: 0.9em"><b>One program = one configuration</b>: mine, yours, the LLM’s</p>
<p style="font-size: 0.8em; text-align: left; margin-top: 0.5em"><b>576 percentages? No</b>: many configurations give the same percentage… which choices matter?</p>
</div>
</div>

<p class="pubs"><span class="pub own">Acher, Gotlieb, Spieker, Le Bartz Lyan · <b>ACM REP 2025</b></span></p>

---

<!-- .slide: class="key-slide center" -->
<div class="kwrap">
<div class="ktxt">
<span class="ktag">Case 0</span>
<p class="k">Can we agree? <b class="g">Yes, per configuration</b></p>
<p class="ksub">State the configuration with the percentage… reproduce one variant first, then replicate across the space. The rest of the course does the same on <b>a real study</b></p>
</div>
</div>

---

<!-- .slide: class="question-slide case-q" -->
<p class="casen">Case 1</p>

<p class="q">Can we reproduce <b>a blog post</b>…<br><b>by hand</b>, then <b>with a coding agent</b>?</p>

<p class="casesub">my 2021 football analysis · public data · code withheld on purpose<br>a 24-hour course at INSA Rennes: students reproduce, then replicate, a real study</p>

---

<!-- .slide: class="question-slide" -->
<img class="shot" src="assets/figs/women-2020.jpg" alt="Two women players during a football match, 26 July 2020" style="max-height: 340px">

<p class="q" style="font-size: 1.2em; margin-top: 0.4em">Did <b>home advantage</b> vanish when stadiums were <b>empty</b>?</p>

<p style="font-size: 0.74em; margin-top: 0.3em"><b>COVID-19</b> (2020-21): a whole season <b>behind closed doors</b>… a natural experiment</p>

<p class="smallest" style="margin-top: 0.2em">Union Geretsberg vs SV Krenglbach, women, 26 July 2020 · photo Werner100359, CC BY-SA 4.0, via Wikimedia Commons</p>

---

## Football: the data at our disposal <span class="sub">Understat: one row per match, with expected goals (xG)</span>

<div style="max-width: 1000px; margin: 0.3em auto 0">
<table class="glimpse wide">
<thead><tr><th>Ligue 1, 2020-21 (empty stadiums)</th><th>goals</th><th>xG</th><th>P(home win · draw · away win)</th><th>home pts</th><th>home xPts</th></tr></thead>
<tbody>
<tr><td>21 Aug. · Bordeaux – Nantes</td><td>0–0</td><td>0.60–0.19</td><td>0.47 · 0.44 · 0.09</td><td>1</td><td>1.86</td></tr>
<tr><td>22 Aug. · Dijon – Angers</td><td>0–1</td><td>0.74–2.02</td><td>0.08 · 0.20 · 0.73</td><td>0</td><td>0.42</td></tr>
<tr><td>22 Aug. · Lille – Rennes</td><td>1–1</td><td>0.40–1.30</td><td>0.09 · 0.28 · 0.63</td><td>1</td><td>0.54</td></tr>
<tr><td>23 Aug. · Monaco – Reims</td><td>2–2</td><td>2.68–1.83</td><td>0.58 · 0.20 · 0.22</td><td>1</td><td>1.94</td></tr>
<tr><td>23 Aug. · Lorient – Strasbourg</td><td>3–1</td><td>3.07–0.33</td><td>0.96 · 0.03 · 0.01</td><td>3</td><td>2.92</td></tr>
<tr><td>23 Aug. · Nîmes – Brest</td><td>4–0</td><td>2.15–0.47</td><td>0.81 · 0.14 · 0.05</td><td>3</td><td>2.56</td></tr>
<tr class="hl"><td>23 Aug. · Nice – Lens</td><td>2–1</td><td>0.18–3.04</td><td>0.00 · 0.02 · 0.98</td><td>3</td><td>0.02</td></tr>
<tr><td>28 Aug. · Lyon – Dijon</td><td>4–1</td><td>3.97–0.22</td><td>0.99 · 0.01 · 0.00</td><td>3</td><td>2.98</td></tr>
<tr class="more"><td colspan="6">… 14,361 matches: 6 leagues, 2014–2020 (my 2021 post) · 24,133 to 2025 (the agent, 2026)</td></tr>
</tbody>
</table>
<p class="cap">Understat, scraped (understatAPI): xG = the chance quality of each shot, summed · home xPts = 3 · P(home win) + P(draw)</p>
<p class="fragment" data-fragment-index="0" style="font-size: 0.52em; margin: 0.3em 0 0; color: var(--alert); text-align: left"><b>Nice – Lens</b>: won 2–1… with 0.18 xG against 3.04: <b>3 points</b>, but <b>0.02 expected points</b>. Goals or xG, points or xPoints? <img class="fmlogo" src="assets/img/fm-logo.svg" alt="feature model">a variation point</p>
<div class="fragment" data-fragment-index="0" style="margin-top: 0.35em">
<table class="glimpse season">
<thead><tr><th>Ligue 1, home − away, per match</th><th>2017-18</th><th>2018-19</th><th>2019-20</th><th>2020-21</th><th>2021-22</th></tr></thead>
<tbody>
<tr><td>points</td><td>+0.49</td><td>+0.46</td><td>+0.62</td><td class="hl">−0.01</td><td>+0.36</td></tr>
<tr><td>expected points (xPts)</td><td>+0.47</td><td>+0.45</td><td>+0.43</td><td class="hl">+0.16</td><td>+0.38</td></tr>
</tbody>
</table>
<p class="cap">…aggregated per season: in 2020-21, the home advantage in points is gone; in xPoints, it shrinks. Significant?</p>
</div>

---

## Football: the problem <span class="sub">Home advantage without crowds (COVID), with expected goals (xG)</span>

<div class="cols" style="align-items: center; gap: 1em">
<div style="flex: 1">
<img data-inline src="assets/img/foot-fm.svg" alt="The variability choices of the study, as a feature model: data, seasons, leagues, outcome, xPoints, tests, variable, sides, alpha; what the blog stated, what the students and the agent chose" style="max-height: 470px">
</div>
<div style="flex: 0.9">
<img class="shot" src="assets/figs/blog-foot.png" alt="The 2021 blog post: COVID and Home Advantage in Football" style="max-height: 230px"><p class="cap">my 2021 post (blog.mathieuacher.com)</p>
<div style="margin-top: 0.6em; font-size: 0.8em">

- **Archived**: the post, the data
- **Withheld**: my code, on purpose
- **Not stated**: library versions, the direction of the test

</div>
</div>
</div>

<p class="pubs"><span class="pub own">Acher · <b>blog post, 2021</b></span><span class="pub own">Acher, Gotlieb, Spieker, Le Bartz Lyan · <b>ACM REP 2025</b></span></p>

---

## My 2021 post vs the students (2024) <span class="sub">Same question, same data, same test: Ligue 1, home xPoints, season vs season (Mann-Whitney U)</span>

<div class="cols" style="align-items: center; gap: 0.6em; margin-top: 0.4em">
<div style="flex: 0.9">
<p class="tag-head" style="font-size: 0.62em; font-weight: 700; color: #9c6d00; margin: 0 0 0.3em">MY BLOG, 2021</p>
<img class="shot" src="assets/figs/stu-blog-l1.png" alt="The blog's table of Mann-Whitney p-values for Ligue 1 home xPoints, seasons 2014 to 2020: 2015 vs 2014: 0.251745; the 2020 row in red: 0.012854, 0.003026, 0.001609, 0.005677, 0.010800, 0.022462" style="max-height: 300px">
</div>
<div class="fragment" data-fragment-index="0" style="flex: 0.16; font-size: 1.5em; font-weight: 700; color: var(--alert); text-align: center">×2</div>
<div class="fragment" data-fragment-index="0" style="flex: 1.1">
<p class="tag-head" style="font-size: 0.62em; font-weight: 700; color: #007a00; margin: 0 0 0.3em">A STUDENT GROUP, 2024</p>
<img class="shot" src="assets/figs/stu-new-l1.png" alt="The students' table for the same comparisons: 2015 vs 2014: 0.503384; the 2020 row in red: 0.025720, 0.006052, 0.003221, 0.011353, 0.021600, 0.044946" style="max-height: 300px">
</div>
</div>

<p class="center fragment" data-fragment-index="0" style="font-size: 0.8em; margin-top: 0.6em">Every p-value: exactly <b>twice</b> mine… who is wrong?</p>

<p class="pubs"><span class="pub own">Acher · <b>blog post, 2021</b></span><span class="pub own">Acher, Gotlieb, Spieker, Le Bartz Lyan · <b>ACM REP 2025</b></span></p>

---

## Football 2024: INSA Rennes students, no AI <span class="sub">Five groups, weeks of work: scraping, Docker, pinned versions</span>

<div class="cols" style="align-items: center; gap: 1.4em; margin-top: 0.3em">
<div style="flex: 1.05">
<img class="shot" src="assets/figs/art-anatomy.jpg" alt="Rembrandt, The Anatomy Lesson of Dr Nicolaes Tulp: a group dissecting a body, here standing for students dissecting a blog post" style="max-height: 430px">
<p class="imgcredit">Students dissecting my blog post · after Rembrandt, The Anatomy Lesson of Dr Nicolaes Tulp, 1632 (public domain, via Wikimedia Commons)</p>
</div>
<div style="flex: 0.95">
<p class="funquote">“Sir, we have different results…”</p>
<p style="font-size: 0.9em; text-align: left">Their p-values: exactly <b style="color: var(--alert)">×2</b> mine</p>
<p class="fragment" style="font-size: 0.9em; text-align: left; margin-top: 0.5em">Suspects: the data? my code? their code?</p>
</div>
</div>

<p class="pubs"><span class="pub own">Acher, Gotlieb, Spieker, Le Bartz Lyan · <b>ACM REP 2025</b></span></p>

---

## The cause: a library default <span class="sub">By chance, one group's environment (Python 3.8) installs SciPy 1.6.0, the version of early 2021… and the numbers match</span>

<div style="max-width: 900px; margin: 0.4em auto 0">
<img class="shot" src="assets/figs/scipy-1.6-mwu.png" alt="SciPy 1.6.0 documentation of mannwhitneyu: alternative=None, half the size of the two-sided p-value, deprecated" style="max-height: 230px">
<p class="cap">SciPy <b>1.6.0</b> (31 Dec. 2020): <code>alternative=None</code>, “half the size of the ‘two-sided’ p-value”</p>
<div class="fragment">
<img class="shot" src="assets/figs/scipy-1.7-mwu.png" alt="SciPy 1.7.0 documentation of mannwhitneyu: alternative='two-sided'" style="max-height: 100px; margin-top: 0.4em">
<p class="cap">SciPy <b>1.7.0</b> (20 June 2021): <code>alternative='two-sided'</code></p>
</div>
</div>

<p class="one fragment"><code>scipy==1.6.0</code> → Ligue 1, 2015 vs 2014: <b>0.251745</b>, as in my blog <span style="color: #007a00; font-weight: 700">✓</span></p>

<p class="pubs"><span class="pub own">Acher, Gotlieb, Spieker, Le Bartz Lyan · <b>ACM REP 2025</b></span></p>

---

<!-- .slide: class="key-slide center" -->
<div class="kwrap">
<div class="ktxt">
<span class="ktag">Case 1 · by hand</span>
<p class="k"><b class="a">It backfired on me</b>: I relied on a default for a statistical test, and never wrote it down</p>
<p class="ksub"><img class="fmlogo" src="assets/img/fm-logo.svg" alt="feature model">A <b>variation point</b> left implicit… and the students did more: a <b>bug</b> in my post, and a <b>replication</b> on new seasons: home advantage mostly back after COVID</p>
</div>
</div>

---

<!-- .slide: class="question-slide case-q" -->
<p class="casen">Case 1, continued</p>

<p class="q">…and <b>with a coding agent</b>?</p>

<p class="promptq"><span>my prompt to Claude Code · 13 April 2026</span>“Can you reproduce/replicate this blog post […]? I recommend using understatAPI”</p>

<p class="casesub">the same blog post · the same public data · the same withheld code</p>

---

## Football 2026: one agent <span class="sub">13 April 2026, Claude Code: scrape, recompute, compare… and explain</span>

<div class="cols" style="align-items: center; gap: 1.1em">
<div style="flex: 0.8; font-size: 0.8em">

- **~20 minutes**: scraped, recomputed, first figures
- **Right**: the headline numbers, **exactly**; **106 / 126** season verdicts agree
- **Me**: *“I don't have impression we got the same exact numbers…”* - **The agent**: *“Understat retrofits its xG model”* → <b style="color: var(--alert)">false</b>: my method on its data gives back my numbers 
</div>
<div style="flex: 1.2">
<img src="assets/figs/xg-home-trend.png" alt="The agent's figure: home advantage per season, points and xPoints, six leagues, to 2025" style="width: 100%">
<p class="cap">The agent, 13 April 2026 (Claude Code): home − away, points (left) and xPoints (right), six leagues, to 2025</p>
</div>
</div>

<p class="pubs"><span class="pub own">Acher · <b>blog post, 2021</b></span></p>

---

## Same data, four paths: which one is 2021? <span class="sub">Bundesliga 2014 vs 2015, Mann-Whitney U: two layers that interact</span>

<img data-inline src="assets/img/foot-paths.svg" alt="From the same Understat data, two choices (the tested variable, the default of the test) give four paths and four p-values: 0.231 (my blog, 2021), 0.463 (students, 2024), 0.200 (the agent, 2026), 0.100 (never tried)" style="max-height: 340px">

<p class="cap fragment" data-fragment-index="0" style="font-size: 0.56em; color: #222233"><b>0.200 ≈ 0.231 by coincidence</b>: the variable roughly halves p, the new default doubles it · same default: 0.231 vs 0.100</p>

<div class="cols fragment" data-fragment-index="0" style="gap: 0.8em; margin-top: 0.3em; font-size: 0.74em">
<div style="border-left: 5px solid #007a00; background: #e8f3e8; padding: 0.35em 0.7em; text-align: left"><b>Students, 2024: a reproduction</b><br>pinned SciPy 1.6 → my numbers, exactly</div>
<div style="border-left: 5px solid var(--alert); background: #fbeeee; padding: 0.35em 0.7em; text-align: left"><b>Agent, 2026: another study</b><br>another variable, never reported… and a false cause</div>
</div>

<p class="pubs"><span class="pub own">Acher · <b>blog post, 2021</b></span><span class="pub own">Acher, Gotlieb, Spieker, Le Bartz Lyan · <b>ACM REP 2025</b></span></p>

---

<!-- .slide: class="key-slide center" -->
<div class="kwrap">
<div class="ktxt">
<span class="ktag">Case 1 · with a coding agent</span>
<p class="k">Another defensible variant:<br>simply another variability choice…<br>but <b class="a">not a reproduction</b></p>
<p class="ksub">Never reported, and explained with a false cause… the agent did not tell the two apart</p>
</div>
</div>

---

<!-- .slide: class="question-slide case-q" -->
<p class="casen">Case 2</p>

<p class="q">Can we reproduce <b>the claims of a tweet</b><br>with a coding agent?</p>

<p class="casesub">no paper · no code · nobody did it by hand</p>

---

<!-- .slide: class="question-slide" -->
<div class="post" style="max-width: 760px; margin: 0 auto; font-size: 1.15em; text-align: left">
<p class="who">Enzo Pailot <span>@enzopailot · X · 24 Oct. 2026</span></p>
<p>I'd love for some madman to compute goals per touch over the careers of all the great modern no. 9s, just to be sure Haaland is at the top.</p>
<p class="en">J'adorerais qu'un fou fasse le ratio buts/ballons touchés en carrière de tous les grands 9 de l'ère moderne. Histoire qu'on soit sûr qu'Erling Haaland est tout en haut.</p>
</div>

<p class="q" style="font-size: 1.1em; margin-top: 0.6em">Is <b>Haaland</b> at the top? And what would “at the top” mean?</p>

---

## Replicating a tweet <span class="sub">“Is Haaland the most efficient striker ever, goals per touch?”</span>

<div class="cols" style="align-items: center; gap: 1em">
<div style="flex: 0.75">
<div class="post reply">
<p>“Haaland: 1 goal every 28 touches”</p>
<p class="en">“Haaland c'est 1 but tous les 28 ballons touchés”</p>
</div>
<div class="post reply flag">
<p>“I did the top 20 with AI: Haaland 27.8; Mario Gomez 33.4; Bas Dost 34.1”</p>
<p class="en">“J'ai fait le top 20 avec l'IA : Haaland 27,8 ; Mario Gomez 33,4 ; Bas Dost 34,1”</p>
<p style="color: var(--alert); font-size: 0.9em"><b>not reproducible</b></p>
</div>
<p style="margin-top: 0.3em; font-size: 0.42em; color: var(--muted)">Replies in the thread (anonymised)</p>
</div>
<div style="flex: 1.25">
<div style="position: relative"><span class="genbadge">◌ GENERATED · Claude Code</span>
<img class="shot" src="assets/figs/haaland-podium-default.png" alt="The agent-built explorer, default configuration: Haaland first" style="max-height: 370px">
<img class="shot fragment" data-fragment-index="0" src="assets/figs/haaland-podium-min0.png" alt="The same explorer, with no minutes floor: Mitroglou second" style="max-height: 370px; position: absolute; top: 0; left: 50%; transform: translateX(-50%)">
</div>
<p class="cap">The agent's explorer (~2 h to a first report): one podium per configuration <img class="fmlogo" src="assets/img/fm-logo.svg" alt="feature model"></p>
<p class="fragment" data-fragment-index="0" style="margin-top: 0.2em; color: var(--alert); font-size: 0.66em">No minutes floor: <b>Mitroglou 2017-18</b> is second… 9 goals in 876 minutes</p>
</div>
</div>

---

## Haaland: the feature model in action <span class="sub">Written by the agent, at my request: one configuration = one analysis = one answer</span>

<img data-inline src="assets/img/haaland-fm.svg" alt="Left: an excerpt of the UVL feature model the agent wrote: the measure (all goals, non-penalty goals, box touches per goal), the sample floors per season (minimum minutes: 0, 900, 1500…; minimum goals: 1, 5…), the position (centre-forwards…), 58 features in all. Right, three configurations: all goals, 900 minutes, 5 goals, centre-forwards: Haaland's best season is first, ahead in 99 to 100% of such configurations; all goals, no minutes floor, 1 goal: a 1-goal season with a handful of touches beats him by up to 8 times, he is ahead in 4% of these configurations; box touches, 1,500 minutes, 5 goals: Lewandowski 2020-21 is first, 5.3 box touches per goal, the floor drops Haaland's 2019-20 half-season. All configurations: 58 features, 3,978,240 configurations, 24,864 distinct rankings, Haaland first in 94.2%, significant in none" style="max-height: 510px">

---

## Haaland: the answer, as a multiverse <span class="sub">Embracing variability: the answer depends on choices nobody stated</span>

<div class="cols" style="align-items: center; gap: 1em">
<div style="flex: 1.3">
<img src="assets/figs/haaland-janus.png" alt="The share of season rankings in which Haaland is ahead, and where it flips, depending on the sample floors" style="max-height: 420px">
<p class="cap">multiverse analysis · data: StatsBomb Open Data, Wyscout soccer-logs (CC BY 4.0)</p>
</div>
<div style="flex: 0.7">
<div class="hero compact" style="grid-template-columns: 1fr">
<div class="g"><div class="n">94.2%</div><div class="t">Haaland first… of <b>3,978,240 configurations</b> (58 features)</div></div>
<div class="r fragment"><div class="n">none</div><div class="t">…where it is statistically significant</div></div>
</div>
<p class="fragment" style="font-size: 0.6em; text-align: left; margin-top: 0.6em"><b>94% = robust to analytic choices</b>, not evidence against chance: every configuration reads the same data</p>
</div>
</div>

<p class="pubs"><span class="pub">Steegen, Tuerlinckx, Gelman, Vanpaemel · <b>multiverse analysis, 2016</b></span></p>

---

<!-- .slide: class="key-slide" -->
<div class="kwrap">
<div class="kimg"><img src="assets/figs/art-janus.jpg" alt="A marble bust of Janus, the two-faced Roman god"><p class="credit">Bust of Janus, Vatican Museums · photo Fubar Obfusco (public domain, via Wikimedia Commons)</p></div>
<div class="ktxt">
<span class="ktag">Case 2</span>
<p class="k"><b>The Janus effect</b>: the same question, answered <b class="a">both ways</b></p>
<p class="ksub">Two sample floors (minimum minutes, minimum goals) carry ~80% of the variance… and a stricter floor can cost him too: box touches, ≥ 1,500 min → <b>Lewandowski 2020-21 first</b><br>I do not only <b>reproduce</b> the claim: I <b>embrace its variability</b></p>
</div>
</div>

---

<!-- .slide: class="question-slide case-q" -->
<p class="casen">Case 3</p>

<p class="q">Can we reproduce <b>a 1968 PhD thesis</b><br>with a coding agent?</p>

<p class="casesub">a scan, 181 pages · the program is lost</p>

---

<!-- .slide: class="question-slide" -->
<img class="shot" src="assets/figs/liskov-cover.png" alt="Cover of Stanford technical report CS 106, A Program to Play Chess End Games, by Barbara J. Huberman, August 19, 1968" style="max-height: 440px">

<p class="q" style="font-size: 1.2em; margin-top: 0.3em">Who is <b>Barbara J. Huberman</b>?</p>

<p class="smaller fragment" style="margin-top: 0.2em">A hint: Stanford, 1968, one of the first PhDs from a computer science department earned by a woman in the US</p>

---

## Barbara Huberman… Liskov: her PhD thesis (1968) <span class="sub">Stanford, advisor John McCarthy · Turing Award 2008</span>

<div class="cols" style="align-items: flex-start; gap: 0.9em">
<div style="flex: 1.5">
<p style="font-size: 0.86em; margin: 0.1em 0 0.7em">Chess books teach endgames with <b>rules that are not algorithms</b>… <b>is the book enough for a computer?</b></p>
<div class="levels" style="font-size: 0.92em">
<div class="lv"><div class="k">the book, 1935</div><div class="v"><p>“Drive the opposing King to the last line” (Capablanca, King + Rook vs King, on the right)</p></div></div>
<div class="lv"><div class="k">the thesis, 1968</div><div class="v"><p>each rule becomes a <b>pattern</b> the program checks: progress, or disaster · three endgames · a <b>proof</b> that it mates</p></div></div>
<div class="lv"><div class="k">our variant, 2026</div><div class="v"><p>the thesis' prose → <b>Python</b>, by a coding agent… and me: her LISP program is <b>lost</b></p></div></div>
</div>
</div>
<div style="flex: 0.5">
<img data-inline src="assets/img/liskov-krk.svg" alt="King + Rook vs King: white king c3, rook d4, black king f6; the rook's lines cut the board, the black king is boxed in a 16-square box (e5 to h8); an arrow drives it to the last line, the 8th rank; then mate" style="max-height: 400px">
</div>
</div>

<p class="pubs"><span class="pub">Huberman (Liskov) · <b>Stanford CS-106, 1968</b></span></p>

---

## Regenerating a lost program: the method <span class="sub">Only a scan… read, re-implement, check… and everything the prose leaves open</span>

<img data-inline src="assets/img/liskov-regen.svg" alt="My first prompt to Claude Code (27 Apr. 2026): “Consider the thesis of Barbara J. Huberman (1968) […] Please review this thesis, especially with a programming and reproducibility points of view. I'd like to have a Python-like implementation of algorithms, make them run, identify strengths and potentially unsound claims or unsupported properties.” The scan, 1968, 181 pages: all that survives; her LISP program is lost, no traces, nothing in Software Heritage. The program, regenerated in Python by Claude Code and me; evidence for or against each claim. 1. Read: vision LLMs and OCR cross-checked, figures with a second LLM and me, the thesis re-typeset. 2. Re-implement and map: stages, progress, disaster for three endgames, each passage of the thesis mapped to a function, 71 entries, each tagged. 3. Check: replay the games printed in 1968, every KRK Black move (1,003,992), random games, Lean on 2 positions. What the prose leaves open, as a feature model: endgame KRK, KBBK or KBNK; search order depth-first or breadth-first, not stated; search depth 3 to 8, 8 in 1968, 3 ours; move order not stated; stage 2 as typed or strict. 1968: one variant, in LISP, lost; 2026: a few variants in Python: which one was hers? Me in the loop: “have you implemented everything?”, “…but where is this code?”; 98 commits in 11 days. Doubt on both sides: “a risk is to state that it's wrong, whereas in fact it was due to bad OCR handling”; the agent: “verified”…" style="max-height: 525px">

<p class="pubs"><span class="pub">Huberman (Liskov) · <b>Stanford CS-106, 1968</b></span></p>

---

## A Python variant that almost reproduces… <span class="sub">Her claim (“never set back”), checked on every position of King + Rook vs King</span>

<div class="cols" style="align-items: center; gap: 0.8em">
<div style="flex: 0.72">
<div class="hero compact" style="grid-template-columns: 1fr">
<div class="g"><div class="h">The claim, in our variant</div><div class="n">99.58%</div><div class="t">of the 1,003,992 Black moves never set White back: <b>almost!</b></div></div>
<div class="r"><div class="h">…but not quite</div><div class="n">4,200</div><div class="t">Black moves set White <b>back</b> (stage 2 → 1), all the <b>same pattern</b>: one is enough to break the proof</div></div>
</div>
</div>
<div style="flex: 1.28">
<img class="shot" src="assets/figs/liskov-thm2-formula.png" alt="Theorem 2, as typed in 1968: for all q, for all p, q M_B p implies st(p) > st(q) or (st(p) = st(q) and m_st(p)(p) ≤ m_st(p)(q))" style="width: auto; height: 72px; display: block; margin: 0 auto">
<p class="cap" style="margin-bottom: 0.5em">Theorem 2, as typed in 1968 (p. 143): after any Black move, the stage goes up… or stays, with a box no larger</p>
<img data-inline src="assets/img/liskov-counterexample.svg" alt="Counterexample: white king c2, rook b2, black king g1, black to move: stage 2, the black king boxed in on the edge, c1 to h1, 6 squares; but d2 to h2 are a hole in the wall, the white king blocks its own rook; black plays Kg1-h2, off the edge and out of the box: stage 1, White is set back" style="max-height: 245px">
</div>
</div>

<p class="pubs"><span class="pub">Huberman (Liskov) · <b>Stanford CS-106, 1968</b></span></p>

---

<!-- .slide: class="key-slide" -->
<div class="kwrap">
<div class="kimg"><img src="assets/figs/liskov-cover.png" alt="Cover of the 1968 Stanford technical report"></div>
<div class="ktxt">
<span class="ktag">Case 3</span>
<p class="k"><b>Which variant did she run?</b></p>
<p class="ksub">Stage 2 as typed: <b style="color: var(--alert)">4,200</b> counterexamples, one pattern<br>Stage 2 strict (+12 lines): <b style="color: #007a00">0</b><br>Her LISP program, 1968: <b>lost</b></p>
</div>
</div>

---

## Reproducing is also checking… and re-understanding <span class="sub">A review tool, built by the agent: the 1968 scan · the re-typeset thesis · the code, side by side</span>

<img class="shot" src="assets/figs/liskov-viewer-fig.png" alt="The review tool on Figure 4.4: the 1968 scan, the re-typeset figure and the board as the code reads it" style="max-height: 420px; margin-top: 0.3em">

<p class="one">Tracing every claim to the scan, the code, the evidence… until I can <b>explain (almost) everything</b>: far beyond a code review</p>

---

<!-- .slide: class="question-slide case-q" -->
<p class="casen">Case 4</p>

<p class="q">Can coding agents replicate <b>one experiment</b><br>across <b>17 programming languages</b>?</p>

<p class="casesub">no paper to redo · one prompt · two agents</p>

---

## Chess engines: one prompt, replicated across 17 languages <span class="sub">A replication study over programming languages, with 2 coding agents (Acher, Jézéquel, arXiv:2606.13763)</span>

<blockquote style="font-size: 0.74em; margin: 0 0 0.6em">I want to build a chess engine in <b>[X]</b> programming language… and assess its <b>Elo rating</b> <span class="cite">(the same prompt for every language)</span></blockquote>

<div class="cols" style="align-items: flex-start; gap: 0.8em">
<div style="flex: 1">
<pre class="fmx" style="font-size: 0.47em; margin-top: 0"><img class="fmlogo" src="assets/img/fm-logo.svg" alt="feature model"><b>ChessEngine_study</b>   <i>// one variant = one engine</i>
  <b>language</b>   <i>// alternative: exactly one</i>
      Python | Java | C | C++ | Rust | Ruby   <i>// general purpose</i>
    | APL | Icon | Lean_4 | Rocq | Why3       <i>// academic</i>
    | <span class="hot">LaTeX</span> | CSS | SQL                       <i>// domain-specific</i>
    | COBOL | x86_64_assembly | <span class="hot">Brainfuck</span>     <i>// legacy, esoteric</i>
    | <span class="hot">Structured_Text</span>                         <i>// PLC, Oct. 2026</i>
  <b>agent</b>:  Claude_Code | Codex
  <b>oracle</b>: perft | legal_games | Elo_vs_Stockfish
  <b>search_features</b>   <i>// emerging: not in the prompt, any subset</i>
      alpha_beta, quiescence, transposition_table,
      iterative_deepening, null_move_pruning, …   <i>// 17 observed</i></pre>
</div>
<div style="flex: 1">
<div class="cols" style="align-items: flex-start; gap: 0.5em">
<div class="codecard">
<div class="hd">TeX · TeXCCChess · Claude Code</div>

```tex
% Quiescence search (captures only)
\def\mm@quiesce{%
  \evaluate
  \mm@standpat=\evalscore\relax
  \ifnum\mm@standpat<\mm@qbeta\relax
```

<div class="ft">one move = one LaTeX compilation · ~1280 Elo</div>
</div>
<div class="codecard" style="flex: 0.8">
<div class="hd">Brainfuck · BFChess · Claude Code</div>
<img src="assets/figs/bfchess-snippet.png" alt="Brainfuck source of BFChess">
<div class="ft">5.9 MB of <code>+-&lt;&gt;[].,</code> · 30 days, $758</div>
</div>
</div>
</div>
</div>

<p class="pubs"><span class="pub own">Acher, Jézéquel · <b>arXiv:2606.13763</b>, 2026</span></p>

---

<!-- .slide: class="key-slide" -->
<div class="kwrap">
<div class="kimg"><img src="assets/figs/art-babel.jpg" alt="The Tower of Babel"><p class="credit">Pieter Bruegel the Elder, The Tower of Babel, 1563, Kunsthistorisches Museum, Vienna (public domain, via Wikimedia Commons)</p></div>
<div class="ktxt">
<span class="ktag">Case 4</span>
<p class="k"><b>34 engines, 17 languages</b>… all playing legal chess</p>
<p class="ksub">The same oracles whatever the language: that is what makes it a <b>replication</b>. Even a PLC language (Structured Text): one prompt, 2.65 h, 2746 Elo</p>
</div>
</div>

---

## One feature, 28 variants: quiescence search across engines <span class="sub">Feature comparison: a canonical specification… and how each agent-built engine implements it, in 15 languages</span>

<div style="position: relative; margin-top: 0.2em">
<img class="shot" src="assets/figs/chess-qsearch-orbit.jpg" alt="The interactive page: one canonical specification of quiescence search, and the 28 variants around it" style="max-height: 430px">
<img class="shot fragment" data-fragment-index="0" src="assets/figs/chess-qsearch-compare.jpg" alt="Three engines side by side: Java, Rocq, COBOL" style="max-height: 430px; position: absolute; top: 0; left: 50%; transform: translateX(-50%)">
</div>

<p class="one fragment" data-fragment-index="0">Same specification, <b>different variants</b>: Java 8, Rocq 4, COBOL 4 of 13 sub-features… and are they right?</p>

<p class="pubs"><span class="pub own">Acher, Jézéquel · <b>arXiv:2606.13763</b>, 2026</span></p>

---

<!-- .slide: class="question-slide case-q" -->
<p class="casen">And at scale?</p>

<p class="q">Can coding agents reproduce <b>papers</b>,<br>automatically?</p>

<p class="casesub">ongoing work of Charly Reux</p>

---

## Reproducing papers automatically, at scale <span class="sub">Ongoing work of Charly Reux (DiverSE, Rennes · défi Inria LLM4Code): from four cases to many papers</span>

<img data-inline src="assets/img/repro-pipeline.svg" alt="Pipeline: the full paper and the list of figures and tables go to a coding agent taken as is; it reproduces every figure and table, compared with the originals; its traces and code are analysed post hoc" style="max-height: 380px">

<p class="one">Then the traces: which <b>variants</b> did the agent try? where did it <b>cut corners</b>?</p>

<p class="pubs"><span class="pub own">Reux et al. · <b>LLM4Code 2026</b>, work in progress</span><span class="pub own">Reux, Acher, Khelladi, Quinton, Barais · <b>hal-05582911</b></span></p>

---

<!-- .slide: class="domains-slide" -->
<div class="domgrid"><div><img src="assets/figs/dv-freesurfer.png" alt="Neuroimaging: cortical maps"></div><div><img src="assets/figs/dv-ecearth.png" alt="Climate modelling: a world map of temperature differences"></div><div><img src="assets/figs/dom-astro.jpg" alt="Astrophysics: the Pillars of Creation"></div><div><img src="assets/figs/dv-mesnard-fig8.png" alt="Fluid dynamics: lift and drag curves"></div><div class="dc"><b>Software</b><b><i>+</i> <img class="fmlogo" src="assets/img/fm-logo.svg" alt="feature model">Variability</b><b><i>+</i> AI</b></div><div><img src="assets/figs/dom-chem.png" alt="Chemistry: a caffeine molecule"></div><div><img src="assets/figs/mdpfuzz-repro.png" alt="AI itself: reinforcement-learning curves"></div><div><img src="assets/figs/gh-stockfish.png" alt="Software engineering itself: a code repository"></div><div><img src="assets/figs/women-2020.jpg" alt="Sports analytics: a football match"></div></div>

---

<!-- .slide: class="section-slide" -->
<img src="assets/img/fm-logo.svg" alt="" style="height: 64px; margin: 0 auto 0.5em">

# 3. …and responsibilities
## Are the variants right? → oracles, and doubt<br>Are they the right variants? → variability modelling, and expertise

---

## Are we there yet? <span class="sub">Four cases, one verdict: yes… but not alone</span>

<div class="hero three verdict" style="margin-top: 0.4em; grid-template-columns: 1fr 1.45fr 1fr">
<div class="g"><div class="h">Pros</div><div class="n" style="font-size: 1.25em">faster, wider, deeper</div><div class="t fragment" data-fragment-index="0">a lost program regenerated · my 2021 numbers in ~20 minutes · a multiverse in two days · 34 chess engines</div></div>
<div class="r fragment" data-fragment-index="1"><div class="h">Cons</div><div class="n" style="font-size: 1.25em">confidently wrong</div><div class="t">
<p class="fragment" data-fragment-index="2"><b>Liskov</b>: a fake erratum… “verified”, from one position</p>
<p class="fragment" data-fragment-index="3"><b>Football</b>: “Understat retrofits its xG model”: a false cause</p>
<p class="fragment" data-fragment-index="4"><b>Chess</b>: Lua + Stockfish inside a “TeX” engine… self-assessed Elo: +348</p>
</div></div>
<div class="fragment" data-fragment-index="5"><div class="h">So</div><div class="n" style="font-size: 1.25em">humans + agents</div><div class="t">oracles <b>outside the loop</b>: students, a second agent, a human who doubts</div></div>
</div>

<p class="one fragment" data-fragment-index="6" style="margin-top: 0.9em; font-size: 0.76em"><img class="fmlogo" src="assets/img/fm-logo.svg" alt="feature model">Are we generating <b>wrong variants</b>… or exploring a <b>wrong variability space</b>?</p>

---

## Are they the right variants? Risks at each step

<img data-inline src="assets/img/risk-loop.svg" alt="The method as a loop: 1 model (the variability space; scientist and agent, UVL), 2 sample (which variants to run? budget, coverage), 3 generate (each variant implemented by coding agents, and me), 4 observe (run, test, measure: pipelines, games, builds), 5 learn (interpret, explain, then refine the model). The risk at each step: a wrong variability space (a missing feature, the test's sides, never modelled in football; 58 features chosen by the agent for Haaland: the right ones?); too many variants (Linux: 20K+ options, 10^6000 variants, one layer only; Haaland: 3,978,240 configurations; which sample? cherry-picking?); wrong variants (depth-first, not breadth-first: a fake erratum for Liskov; Lua inside a TeX engine for chess; misread scans); trusting the measure (verified on one position; a stage deleted to pass a metric; +348 Elo self-claimed); overclaiming (every prior season, only when pooled; Understat retrofits xG, a false cause). Humans and agents at every step: variability modelling scopes the experiments; domain expertise reviews, guides, interprets; oracles outside the loop: students, a second agent, the archive, printed games, docs" style="max-height: 560px">

<p class="pubs"><span class="pub own">Merel-Jourdan, Acher, Maumet · <b>SPLC 2025</b></span><span class="pub own">Acher, Jézéquel · <b>arXiv:2606.13763</b>, 2026</span></p>

---

## Open challenges <span class="sub">Coding agents are not a holy grail… nor a curse: an open question</span>

<div class="challenges">
<div><div class="h"><span>1</span>Cost-effective exploration</div><div class="t">Running variants is costly… and LLMs are no magic here: build, test, bench, evaluate are the domain's own software</div></div>
<div><div class="h"><span>2</span>Combinatorial explosion</div><div class="t">Linux kernel: <b>20K+ options, 10<sup>6000</sup> variants</b>… and it is one layer only! How to tame this complexity?</div></div>
<div><div class="h"><span>3</span>Validation</div><div class="t">How to validate the variants, and their results? Increasingly complex</div></div>
<div><div class="h"><span>4</span>The role of scientists</div><div class="t">Model, scope, review, interpret… what remains ours? what do we delegate?</div></div>
<div class="g"><div class="h"><span>5</span>Open science</div><div class="t">Share code and data… and now the recipe: prompts, traces, the variants tried</div></div>
<div class="r"><div class="h"><span>6</span>Not a holy grail</div><div class="t">A huge potential to accelerate, and to augment the quality and breadth of results… damaging if we lose control, trust too much, and cannot explain</div></div>
<div class="r"><div class="h"><span>7</span>The end-to-end cost of LLMs</div><div class="t">Ecological, financial… and the <b>review burden</b> on humans</div></div>
<div class="r"><div class="h"><span>8</span>Scientific communities</div><div class="t">How will they react? Reviewing, credit, norms: unclear</div></div>
</div>

<p class="pubs"><span class="pub own">Merel-Jourdan, Spieker, Maumet, Acher · <b>OHBM 2026</b></span><span class="pub own">Acher, Jézéquel · <b>arXiv:2606.13763</b>, 2026</span></p>

---

## Variability is complexity: embrace it… then reduce it <span class="sub">The holy grail: a minimal, yet comprehensive and contextualized, core variability space</span>

<img data-inline src="assets/img/core-space.svg" alt="Left: the variability space, options times layers, huge (Linux: 20K+ options, 10^6000 variants; SPM: 90 features, 27,648 pipelines; Haaland: 58 features, 3,978,240 configurations). Middle: embrace it, explore (sample, observe, learn) to get evidence: 84 of 90 features have no measurable effect (SPM); 2 sample floors carry about 80% of the variance (Haaland); a missing feature that matters, the test's sides (football). Then reduce it: constrain, abstract away, lower the dimensionality, and add what is missing. Right: a core variability space, minimal (only what matters), comprehensive (nothing that matters is missing), contextualized (for this question, data, domain): the holy grail" style="max-height: 420px">

<p class="one fragment" data-with-prev="1">Embrace variability… but take <b>any opportunity to remove some</b>. To find the core, you need evidence: <b>exploration first</b></p>

<p class="pubs"><span class="pub own">Merel-Jourdan, Acher, Maumet · <b>SPLC 2025</b></span></p>

---

## Ethics in the AI era: three don'ts… among many open questions <span class="sub">Variants are cheap now… good science is not</span>

<div class="hero three dont">
<div class="r"><div class="h">Don't ①</div><div class="n">generate slop variants</div><div class="t">you may create <b>junk knowledge</b>, and do bad science</div></div>
<div class="r"><div class="h">Don't ②</div><div class="n">generate without explaining</div><div class="t">the <b>reviewers</b> will spend their time on it</div></div>
<div class="r"><div class="h">Don't ③</div><div class="n">accuse a paper by “just” asking an agent</div><div class="t">no sloppy reproductions: a mismatch is a <b>question</b>, not a verdict</div></div>
</div>

<div class="openq"><b>…and many open questions</b><span>who is the author of a regenerated program?</span><span>who is accountable when it is wrong?</span><span>how to disclose the agent's part?</span><span>the archive as training data: licences, consent?</span><span>energy, money: who can afford it?</span></div>

---

<!-- .slide: class="key-slide" -->
<div class="kwrap">
<div class="kimg"><img src="assets/figs/art-sorcerer.png" alt="The sorcerer’s apprentice and his broom"><p class="credit">Ferdinand Barth, Der Zauberlehrling (The Sorcerer’s Apprentice), 1882 (public domain, via Wikimedia Commons)</p></div>
<div class="ktxt">
<p class="k">Variants are cheap now…<br><b class="a">good science is not</b></p>
<p class="ksub">Easier to get papers accepted? I think the opposite: <b>great contributions get harder</b>: more variability to explore… and to reduce. But that is science!</p>
</div>
</div>

---

## Take-aways

<ol style="font-size: 1.02em; margin-top: 0.5em">
<li><b>Every study is one variant</b> in a large space… mostly unstated</li>
<li><b>Reproduce first</b>… <b>replication is the goal</b></li>
<li><b>By hand, it works</b>… and takes weeks to months</li>
<li><b>Coding agents make variants cheap</b>… and they are confidently wrong</li>
<li><b>Variability cross-cuts</b>, and changes shape: <b>model it</b></li>
</ol>

<div class="questions" style="margin-top: 0.9em; font-size: 0.9em">
<div>Are the variants right?<small>needs oracles, and doubt</small></div>
<div class="alt">Are they the right variants?<small>needs variability modelling, and expertise</small></div>
</div>

---

<!-- .slide: class="closing" -->
<p class="collab">Looking forward to collaborations to <b>replicate</b> and <b>embrace (software) variability</b> in computational science!</p>

<div class="artrow"><img src="assets/img/iceberg.svg" alt="An iceberg"><img src="assets/figs/art-sisyphus.jpg" alt="Sisyphus"><img src="assets/figs/art-anatomy.jpg" alt="The Anatomy Lesson"><img src="assets/figs/art-janus.jpg" alt="Janus"><img src="assets/figs/art-babel.jpg" alt="The Tower of Babel"><img src="assets/figs/art-sorcerer.png" alt="The Sorcerer’s Apprentice"></div>

# Thank you! Questions?

<p class="smaller" style="font-size: 0.72em; line-height: 1.4">Thanks to Arnaud Gotlieb, Helge Spieker, Gauthier Le Bartz Lyan, Quentin Mazouni, Axel Martin, Djamel Khelladi, Théo Matricon, Camille Maumet, Youenn Merel-Jourdan, Jean-Marc Jézéquel, Benoit Combemale, Aaron Randrianaina, Aymeric Blot, Paul Temple, Axel Allain, Charly Reux, the REP students of INSA Rennes (2024–2026), Software Heritage and CodeCommons, the défi LLM4Code, and the EnhanceR organisers. An&nbsp;incomplete&nbsp;list,&nbsp;obviously!</p>

<div class="logos">
<img src="assets/img/logos/inria.svg" alt="Inria">
<img src="assets/img/logos/irisa.png" alt="IRISA">
<img src="assets/img/logos/insa-rennes.svg" alt="INSA Rennes">
</div>

---

## References <span class="sub">1 / 2 · our work</span>

<ul style="font-size: 0.5em; line-height: 1.32; display: block; margin: 0.4em 0 0 1.2em; text-align: left">
<li>Acher, Gotlieb, Spieker, Le Bartz Lyan, “Teaching Reproducibility and Embracing Variability: From Floating-Point Experiments to Replicating Research”, ACM REP 2025, hal-05190848</li>
<li>Acher, Combemale, Randrianaina, Jézéquel, “Embracing Deep Variability For Reproducibility and Replicability”, ACM REP 2024, hal-04582287</li>
<li>Lesoil, Acher, Blouin, Jézéquel, “Deep software variability”, VaMoS 2021</li>
<li>Merel-Jourdan, Acher, Maumet, “In the Search for Truth: Navigating Variability in Neuroimaging Software Pipelines”, SPLC 2025, hal-05158426</li>
<li>Merel-Jourdan, Spieker, Maumet, Acher, OHBM 2026, hal-05525807</li>
<li>Temple, Galindo Duarte, Acher, Jézéquel, “Using Machine Learning to Infer Constraints for Product Lines”, SPLC 2016</li>
<li>Acher, Jézéquel, “Do Programming Languages Still Matter to Your AI Coding Agent Teammate? Evidence at Scale from Chess Engines”, arXiv:2606.13763, 2026</li>
<li>Acher, Kebaili, Khelladi, Espinasse, “Coding Agents Can Develop COBOL Systems: Evidence from a Human-Guided Multi-Case Study”, hal-05743207, 2026</li>
<li>Reux et al., “Automatic reproduction of papers using coding agents”, LLM4Code 2026, work in progress</li>
<li>Reux, Acher, Khelladi, Quinton, Barais, “Imperfect Visual Verification for Code Edition: A Case Study on TikZ”, hal-05582911</li>
<li>Martin, Khelladi, Matricon, Acher, “Re-evaluating Metamorphic Testing of Chess Engines: A Replication Study”, IST 2025, hal-04943474 (appendix)</li>
<li>Mazouni, Spieker, Gotlieb, Acher, “Policy Testing with MDPFuzz (Replicability Study)”, ISSTA 2024 (appendix)</li>
<li>Acher, “COVID and Home Advantage in Football: An Analysis of Results and xG Data in European Leagues”, blog post, 2021 (blog.mathieuacher.com)</li>
<li>Acher, “Software Variability for Replicable Science”, CBSoft 2025 keynote</li>
</ul>

---

## References <span class="sub">2 / 2 · others, and data</span>

<ul style="font-size: 0.56em; line-height: 1.32; display: block; margin: 0.4em 0 0 1.2em; text-align: left">
<li>Gronenschild, Habets, Jacobs, Mengelers, Rozendaal, van Os, Marcelis, “The Effects of FreeSurfer Version, Workstation Type, and Macintosh Operating System Version on Anatomical Volume and Cortical Thickness Measurements”, PLoS ONE 7(6), 2012</li>
<li>Glatard, Lewis, Ferreira da Silva, Adalat, Beck, Lepage, Rioux, Rousseau, Sherif, Deelman, Khalili-Mahani, Evans, “Reproducibility of neuroimaging analyses across operating systems”, Frontiers in Neuroinformatics 9:12, 2015</li>
<li>Massonnet, Ménégoz, Acosta, Yepes-Arbós, Exarchou, Doblas-Reyes, “Replicability of the EC-Earth3 Earth system model under a change in computing environment”, Geosci. Model Dev. 13, 2020</li>
<li>Mesnard, Barba, “Reproducible and Replicable Computational Fluid Dynamics: It’s Harder Than You Think”, Computing in Science &amp; Engineering 19(4), 2017</li>
<li>Steegen, Tuerlinckx, Gelman, Vanpaemel, “Increasing transparency through a multiverse analysis”, 2016</li>
<li>Huberman (Liskov), “A Program to Play Chess End Games”, Stanford CS-106, 1968</li>
<li>Luo, Kasirzadeh, Shah, “The More You Automate, the Less You See: Hidden Pitfalls of AI Scientist Systems”, NeurIPS 2025 AI4Science workshop, arXiv:2509.08713</li>
<li>ACM, “Artifact Review and Badging”, v1.1, 2020 · Barba, “Terminologies for Reproducible Research”, 2018</li>
<li>Data: Understat (football) · StatsBomb Open Data, Wyscout soccer-logs (CC BY 4.0) · Software Heritage</li>
</ul>

---

<!-- .slide: class="section-slide backup-start" -->
# Appendix
## Extra slides for the discussion

---

## Appendix · Haaland: one configuration, three outcomes <span class="sub">What goes in, what comes out… and what “the answer” is</span>

<div class="hero three compact">
<div><div class="h">Inputs</div><div class="n">D and c</div><div class="t"><b>D</b>: the data, fixed: seasons with goals and touches<br><b>c</b>: one valid configuration of the feature model: measure, minimum minutes, minimum goals, sources, calibration, position, 2026-27</div></div>
<div class="o"><div class="h">One analysis</div><div class="n">H(c) vs R(c)</div><div class="t">keep the seasons that pass the floors, rank them by touches per goal<br><b>H(c)</b>: Haaland's best season · <b>R(c)</b>: the best season by <b>any other</b> player</div></div>
<div class="g"><div class="h">Outputs</div><div class="n">RR(c), p(c)</div><div class="t">an effect size, a p-value… and a rank: is Haaland first?</div></div>
</div>

<p class="fx">RR(c) = (g<sub>H</sub> / t<sub>H</sub>) / (g<sub>R</sub> / t<sub>R</sub>) = touches per goal of R(c) / touches per goal of H(c)<br><span class="why" style="margin-left: 0">g: goals · t: touches · RR &gt; 1 favours Haaland · RR = 1: no difference</span></p>

<table class="tight" style="width: 100%; margin-top: 0.5em">
<thead><tr><th style="width: 24%">Outcome</th><th style="width: 13%">Type</th><th>Over the 18,984 distinct rankings with Haaland</th><th style="width: 22%">Reading</th></tr></thead>
<tbody>
<tr><td><b>RR(c)</b>, the effect size</td><td>continuous</td><td>1st percentile <b>0.15</b> · median 1.08 · 99th <b>1.16</b></td><td class="ko"><b>Janus</b>: the sign flips</td></tr>
<tr><td><b>Haaland first</b> ⇔ RR(c) &gt; 1</td><td>binary</td><td><b>94.2%</b> (90.0% with balanced weights)</td><td>mostly first</td></tr>
<tr><td><b>p(c) &lt; 0.05</b></td><td>binary</td><td><b>0%</b>, in either direction; the smallest p is 0.24</td><td class="ko">never significant</td></tr>
</tbody>
</table>

<p class="strip-note">3,978,240 valid configurations → 24,864 distinct season rankings (most features cannot change a ranking) → 18,984 include Haaland (he needs the quoted Opta data). Shares describe the model as it discretises each choice: they are <b>not probabilities</b></p>

---

## Appendix · The reading grid <span class="sub">Every case, read the same way… variability cross-cuts them all, and takes a different shape in each</span>

<table class="grid" style="font-size: 0.6em">
<thead><tr><th style="width: 22%">Case · what exists</th><th style="width: 15%">Reproduce / replicate</th><th style="width: 36%"><img class="fmlogo" src="assets/img/fm-logo.svg" alt="feature model">The shape of variability</th><th>Oracle: how do we know?</th></tr></thead>
<tbody>
<tr><td class="c"><b>0 · Float associativity</b><small>a question, under-specified</small></td><td class="r"><span class="rr l">replicate</span></td><td><b>program</b>: type, range, random generator, language, flags… and who writes it</td><td>the other programs · the same generator, shared</td></tr>
<tr><td class="c"><b>1 · Football</b><small>a blog post, data · code withheld</small></td><td class="r"><span class="rr p">reproduce</span> → <span class="rr l">replicate</span></td><td><b>analysis</b>: outcome, test, sides, defaults… who chose what</td><td>my 2021 numbers · the students (SciPy 1.6)</td></tr>
<tr><td class="c"><b>2 · A tweet</b><small>a claim · no paper, no code</small></td><td class="r"><span class="rr l">replicate</span></td><td><b>question</b>: measure, sample floors… 58 features, 3,978,240 configurations</td><td>a second agent (Codex) · the thread’s own numbers</td></tr>
<tr><td class="c"><b>3 · 1968 thesis</b><small>a scan · code lost</small></td><td class="r"><span class="rr p">reproduce</span></td><td><b>implementation</b>: an algorithm in prose; search order, depth, move order; uncertainty</td><td>her theorems, on every position · me in the loop</td></tr>
<tr><td class="c"><b>4 · Chess engines</b><small>one prompt · no paper</small></td><td class="r"><span class="rr l">replicate</span><small>across languages</small></td><td><b>language</b> × agent: 17 languages, 2 agents; 13 sub-features of one search</td><td>perft · legal games · Elo vs Stockfish</td></tr>
<tr class="ongoing"><td class="c"><b>+ · Papers, at scale</b><small>full papers, figures, tables</small></td><td class="r"><span class="rr p">reproduce</span></td><td><b>the agent’s path</b>: which variants it tried</td><td>every figure and table</td></tr>
</tbody>
</table>

---

## Appendix · Our vision: reproducibility is a deep variability problem <span class="sub">…and so is replicability: the feature model, from the data down to the hardware</span>

<img data-inline src="assets/img/deep-fm.svg" alt="The feature model of the previous slide, extended to the data on top and to every layer below the analysis. Data: dataset (auditory, NARPS), subjects. Parameters: cost function (mi, nmi, ecc, ncc), HRF (canonical, temporal, dispersion). Versions: tool (SPM, FSL, AFNI), release (SPM8, SPM12). Libraries: libm (old, new), BLAS (reference, OpenBLAS, MKL). Compiler and flags: compiler (gcc, icc, clang), flags (-O2, -O3, -ffast-math). OS: Linux, OS X 10.5, OS X 10.6. Hardware: CPU (Intel, AMD, ARM), machine (Mac, HP, cluster). One choice per variation point is a configuration, that is, a variant: configuration A, the published one (gold), and configuration B (red): the same brain map? On the right, a UVL-like excerpt of the same model, with constraints across layers (OS X needs a Mac; a Mac has no AMD CPU); only an excerpt: the analysis layer alone has 27,648 configurations, these few options give tens of millions of combinations, constraints included" style="max-height: 490px">

<p class="pubs"><span class="pub own">Acher, Combemale, Randrianaina, Jézéquel · <b>ACM REP 2024</b></span><span class="pub own">Lesoil, Acher, Blouin, Jézéquel · <b>VaMoS 2021</b></span></p>

---

## Appendix · Reuse what exists… or synthesize what is missing <span class="sub">Two worlds of code variants: archived (Software Heritage) · generated on demand (coding agents)</span>

<img data-inline src="assets/img/mirror.svg" alt="A mirror. Left, archived variants (the Software Heritage logo; source code in the background): gold dots, source code written by humans over decades, with grey holes for code that was lost or withheld. Right, its reflection: dashed red rings, variants generated by coding agents on demand, filling the holes, plus starred rings beyond the reflection: variants nobody wrote before. Arrows: LLMs are trained on the archive; generated code is archived in turn" style="max-height: 400px">

<p class="one" style="font-size: 0.76em"><b>Reproduce</b>: mostly <b>reuse</b> what exists · <b>Replicate</b>: mostly <b>synthesize</b> what is missing<br>…and it is not black and white</p>

<p class="pubs"><span class="pub own">Acher, Jézéquel · <b>arXiv:2606.13763</b>, 2026</span><span class="pub own">Acher, Kebaili, Khelladi, Espinasse · <b>hal-05743207</b>, 2026</span></p>

---

## Appendix · Metamorphic testing of chess engines <span class="sub">Replication study 1, by hand (Martin, Khelladi, Matricon, Acher, IST 2025): same position, mirrored… same evaluation?</span>

<div class="cols" style="align-items: flex-start; gap: 0.9em">
<div style="flex: 1.05">
<img class="shot" src="assets/figs/mt-mirror.png" alt="Two chess boards: a position from a Carlsen game and the same position mirrored" style="max-height: 200px">
<p class="cap">A position from a Carlsen game and its mirror: Stockfish 15, depth 20, gives <b>+0.66</b> and <b>−2.17</b>: a slight vs a decisive advantage for the same side. A bug?</p>
<div class="fragment" data-fragment-index="0">
<img class="shot" src="assets/figs/mt-depth.png" alt="The evaluation of the two positions for depths 1 to 30: the two curves follow each other, diverge around depth 20, and meet again; stable after depth 25" style="max-height: 185px">
<p class="cap">The same pair, depth 1 to 30 (centipawns): the gap opens at depth 20… and closes again</p>
</div>
</div>
<div style="flex: 0.95">
<div style="font-size: 0.56em">

- **The original study** (IST 2023): metamorphic relations on Stockfish at **depth 10**, on random positions, endgames, mate problems: many inconsistencies… alarming claims
- **Reproduce**, strictly the same conditions: **confirmed** <span style="color: #007a00; font-weight: 700">✓</span>
- **Replicate**, three factors varied: far fewer violations; as depth increases, the search stabilizes and they disappear - **Why?** Stockfish's code: **move ordering** is not symmetric. It could be patched… **not a bug**, and no impact on Stockfish 
</div>
<pre class="fmx fragment" data-fragment-index="0" style="font-size: 0.4em"><b>MT_chess_study</b>   <i>// one study = one choice per line</i>
  <b>depth</b>:     <span class="hot">10</span> | 15 | 20 | … | 30   <i>// original: 10 only</i>
  <b>positions</b>: <span class="hot">synthetic</span> | real_games (Lichess)
  <b>engine</b>:    <span class="hot">Stockfish_15</span> | Stockfish_16
  <b>relation</b>:  mirror | sim_axis | sim_diag | better | first
  <b>thresholds</b>: δ, ε</pre>
</div>
</div>

<p class="strip-note fragment" data-fragment-index="0" style="margin-top: 0.4em">Results reproduced <span style="color: #007a00; font-weight: 700">✓</span>… and yet the conclusion does not hold. <img class="fmlogo" src="assets/img/fm-logo.svg" alt="feature model">The original study did not <b>parameterize its relations by depth</b>: at low depth, some violations are just noise</p>

<p class="pubs"><span class="pub">“Metamorphic Testing of Chess Engines” · <b>IST 2023</b></span><span class="pub own">Martin, Khelladi, Matricon, Acher · <b>IST 2025</b></span></p>

---

## Appendix · MDPFuzz: paper ≠ code <span class="sub">Pang et al., ISSTA 2022 · our replicability study, ISSTA 2024, by hand</span>

<img data-inline src="assets/img/mdpfuzz.svg" alt="Left, the original (ISSTA 2022): MDPFuzz fuzz-tests reinforcement-learning policies, guided by coverage computed with Gaussian mixture models; the claim: coverage finds more faults than no coverage (Fuzzer). The code is on GitHub and in Software Heritage, two variants: v0.0.1 (May 2022) and main (Dec. 2022); badge: available, not reproducible; which variant ran the paper? Right, paper versus code, one variability factor per row: algorithm (densities read as probabilities, clipped; mixture models updated with the first state and 10% of the states instead of every state), parameters (not stated; the preprint says K = 10, τ = γ = 0.01; the code has other values per use case), setup (2 hours of sampling vs N inputs), baseline (Fuzzer in 1 use case of 4), bugs (final states fed to the pool, perturbations never run, 20% of mutations do nothing), environment (a simulator that cannot be seeded; faults per hour depend on the machine). Every gap: a variability factor nobody stated, found only by redoing the work" style="max-height: 500px">

---

## Appendix · MDPFuzz: reproduce, replicate… and the conclusion flips <span class="sub">Coverage, the key feature, does not find more faults</span>

<img class="shot" src="assets/figs/mdpfuzz-repro.png" alt="Reproduction with the original code: faults found over time on ACAS Xu, Bipedal Walker, CARLA and Coop Navi; the Fuzzer without coverage (red) finds more faults than MDPFuzz (blue), except on CARLA; dashed and dotted lines: the patched variants" style="max-height: 225px; border: none">
<p class="cap">Reproduction, original code: faults found over 12 h (CARLA: 24 h), median of 3 runs · red: no coverage (Fuzzer) · blue: MDPFuzz · dashed, dotted: our patched variants</p>

<div class="hero three compact" style="margin-top: 0.5em">
<div class="fragment"><div class="h">Reproduce · original code</div><div class="n">3 of 4</div><div class="t">use cases where Fuzzer, <b>without</b> coverage, finds more faults; MDPFuzz wins only on CARLA</div></div>
<div class="g fragment"><div class="h">Replicate · re-implemented</div><div class="n">7 of 7</div><div class="t">use cases (3 new, and a random baseline): Fuzzer ≥ MDPFuzz everywhere, +175% on ACAS Xu; coverage costs more time than testing (6 of 7)</div></div>
<div class="o fragment"><div class="h">Configure · 3 parameters</div><div class="n">no best</div><div class="t">3 thresholds, 20 pairs (K, γ): little sensitivity, and no configuration that justifies coverage</div></div>
</div>

<p class="strip-note fragment">Code shared ≠ results reproduced: variants written <b>by hand</b> exposed hidden choices and bugs… and the conclusion did not hold</p>

---

## Appendix · Liskov's idea, on King + Rook vs King <span class="sub">The book's plan, turned into stages… and a measure of progress</span>

<img data-inline src="assets/img/liskov-model.svg" alt="A position, black to move: white king c3, rook d4, black king f6. The book: drive the opposing king to the last line; the rook cuts the board, the black king is boxed in, the white king outside; the box has 16 squares, and the plan is to shrink it; keep the rook safe, next to the white king. The plan as five stages: 4 checkmate; 3 the box is down to 2 squares; 2 boxed in, the rook safe (this position); 1 anything else; 0 disaster: stalemate or the rook lost. Progress: a higher stage, or the same stage with a smaller box, whatever Black plays; disaster: never, the program drops any line that leads to it" style="max-height: 480px">

---

## Appendix · The claim to check: two theorems, three ways <span class="sub">As typed in 1968 · in words · in Python</span>

<div class="levels">
<div class="lv"><div class="k">1968</div><div class="v">
<div class="cols" style="gap: 0.6em; align-items: center">
<div><img class="shot" src="assets/figs/liskov-thm1-formula.png" alt="Theorem 1: for all p in P, not null(prog1(p))" style="max-height: 46px"></div>
<div style="flex: 1.5"><img class="shot" src="assets/figs/liskov-thm2-formula.png" alt="Theorem 2: for all q, for all p, q M_B p implies st(p) > st(q) or (st(p) = st(q) and m(p) ≤ m(q))" style="max-height: 66px"></div>
</div>
<p class="legend"><code>prog₁(p)</code>: the positions the program's search forces from p · <code>q M<sub>B</sub> p</code>: p follows q by a Black move · <code>st</code>: stage · <code>m</code>: measure (here squad)</p>
</div></div>
<div class="lv fragment"><div class="k">in words</div><div class="v">
<p><b class="g">Theorem 1</b> (White's moves: progress): from any position, the program can force a <b>better</b> one: it never gets stuck</p>
<p><b class="r">Theorem 2</b> (Black's moves: no way back): whatever Black plays, it never gets <b>worse</b> for White: the stage never goes down; in the same stage, the box never grows</p>
<p>⇒ both needed (1 alone: Black could undo the progress; 2 alone: nothing moves) · finitely many stages and box sizes: <b>the program mates from any position</b></p>
</div></div>
<div class="lv fragment"><div class="k">in Python</div><div class="v">

```python
for q in all_legal_positions():          # Black to move: 1,003,992 moves in all
    for p in legal_black_moves(q):       # a check, not the player: Black's moves only
        assert stage(p) >= stage(q)      # Theorem 2: the stage never goes down…
        if stage(p) == stage(q):
            assert squad(p) <= squad(q)  # …and the box never grows
```

<p class="legend">White's moves are not here: the program chooses them by search (drop <i>worse</i>, force <i>better</i>); that is Theorem 1, checked by playing games from random positions (simplified code)</p>
</div></div>
</div>

---

## Appendix · Theorem 2, and the informal proof <span class="sub">Typescript p. 143</span>

<div class="cols" style="align-items: center">
<div style="flex: 1.2">
<img class="shot" src="assets/figs/liskov-theorem2.png" alt="Scan of page 143: Theorem 2 and the remark that the proofs are informal on purpose" style="max-height: 470px">
</div>
<div class="smaller" style="flex: 0.8">

- *“The reason it is possible to prove this is that stages and measures depend almost entirely upon the position of the white pieces.”*
- “almost entirely”: the missing case is exactly there
- The reproduction turns the informal argument into an **exhaustive check** (every transition) and a few Lean theorems on the counterexamples

</div>
</div>

---

## Appendix · Liskov: reading the scan… and tracing it to code <span class="sub">A 1968 typescript, read by machines and by me · a viewer built by the agent</span>

<div class="cols" style="align-items: flex-start; gap: 0.8em">
<div style="flex: 0.62">
<div class="hero stories" style="grid-template-columns: 1fr; gap: 0.45em">
<div><div class="h">Definitions to decode</div><img src="assets/figs/liskov-cutk.png" alt="A typed predicate with nested brackets, cutk" style="height: 96px"><div class="t">nested predicates, typed by hand (<code>cutk</code>, ch. 5)</div></div>
<div class="r fragment"><div class="h">Unstated parameters</div><div class="t">move order; search order: depth-first or breadth-first?</div></div>
<div class="o fragment"><div class="h">Informal proofs</div><img src="assets/figs/liskov-informal.png" alt="We have purposely given informal proofs for Theorems 1 and 2" style="height: 46px"><div class="t">“on purpose” (p. 143); a few slips between chapters</div></div>
</div>
</div>
<div class="fragment" style="flex: 1.38">
<img class="shot" src="assets/figs/liskov-viewer-code.png" alt="The tri-perspective viewer: the 1968 scan on the left; on the right, the entries mapped to this page, e.g. the forcing-tree model mapped to framework.py lines 93 to 103, tagged Reproduced" style="max-height: 410px">
<p class="cap">The answer: a viewer. Each passage of the scan ↔ the function that implements it, tagged reproduced / interpreted / extended / partial / not implemented (71 entries)</p>
</div>
</div>

---

<!-- .slide: class="world-a" -->
## Appendix · Chess engines: thousands of human variants… <span class="sub">Archived variants: the same program, written again and again, in many languages</span>

<div class="cols" style="align-items: center; gap: 1em">
<div style="flex: 1">
<img class="shot" src="assets/figs/gh-stockfish.png" alt="GitHub page of Stockfish: 7,323 commits, 3.1k forks, 17.1k stars" style="max-height: 300px">
<p class="cap">Stockfish (C++, since 2008): 7,323 commits, 3.1k forks; archived by Software Heritage (last visit: 27 Oct. 2026)</p>
<p class="smaller" style="margin-top: 0.6em">Commits = variants in <b>time</b>, forks = variants in <b>space</b>, languages = variants in <b>implementation</b>: all written by humans, all archived.</p>
<p style="font-size: 0.55em; margin-top: 0.5em; border-left: 4px solid #a87700; background: #fbf3dc; padding: 0.3em 0.6em; text-align: left">Counted on GitHub only (right). The same census on <b>Software Heritage</b>: 450 M origins from every forge (GitHub, GitLab, Bitbucket…), including code since deleted: <b>even more variants</b></p>
</div>
<div style="flex: 1">
<img data-inline src="assets/img/chess-langs.svg" alt="GitHub repositories matching chess engine by language: Python 3,713, C++ 3,454, Java 1,288, Rust 1,273, C 1,088 … TeX 4, Brainfuck 2, COBOL 1, Rocq 1, APL 0, SQL 0; the rare ones are agent-generated" style="max-height: 500px">
</div>
</div>

---

## Appendix · A real-world example: x264 <span class="sub">One video encoder, two machines, one option, two inputs</span>

<img class="shot" src="assets/figs/dv-x264.png" alt="x264 on a Dell Latitude laptop (Ubuntu 20.04) and a Raspberry Pi 4 (Raspbian 10.4), with --mbtree or --no-mbtree, on an animation and a vertical video: durations from 6 to 359 seconds, sizes from 21 to 34 MB" style="max-height: 470px">

<p class="smaller center fragment" style="margin-top: 0.4em">The same option <b>shrinks</b> one video (33 → 21 MB) and <b>grows</b> the other (28 → 34 MB); the hardware multiplies the time by 12–16: <b>layers interact</b></p>

---

## Appendix · The loop of variants… with science in it <span class="sub">Each result: one variant, cited if shared… and regenerated by agents</span>

<img data-inline src="assets/img/loop-science.svg" alt="The same loop. Bottom right: scientists write papers (claims, figures, tables), and each result comes from one code variant; the paper cites that exact variant in Software Heritage with a SWHID, if it is shared; coding agents regenerate the study, variants compared with the claims: reproduce, replicate" style="max-height: 500px">