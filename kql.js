"use strict";

const sample = [
  ["B2", "10:01", "0", "stopped"],
  ["B7", "10:00", "42", "moving"],
  ["B9", "10:02", "30", "moving"],
  ["B7", "10:04", "55", "moving"],
  ["B2", "10:06", "58", "moving"],
  ["B7", "10:08", "12", "stopped"]
];

const lessons = [
  ["How to read a KQL query",
    "A query starts with a table name. Each pipe sends the rows that survived the previous step into the next operator. Read the query from top to bottom. KQL is case-sensitive: Readings and readings are different names, and where must be lowercase.",
    `Readings
| where Speed > 50
| project BusId, Speed`,
    "This keeps only the fast readings, then shows two columns. On the sample table that is B7 at 55 and B2 at 58. Change the order and you can change the result."],
  ["Look at the data, then keep what you need",
    "take returns a sample of rows. project chooses columns. where keeps rows that match a condition. Use == for equality. Filter on the real datetime column when you can, for example where T >= ago(1h).",
    `Readings
| take 5

Readings
| where Status == "moving"
| project BusId, T, Speed`,
    "take is for looking around. It does not sort, so do not use it when you need the newest or the fastest rows. where comes before summarize when you want to drop rows before grouping."],
  ["Count, average, and time buckets",
    "summarize changes the grain of the result. count() counts rows. dcount(BusId) estimates how many different buses appear. bin(T, 5m) puts each timestamp into a five-minute bucket. avg, min, max, and sum work inside summarize.",
    `Readings
| summarize Readings = count(), AvgSpeed = avg(Speed) by BusId

Readings
| summarize AvgSpeed = avg(Speed) by BusId, bin(T, 5m)`,
    "The first query returns one row per bus. The second returns one row per bus and five-minute bucket. bin is a fixed bucket, not a rolling window."],
  ["Latest status is not the same as a filter",
    "arg_max(T, *) returns the whole latest row for each group. max(T) returns only the timestamp. For current status, choose the latest row first, then filter. If you filter first, an old stopped event can survive even after the bus started moving again.",
    `Readings
| summarize arg_max(T, *) by BusId
| where Status == "stopped"
| project BusId, T`,
    "On the sample data, only B7 is currently stopped. B2 was stopped at 10:01 and moving at 10:06, so B2 must not appear. Filtering Status == \"stopped\" before arg_max would incorrectly keep B2."],
  ["Add a calculated column and read JSON",
    "extend adds a column and keeps the others. project can also create a column, but it drops every column you do not list. Event payloads often arrive as text. parse_json turns that text into fields you can read, and todouble converts a value before you compare or average it.",
    `Readings
| extend Fast = Speed > 50

Events
| extend speed = todouble(parse_json(Payload).speed)
| where speed > 50`,
    "If speed is still a string, a numeric comparison can fail or behave unexpectedly. Parse and convert before filtering."],
  ["Join a lookup table carefully",
    "join combines two tables. KQL’s default join kind is innerunique, which removes duplicate keys from the left table before matching. Use kind=inner when every matching left row must stay. Use kind=leftouter when unmatched left rows must stay. lookup is useful when a small dimension table adds attributes to a larger fact table.",
    `Readings
| join kind=inner (Buses) on BusId
| project BusId, Route, Speed`,
    "If Readings has three rows for B7 and Buses has one B7 row, kind=inner keeps all three speed rows. The default innerunique can collapse those left-side duplicates and under-count events."]
];

const exercises = [
  ["Warm-up", "Show BusId, T, and Speed for readings faster than 50.",
    `Readings
| where Speed > 50
| project BusId, T, Speed`,
    "Two rows: B7 at 10:04 with speed 55, and B2 at 10:06 with speed 58."],
  ["Group", "Return the average speed for each bus.",
    `Readings
| summarize AvgSpeed = avg(Speed) by BusId`,
    "B7 averages (42 + 55 + 12) / 3. B2 averages (0 + 58) / 2. B9 has one reading, 30."],
  ["Current state", "Which buses are currently stopped?",
    `Readings
| summarize arg_max(T, *) by BusId
| where Status == "stopped"
| project BusId, T`,
    "Only B7. Its latest row, at 10:08, is stopped. B2 stopped at 10:01, then moved at 10:06."],
  ["Exam trap", "A classmate writes this query for currently stopped buses. What is wrong?",
    `Readings
| where Status == "stopped"
| summarize arg_max(T, *) by BusId`,
    "The filter runs first, so B2’s later moving row is already gone. The query then reports B2 as stopped. Choose the latest row before testing the current status."]
];

