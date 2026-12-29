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

### User Prompt 2

````text
For the index.html given above keeping all the features and functionalities functioning. Give me the style.css code. Kepp everything proper and functioning. make the web page properly structured, clear, understandable, attractive, colourful, eye catching and compatible with the index.html.
````

### AI Response

````css
*{box-sizing:border-box}
:root{color-scheme:dark;--accent:#bba4ff;--line:#393750;--muted:#b6b5cc}
body{margin:0;background:#0c0c20;color:#f7f6ff;font:16px/1.5 "Inter","Segoe UI",Arial,sans-serif}
canvas{position:fixed;inset:0;width:100%;height:100%;z-index:-1;image-rendering:pixelated}
header,.brand,button,label,footer,.row,.actions{display:flex;align-items:center}
header,.row{justify-content:space-between}
header{padding:0 6%;height:80px;border-bottom:1px solid #ffffff12;background:#0d0d20d9}
.brand{gap:12px;font-weight:750;font-size:23px;letter-spacing:-.95px}
.brand svg{width:34px}
button{font:inherit;cursor:pointer;justify-content:center;gap:9px;font-size:15px;font-weight:600;background:#24243d;border:1px solid var(--line);color:inherit;border-radius:10px;padding:11px 16px;transition:filter .15s,background .15s}
button:hover{background:#323252}
#help{background:transparent;border:0;padding:8px 0;color:#deddeb;font-size:14px}
#help:hover,span,b{color:var(--accent)}
.icon,svg{display:block}
.icon svg{width:18px;height:18px}
main{max-width:1000px;margin:auto;padding:clamp(44px,8vh,100px) 20px 58px;text-align:center}
h1,h2,p{margin:0}
h1{font-size:clamp(34px,4vw,56px);letter-spacing:-.052em;line-height:1.14}
p{color:var(--muted);margin-top:12px}
section>p{font-size:18px}
.card,dialog{background:#19192ffb;border:1px solid #3b3958;box-shadow:0 18px 55px #05051859,inset 0 1px #ffffff06;border-radius:20px;padding:34px 36px;text-align:left;width:100%;max-width:640px;margin:36px auto 0}
label{font-size:15px;font-weight:600;gap:9px;margin:22px 0 9px}
.card>label:first-child{margin-top:0}
input,textarea,select,pre,article{background:#101024;border:1px solid var(--line);border-radius:10px;font:inherit;color:inherit;padding:13px 15px;width:100%;display:block}
input,textarea,select{font-size:15px}
::placeholder{color:#9292ac;opacity:1}
:focus-visible{outline:2px solid #b39afa;outline-offset:2px}
input:focus,textarea:focus,select:focus{outline:0;border-color:#a98aff;box-shadow:0 0 0 3px #9966ff20}
.area{position:relative}
textarea{resize:vertical;min-height:130px}
#description{padding-bottom:34px}
small{font-size:13px;color:#aaa9c1}
#count{position:absolute;right:17px;bottom:10px;pointer-events:none}
.primary{background:linear-gradient(105deg,#9262f8,#7547e9);border-color:#a17aff;box-shadow:0 4px 16px #6636e125,inset 0 1px #ffffff22;color:white;font-size:16px;min-height:51px;width:100%;margin-top:26px}
.primary:hover{filter:brightness(1.12)}
.primary span{color:white}
footer{justify-content:center;gap:8px;margin-top:22px;color:#b9b8d3;font-size:14px}
footer svg{max-width:15px}
dialog{margin:auto;max-width:min(480px,94vw);font-size:15px}
dialog::backdrop{background:#050516bd;backdrop-filter:blur(6px)}
#weights{margin-top:15px}
.row{padding:5px 0;gap:10px}
#flow{outline:none}
#flow h1{font-size:38px}
#flow .card{margin-top:22px}
h2{letter-spacing:-.03em;line-height:1.25}
.actions{gap:10px;flex-wrap:wrap;margin-top:24px}
.actions button{flex:auto;min-height:48px}
.actions .primary{margin:0;width:auto}
progress{width:100%;accent-color:#a179ff;height:12px;margin:10px 0 24px}
.check{font-weight:400;cursor:pointer}
input[type=checkbox]{width:18px;height:18px;accent-color:#8955ed}
:disabled{opacity:.5;cursor:default}
details{margin-top:16px;color:var(--muted)}
summary{cursor:pointer;color:var(--accent)}
.item{border-bottom:1px solid var(--line);padding:12px 0}
.item p{margin:0;font-size:15px}
pre,article{overflow-wrap:anywhere;margin:22px 0 0;max-height:50vh;overflow:auto}
pre{white-space:pre-wrap;font:14px/1.6 monospace}
article h2{margin:15px 0 5px;font-size:19px}
article p{margin:0;white-space:pre-wrap}
article h2:first-child{font-size:25px;margin-top:0}
#status{color:#cebaff}
@media(max-height:820px) and (min-width:701px){
header{height:68px}main{padding-top:38px}.card{margin-top:26px;padding:26px 32px}label{margin-top:15px}textarea{min-height:110px}footer{margin-top:15px}}
@media(max-width:700px){
header{height:66px}.brand{font-size:19px;gap:7px}.brand svg{width:26px}#help{font-size:13px;gap:5px}
main{padding:38px 16px 90px}h1 span{display:block}section>p{font-size:16px}.card,dialog{padding:23px 19px}.card{margin-top:25px}input,textarea,select{font-size:16px}#flow h1{font-size:31px}
}
[hidden]{display:none!important}
````

---

### User Prompt 3

````text
For the above given index.html and style.css give a proper functioning script.js which functions properly and makes the web page functioning as described above. all the functions described in the prompt above and all the instructions must be followed.
````

### AI Reponse

````javascript
(function () {
  "use strict";

  function startReproReady() {
    const $ = id => document.getElementById(id);
    const form = $("basics");
    if (!form || ! $("flow") || form.dataset.reproReady === "ready") return;
    const sections=[
      ["project","Project name",5],
      ["title","Bug title",10],
      ["description","Description",15],
      ["steps","Steps to reproduce",25,"A list of actions helps developers follow the same path and see the bug.","What did you do before the bug appeared?","Write one action per line, starting with where you began.","Open the app\nGo to Settings\nChange a setting\nClick Save"],
      ["expected","Expected behaviour",15,"The intended result helps developers understand what should change.","What did you expect to happen?","Describe what a successful result would look like.","My settings should be saved."],
      ["actual","Actual behaviour",15,"The result you saw tells developers what to look for when testing.","What happened instead?","Describe what you saw, even if nothing happened.","The page went blank."],
      ["environment","Environment details",10,"Some bugs only happen on certain devices, operating systems or browsers.","What were you using?","Include version numbers if you know them. For a desktop app, you can enter “Not applicable” for the browser."],
      ["frequency","Frequency",5,"Knowing how often it happens helps developers decide how many times to try.","How often does it happen?","Choose the closest match. You don’t need to repeat the actions."],
      ["notes","Additional information",0,"","Anything else to add?","Optional. Include an error message or a screenshot link. Remove any private details first.","No error message appeared."]
    ];
    const questions=sections.slice(3);
    const fields=k=>k==="environment"?["os","browser"]:[k];
    let answers={}, unsure=new Set(), editing=false;
    const value=k=>unsure.has(k)?"":(answers[k]||"").trim();
    const steps=()=>value("steps").split("\n").map(s=>s.trim().replace(/^(?:\d+[.)]|[-*+])(?:\s+|$)/,"").trim()).filter(Boolean);
    function points([key,,weight]){
      if(key==="steps")return steps().length?weight:0;
      return fields(key).filter(k=>value(k)).length*weight/fields(key).length;
    }
    const score=()=>sections.reduce((sum,s)=>sum+points(s),0);
    const row=(a,b)=>`<div class="row">${a}<b>${b}</b></div>`;
    const breakdown=()=>sections.slice(0,8).map(s=>row(s[1],points(s)+" / "+s[2]+"%")).join("");
    if ($("weights")) $("weights").innerHTML=sections.slice(0,8).map(s=>row(s[1],s[2]+"%")).join("");
    if ($("help")) $("help").onclick=()=>{
      const dialog=document.querySelector("dialog");
      if (dialog && typeof dialog.showModal==="function") dialog.showModal();
      else window.alert("Fill in the first three fields, check your score, then answer the guided questions. Copy or download the finished Markdown.");
    };
    const flow=$("flow");
    function show(html){
      $("home").hidden=true;
      flow.hidden=false;
      flow.innerHTML=html;
      flow.focus({preventScroll:true});
      window.scrollTo(0,0);
    }
    function basics(){
      flow.hidden=true;
      flow.textContent="";
      $("home").hidden=false;
      $("project").focus();
      window.scrollTo(0,0);
    }
    $("basics").oninput=e=>{
      e.target.setCustomValidity("");
      $("count").textContent=$("description").value.length+" / 2000";
    };
    $("basics").onsubmit=e=>{
      e.preventDefault();
      for(const [k] of sections.slice(0,3)){
        answers[k]=$(k).value;
        if(!value(k)){
          $(k).setCustomValidity("Please enter some text.");
          $(k).reportValidity();
          return;
        }
      }
      review();
    };
    form.dataset.reproReady = "ready";
    const notice="The score measures completeness. It can’t guarantee that a developer will reproduce the bug.";
    function review(){
      const missing=questions.filter(s=>points(s)<s[2]);
      show(`<h1>Report completeness <span>${score()}%</span></h1><p>${notice}</p>
      <div class="card"><progress aria-label="Completeness" max="100" value="${score()}"></progress>
      <h2>${missing.length?"What’s missing?":"All sections complete"}</h2>
      ${missing.map(s=>`<div class="item">${row(s[1],"+"+(s[2]-points(s))+"%")}<p>${s[3]}</p></div>`).join("")}
      <details><summary>How your score is calculated</summary>${breakdown()}</details>
      <div class="actions"><button id="back">Back</button><button class="primary" id="next">Help Me Complete My Report →</button></div></div>`);
      $("back").onclick=basics;
      $("next").onclick=()=>question(0);
    }
    function question(i){
      const [key,name,, ,prompt,hint,example]=questions[i];
      const keys=fields(key);
      const last=i===questions.length-1;
      let inputs;
      if(key==="environment"){
        inputs='<label for="os">Operating system</label><input id="os" placeholder="e.g. Windows 11"><label for="browser">Browser</label><input id="browser" placeholder="e.g. Google Chrome">';
      }else if(key==="frequency"){
        inputs='<label for="frequency">Frequency</label><select id="frequency"><option value="">Select a frequency</option><option>Every time</option><option>Often</option><option>Sometimes</option><option>Rarely</option><option>Only once</option></select>';
      }else inputs=`<label for="${key}">${name}</label><textarea id="${key}" placeholder="${example}"></textarea>`;
      show(`<h1>Complete your report</h1><form class="card" id="question">
        ${row("Question "+(i+1)+" of "+questions.length,'<span id="score"></span>')}
        <progress id="progress" aria-label="Required questions answered" max="5"></progress>
        <h2>${prompt}</h2><p>${hint}</p>${inputs}
        ${last?"":'<label class="check"><input type="checkbox" id="skip">I\'m not sure</label>'}
        <div class="actions"><button type="button" id="back">Back</button><button class="primary">${last?"Generate the Report":"Next →"}</button></div>
        ${editing?'<button type="button" id="finish" class="primary">Save changes and return</button>':""}</form>`);
      for(const k of keys)$(k).value=answers[k]||"";
      if(!last)$("skip").checked=unsure.has(key);
      function update(){
        const skip=!last&&$("skip").checked;
        for(const k of keys){
          answers[k]=$(k).value;
          if(skip)unsure.add(k);else unsure.delete(k);
          $(k).disabled=skip;
          $(k).setCustomValidity("");
        }
        if(!last&&!skip&&!points(questions[i]))$(key==="environment"?"os":key).setCustomValidity("Enter an answer or choose I'm not sure.");
        $("score").textContent=score()+"% complete";
        $("progress").value=questions.slice(0,5).filter(s=>points(s)||unsure.has(s[0])).length;
      }
      update();
      $("question").oninput=update;
      $("question").onchange=update;
      $("question").onsubmit=e=>{e.preventDefault();last?result():question(i+1)};
      $("back").onclick=()=>i?question(i-1):review();
      if(editing)$("finish").onclick=()=>{if($("question").reportValidity())result()};
    }
    function report(){
      const lines=steps();
      const answer=k=>value(k)||"Not sure";
      const blocks=[
        ["Project",value("project")],
        ["Description",value("description")],
        ["Steps to Reproduce",lines.length?lines.map((s,i)=>(i+1)+". "+s).join("\n"):"Not sure"],
        ["Expected Behaviour",answer("expected")],
        ["Actual Behaviour",answer("actual")],
        ["Environment","- Operating System: "+answer("os")+"\n- Browser: "+answer("browser")],
        ["Frequency",answer("frequency")]
      ];
      if(value("notes"))blocks.push(["Additional Information",value("notes")]);
      return blocks;
    }
    function result(){
      editing=true;
      const blocks=report();
      const markdown="# "+value("title")+"\n\n"+blocks.map(([heading,body])=>"## "+heading+"\n\n"+body).join("\n\n");
      show(`<h1>Your report is ready</h1><p>${notice}</p>
      <div class="card">${row("Report completeness",score()+"%")}
      <details><summary>View score breakdown</summary>${breakdown()}</details>
      <div class="actions"><button class="primary" id="copy">Copy Markdown</button><button id="download">Download .md</button><button id="toggle">Preview Report</button></div>
      <div role="status" id="status"></div>
      <pre id="source" tabindex="0"></pre><article id="preview" hidden></article>
      <div class="actions"><button id="edit">Edit Report</button><button id="reset">Start New Report</button></div></div>`);
      $("source").textContent=markdown;
      // Keep user text out of HTML, including links and pasted error messages.
      function add(parent,tag,text){
        const el=document.createElement(tag);
        el.textContent=text;
        parent.append(el);
        return el;
      }
      const preview=$("preview");
      add(preview,"h2",value("title"));
      for(const [heading,body] of blocks){
        add(preview,"h2",heading);
        if(heading==="Steps to Reproduce"&&steps().length){
          const list=add(preview,"ol","");
          steps().forEach(s=>add(list,"li",s));
        }else if(heading==="Environment"){
          const list=add(preview,"ul","");
          body.split("\n").forEach(s=>add(list,"li",s.slice(2)));
        }else add(preview,"p",body);
      }
      const toggle=()=>{
        preview.hidden=!preview.hidden;
        $("source").hidden=!preview.hidden;
        $("toggle").textContent=preview.hidden?"Preview Report":"Show Markdown";
      };
      $("toggle").onclick=toggle;
      $("copy").onclick=async()=>{
        const status=$("status");
        try{
          await navigator.clipboard.writeText(markdown);
          status.textContent="Markdown copied.";
        }catch{
          if(!preview.hidden)toggle();
          const range=document.createRange();
          range.selectNodeContents($("source"));
          const selection=window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
          status.textContent="Markdown selected. Use your device’s Copy command.";
          try{
            if(document.execCommand("copy"))status.textContent="Markdown copied.";
          }catch{/* Manual selection remains available. */}
        }
      };
      $("download").onclick=()=>{
        const url=URL.createObjectURL(new Blob([markdown],{type:"text/markdown;charset=utf-8"}));
        const a=document.createElement("a");
        a.hidden=true;
        a.href=url;
        a.download=(value("title").toLowerCase().replace(/[^a-z0-9_-]+/g,"-").slice(0,80).replace(/^-|-$/g,"")||"bug-report")+".md";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(()=>URL.revokeObjectURL(url),30000);
      };
      $("edit").onclick=basics;
      $("reset").onclick=()=>{
        if(!confirm("Clear this report and start a new one?"))return;
        answers={};
        unsure.clear();
        editing=false;
        $("basics").reset();
        $("count").textContent="0 / 2000";
        basics();
      };
    }


    // Decorations are optional. The form is already usable if canvas is unavailable.
    function decorate() {
    const paths = {
      folder:"M2 7V5a1 1 0 0 1 1-1h6l3 3h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7Z",
      bug:"M8 8V6a4 4 0 0 1 8 0v2M7 8h10v8a5 5 0 0 1-10 0ZM7 10 3 7m4 7H2m5 3-4 3m14-10 4-3m-4 7h5m-5 3 4 3M12 14v6",
      text:"M3 5h18M3 10h14M3 15h18M3 20h10",
      arrow:"M4 12h16m-7-7 7 7-7 7",
      lock:"M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2",
      help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.2Q12 12 12 14m0 3h.01"
    };
    document.querySelectorAll(".icon").forEach(el => {
      el.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[el.dataset.icon]}"/></svg>`;
    });

    // Draw the night landscape on a low-resolution grid, without external assets.
    function landscape(){
      const canvas = document.querySelector("canvas");
      if (!canvas || !canvas.getContext) return;
      const w = canvas.width = Math.ceil(innerWidth/3);
      const h = canvas.height = Math.ceil(innerHeight/3);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      let seed=42;
      const rand=()=> (seed=seed*16807%2147483647)/2147483647;
      function rect(x,y,width,height,color){
        ctx.fillStyle=color;
        ctx.fillRect(Math.round(x),Math.round(y),width,height);
      }
      const sky=ctx.createLinearGradient(0,0,0,h);
      ["#0b0b1d","#10112b","#17163a","#352566","#7954bb"].forEach((c,i)=>sky.addColorStop(i/4,c));
      rect(0,0,w,h,sky);
      for(let i=0;i<w*h/490;i++){
        const x=w*rand(),y=h*rand();
        if(y<h*.27 && x>w*.16 && x<w*.84) continue;
        rect(x,y,1,1,rand()>.7?"#bcabff":"#7365b6");
        if(rand()<.07){
          rect(x-1,y,3,1,"#9c80ee");rect(x,y-1,1,3,"#a890ff");rect(x,y,1,1,"#fff");
        }
      }
      if(w>300){
        const mx=w*.856,my=h*.38;
        const glow=ctx.createRadialGradient(mx,my,3,mx,my,32);
        glow.addColorStop(0,"#9265ff40");glow.addColorStop(1,"#9265ff00");
        rect(mx-33,my-33,66,66,glow);
        for(let x=-10;x<=10;x++)for(let y=-10;y<=10;y++){
          if(x*x+y*y<100 && (x-5)**2+(y+4)**2>81)rect(mx+x,my+y,1,1,"#e0d3ff");
        }
      }
      for(let i=0;i<25;i++){
        const x=w*rand(),y=h*(.59+rand()*.25);
        for(let j=0;j<5;j++)rect(x+rand()*30,y+rand()*3,5+Math.floor(rand()*20),1,"#9662dd35");
      }
      ["#453580","#30265e","#20194a","#141333","#0a0a20"].forEach((color,k)=>{
        let noise=0;
        for(let x=0;x<w;x++){
          const edge=Math.abs(x/w-.5)*2;
          noise=noise*.93+rand()*1.6-.8;
          const y=h*(.91+k*.036-edge*.19)+noise+Math.sin(x*.06+k*2)*5+Math.sin(x*.13+k)*2;
          rect(x,y,1,h,color);
          if(k>=2 && rand()<.22){
            const size=Math.floor((4+rand()*13)*edge*(k-1));
            for(let j=0;j<size;j++){
              const r=Math.floor(j*.19*(.62+(j%6)*.09));
              rect(x-r,y-size+j,2*r+1,1,color);
            }
            rect(x,y,1,5,color);
          }
        }
      });
    }

      function draw() {
        try { landscape(); } catch (error) {
          window.removeEventListener("resize", draw);
        }
      }
      window.addEventListener("resize", draw);
      draw();
    }
    decorate();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startReproReady, { once: true });
  } else {
    startReproReady();
  }
})();
````

---

### User Prompt 4

````text
I want to add the following Vague description detector, Add, edit, reorder and remove steps, Before-and-after comparison and make the web page look better. 
Make sure everything functions properly and the web page is working perfectly fine. Also make sure the web page looks attractive, eye catching, colourful, responsive, and functioning.
Also fix the errors in the web page and make sure everything is working and functioning properly.
make sure the webpage looks clean and attractive and make it look presentable. Make sure it is funcitoning as per requirement.
Give updated index.html, style.css and script.js
````

### AI Response

#### `index.html`

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ReproReady — Your first bug report starts here.</title>
<link rel="icon" href="data:,">
<link rel="stylesheet" href="./style.css">
<script defer src="./script.js"></script>
</head>
<body>
<canvas aria-hidden="true"></canvas>
<header>
<div class="brand"><svg viewBox="0 0 15 14" aria-hidden="true"><path d="M3 0h2v2H3zm7 0h2v2h-2zM5 2h5v1h2v2h1v1h2v2h-2v2h2v2h-2v-1h-2v2H9v1H6v-1H4v-2H2v1H0v-2h2V8H0V6h2V5h1V3h2z"/><path fill="#120e29" d="M4 6h2v3H4zm5 0h2v3H9z"/></svg>ReproReady</div>
<button id="help"><span class="icon" data-icon="help"></span>How it works</button>
</header>
<main>
<aside>
<h1>Your first bug<br>report <span>starts here.</span></h1>
<p>Found a bug? Let's turn it into a report that developers can understand.</p>
<svg id="mascot" aria-hidden="true" viewBox="0 0 68 46" shape-rendering="crispEdges">
<path fill="#ffdf98" d="M7 12h1v3h3v1H8v3H7v-3H4v-1h3zM59 24h1v2h2v1h-2v2h-1v-2h-2v-1h2zM49 2h1v2h2v1h-2v2h-1V5h-2V4h2z"/>
<path fill="#fceaff" d="M15 33h2v2h-2zm44-22h2v2h-2zM20 4h2v2h-2z"/>
<path fill="#c6b3ff" d="M23 18h-5v-2h-6v6h2v3h6v2h-4v4h7zm22 0h5v-2h6v6h-2v3h-6v2h4v4h-7z"/>
<path fill="#fffaff" d="M12 16h6v2h-4v4h-2zm38 0h6v6h-2v-4h-4zM16 27h5v2h-5zm31 0h5v2h-5z"/>
<path fill="#151031" d="M24 7h4v4h3v3h6v-3h3V7h4v4h-2v2h-2v2h4v3h3v4h2v9h-3v3h-4v3H26v-3h-4v-3h-3v-9h2v-4h3v-3h4v-2h-2v-2h-2z"/>
<path fill="#35bfa9" d="M26 17h16v3h3v3h2v7h-3v2h-4v3H28v-3h-4v-2h-3v-7h2v-3h3z"/>
<path fill="#79ffce" d="M26 17h16v3h3v8h-3v2h-4v2H28v-2h-4v-2h-3v-5h2v-3h3z"/>
<path fill="#182041" d="M27 22h3v5h-3zm11 0h3v5h-3zm-7 5h2v1h2v-1h2v2h-6z"/>
<path fill="#fff" d="M26 18h6v1h-6zm-2 2h2v2h-2zm3 2h1v1h-1zm11 0h1v1h-1z"/>
<path fill="#ff91b7" d="M24 27h4v2h-4zm16 0h4v2h-4z"/>
</svg>
</aside>
<div>
<section id="home" class="card">
<div class="stage">STEP 1 OF 3 <i class="on"></i><i></i><i></i></div>
<h2>Describe the bug</h2>
<noscript>Enable JavaScript in your browser to check your report.</noscript>
<form id="basics">
<label for="project"><span class="icon" data-icon="folder"></span>Project name</label>
<input id="project" required placeholder="e.g. ExampleApp">
<label for="title"><span class="icon" data-icon="bug"></span>Bug title</label>
<input id="title" required placeholder="e.g. Blank page after saving settings">
<label for="description"><span class="icon" data-icon="text"></span>Description of the problem</label>
<div class="area"><textarea id="description" required maxlength="2000" placeholder="Describe what happened in your own words…"></textarea><small id="count">0 / 2000</small></div>
<p id="tip" role="status" hidden></p>
<button class="primary">Check my report <span class="icon" data-icon="arrow"></span></button>
</form>
</section>
<section id="flow" class="card" hidden></section>
<div class="privacy"><span class="icon" data-icon="lock"></span>Everything stays in your browser.</div>
</div>
</main>
<dialog aria-labelledby="guide">
<h2 id="guide">How it works</h2>
<p>Describe the bug, check what’s missing, then answer one question at a time. You can edit your answers before copying the report into a GitHub issue.</p>
<div id="weights"></div>
<p>The device and browser earn 5% each. “I'm not sure” earns no points. Optional notes and wording suggestions never change your score.</p>
<p>Copy or download your report before refreshing or closing the page. Your draft lives only in this tab.</p>
<form method="dialog"><button class="primary">Got it</button></form>
</dialog>
</body>
</html>
````

#### `style.css`

````css
*{box-sizing:border-box}
:root{color-scheme:dark;--mint:#72f5ce;--lilac:#c4abff;--line:#464366;--muted:#c2bfd9}
body{margin:0;background:linear-gradient(#100f28,#352763 75%,#8852a6) fixed;color:#fbfaff;font:16px/1.5 system-ui,sans-serif}
canvas{position:fixed;inset:0;width:100%;height:100%;image-rendering:pixelated;z-index:-1}
header,main{max-width:1250px;width:90%;margin:auto}
header,.brand,button,.row,.actions,label,.privacy,.step,.stage{display:flex;align-items:center;gap:10px}
header,.row{justify-content:space-between}
header{height:86px}
.brand{font-weight:800;font-size:25px;letter-spacing:-1.2px}
.brand svg{width:36px;color:var(--mint)}
button,input,textarea,select{font:inherit;color:inherit;border:1px solid var(--line);border-radius:11px}
button{cursor:pointer;padding:11px 16px;justify-content:center;background:#302c50;font-size:15px;font-weight:650;transition:background .15s,transform .15s}
button:hover:not(:disabled){background:#483f76;transform:translateY(-1px)}
button:disabled{opacity:.43;cursor:default}
#help{border-radius:24px;background:#292541a8;font-size:14px}
#help:hover{background:#403664}
svg{width:19px;flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
main{display:grid;grid-template-columns:1fr 1.09fr;gap:5%;padding:clamp(30px,7vh,94px) 0 72px;align-items:start}
aside{padding-top:clamp(25px,6vh,76px);position:relative}
h1,h2,h3,p{margin:0}
h1{font-size:clamp(46px,4.65vw,68px);letter-spacing:-.062em;line-height:1.09;font-weight:800;text-wrap:balance}
h1 span{color:var(--mint)}
aside p{font-size:clamp(18px,1.5vw,22px);max-width:460px;margin-top:22px;line-height:1.55;color:#e0dcf5;text-shadow:0 2px 6px #22183e}
#mascot{width:clamp(180px,18vw,266px);margin:26px 0 0 12%;display:block;filter:drop-shadow(0 12px 18px #24104470)}
.card,dialog{background:#1c1a36fa;border:1px solid #554e78;border-radius:24px;box-shadow:0 24px 65px #0a032454,inset 0 1px #ffffff0d;padding:clamp(25px,2.65vw,40px);min-width:0}
.stage{font-size:12px;font-weight:750;letter-spacing:1.6px;color:var(--lilac);margin-bottom:12px}
.stage i{width:26px;height:5px;background:#4c4668;border-radius:4px}
.stage i:first-of-type{margin-left:auto}
.stage .on{background:var(--mint)}
h2{font-size:29px;letter-spacing:-1.1px;line-height:1.2}
h3{font-size:18px;letter-spacing:-.35px}
p{color:var(--muted);margin-top:10px}
label{margin:20px 0 8px;font-weight:600;font-size:15px}
label svg{color:var(--lilac)}
input,textarea,select,pre,article{width:100%;display:block;min-width:0;padding:13px 15px;background:#111028;border:1px solid var(--line);border-radius:11px}
textarea{resize:vertical;min-height:124px}
::placeholder{color:#a09cb9}
:focus-visible{outline:3px solid var(--mint);outline-offset:3px}
h2:focus{outline:none}
.area{position:relative}
#description{padding-bottom:32px}
#count{position:absolute;right:18px;bottom:9px;font-size:12px;color:#aba6c4}
.primary{background:linear-gradient(110deg,#8861f4,#6945df);border-color:#ae93ff;box-shadow:inset 0 1px #ffffff29,0 4px 20px #5f39d035;font-size:16px;min-height:51px}
.primary:hover:not(:disabled){background:#8256ed}
#basics .primary,dialog button{margin-top:25px;width:100%}
.privacy{justify-content:center;font-size:14px;color:#eeeaff;text-shadow:0 1px 5px #15122f;margin-top:17px}
.privacy svg{width:16px}
#tip,.tip{color:#ffe7ae;background:#423247;border:1px solid #80536a;padding:12px;border-radius:10px;font-size:14px}
dialog{margin:auto;width:min(94%,500px);max-height:90dvh}
dialog::backdrop{background:#090720bc;backdrop-filter:blur(5px)}
#weights{margin-top:16px}
.row{padding:5px 0;flex-wrap:wrap}
b,strong,#status{color:var(--mint)}
#flow{max-width:740px;margin:auto;min-width:0}
main.active{display:block;padding-top:22px}
.actions{margin-top:23px;flex-wrap:wrap}
.actions button{flex:1 1 auto;min-height:48px}
progress{width:100%;accent-color:var(--mint);height:13px;margin:12px 0 18px}
.item{border-bottom:1px solid var(--line);padding:9px 0}
.item p{margin:0;font-size:14px}
.item .missing{color:#ffd298}
details{margin-top:15px}
summary{color:var(--lilac);cursor:pointer}
.check{cursor:pointer;font-weight:400}
input[type=checkbox]{width:19px;height:19px;accent-color:#956aff}
.step{gap:6px;margin:10px 0}
.step label{margin:0;flex:1;min-width:0;color:var(--mint)}
.step input{font-weight:400;color:white;padding:12px}
.step button{padding:9px;font-size:18px;min-width:38px}
#add{color:var(--mint)}
pre,article,.original{overflow-wrap:anywhere;margin:20px 0 0;max-height:52vh;overflow:auto}
pre{white-space:pre-wrap;font:14px/1.65 monospace}
article h3{margin:17px 0 5px}
article p,.original{margin:0;white-space:pre-wrap}
article h2{font-size:24px}
table{width:100%;table-layout:fixed;border-collapse:collapse;margin:14px 0;font-size:14px}
td,th{text-align:left;vertical-align:top;padding:8px;border-bottom:1px solid var(--line)}
th{background:#302b50}
th:last-child{color:var(--mint)}
#status:not(:empty){margin-top:14px}
[hidden]{display:none!important}
@media(max-width:950px){
 main{display:block;max-width:620px;padding-top:20px}
 aside{text-align:center;padding:0 0 30px}
 aside p{margin:15px auto 0;font-size:17px}
 #mascot{display:none}
 h1{font-size:clamp(33px,7vw,49px)}
 header{height:74px}
 .card{padding:24px}
}
@media(max-width:540px){
 header,main{width:92%}.brand{font-size:19px;gap:7px}.brand svg{width:28px}
 #help{font-size:13px;padding:8px 10px;gap:6px}
 .card,dialog{padding:20px 16px;border-radius:18px}
 h2{font-size:24px}aside p{font-size:16px}aside{padding-bottom:22px}
 label{margin-top:16px}.step{flex-wrap:wrap}.step label{flex-basis:100%}.step button{flex:auto}
 .row{font-size:14px;gap:5px}.actions button{padding:10px}.stage{gap:6px}
}
@media(max-height:815px) and (min-width:951px){
 header{height:68px} main{padding-top:20px}.card{padding:26px 30px}label{margin-top:14px}textarea{min-height:108px}
}
.brand svg{fill:currentColor;stroke:none}
#mascot{stroke:none}
````

#### `script.js`

````javascript
(function () {
  "use strict";

  function startReproReady() {
    const $ = id => document.getElementById(id);
    const form = $("basics");
    if (!form || ! $("flow") || form.dataset.reproReady === "ready") return;
    const sections=[
      ["project","Project name",5],
      ["title","Bug title",10],
      ["description","Description",15],
      ["steps","Steps to reproduce",25,"A list of actions helps developers follow the same path and see the bug.","What did you do before the bug appeared?","Add one action at a time. Use the arrows to change the order and × to remove a step.","Open the app\nGo to Settings\nChange a setting\nClick Save"],
      ["expected","Expected behaviour",15,"The intended result helps developers understand what should change.","What did you expect to happen?","Describe what a successful result would look like.","My settings should be saved."],
      ["actual","Actual behaviour",15,"The result you saw tells developers what to look for when testing.","What happened instead?","Describe what you saw, even if nothing happened.","The page went blank."],
      ["environment","Environment details",10,"Some bugs only happen on certain devices, operating systems or browsers.","What were you using?","Include version numbers if you know them. For a desktop app, you can enter “Not applicable” for the browser."],
      ["frequency","Frequency",5,"Knowing how often it happens helps developers decide how many times to try.","How often does it happen?","Choose the closest match. You don’t need to repeat the actions."],
      ["notes","Additional information",0,"","Did you see an error message?","Optional. Include an error message or a screenshot link. Remove any private details first.","No error message appeared."]
    ];
    const fields=k=>k==="environment"?["os","browser"]:[k];
    let answers={}, unsure=new Set(), editing=false;
    const value=k=>unsure.has(k)?"":(answers[k]||"").trim();
    const steps=()=>value("steps").split("\n").map(s=>s.trim().replace(/^(?:\d+[.)]|[-*+])(?:\s+|$)/,"").trim()).filter(Boolean);
    function points([key,,weight]){
      if(key==="steps")return steps().length?weight:0;
      return fields(key).filter(k=>value(k)).length*weight/fields(key).length;
    }
    const score=()=>sections.reduce((sum,s)=>sum+points(s),0);
    const row=(a,b)=>`<div class="row">${a}<b>${b}</b></div>`;
    const breakdown=()=>sections.slice(0,8).map(s=>row(s[1],points(s)+" / "+s[2]+"%")).join("");
    if ($("weights")) $("weights").innerHTML=sections.slice(0,8).map(s=>row(s[1],s[2]+"%")).join("");
    if ($("help")) $("help").onclick=()=>{
      const dialog=document.querySelector("dialog");
      if (dialog && typeof dialog.showModal==="function") dialog.showModal();
      else window.alert("Fill in the first three fields, check your score, then answer the guided questions. Copy or download the finished Markdown.");
    };
    const flow=$("flow");
    const main=document.querySelector("main");
    let original=null, actions=[""];
    const questions=[...sections.slice(3,6),
      ["os","Device or operating system",5,"","Which device are you using?","Include your operating system and version if you know them.","Windows 11 laptop"],
      ["browser","Browser",5,"","Which browser are you using?","If the bug is in a desktop app, you can enter “Not applicable”.","Google Chrome"],
      ...sections.slice(7)];
    const notice="The score measures completeness. It can’t guarantee that a developer will reproduce the bug.";
    const suggestion="Try naming what you clicked and what appeared on screen. For example, “After I clicked Save in Settings, the page went blank.”";
    function vague(text){
      const normalized=text.toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9]+/g," ").trim();
      return /^(?:(?:it|this|something|(?:the |my )?(?:app|application|site|page|website)) (?:doesnt work|does not work|is broken|is wrong|is not working|isnt working|wont work|broke|fails)|something went wrong|there is a bug|theres a bug|not working|broken|bug)$/.test(normalized);
    }
    function hint(){
      $("count").textContent=$("description").value.length+" / 2000";
      $("tip").textContent=suggestion;
      $("tip").hidden=!vague($("description").value);
    }
    function show(html){
      main.classList.add("active");
      document.querySelector("aside").hidden=true;
      $("home").hidden=true;
      flow.hidden=false;
      flow.innerHTML=html;
      const heading=flow.querySelector("h2");
      heading.tabIndex=-1;
      heading.focus();
      window.scrollTo(0,0);
    }
    function basics(){
      main.classList.remove("active");
      document.querySelector("aside").hidden=false;
      flow.hidden=true;
      flow.textContent="";
      $("home").hidden=false;
      hint();
      $("project").focus();
      window.scrollTo(0,0);
    }
    form.oninput=e=>{
      e.target.setCustomValidity("");
      hint();
    };
    form.onsubmit=e=>{
      e.preventDefault();
      for(const [k] of sections.slice(0,3)){
        answers[k]=$(k).value;
        if(!value(k)){
          $(k).setCustomValidity("Please enter some text.");
          $(k).reportValidity();
          return;
        }
      }
      if(!original)original={score:score(),text:[value("project"),value("title"),value("description")].join("\n\n")};
      review();
    };
    form.dataset.reproReady="ready";
    function review(){
      const rows=sections.slice(0,8).map(s=>{
        const earned=points(s),done=earned===s[2];
        const state=done?"✓ Complete":earned?"Partial":"Missing";
        return `<div class="item">${row(s[1],'<span class="'+(done?'done':'missing')+'">'+state+' · '+earned+'/'+s[2]+'%</span>')}${done?"":"<p>"+s[3]+"</p>"}</div>`;
      });
      show(`<div class="stage">STEP 2 OF 3 <i class="on"></i><i class="on"></i><i></i></div>
        <h2>Report completeness <strong>${score()}%</strong></h2>
        <progress aria-label="Report completeness" max="100" value="${score()}"></progress>
        ${vague(value("description"))?'<p class="tip">'+suggestion+'</p>':""}
        ${rows.join("")}<p>${notice}</p>
        <div class="actions"><button id="back">Back</button><button class="primary" id="next">${editing?"Edit guided answers":"Help Me Complete My Report →"}</button>
        ${editing?'<button id="save">Save changes and return</button>':""}</div>`);
      $("back").onclick=basics;
      $("next").onclick=()=>question(0);
      if(editing)$("save").onclick=result;
    }

    function question(i){
      const [key,name,,,prompt,helper,example]=questions[i];
      const last=key==="notes";
      let control;
      if(key==="steps"){
        control='<div id="steps"></div><button id="add" type="button">+ Add Step</button>';
      }else if(key==="frequency"){
        control='<label for="frequency">Frequency</label><select id="frequency"><option value="">Select a frequency</option><option>Every time</option><option>Often</option><option>Sometimes</option><option>Rarely</option><option>Only once</option></select>';
      }else{
        const short=key==="os"||key==="browser";
        control=`<label for="${key}">${name}</label>`+(short?`<input id="${key}" placeholder="${example}">`:`<textarea id="${key}" placeholder="${example}"></textarea>`);
      }
      show(`<div class="stage">STEP 3 OF 3 <i class="on"></i><i class="on"></i><i class="on"></i></div>
        <form id="question">
        ${row("Question "+(i+1)+" of "+questions.length,'<span id="score" aria-live="polite"></span>')}
        <progress id="progress" aria-label="Questions completed" max="7"></progress>
        <h2>${prompt}</h2><p>${helper}</p>
        ${control}
        ${last?"":'<label class="check"><input type="checkbox" id="skip">I\'m not sure</label>'}
        <div class="actions"><button type="button" id="back">Back</button><button class="primary">${last?"Generate the Report":"Next →"}</button>
        ${editing?'<button type="button" id="finish">Save changes and return</button>':""}</div></form>`);
      const q=$("question");
      if(!last)$("skip").checked=unsure.has(key);
      function drawSteps(focus){
        $("steps").innerHTML=actions.map((_,n)=>`
          <div class="step">
          <label>${n+1}.<input id="action-${n}" aria-label="Step ${n+1}" placeholder="${["Open the app","Go to Settings","Change a setting","Click Save"][n]||"Enter an action"}"></label>
          <button type="button" aria-label="Move step ${n+1} up" id="up-${n}">↑</button>
          <button type="button" aria-label="Move step ${n+1} down" id="down-${n}">↓</button>
          <button type="button" aria-label="Remove step ${n+1}" id="remove-${n}">×</button></div>`).join("");
        actions.forEach((text,n)=>{
          $("action-"+n).value=text;
          function move(to){
            if(to<0||to>=actions.length)return;
            actions.splice(to,0,actions.splice(n,1)[0]);
            drawSteps(to);
          }
          $("up-"+n).onclick=()=>move(n-1);
          $("down-"+n).onclick=()=>move(n+1);
          $("remove-"+n).onclick=()=>{
            actions.splice(n,1);
            if(!actions.length)actions.push("");
            drawSteps(Math.min(n,actions.length-1));
          };
        });
        update();
        if(focus!==undefined)$("action-"+focus).focus();
      }
      function update(){
        const skip=!last&&$("skip").checked;
        if(skip)unsure.add(key);else unsure.delete(key);
        if(key==="steps"){
          actions=actions.map((_,n)=>{
            const field=$("action-"+n);
            field.disabled=skip;
            $("up-"+n).disabled=skip||n===0;
            $("down-"+n).disabled=skip||n===actions.length-1;
            $("remove-"+n).disabled=skip;
            return field.value;
          });
          $("add").disabled=skip;
          answers.steps=actions.join("\n");
        }else{
          answers[key]=$(key).value;
          $(key).disabled=skip;
        }
        const field=key==="steps"?$("action-0"):$(key);
        field.setCustomValidity(!last&&!skip&&!points(questions[i])?"Enter an answer or choose I'm not sure.":"");
        $("score").textContent=score()+"% complete";
        $("progress").value=questions.filter(s=>unsure.has(s[0])|| (s[0]==="notes"?value("notes"):points(s))).length;
      }
      if(key==="steps"){
        drawSteps();
        $("add").onclick=()=>{actions.push("");drawSteps(actions.length-1)};
      }else{
        $(key).value=answers[key]||"";
        update();
      }
      q.oninput=update;
      q.onchange=update;
      q.onsubmit=e=>{e.preventDefault();update();if(q.reportValidity())last?result():question(i+1)};
      $("back").onclick=()=>i?question(i-1):review();
      if(editing)$("finish").onclick=()=>{if(q.reportValidity())result()};
    }
    function report(){
      const lines=steps();
      const answer=k=>value(k)||"Not sure";
      const blocks=[
        ["Project",value("project")],
        ["Description",value("description")],
        ["Steps to Reproduce",lines.length?lines.map((s,i)=>(i+1)+". "+s).join("\n"):"Not sure"],
        ["Expected Behaviour",answer("expected")],
        ["Actual Behaviour",answer("actual")],
        ["Environment","- Operating System: "+answer("os")+"\n- Browser: "+answer("browser")],
        ["Frequency",answer("frequency")]
      ];
      if(value("notes"))blocks.push(["Additional Information",value("notes")]);
      return blocks;
    }
    function result(){
      editing=true;
      const blocks=report();
      const markdown="# "+value("title")+"\n\n"+blocks.map(([heading,body])=>"## "+heading+"\n\n"+body).join("\n\n");
      const env=points(sections[6]);
      const total=steps().length;
      show(`<div class="stage">REPORT GENERATED <i class="on"></i><i class="on"></i><i class="on"></i></div>
        <h2>Your report is ready</h2>
        <table aria-label="Before and after">
        <tr><th>Before · ${original.score}%</th><th>After · ${score()}%</th></tr>
        <tr><td>Plain description</td><td>GitHub Markdown</td></tr>
        <tr><td>No steps listed</td><td>${total?total+" numbered step"+(total===1?"":"s"):"Steps unknown"}</td></tr>
        <tr><td>No environment listed</td><td>${env===10?"Environment included":env?"Partial environment":"Environment unknown"}</td></tr></table>
        <details><summary>View original report</summary><p class="original" id="original"></p></details>
        <details><summary>View score breakdown</summary>${breakdown()}</details>
        <p>${notice}</p>
        <div class="actions"><button class="primary" id="copy">Copy Markdown</button><button id="download">Download .md</button><button id="toggle">Preview Report</button></div>
        <div role="status" id="status"></div>
        <pre id="source" tabindex="0"></pre><article id="preview" hidden></article>
        <div class="actions"><button id="edit">Edit Report</button><button id="reset">Start New Report</button></div>`);
      $("original").textContent=original.text;
      $("source").textContent=markdown;
      // Keep user text out of HTML, including links and pasted error messages.
      function add(parent,tag,text){
        const el=document.createElement(tag);
        el.textContent=text;
        parent.append(el);
        return el;
      }
      const preview=$("preview");
      add(preview,"h2",value("title"));
      for(const [heading,body] of blocks){
        add(preview,"h3",heading);
        if(heading==="Steps to Reproduce"&&steps().length){
          const list=add(preview,"ol","");
          steps().forEach(s=>add(list,"li",s));
        }else if(heading==="Environment"){
          const list=add(preview,"ul","");
          body.split("\n").forEach(s=>add(list,"li",s.slice(2)));
        }else add(preview,"p",body);
      }
      const toggle=()=>{
        preview.hidden=!preview.hidden;
        $("source").hidden=!preview.hidden;
        $("toggle").textContent=preview.hidden?"Preview Report":"Show Markdown";
      };
      $("toggle").onclick=toggle;
      $("copy").onclick=async()=>{
        const status=$("status");
        try{
          await navigator.clipboard.writeText(markdown);
          status.textContent="Markdown copied.";
        }catch{
          if(!preview.hidden)toggle();
          const range=document.createRange();
          range.selectNodeContents($("source"));
          const selection=window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
          status.textContent="Markdown selected. Use your device’s Copy command.";
          try{
            if(document.execCommand("copy"))status.textContent="Markdown copied.";
          }catch{/* Manual selection remains available. */}
        }
      };
      $("download").onclick=()=>{
        const url=URL.createObjectURL(new Blob([markdown],{type:"text/markdown;charset=utf-8"}));
        const a=document.createElement("a");
        a.hidden=true;
        a.href=url;
        a.download=(value("title").toLowerCase().replace(/[^a-z0-9_-]+/g,"-").slice(0,80).replace(/^-|-$/g,"")||"bug-report")+".md";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(()=>URL.revokeObjectURL(url),30000);
      };
      $("edit").onclick=basics;
      $("reset").onclick=()=>{
        if(!confirm("Clear this report and start a new one?"))return;
        answers={}; original=null; actions=[""];
        unsure.clear();
        editing=false;
        $("basics").reset();
        $("count").textContent="0 / 2000";
        basics();
      };
    }


    // Decorations are optional. The form is already usable if canvas is unavailable.
    function decorate() {
    const paths = {
      folder:"M2 7V5a1 1 0 0 1 1-1h6l3 3h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7Z",
      bug:"M8 8V6a4 4 0 0 1 8 0v2M7 8h10v8a5 5 0 0 1-10 0ZM7 10 3 7m4 7H2m5 3-4 3m14-10 4-3m-4 7h5m-5 3 4 3M12 14v6",
      text:"M3 5h18M3 10h14M3 15h18M3 20h10",
      arrow:"M4 12h16m-7-7 7 7-7 7",
      lock:"M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2",
      help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.2Q12 12 12 14m0 3h.01"
    };
    document.querySelectorAll(".icon").forEach(el => {
      el.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[el.dataset.icon]}"/></svg>`;
    });

    // Draw the night landscape on a low-resolution grid, without external assets.
    function landscape(){
      const canvas = document.querySelector("canvas");
      if (!canvas || !canvas.getContext) return;
      const w = canvas.width = Math.ceil(innerWidth/3);
      const h = canvas.height = Math.ceil(innerHeight/3);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      let seed=42;
      const rand=()=> (seed=seed*16807%2147483647)/2147483647;
      function rect(x,y,width,height,color){
        ctx.fillStyle=color;
        ctx.fillRect(Math.round(x),Math.round(y),width,height);
      }
      const sky=ctx.createLinearGradient(0,0,0,h);
      ["#0e0e26","#1d1b47","#3e307b","#aa5ab0","#ffac86"].forEach((c,i)=>sky.addColorStop(i/4,c));
      rect(0,0,w,h,sky);
      for(let i=0;i<w*h/490;i++){
        const x=w*rand(),y=h*rand();
        if(y<h*.27 && x>w*.16 && x<w*.84) continue;
        rect(x,y,1,1,rand()>.7?"#bcabff":"#7365b6");
        if(rand()<.07){
          rect(x-1,y,3,1,"#9c80ee");rect(x,y-1,1,3,"#a890ff");rect(x,y,1,1,"#fff");
        }
      }
      if(w>320){
        const mx=w*.406,my=h*.55;
        const glow=ctx.createRadialGradient(mx,my,3,mx,my,32);
        glow.addColorStop(0,"#9265ff40");glow.addColorStop(1,"#9265ff00");
        rect(mx-33,my-33,66,66,glow);
        for(let x=-10;x<=10;x++)for(let y=-10;y<=10;y++){
          if(x*x+y*y<100 && (x-5)**2+(y+4)**2>81)rect(mx+x,my+y,1,1,"#e0d3ff");
        }
      }
      for(let i=0;i<25;i++){
        const x=w*rand(),y=h*(.59+rand()*.25);
        for(let j=0;j<5;j++)rect(x+rand()*30,y+rand()*3,5+Math.floor(rand()*20),1,"#ffb8cf42");
      }
      ["#754798","#4b3381","#20194a","#141333","#0a0a20"].forEach((color,k)=>{
        let noise=0;
        for(let x=0;x<w;x++){
          const edge=Math.abs(x/w-.5)*2;
          noise=noise*.93+rand()*1.6-.8;
          const y=h*(.91+k*.036-edge*.19)+noise+Math.sin(x*.06+k*2)*5+Math.sin(x*.13+k)*2;
          rect(x,y,1,h,color);
          if(k>=2 && rand()<.22){
            const size=Math.floor((4+rand()*13)*edge*(k-1));
            for(let j=0;j<size;j++){
              const r=Math.floor(j*.19*(.62+(j%6)*.09));
              rect(x-r,y-size+j,2*r+1,1,color);
            }
            rect(x,y,1,5,color);
          }
        }
      });
    }

      function draw() {
        try { landscape(); } catch (error) {
          window.removeEventListener("resize", draw);
        }
      }
      window.addEventListener("resize", draw);
      draw();
    }
    decorate();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startReproReady, { once: true });
  } else {
    startReproReady();
  }
})();
````

---