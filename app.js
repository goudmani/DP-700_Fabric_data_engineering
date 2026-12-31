"use strict";
const app = document.querySelector("#app");
const modal = document.querySelector("#modal");
const store = "fabric-prep-v1";
const state = { date: "", last: {}, saved: [], history: [], active: null, tasks: [], weak: [], learned: [], pipe: [] };
try {
  Object.assign(state, JSON.parse(localStorage.getItem(store) || "{}"));
} catch { document.querySelector("#warning").hidden = false; }
state.learned ??= [];
state.pipe ??= [];
function save() {
  try { localStorage.setItem(store, JSON.stringify(state)); }
  catch { document.querySelector("#warning").hidden = false; }
}
const paths = {
  overview: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  practice: "M4 5h16v12H4zM8 21h8M8 11l3 3 5-6",
  exams: "M9 5H5v16h14V5h-4M9 3h6v4H9zM9 12h6m-6 4h4",
  sheets: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  plan: "M3 6h18v15H3zM7 3v5m10-5v5M3 11h18M7 15h2m4 0h2",
  mistakes: "M4 10a8 8 0 1 1 2 8M4 4v6h6M12 8v5m0 3v.1",
  saved: "M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4z",
  history: "M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l4 2",
  arrow: "M4 12h16m-6-6 6 6-6 6", next: "m9 6 6 6-6 6",
  shield: "M12 2 4 5v6q0 7 8 11 8-4 8-11V5zM9 12l2 2 4-5",
  flow: "M3 3h7v6H3zM14 15h7v6h-7zM6 9v7q0 2 2 2h6m-3-3 3 3-3 3M14 6h4v5",
  database: "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0",
  pulse: "M2 12h5l3-9 4 18 3-9h5",
  monitor: "M3 4h18v14H3zM8 21h8M12 18v3M6 12h3l2-4 3 6 2-3h2",
  bolt: "M14 2 4 14h7l-1 8 10-12h-7z",
  target: "M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5m0 5 9-9m-4 0v4h4",
  check: "m5 12 4 4 10-10", flag: "M5 22V4q4-3 8 0t7 0v10q-3 3-7 0t-8 0",
  stack: "m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",
  report: "M4 3h11l5 5v13H4zM14 3v6h6M8 17v-3m4 3v-6m4 6v-4",
  kql: "M4 6h16M4 12h10M4 18h13M16 10l4 4-4 4",
  pipe: "M4 7h6v4H4zM14 13h6v4h-6zM10 9h4M12 9v6M12 15h2"
};
function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}
const titles = { overview:"Overview", practice:"Practice", exams:"Mock exams", sheets:"Cheat sheets", kql:"Learn KQL", pipe:"Pipelines", plan:"Study plan",
  mistakes:"Mistakes", saved:"Saved", history:"History", report:"AI review" };