const reading = [
  ["Write your first KQL query", "Microsoft Learn module. Start here if the pipe syntax is new.", "https://learn.microsoft.com/en-us/training/modules/write-first-query-kusto-query-language/"],
  ["Learn common operators", "Official tutorial for take, project, where, sort, and top, using the public StormEvents sample.", "https://learn.microsoft.com/en-us/kusto/query/tutorials/learn-common-operators?view=microsoft-fabric"],
  ["Use aggregation functions", "summarize, bin, averages, and percentages.", "https://learn.microsoft.com/en-us/kusto/query/tutorials/use-aggregation-functions?view=microsoft-fabric"],
  ["Join data from multiple tables", "join, lookup, and why the default join kind matters.", "https://learn.microsoft.com/en-us/kusto/query/tutorials/join-data-from-multiple-tables?view=microsoft-fabric"],
  ["SQL to KQL cheat sheet", "Side-by-side translations if you already know SELECT, WHERE, and GROUP BY.", "https://learn.microsoft.com/en-us/kusto/query/sql-cheat-sheet?view=microsoft-fabric"],
  ["Work with an Eventhouse", "Fabric module on writing KQL in a KQL database.", "https://learn.microsoft.com/en-us/training/modules/query-data-kql-database-microsoft-fabric/"],
  ["Query the Fabric bike sample", "Tutorial part 5: run a KQL query, chart it, and compare KQL with T-SQL.", "https://learn.microsoft.com/en-us/fabric/real-time-intelligence/tutorial-5-query-data"],
  ["KQL overview", "The language reference starting point for Fabric.", "https://learn.microsoft.com/en-us/kusto/query/?view=microsoft-fabric"]
];

const videos = [
  ["Microsoft Learn Live: Real-Time Analytics in Fabric", "Official session. The KQL portion starts at 40:17.", "https://learn.microsoft.com/en-us/shows/learn-live/get-started-with-microsoft-fabric-ep07-get-started-with-real-time-analytics-in-microsoft-fabric"],
  ["Microsoft Reactor: Real-Time Intelligence", "Official certification session. KQL fundamentals start at 11:20.", "https://www.youtube.com/watch?v=nMjT5jIXkek"],
  ["Query a KQL database in Fabric", "Hands-on lab: create an Eventhouse, open the queryset, and run where, project, and summarize.", "https://www.youtube.com/watch?v=bSscFdbn2Ns"],
  ["DP-700 class: Eventhouse and KQL", "Longer walkthrough of Real-Time Intelligence, the KQL queryset, and query structure.", "https://www.youtube.com/watch?v=N74czFxZ-mU"]
];

function kqlPage() {
  const done = state.learned.length;
  return heading("Learn KQL", `<button class="secondary" data-act="print-kql">Print lessons</button>`) +
    `<p>KQL is the query language for Eventhouse and KQL databases in Microsoft Fabric. Lakehouse queries use SQL. DP-700 streaming questions expect filters, averages, time buckets, latest status, and joins.</p>
    <section class="panel"><h2>Practice table</h2>
      <p>The examples use this small Readings table. T is a time of day. Later lessons also mention an Events table whose Payload column contains JSON text.</p>
      ${meter(done, lessons.length)}
      <p class="small">${done} of ${lessons.length} lessons marked done</p>
      <div class="scroll"><table><thead><tr><th>BusId</th><th>T</th><th>Speed</th><th>Status</th></tr></thead>
      <tbody>${sample.map(row=>`<tr>${row.map(cell=>`<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    </section>
    ${lessons.map(([title,body,code,why],i)=>`<details class="sheet" ${i===0?"open":""}>
      <summary>${i+1}. ${title}</summary><div>
      <label class="weak"><input type="checkbox" data-learned="${i}" ${state.learned.includes(i)?"checked":""}> Mark this lesson done</label>
      <p>${body}</p><pre><code>${code}</code></pre><p>${why}</p></div></details>`).join("")}
    ${subhead("Try these before the streaming quiz")}
    ${exercises.map(([title,prompt,answer,why])=>`<details class="sheet"><summary>${title}</summary><div>
      <p>${prompt}</p><pre><code>${answer}</code></pre><p>${why}</p></div></details>`).join("")}
    ${subhead("Where to run the queries")}
    <div class="panel"><p>In a Fabric workspace, open Real-Time Intelligence, load a sample from the sample gallery, and run a query with Shift+Enter. You can also run the public StormEvents examples from the Microsoft tutorials.</p>
      ${link("https://learn.microsoft.com/en-us/fabric/real-time-intelligence/sample-gallery","Fabric sample gallery")}
    </div>
    ${subhead("Reading")}
    ${reading.map(([title,body,url])=>`<div class="panel"><h3>${title}</h3><p>${body}</p>${link(url,"Open")}</div>`).join("")}
    ${subhead("Videos")}
    <p>Watch the official sessions first. The two community videos are useful for seeing the Fabric screens, but check any product name against Microsoft Learn if the interface has changed.</p>
    ${videos.map(([title,body,url])=>`<div class="panel"><h3>${title}</h3><p>${body}</p>${link(url,"Watch")}</div>`).join("")}
    <div class="actions">${button("streaming","Try the streaming quiz")}<a class="secondary" href="#sheets">KQL cheat sheet</a></div>`;
}
