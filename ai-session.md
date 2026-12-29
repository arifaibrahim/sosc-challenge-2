# ReproReady AI Sessions

Tool: Groq Playground  
Model: qwen/qwen3.8-27b 

---

### User Prompt 1

````text
I want to build an web application named "ReproReady". The tagline of the application is "Your first bug report starts here." The problem that first time open source contributors face is that they often encounter bugs but they hesitate to report these bigs because they are unfamiliar with GitHub issue templates, technical terminology and Markdown formatting. Even if they submit bug reports they often leave out essential information such as reproduction steps, expected behaviour, actual behaviour and environment details. This makes it difficult for maintainers to reproduce and resolve the issue. ReproReady is a beginner-friendly web application that transforms an incomplete bug description into a structured, GitHub-ready bug report through guided questions, completeness scoring and educational feedback. The application works entirely in the browser without an AI model, API key, backend, database or GitHub authentication.

Whenever the user opens ReproReady. The homepage displays:- ReproReady Your first bug report starts here. Found a bug? Let's turn it into a report that developers can understand. It asks user to enter following details. The user enters:
- Project name
- Bug title
- Description of the problem
then user presses a button - check my report

The application evaluates the information using predefined JavaScript rules.

It gives report completeness in percentage. then it shows what all are missing and why thos einformation are important. Steps to reproduce, Expected behaviour, Actual behaviour, Environment details, Frequency Each missing section includes an explanation of why it matters.

After this a button appears named [ Help Me Complete My Report → ]

After this the web page asks the user few easy beginner friendly questions. and the user answers. The progress indicator updates as the user answers.

Users can go back, modify answers and select I'm not sure when necessary. After completing answering all the questions. A button named "Generate the Report" appears and when the user presses that. The application generates a structured Markdown as the sample given below
Blank page after saving settings
Project
ExampleApp
Description
The settings page becomes blank when attempting to save changes.
Steps to Reproduce
1. Open the application.
2. Navigate to Settings.
3. Change a setting.
4. Click Save.
Expected Behaviour
The settings should be saved successfully.
Actual Behaviour
The page becomes blank.
Environment
- Operating System: Windows 11
- Browser: Google Chrome
Frequency
Every time
Additional Information
No error message appeared.

The user gets five options:
- Copy Markdown
- Download .md
- Preview Report
- Edit Report
- Start New Report
Completeness scoring system Use a transparent, weighted scoring algorithm. Section Weight Project name 5% Bug title 10% Description 15% Steps to reproduce 25% Expected behaviour 15% Actual behaviour 15% Environment details 10% Frequency 5% Total 100% Error messages and screenshots can remain optional because every bug does not produce them.

The score measures information completeness. It cannot guarantee that a developer will successfully reproduce the bug.

I will be using three files index.html, style.css and script.js
Give me a proper functioning index.html for the above explained web application by following all the instructions and make no mistake.
Only give the html code starting with <!doctype html> and ending with </html>
````

### AI Response

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ReproReady — Your first bug report starts here.</title>
<link rel="stylesheet" href="style.css">
<link rel="icon" href="data:,">
<script defer src="script.js"></script>
</head>
<body>
<canvas aria-hidden="true"></canvas>
<header>
  <div class="brand"><svg viewBox="0 0 15 14" aria-hidden="true" fill="#b198ff"><path d="M3 0h2v2H3zm7 0h2v2h-2zM5 2h5v1h2v2h1v1h2v2h-2v2h2v2h-2v-1h-2v2H9v1H6v-1H4v-2H2v1H0v-2h2V8H0V6h2V5h1V3h2z"/><path fill="#120e29" d="M4 6h2v3H4zm5 0h2v3H9z"/></svg>ReproReady</div>
  <button id="help"><span class="icon" data-icon="help"></span>How it works</button>
</header>
<main>
<section id="home">
<h1>Your first bug report <span>starts here.</span></h1>
<p>Found a bug? Let's turn it into a report that developers can understand.</p>
<form class="card" id="basics">
<label for="project"><span class="icon" data-icon="folder"></span>Project name</label>
<input id="project" required placeholder="e.g. ExampleApp">
<label for="title"><span class="icon" data-icon="bug"></span>Bug title</label>
<input id="title" required placeholder="e.g. Blank page after saving settings">
<label for="description"><span class="icon" data-icon="text"></span>Description of the problem</label>
<div class="area"><textarea id="description" required maxlength="2000" placeholder="Describe what happened in your own words…"></textarea><small id="count">0 / 2000</small></div>
<button class="primary">Check my report <span class="icon" data-icon="arrow"></span></button>
</form>
</section>
<section id="flow" hidden tabindex="-1"></section>
<footer><span class="icon" data-icon="lock"></span>Everything stays in your browser.</footer>
</main>
<dialog aria-labelledby="guide">
<h2 id="guide">How it works</h2>
<p>Describe the bug in plain language. Each filled field earns its listed points. The first three fields give you 30%. The guided questions collect the remaining details.</p>
<div id="weights"></div>
<p>Each environment field earns 5%. “I'm not sure” lets you move on without earning points. Extra notes are optional.</p>
<p>Preview your report, then copy the Markdown into a GitHub issue or save a file. Closing or refreshing this page clears your draft.</p>
<form method="dialog"><button class="primary">Got it</button></form>
</dialog>
</body>
</html>
````

---