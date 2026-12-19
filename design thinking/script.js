/* ===========================================================
   EDIT YOUR CONTENT HERE
   For each step: tagline = one short line under the title,
   body = HTML (use <p>, <ul><li>, <strong> etc.).
   =========================================================== */
   const PLACEHOLDER = '<p class="placeholder">Your description goes here.</p>';

   const STEPS = [
     {id:"empathy",  name:"Empathy",  x:658,  y:85,  rx:107, ry:55, color:"#ff00ff", ink:"#000", tagline:"Ask!", body:PLACEHOLDER},
     {id:"define",   name:"Define",   x:961,  y:227, rx:108, ry:55, color:"#f7941d", ink:"#000", tagline:"How Might We...?", body:PLACEHOLDER},
     {id:"ideate",   name:"Ideate",   x:1020, y:525, rx:108, ry:55, color:"#ffee22", ink:"#000", tagline:"Blue Sky Thinking", body:PLACEHOLDER},
     {id:"sort",     name:"Sort",     x:853,  y:777, rx:108, ry:55, color:"#00ff00", ink:"#000", tagline:"What Do I Need?", body:PLACEHOLDER},
     {id:"prototype",name:"Prototype",x:466,  y:783, rx:113, ry:57, color:"#ed1c24", ink:"#000", tagline:"Make something!", body:PLACEHOLDER},
     {id:"test",     name:"Test",     x:295,  y:543, rx:108, ry:55, color:"#7f4fd6", ink:"#fff", tagline:"Observe", body:PLACEHOLDER},
     {id:"debrief",  name:"Debrief",  x:366,  y:222, rx:108, ry:55, color:"#3fa9f5", ink:"#000", tagline:"Reflect", body:PLACEHOLDER}
   ];
   
   /* Pink loop-back arrows. Drafts: rewrite the text to match your version. */
   const LOOPS = [
     {name:"Debrief back to Define", d:"M500,241 L822,241", color:"#ff7eb0",
      body:"<p>What you learned may change how you see the problem. Reframe it, then run the cycle again.</p>"},
     {name:"Debrief back to Prototype", d:"M477,258 Q620,430 495,655", color:"#ff7eb0",
      body:"<p>The idea holds up, but the build needs work. Refine the prototype using what you heard.</p>"},
     {name:"Test back to Ideate", d:"M418,532 L890,532", color:"#ff7eb0",
      body:"<p>If testing shows the idea doesn’t work, generate new ones instead of patching it.</p>"},
     {name:"Sort back to Define", d:"M853,695 Q740,500 888,288", color:"#ff7eb0",
      body:"<p>If nothing you sorted solves the problem, the problem itself may need redefining.</p>"}
   ];
   /* =========================================================== */
   
   const NS = "http://www.w3.org/2000/svg";
   const dlg = document.getElementById("dlg");
   const head = document.getElementById("dhead");
   let opener = null;
   
   function el(tag, attrs, parent){
     const e = document.createElementNS(NS, tag);
     for (const k in attrs) e.setAttribute(k, attrs[k]);
     parent && parent.appendChild(e);
     return e;
   }
   function openDlg(title, tag, body, bg, ink, trigger){
     opener = trigger;
     document.getElementById("dtitle").textContent = title;
     document.getElementById("dtag").textContent = tag || "";
     document.getElementById("dtag").hidden = !tag;
     document.getElementById("dbody").innerHTML = body;
     head.style.background = bg; head.style.color = ink;
     dlg.showModal();
   }
   function activate(node, fn){
     node.setAttribute("tabindex","0");
     node.setAttribute("role","button");
     node.addEventListener("click", fn);
     node.addEventListener("keydown", e => { if (e.key==="Enter"||e.key===" "){ e.preventDefault(); fn(); } });
   }
   
   const loopsG = document.getElementById("loops");
   LOOPS.forEach((l, i) => {
     const g = el("g", {class:"loop","aria-label":"Why loop back: "+l.name}, loopsG);
     el("path", {class:"vis draw", pathLength:1, d:l.d, "marker-end":"url(#ap)"}, g);
     el("path", {class:"hit", d:l.d}, g);
     activate(g, () => openDlg(l.name, "Why loop back?", l.body, "#ffd3e4", "#000", g));
   });
   
   const nodesG = document.getElementById("nodes");
   STEPS.forEach(s => {
     const g = el("g", {class:"node","aria-label":s.name}, nodesG);
     el("ellipse", {cx:s.x, cy:s.y, rx:s.rx, ry:s.ry, fill:s.color}, g);
     const t = el("text", {x:s.x, y:s.y+2}, g); t.textContent = s.name;
     activate(g, () => openDlg(s.name, s.tagline, s.body, s.color, s.ink, g));
   });
   
   document.getElementById("close").addEventListener("click", () => dlg.close());
   dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
   dlg.addEventListener("close", () => { opener && opener.focus(); });