const official = "https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/";
const ids = Object.keys(questions);
sets.diagnostic = { title:"Mixed diagnostic", ids: groups.flatMap(g => sets[g].ids.slice(0,2)) };
const esc = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const pct = (n,d) => d ? `${Math.round(n/d*100)}%` : "—";
const completed = list => list.filter(id => id in state.last).length;
const missed = () => ids.filter(id => state.last[id] === false);
const displayDate = d => new Date(d).toLocaleDateString("en-US", {month:"short",day:"numeric",year:"numeric"});
const currentPage = () => location.hash.slice(1) || "overview";
const latest = key => state.history.find(r => r.name === key);
const dateButton = () => `<button class="date" data-act="date">${icon("plan")}${state.date ? `Exam · ${displayDate(state.date+"T12:00")}` : "Set exam date"}</button>`;
const button = (name,label,cls="primary") => `<button class="${cls}" data-start="${name}">${label} ${icon("arrow")}</button>`;
const heading = (name, action="") => `<header><h1>${name}</h1>${action}</header>`;
const subhead = (name, action="") => `<div class="row sub"><h2>${name}</h2>${action}</div>`;
const link = (url, label) => `<a class="textlink" href="${url}" target="_blank" rel="noopener">${label} ↗</a>`;
const meter = (n,d) => `<progress value="${n}" max="${d}">${n} / ${d}</progress>`;
function move(hash) {
  if (currentPage() === hash) render();
  else location.hash = hash;
}
function resume() {
  const r = state.active;
  return r ? `<a href="#quiz" class="resume"><span>Resume ${esc(r.title)} · Question ${r.index+1} of ${r.ids.length}${r.deadline ? " · Timer running" : ""}</span>${icon("arrow")}</a>` : "";
}
function drills() {
  return `<div class="grid">${groups.map(g => {
    const [title, pic] = topics[g];
    const set = sets[g], n = completed(set.ids);
    return `<button class="tile" data-start="${g}"><span class="row"><span class="symbol">${icon(pic)}</span>${icon("next")}</span>
      <strong>${title}</strong><span class="small">${n} of ${set.ids.length} answered${state.weak.includes(g)?" · Review":""}</span>${meter(n,set.ids.length)}</button>`;
  }).join("")}</div>`;
}
function overview() {
  const n = completed(ids);
  const done = Object.keys(sets).filter(k => sets[k].minutes && latest(k)).length;
  const stats = [["stack",n,` / ${ids.length}`,"Questions answered"],["target",pct(n-missed().length,n),"","Latest accuracy"],["exams",done," / 4","Mocks completed"]];
  const r = state.active, tested = latest("diagnostic");
  return heading("Overview",dateButton()) +
    `<section class="hero">
      <div class="eyebrow">DP-700 <span>/</span> MICROSOFT FABRIC</div>
      <h2>Fabric Data Engineer</h2>
      <p>${r ? `${esc(r.title)} · Question ${r.index+1} of ${r.ids.length}${r.deadline?" · Timer running":""}` : tested ? "Build speed with topic drills and case studies." : "Find your starting point with a 12-question diagnostic."}</p>
      ${r?`<a class="primary" href="#quiz">Resume session ${icon("arrow")}</a>`:tested?`<a class="primary" href="#practice">Continue practicing ${icon("arrow")}</a>`:button("diagnostic","Start diagnostic")}
    </section>
    <section class="stats">${stats.map(([pic,num,den,label]) =>
      `<div><span class="symbol">${icon(pic)}</span><div><b>${num}<small>${den}</small></b><span class="small">${label}</span></div></div>`).join("")}</section>
    ${subhead("Practice by topic",`<a class="textlink" href="#practice">All practice ${icon("arrow")}</a>`)}${drills()}
    ${subhead("Exam resources")}
    <div class="panel">${link(assessment,"Microsoft DP-700 Practice Assessment")}<p>Sign in to AI Skills Navigator and launch the free assessment. Mark topics to revisit under Practice.</p>${link(official,"Exam details & sandbox")}</div>`;
}
function practice() {
  return heading("Practice",button("diagnostic","Mixed diagnostic","secondary")) + resume() +
    `<p>Get feedback after each answer. The diagnostic samples two questions from each drill. None of these questions appear in the timed mocks.</p>` +
    subhead("Topic drills") + drills() + subhead("Microsoft practice assessment") +
    `<section class="panel">${link(assessment,"Open AI Skills Navigator")}<p>Launch the official practice assessment after signing in. Check the topics you missed below to mark their drills for review. Your results aren’t imported automatically.</p>
      <div class="grid">${groups.map(g=>`<label class="weak"><input type="checkbox" data-weak="${g}" ${state.weak.includes(g)?"checked":""}> ${topics[g][0]}</label>`).join("")}</div>
    </section>` + subhead("Case studies") +
    cases.map(k => `<div class="panel"><h3>${sets[k].title}</h3><p>${sets[k].scenario}</p>
      <div class="row"><span class="small">${completed(sets[k].ids)} of 6 answered</span>${button(k,"Open case","secondary")}</div></div>`).join("");
}
function exams() {
  return heading("Mock exams") + resume() +
    `<p>Four non-overlapping sets. Each includes 16 questions per domain, with shuffled choices and feedback after submission. The 100-minute clock keeps running if you leave.</p>
    ${[0,1,2,3].map(i=>{
      const name = "mock"+i, r = latest(name);
      return `<div class="panel row"><div><h3>${sets[name].title}</h3><p>48 questions · 100 min${r?` · Last score ${pct(score(r.ids,r.answers),48)}`:""}</p></div>
      ${button(name,state.active?.name===name?"Resume":r?"Retake":"Start mock")}</div>`;
    }).join("")}
    <p>Stretch goal: 90% on two unseen sets, then explain every miss. The real exam uses a scaled passing score of 700. These practice percentages, question counts and exact-match grading are not Microsoft’s scoring formula.</p>
    ${link(official,"Check the official exam details")}`;
}
function study() {
  return heading("Study plan",dateButton()) +
    `<p>${state.date?countdown():"Set your exam date to schedule the final 12 study days."} Check off each session when you can explain your choices without notes.</p>
    <div class="row"><strong>${state.tasks.length} / ${plan.length} sessions</strong>${link("https://microsoftlearning.github.io/mslearn-fabric/","Microsoft Fabric labs")}</div>
    ${meter(state.tasks.length,plan.length)}
    ${plan.map(([title,body,url],i)=>{
      const day = state.date ? new Date(`${state.date}T12:00`) : null;
      if(day) day.setDate(day.getDate()-plan.length+i);
      return `<div class="task"><input type="checkbox" aria-label="Complete ${title}" data-task="${i}" ${state.tasks.includes(i)?"checked":""}>
      <div><span class="small">${day?displayDate(day):`Day ${i+1}`}</span><h3>${title}</h3><p>${body}</p>
      ${url.startsWith("#")?`<a class="textlink" href="${url}">${titles[url.slice(1)]} ${icon("arrow")}</a>`:link(url,"Microsoft Learn")}</div></div>`;
    }).join("")}`;
}
function countdown() {
  const now = new Date();
  const days = (Date.parse(state.date)-Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()))/86400000;
  return days>0 ? `${days} day${days===1?"":"s"} until your exam. ${days<plan.length?"Short on time? Prioritize the diagnostic, weak areas, one fresh mock and its review.":""}` :
    days===0?"Exam day. Review your key mistakes, then take a break.":"Update your exam date to reschedule.";
}
function sheets() {
  return heading("Cheat sheets",`<button class="secondary" data-act="print">Print all</button>`) +
    `<p>Review the deciding clue in each scenario. Examples assume the named tables, columns and connections already exist.</p>
    <input class="search" aria-label="Search cheat sheets" placeholder="Search notes, e.g. watermark, KQL, MERGE…" type="search">
    <p id="nohits" hidden>No matching notes. Try a shorter term.</p>
    ${notes.map(([title,items,code,url],i)=>`<details class="sheet" ${i===0?"open":""}>
      <summary>${title}</summary><div>${items.map(([term,body])=>`<p><strong>${esc(term)}</strong> ${esc(body)}</p>`).join("")}
      ${code?`<pre><code>${esc(code)}</code></pre>`:""}${link(url,"Read the documentation")}</div></details>`).join("")}`;
}
function library(saved) {
  const list = saved?state.saved:missed(), name=saved?"saved":"mistakes";
  return heading(titles[name],list.length?button(name,`Practice ${list.length}`):"") +
    `<p>${saved?"Bookmark questions during a quiz or from a score report.":"Questions you miss stay here until you answer them correctly."}</p>` +
    (list.length ? list.map(id=>reviewItem(id,null)).join("") : `<a class="textlink" href="#practice">Go to practice ${icon("arrow")}</a>`);
}
function historyPage() {
  return heading("History",state.history.length?`<a class="secondary" href="#report">Progress report ${icon("arrow")}</a>`:"") + resume() + (state.history.length?state.history.map((r,i)=>
    `<a class="panel row" href="#result-${i}"><div><h3>${esc(r.title)}</h3><span class="small">${displayDate(r.end)} · ${r.ids.length} questions${r.sessionReview?" · AI review saved":""}</span></div>
      <strong>${pct(score(r.ids,r.answers),r.ids.length)} ${icon("next")}</strong></a>`).join("") :
    `<p>Finished sessions and their answer explanations will appear here.</p><a class="textlink" href="#practice">Choose a quiz ${icon("arrow")}</a>`);
}
function showModal(title,body,ok,act) {
  modal.innerHTML=`<h2 id="modalTitle">${title}</h2>${body}<div class="actions"><button class="secondary" data-act="cancel">Cancel</button>
    <button class="primary" data-act="${act}">${ok}</button></div>`;
  modal.showModal();
}
function launch(name, confirmed=false) {
  if(state.active?.name===name) return move("quiz");
  if(state.active && !confirmed) return showModal("Replace current session?",`<p>Starting another set discards the unfinished ${esc(state.active.title)}. Finished results and saved questions stay intact.</p>`,"Replace",`launch:${name}`);
  const set = sets[name] || {title: titles[name], ids: name==="saved"?state.saved:missed()};
  if(!set.ids.length) return;
  if(set.minutes && !confirmed) return showModal(set.title,"<p>48 questions in 100 minutes. The timer cannot pause. Unanswered questions score zero. You can flag and revisit questions before you submit.</p>","Start timer",`launch:${name}`);
  state.active = begin(name,set);
  save();
  move("quiz");
}
function bookmark(id) {
  const active=state.saved.includes(id);
  return `<button class="tool" data-save="${id}" aria-pressed="${active}">${icon("saved")} ${active?"Saved":"Save"}</button>`;
}
function timeLeft(r) {
  const t = Math.max(0,Math.ceil((r.deadline-Date.now())/1000));
  return `${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`;
}
const full = (r,id) => r.answers[id]?.length === questions[id].key.length;
function quiz() {
  const r = state.active;
  if(!r) return practice();
  const i=r.index, id=r.ids[i], q=questions[id], picked=r.answers[id]||[];
  const checked=r.checked[id], multi=q.key.length>1, timed=!!r.deadline;
  const next = i===r.ids.length-1?"Finish":"Next";
  return `<div class="quiz">
    ${heading(esc(r.title),timed?`<b class="clock">${icon("clock")} <span id="clock">${timeLeft(r)}</span></b>`:"")}
    <div class="row"><span class="small">Question ${i+1} of ${r.ids.length}</span>
      <div class="actions"><button class="tool" data-act="flag" aria-pressed="${r.flags.includes(id)}">${icon("flag")} Flag</button>${bookmark(id)}</div></div>
    ${meter(i+1,r.ids.length)}
    ${q.scenario?`<p class="context">${esc(q.scenario)}</p>`:""}
    <h2 class="stem">${esc(q.stem)}</h2><p>Select ${multi?q.key.length:"one"} answer${multi?"s":""}.</p>
    <div class="options">${r.orders[i].map((n,j)=>{
      const selected=picked.includes(n), good=q.key.includes(n);
      const limit=multi && !selected && picked.length>=q.key.length;
      return `<button data-pick="${n}" aria-pressed="${selected}" class="option ${checked?(good?"good":selected?"bad":""):""}" ${checked||limit?"disabled":""}><span>${"ABCDEFGH"[j]}</span><span>${esc(q.choices[n])}</span>${checked&&good?icon("check"):""}</button>`;
    }).join("")}</div>
    ${checked?`<div class="feedback ${correct(id,r.answers)?"good":"bad"}" role="status"><strong>${correct(id,r.answers)?"Correct":"Not quite"}</strong><div>${esc(q.why)}</div></div>`:""}
    <div class="row controls"><button class="secondary" data-act="prev" ${i===0?"disabled":""}>Back</button>
      ${!timed&&!checked?`<button class="primary" data-act="check" ${full(r,id)?"":"disabled"}>Check answer</button>`:
      `<button class="primary" data-act="next">${next} ${icon("arrow")}</button>`}</div>
    <details class="map" ${r.map?"open":""}><summary>Question list · ${r.ids.filter(k=>full(r,k)).length} answered · ${r.flags.length} flagged</summary>
      <div class="numbers">${r.ids.map((k,j)=>`<button data-go="${j}" class="${full(r,k)?"filled":""} ${j===i?"current":""}" aria-label="Question ${j+1}${r.flags.includes(k)?" flagged":""}">${j+1}${r.flags.includes(k)?icon("flag"):""}</button>`).join("")}</div>
    </details>
    <button class="textlink" data-act="submit">End session & review</button>
  </div>`;
}
function askFinish() {
  const r=state.active, missing=r.ids.filter(id=>!full(r,id));
  showModal("Submit answers?",`<p>${missing.length} incomplete · ${r.flags.length} flagged. Incomplete questions count as incorrect. Answers will be locked.</p>`,"Submit","finish");
}
function finish() {
  const r=state.active;
  if(!r) return;
  if(modal.open) modal.close();
  r.end=Date.now();
  for(const id of r.ids) state.last[id]=correct(id,r.answers);
  if(state.history.length) delete state.history[0].progressReview;
  state.history.unshift(r);
  state.active=null;
  save();
  move("result-0");
}
function reviewItem(id,r) {
  const q=questions[id], right=r&&correct(id,r.answers);
  const text = ns => ns?.length ? ns.map(n=>esc(q.choices[n])).join("<br>"):"Unanswered";
  return `<details class="sheet"><summary>${r?`<span class="${right?"yes":"no"}">${right?"Correct":"Missed"}</span> `:""}${esc(q.topic)}${r?.flags.includes(id)?" · Flagged":""}
    <span class="preview">${esc(q.stem)}</span></summary><div>
    ${q.scenario?`<p>${esc(q.scenario)}</p>`:""}<strong class="stem">${esc(q.stem)}</strong>
    ${r&&!right?`<p>Your answer: ${text(r.answers[id])}</p>`:""}
    <p class="yes">Correct: ${text(q.key)}</p><p>${esc(q.why)}</p>${bookmark(id)}</div></details>`;
}
function result(r) {
  if(!r) return historyPage();
  const n=score(r.ids,r.answers), count=r.ids.length;
  const sorted=[...r.ids].sort((a,b)=>Number(correct(a,r.answers))-Number(correct(b,r.answers)));
  return heading(esc(r.title),`<a class="textlink" href="#history">History ${icon("arrow")}</a>`) +
    `<div class="panel"><h2>${pct(n,count)} · ${n} / ${count} correct</h2>
    <p>${expired(r,r.end)?"Time expired · ":""}${displayDate(r.end)} · Exact-match practice score</p>
    ${domains.map((d,i)=>{
      const list=r.ids.filter(k=>groups.indexOf(questions[k].group)>>1===i);
      const good=score(list,r.answers);
      return list.length?`<div class="row">${d}<b>${good} / ${list.length}</b></div>${meter(good,list.length)}`:"";
    }).join("")}</div>
    <div class="actions"><a class="primary" href="#report-${r.end}">${r.sessionReview?"View AI review":"Get AI review"} ${icon("arrow")}</a>
    ${missed().length?button("mistakes","Retry all mistakes","secondary"):""}<a class="secondary" href="#sheets">Cheat sheets</a></div>
    ${subhead("Answer review · misses first")}${sorted.map(id=>reviewItem(id,r)).join("")}`;
}
function render(top=true) {
  const page=currentPage();
  const active=page==="quiz"?(state.active?.deadline?"exams":"practice"):page.startsWith("result-")?"history":page.startsWith("report-")?"report":page;
  document.querySelector("#nav").innerHTML=Object.entries(titles).map(([k,v])=>{
    const badge=k==="mistakes"?missed().length:k==="saved"?state.saved.length:0;
    return `${k==="mistakes"?'<div class="section">REVIEW</div>':""}<a href="#${k}" ${k===active?'aria-current="page"':""}>${icon(k)}${v}${badge?`<small>${badge}</small>`:""}</a>`;
  }).join("");
  const views={ overview,practice,exams,plan:study,sheets,kql:kqlPage,pipe:pipePage,history:historyPage,saved:()=>library(true),mistakes:()=>library(false),quiz };
  if(active==="report") app.innerHTML=reportPage();
  else app.innerHTML=page.startsWith("result-")?result(state.history[Number(page.slice(7))]):(Object.hasOwn(views,page)?views[page]:overview)();
  if(top) window.scrollTo(0,0);
}
function toggle(list,id) {
  return list.includes(id)?list.filter(v=>v!==id):[...list,id];
}
app.addEventListener("submit",event=>{
  if(event.target.id!=="review-form") return;
  event.preventDefault();
  submitReview(event.target);
});
document.addEventListener("click",event=>{
  const el=event.target.closest("button");
  if(!el) return;
  const {act,start,pick,go,save:mark}=el.dataset;
  const r=state.active;
  if(r && expired(r)) return finish();
  if(act==="cancel-review") return cancelReview();
  if(el.form?.id==="review-form") return;
  if(act==="print-report") return window.print();
  if(act==="print-kql" || act==="print-pipe") {
    const closed=app.querySelectorAll("details:not([open])");
    app.querySelectorAll("details").forEach(d=>d.open=true);
    window.print();
    closed.forEach(d=>d.open=false);
    return;
  }
  if(mark) {
    state.saved=toggle(state.saved,mark);
    save();
    if(currentPage()==="saved") render(false);
    else {
      el.outerHTML=bookmark(mark);
      const navLink=document.querySelector('nav a[href="#saved"]');
      navLink.innerHTML=icon("saved")+"Saved"+(state.saved.length?`<small>${state.saved.length}</small>`:"");
    }
    return;
  }
  if(start) return launch(start);
  if(modal.open) modal.close();
  if(act==="cancel") return;
  if(act?.startsWith("launch:")) return launch(act.slice(7),true);
  if(act==="date") return showModal("Your exam date",`<p>Schedule your study plan on this device.</p><input type="date" aria-label="Exam date" value="${esc(state.date)}">`,"Save date","setdate");
  if(act==="setdate") {
    state.date=modal.querySelector("input").value;
    save(); render(false); return;
  }
  if(act==="print") {
    const closed=app.querySelectorAll("details:not([open])");
    const hidden=app.querySelectorAll("details[hidden]");
    app.querySelectorAll("details").forEach(d=>{ d.hidden=false; d.open=true; });
    window.print();
    closed.forEach(d=>d.open=false);
    hidden.forEach(d=>d.hidden=true);
    return;
  }
  if(!r) return;
  const id=r.ids[r.index];
  r.map=!!app.querySelector(".map[open]");
  if(pick!==undefined) changeAnswer(r,id,Number(pick));
  if(go!==undefined) r.index=Number(go);
  if(act==="flag") r.flags=toggle(r.flags,id);
  if(act==="check" && full(r,id)) r.checked[id]=true;
  if(act==="prev") r.index--;
  if(act==="submit" || (act==="next" && r.index===r.ids.length-1)) return askFinish();
  if(act==="finish") return finish();
  if(act==="next") r.index++;
  save();
  render(go!==undefined || act==="next" || act==="prev");
  if(pick!==undefined) app.querySelector(`[data-pick="${pick}"]`)?.focus({preventScroll:true});
  if(act==="check") app.querySelector(".feedback").scrollIntoView({block:"nearest"});
});
app.addEventListener("change",e=>{
  const {weak,task,learned,pipe}=e.target.dataset;
  if(weak) state.weak=toggle(state.weak,weak);
  else if(task!==undefined) state.tasks=toggle(state.tasks,Number(task));
  else if(learned!==undefined) state.learned=toggle(state.learned,Number(learned));
  else if(pipe) state.pipe=toggle(state.pipe,pipe);
  else return;
  save();render(false);
});
app.addEventListener("input",e=>{
  if(!e.target.matches(".search")) return;
  const term=e.target.value.trim().toLowerCase();
  app.querySelectorAll(".sheet").forEach((d,i)=>{
    d.hidden=!d.textContent.toLowerCase().includes(term);
    d.open=term?!d.hidden:i===0;
  });
  app.querySelector("#nohits").hidden=!!app.querySelector(".sheet:not([hidden])");
});
function tick() {
  const r=state.active;
  if(!r?.deadline) return;
  if(expired(r)) return finish();
  const clock=document.querySelector("#clock");
  if(clock) clock.textContent=timeLeft(r);
}
window.addEventListener("hashchange",()=>{cancelReview();render();});
window.addEventListener("pagehide",()=>{
  cancelReview();
  const key=app.querySelector("#review-key");
  if(key) key.value="";
});
document.addEventListener("visibilitychange",tick);
setInterval(tick,1000);
render();
tick();
