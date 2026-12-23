"use strict";
const topics = {
  security: ["Security & workspaces", "shield"],
  orchestration: ["Lifecycle & orchestration", "flow"],
  batch: ["Batch ingestion & modeling", "database"],
  streaming: ["Streaming & KQL", "pulse"],
  monitoring: ["Monitoring & errors", "monitor"],
  performance: ["Performance tuning", "bolt"]
};
const domains = ["Implement & manage", "Ingest & transform", "Monitor & optimize"];
const groups = Object.keys(topics);
const questions = {};
const sets = {};
const cases = [];

function addQuestion(id, group, row, scenario = "") {
  const [topic, stem, choices, key, why] = row;
  questions[id] = { id, group, topic, stem, choices, key, why, scenario };
  return id;
}

function register(group, rows) {
  // Interleave topics within each source file before splitting into exclusive sets.
  const ids = rows.map((row, i) => addQuestion(`${group}-${i}`, group, row));
  const spread = ids.map((_, i) => ids[(i * 17) % ids.length]);
  sets[group] = { title: topics[group][0], ids: spread.slice(0, 8) };
  for (let i = 0; i < 4; i++) {
    const exam = sets[`mock${i}`] ??= { title: `Mock exam ${i + 1}`, ids: [], minutes: 100 };
    exam.ids.push(...spread.slice(8 + i * 8, 16 + i * 8));
  }
}

function caseStudy(title, scenario, rows) {
  const name = `case${cases.length}`;
  cases.push(name);
  sets[name] = { title, scenario, ids: rows.map(([group, ...row], i) =>
    addQuestion(`${name}-${i}`, group, row, scenario)) };
}

function shuffled(values) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function begin(name, set, now = Date.now()) {
  const ids = set.scenario ? [...set.ids] : shuffled(set.ids);
  const orders = ids.map(id => shuffled(questions[id].choices.map((_, i) => i)));
  return { name, title: set.title, ids, orders, answers: {}, checked: {}, flags: [], index: 0,
    started: now, deadline: set.minutes ? now + set.minutes * 60000 : 0 };
}

function correct(id, answers) {
  const key = questions[id].key;
  const chosen = answers[id] || [];
  return chosen.length === key.length && key.every(value => chosen.includes(value));
}

function score(ids, answers) {
  return ids.filter(id => correct(id, answers)).length;
}

function changeAnswer(run, id, value) {
  if (run.checked[id]) return;
  const count = questions[id].key.length;
  const chosen = run.answers[id] || [];
  if (count === 1) run.answers[id] = [value];
  else if (chosen.includes(value)) run.answers[id] = chosen.filter(n => n !== value);
  else if (chosen.length < count) run.answers[id] = [...chosen, value];
}

function expired(run, now = Date.now()) {
  return !!run.deadline && now >= run.deadline;
}
