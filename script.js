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