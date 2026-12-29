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
    // Only the description is sent, and only on an explicit click.
    const desc=$("description"), improve=$("improve"), noticeAI=$("aiNotice");
    let pending=null, cached=null;
    function dismissAI(){
      if(pending) pending.abort();
      pending=null;
      improve.disabled=false;
      $("rewrite").hidden=true;
      $("aiText").textContent="";
      noticeAI.textContent="";
    }
    function displayAI(){
      if(!cached || desc.value.trim()!==cached.input)return;
      if(cached.input===cached.text){
        noticeAI.textContent="No wording changes suggested. Add details if you can.";
        return;
      }
      noticeAI.textContent="";
      $("aiText").textContent=cached.text;
      $("rewrite").hidden=false;
    }
    desc.oninput=dismissAI;
    form.onreset=()=>{dismissAI();cached=null};
    $("keepAI").onclick=dismissAI;
    $("acceptAI").onclick=()=>{
      if(cached && desc.value.trim()===cached.input){
        desc.value=cached.text;
        desc.setCustomValidity("");
        hint();
      }
      dismissAI();
      desc.focus();
    };
    improve.onclick=async()=>{
      const input=desc.value.trim();
      if(pending)return;
      if(!input){noticeAI.textContent="Write a description first.";desc.focus();return}
      if(location.protocol==="file:" || (location.origin && location.origin!=="http://127.0.0.1:8787")){
        noticeAI.textContent="Open http://127.0.0.1:8787 to use AI. You can still check your report offline.";
        return;
      }
      if(cached && cached.input===input){displayAI();return}
      const controller=new AbortController();
      pending=controller;
      improve.disabled=true;
      noticeAI.textContent="Improving your description…";
      const timer=setTimeout(()=>controller.abort(),50000);
      try{
        const res=await fetch("/api/improve",{
          method:"POST",headers:{"Content-Type":"application/json"},
          body:JSON.stringify({description:input}),signal:controller.signal
        });
        if(pending!==controller)return;
        const data=await res.json().catch(()=>null);
        if(pending!==controller || desc.value.trim()!==input)return;
        if(!res.ok || typeof data?.suggestion!=="string" || !data.suggestion.trim() || data.suggestion.length>2000){
          const fallback=res.status===429?"Please wait a minute before trying AI again.":
            "Local API HTTP "+res.status+". Restart npm run dev and open http://127.0.0.1:8787.";
          noticeAI.textContent=data?.diagnostic || fallback;
          return;
        }
        cached={input,text:data.suggestion.trim()};
        displayAI();
      }catch{
        if(pending===controller)noticeAI.textContent=controller.signal.aborted?"TIMEOUT — Retry in a moment.":"Local API unavailable. Start npm run dev and open http://127.0.0.1:8787.";
      }finally{
        clearTimeout(timer);
        if(pending===controller){pending=null;improve.disabled=false}
      }
    };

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
      dismissAI();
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
