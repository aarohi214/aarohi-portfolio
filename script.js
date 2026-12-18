"use strict";
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const root=document.documentElement;
function setTheme(theme){
  root.dataset.theme=theme;
  const b=$("#theme");b.innerHTML='<span aria-hidden="true">'+(theme==="dark"?"☀":"☾")+'</span>';
  b.setAttribute("aria-label",theme==="dark"?"Switch to light mode":"Switch to dark mode");
  document.querySelector('meta[name="theme-color"]').content=theme==="dark"?"#151220":"#f8f7f1";
  try{localStorage.setItem("aarohi-theme",theme)}catch{}
}
let mode="light";try{if(localStorage.getItem("aarohi-theme")==="dark")mode="dark"}catch{}
setTheme(mode);
$("#theme").addEventListener("click",()=>setTheme(root.dataset.theme==="dark"?"light":"dark"));
const menu=$("#menu"), navLinks=$("#navLinks");
function closeNav(){navLinks.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open navigation");menu.textContent="☰"}
menu.addEventListener("click",()=>{if(navLinks.classList.contains("open"))closeNav();else{navLinks.classList.add("open");menu.setAttribute("aria-expanded","true");menu.setAttribute("aria-label","Close navigation");menu.textContent="×"}});
$$(".nav-links a").forEach(a=>a.addEventListener("click",closeNav));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeNav()});
const projects=$$("#projectGrid .project");
$$(".filter").forEach(b=>b.addEventListener("click",()=>{
  const filter=b.dataset.filter;
  $$(".filter").forEach(x=>{const on=x===b;x.classList.toggle("selected",on);x.setAttribute("aria-pressed",String(on))});
  projects.forEach(p=>{p.hidden=filter!=="all"&&!p.dataset.category.split(" ").includes(filter)});
}));
const cases={
 mentor:{tag:"FULL-STACK / APPLIED AI · JUL – AUG 2026",title:"AI Career Mentor",intro:"A career-guidance platform connecting user-facing resume and interview tools with a backend and persistent structured data.",challenge:"Career preparation often means switching between résumé tools, preparation resources and mock interviews. I built a single application to bring the main workflows together.",work:["Developed résumé analysis, estimated ATS scoring, skill-gap detection, personalised preparation roadmaps and AI mock interviews.","Structured résumé data with PostgreSQL and built authentication for application workflows.","Implemented retrieval-augmented generation with a vector database and containerized the application using Docker Compose."],outcome:"A full-stack project that strengthened my experience integrating React and TypeScript with FastAPI, data storage, authentication, AI services and deployment.",tags:["React","TypeScript","FastAPI","PostgreSQL","RAG","Docker"],repo:"https://github.com/aarohi214/ai-career-mentor"},
 warehouse:{tag:"DATA ENGINEERING · SEP – OCT 2026",title:"SQL Data Warehouse",intro:"A Bronze–Silver–Gold data warehouse project designed to turn raw CRM and ERP source tables into an analytics-ready dataset.",challenge:"Raw operational data needs consistent cleaning, consolidation and modeling before it can support useful analytical queries.",work:["Designed a layered warehouse to consolidate six raw CRM and ERP tables.","Worked on stored-procedure ETL loading and Silver-layer cleaning, including deduplication and null handling.","Modeling a Gold-layer star schema with customer and product dimensions and a sales fact table; documenting data flow and catalog conventions."],outcome:"The project is described as in development on my résumé. It demonstrates practical SQL, ETL and dimensional-modeling concepts.",tags:["SQL Server","T-SQL","ETL","Star schema","Git"]},
 shield:{tag:"APPLIED ML / SECURITY · JAN – FEB 2026",title:"AI CyberShield",intro:"A team phishing-detection project built by extending Praj044/AI-Cybershield. It combines different security signals into a risk score.",challenge:"Phishing detection benefits from multiple checks instead of treating text alone as a definitive indicator.",work:["Implemented a phishing text classifier using TF-IDF features and logistic regression.","Ran phishing, URL and credential checks concurrently with Python ThreadPoolExecutor and aggregated the signals into a 0–100 risk score through a REST API.","Automated Azure App Service deployment using GitHub Actions CI/CD."],outcome:"This team project provided experience in integrating ML classifiers with concurrent backend workflows, API scoring and automated cloud deployment.",tags:["Python","scikit-learn","NLP","REST API","Azure","GitHub Actions"]}
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dialog=$("#caseDialog");let prior;
$$("[data-project]").forEach(b=>b.addEventListener("click",()=>{
  const p=cases[b.dataset.project];if(!p)return;prior=b;
  $("#caseContent").innerHTML='<div class="case-content"><div class="case-kicker">'+esc(p.tag)+'</div><h2 id="caseTitle">'+esc(p.title)+'<span class="period">.</span></h2><p>'+esc(p.intro)+'</p><h3>The challenge</h3><p>'+esc(p.challenge)+'</p><h3>What I worked on</h3><ul>'+p.work.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul><h3>What I learned</h3><p>'+esc(p.outcome)+'</p><div class="tags">'+p.tags.map(x=>'<span>'+esc(x)+'</span>').join("")+'</div>'+(p.repo?'<a class="btn primary" href="'+esc(p.repo)+'" target="_blank" rel="noopener noreferrer">View repository <span>✳</span></a>':'')+'</div>';
  dialog.showModal();$("#closeDialog").focus();
}));
$("#closeDialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener("close",()=>prior?.focus());
const stackData={
 backend:{label:"BACKEND & LANGUAGES",skills:["Python","C++","SQL","FastAPI","REST APIs","PostgreSQL"],text:"Building APIs, integrating application logic and structuring data for reliable services."},
 ai:{label:"AI / ML",skills:["PyTorch","scikit-learn","NLP","RAG","ONNX"],text:"Training and evaluating models, implementing retrieval workflows and optimising models for deployment."},
 data:{label:"DATA & ANALYTICS",skills:["SQL Server","Power BI","Excel","ETL","Data warehousing"],text:"Cleaning and transforming raw data, designing analytical schemas and creating useful reporting foundations."},
 cloud:{label:"CLOUD & DEVOPS",skills:["Azure","Docker","Git","GitHub Actions"],text:"Containerising applications, using version control and automating deployment workflows."},
 foundations:{label:"CS FUNDAMENTALS",skills:["DSA","OOP","DBMS","Computer Networks","Operating Systems"],text:"Understanding the fundamentals behind maintainable software, efficient algorithms and reliable systems."}
};
function selectStack(btn){
 const d=stackData[btn.dataset.stack];if(!d)return;
 $$(".stack-tab").forEach(b=>{const selected=b===btn;b.classList.toggle("selected",selected);b.setAttribute("aria-selected",String(selected));b.tabIndex=selected?0:-1});
 const panel=$("#stackPanel");panel.setAttribute("aria-labelledby",btn.id);
 panel.innerHTML='<div class="stack-panel-top"><span>'+esc(d.label)+'</span><span class="stack-star">✳</span></div><div class="stack-chips">'+d.skills.map(s=>'<span>'+esc(s)+'</span>').join("")+'</div><p>'+esc(d.text)+'</p>';
}
const stackTabs=$$(".stack-tab");stackTabs.forEach((b,i)=>{
 b.tabIndex=i===0?0:-1;
 b.addEventListener("click",()=>selectStack(b));
 b.addEventListener("keydown",e=>{let n=i;if(e.key==="ArrowDown"||e.key==="ArrowRight")n=(i+1)%stackTabs.length;else if(e.key==="ArrowUp"||e.key==="ArrowLeft")n=(i-1+stackTabs.length)%stackTabs.length;else if(e.key==="Home")n=0;else if(e.key==="End")n=stackTabs.length-1;else return;e.preventDefault();selectStack(stackTabs[n]);stackTabs[n].focus()});
});
const terminalData={
 whoami:"Aarohi Patel\nB.Tech ECE (VLSI) · 2027\nSoftware engineering, applied AI,\nbackend systems and data pipelines.",
 stack:"Python · C++ · SQL\nReact · TypeScript · FastAPI\nPostgreSQL · Docker · Azure\nPyTorch · scikit-learn · RAG",
 projects:"AI Career Mentor\nSQL Data Warehouse (in development)\nAI CyberShield (team project)\n\nExplore the work section for details.",
 contact:"Email: paarohi57@gmail.com\nGitHub: aarohi214\nLinkedIn: Aarohi Patel\nLeetCode: paarohi"
};
$$(".terminal-btn").forEach(b=>b.addEventListener("click",()=>{
 $$(".terminal-btn").forEach(x=>{const selected=x===b;x.classList.toggle("active",selected);x.setAttribute("aria-pressed",String(selected))});
 $("#terminalCommand").textContent=b.dataset.terminal;$("#terminalOutput").textContent=terminalData[b.dataset.terminal];
}));
let toastTimer;function toast(msg){const t=$("#toast");t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.hidden=true},3000)}
$("#copyEmail").addEventListener("click",async()=>{
 try{await navigator.clipboard.writeText("paarohi57@gmail.com");toast("Email copied! ✨")}catch{const t=document.createElement("textarea");t.value="paarohi57@gmail.com";t.style.position="fixed";t.style.opacity="0";document.body.append(t);t.select();const ok=document.execCommand("copy");t.remove();toast(ok?"Email copied! ✨":"Email: paarohi57@gmail.com")}
});
if("IntersectionObserver" in window){
 const navs=$$(".nav-links a");
 const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){navs.forEach(a=>{if(a.getAttribute("href")==="#"+e.target.id)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")})}})},{rootMargin:"-15% 0px -65% 0px"});
 ["work","experience","stack","about","home"].forEach(id=>observer.observe(document.getElementById(id)));
}

// Clickable keychains: recruiter-friendly snapshots, on demand.
const charmDialog=$("#charmDialog");
const charmInfo={
 intro:{label:"recruiter TL;DR",title:"Hey, let’s talk tech.",text:"I’m Aarohi, a 2027 B.Tech graduate candidate at MAIT, Delhi, looking for software engineering roles.",bullets:["Backend + applied AI: Python, FastAPI, PostgreSQL, React and Docker.","DRDO internship: SEM defect classification with reported 97% accuracy, 8 classes and edge deployment.","Open to backend, software engineering and applied AI opportunities."],action:"See my projects",href:"#work"},
 stack:{label:"tech check ✷",title:"What’s in my toolkit?",text:"Software, data and applied ML — with the fundamentals to connect them.",bullets:["Python, C++, SQL, FastAPI and REST APIs.","PyTorch, scikit-learn, RAG and ONNX.","PostgreSQL, Docker, Git and Azure."],action:"Explore my full stack",href:"#stack"},
 story:{label:"the plot twist",title:"From chips to code.",text:"My ECE and VLSI background sparked a curiosity about systems. Building software made me want to turn that curiosity into useful products.",bullets:["B.Tech ECE (VLSI), MAIT · 2027.","Hands-on engineering at DRDO and VVDN.","Building full-stack applications and learning how to deploy AI reliably."],action:"Read my story",href:"#about"}
};
let charmTrigger;
$$("[data-charm]").forEach(btn=>btn.addEventListener("click",()=>{
 const data=charmInfo[btn.dataset.charm];if(!data)return;charmTrigger=btn;
 $("#charmContent").innerHTML='<div class="quick-content"><div class="quick-label">'+esc(data.label)+'</div><h2 id="charmTitle">'+esc(data.title)+'</h2><p>'+esc(data.text)+'</p><ul>'+data.bullets.map(t=>'<li>'+esc(t)+'</li>').join("")+'</ul><a class="btn primary" href="'+data.href+'">'+esc(data.action)+' <span aria-hidden="true">✷</span></a></div>';
 $("#charmContent a").addEventListener("click",()=>{charmDialog.close();setTimeout(()=>{$(data.href).scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})},30)});
 charmDialog.showModal();$("#closeCharm").focus();
}));
$("#closeCharm").addEventListener("click",()=>charmDialog.close());
charmDialog.addEventListener("close",()=>charmTrigger?.focus({preventScroll:true}));
charmDialog.addEventListener("click",e=>{if(e.target===charmDialog){const r=charmDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)charmDialog.close()}});
