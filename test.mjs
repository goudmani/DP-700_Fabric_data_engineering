import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL(".", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const ctx = vm.createContext({});
for (const [, path] of read("index.html").matchAll(/<script src="([^"]+)"/g)) {
  const script = new vm.Script(read(path), {filename: path});
  if (path !== "app.js") script.runInContext(ctx);
}
const {questions, sets, groups, cases, notes, plan, begin, correct, score, changeAnswer, expired} =
  vm.runInContext("({questions,sets,groups,cases,notes,plan,begin,correct,score,changeAnswer,expired})",ctx);
const {reviewEvidence}=vm.runInContext("({reviewEvidence})",ctx);
const all = Object.values(questions);
assert.equal(all.length, 258);
assert.equal(new Set(all.map(q=>q.stem.trim().toLowerCase())).size, all.length);
assert.equal(notes.length, 12);
assert.equal(plan.length, 12);
for (const q of all) {
  const {id, stem, topic, choices, key, why}=q;
  assert.ok(stem.length>40 && topic && why.length>40, id);
  assert.ok(choices.length>=4 && choices.every(s=>s.trim()),id);
  assert.equal(new Set(choices).size,choices.length,id);
  assert.ok(key.length>0 && key.length<choices.length,id);
  assert.equal(new Set(key).size,key.length,id);
  assert.ok(key.every(i=>Number.isInteger(i) && choices[i]),id);
  assert.ok(!correct(id,{}),id);
  assert.ok(!correct(id,{[id]:key.slice(1)}),id);
  assert.ok(!correct(id,{[id]:[...key,choices.findIndex((_,i)=>!key.includes(i))]}),id);
}
const included = new Set();
for(const [name,set] of Object.entries(sets)) {
  assert.equal(set.ids.length, set.minutes ? 48 : cases.includes(name) ? 6 : 8, name);
  const r = begin(name,set,1000);
  if(set.minutes) {
    assert.equal(set.minutes,100);
    assert.ok(!expired(r,6000999) && expired(r,6001000));
  } else assert.ok(!expired(r,9999999));
  for (const g of groups) {
    const n = r.ids.filter(id=>questions[id].group===g).length;
    assert.equal(n,set.minutes?8:cases.includes(name)?1:g===name?8:0, name);
  }
  r.ids.forEach((id,i)=>{
    assert.ok(!included.has(id),`Overlap: ${id}`);
    included.add(id);
    const q=questions[id];
    assert.equal(new Set(r.orders[i]).size,q.choices.length);
    for(const n of r.orders[i]) if(q.key.includes(n)) changeAnswer(r,id,n);
    assert.ok(correct(id,r.answers),id);
    r.checked[id]=true;
    changeAnswer(r,id,q.choices.findIndex((_,k)=>!q.key.includes(k)));
    assert.ok(correct(id,r.answers),id);
  });
  assert.equal(score(r.ids,JSON.parse(JSON.stringify(r.answers))),r.ids.length);
}
assert.equal(included.size,all.length);
for(let i=0;i<4;i++) {
  const run=begin(`mock${i}`,sets[`mock${i}`]);
  run.answers=Object.fromEntries(run.ids.map(id=>[id,questions[id].key]));
  run.end=i;
  const data=reviewEvidence([run]);
  assert.equal(data.correct,48);
  assert.equal(data.unanswered,0);
  assert.equal(data.incomplete,0);
  assert.ok(data.examples.length>0 && data.examples.length<=6);
  assert.ok(JSON.stringify(data).length<10000);
  assert.ok(data.examples.every(e=>e.outcome==="correct"&&e.selected.length===e.expected.length));
}
console.log(`Verified ${all.length} unique questions (${all.filter(q=>q.key.length>1).length} multi-select), balanced mocks, case studies, scoring, answer locks, expiration and bounded review evidence.`);
