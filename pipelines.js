"use strict";

const pipeStart = [
  ["Copy data", "Move the rows or files."],
  ["Copy job", "Run an existing full or incremental copy."],
  ["Lookup", "Read a control table or a watermark."],
  ["ForEach", "Repeat a step once per file or table."],
  ["If Condition", "Choose a path after a check."],
  ["Notebook", "Run Spark or Python transformation."],
  ["Dataflow", "Run an existing Power Query clean-up."],
  ["Script", "Run SQL that changes a warehouse or database."],
  ["Fail", "Stop the run when a business rule fails."]
];

const pipeGroups = [
  ["Move data", [
    ["Copy data",
      "Copy data reads from a source and writes to a destination. It can map columns, convert simple types, compress files, and stage a large move. It moves data. Joins, unpivots, and custom business rules belong in a Dataflow, notebook, or SQL step.",
      "Use it for a scheduled full load, an incremental extract, or a move between a lakehouse, warehouse, SQL database, or file store.",
      "Set the source connection and table, query, or folder. Set the destination and the write action. Import schemas and map columns when the names differ. Parameterize the path or table when one activity must handle many files.",
      "A retry after a partial write can duplicate rows unless the destination step is safe to run twice. Check rows read, rows written, and skipped rows in the activity output."],
    ["Copy job",
      "The Copy job activity runs an existing Copy job from the pipeline. The Copy job itself can do a full copy or an incremental copy, including a watermark or change data capture when the connector supports it.",
      "Use it when the move is already defined as a Copy job, and the pipeline must start that job together with later transforms or notifications.",
      "Add Copy job, choose the connection, workspace, and Copy job item. Chain later activities to its success path. You can also create a new Copy job from the activity.",
      "A Copy activity is the better fit when the pipeline must parameterize each table or folder from Lookup and ForEach. A Copy job tracks its own incremental state."],
    ["Delete data",
      "Delete data removes files or folders from a supported store after the pipeline no longer needs them.",
      "Use it to clear a landing folder after a successful load, or to remove temporary files created by an earlier step.",
      "Choose the connection, folder, optional file name or wildcard, and whether the delete is recursive. Run it on the success path so a failed load keeps the source files for a retry.",
      "Wildcards are * and ?. A failed load should keep the files. Put Delete data after the load succeeds."]
  ]],
  ["Transform and maintain data", [
    ["Dataflow",
      "The Dataflow activity runs an existing Dataflow Gen2. The dataflow owns the Power Query steps. The pipeline owns when that refresh runs and which parameter value it receives.",
      "Use it when the clean-up already exists as a dataflow, or when low-code joins, types, and reshaping are enough.",
      "Select the workspace and dataflow. If the dataflow uses public parameters, refresh the parameter list and map each required parameter. A pipeline parameter with the same name does not pass the value by itself.",
      "Timeout and cancellation apply to Dataflow Gen2 with CI/CD support. Without that support, a pipeline timeout is ignored and cancelling the pipeline does not stop the dataflow."],
    ["Notebook",
      "The Notebook activity runs a Fabric notebook on Spark. The notebook can use PySpark, Spark SQL, or Python packages to clean, join, or merge data.",
      "Use it for custom code, large distributed transforms, Delta merges, and logic that a Copy mapping cannot express.",
      "Select the notebook and the run identity. Pass base parameters whose names match the notebook parameter cell. Names use letters, digits, and underscores, such as load_date.",
      "The notebook must already exist. A session tag can reuse a Spark session when high concurrency for pipelines is enabled in the workspace. The activity cannot call a notebook in another region."],
    ["Spark Job Definition",
      "This activity runs a Spark job definition, which is a packaged Spark application with its own main file and settings.",
      "Use it when the transformation is already published as a Spark job definition, and the pipeline only needs to start that job.",
      "Select the workspace and job. You can override driver and executor cores, memory, dynamic allocation, and Spark properties for this run.",
      "Detailed Spark monitoring stays on the Spark job definition itself. The pipeline output shows the activity result."],
    ["Script",
      "The Script activity runs SQL against a Fabric warehouse, Fabric SQL database, Azure SQL, SQL Server, Synapse, PostgreSQL, Oracle, or Snowflake.",
      "Use Query when the script must return rows. Use NonQuery for INSERT, UPDATE, DELETE, MERGE, CREATE, or DROP.",
      "Choose the connection, Query or NonQuery, and the script. Dynamic content can insert a load date or a table name into the script.",
      "A warehouse merge or stored cleanup often belongs here. The Lakehouse SQL analytics endpoint can run views and queries. Writes to lakehouse Delta tables use Spark."],
    ["Stored procedure",
      "This activity runs a stored procedure that already exists in a supported SQL store, including a Fabric warehouse or SQL database.",
      "Use it when the load logic is already written as a procedure and the pipeline should call that procedure with parameters.",
      "Select the connection and procedure. Import the procedure parameters, then set each value directly or with an expression.",
      "The activity calls one procedure. Ad hoc SQL belongs in a Script activity."],
    ["KQL",
      "The KQL activity runs a Kusto query against a KQL database.",
      "Use it to check an Eventhouse table, run a control query, or execute a KQL command as one pipeline step.",
      "Select the KQL database connection, enter the query, and set a timeout. The default timeout is 20 minutes.",
      "Streaming ingestion belongs in Eventstream or a notebook. This activity runs a query during the pipeline."],
    ["Lakehouse maintenance",
      "Lakehouse maintenance runs Optimize or Vacuum on lakehouse tables from the pipeline.",
      "Use Optimize after a large load that created many small files. Use Vacuum to remove files the table no longer references.",
      "Select the lakehouse, table, and operation. Place it after the write that changed the table.",
      "Vacuum follows the table retention setting. Keep enough history for time travel and readers. As of the current Microsoft documentation, this activity does not support schema-enabled lakehouses or workspaces with Private Link."],
    ["Refresh SQL analytics endpoint",
      "This activity asks a lakehouse SQL analytics endpoint to pick up recent data and schema changes.",
      "Use it after a notebook, copy, or maintenance step when reports or SQL clients must see the latest lakehouse state at a known point in the run.",
      "Select the workspace and the SQL analytics endpoint. Run one refresh after the lakehouse writes finish.",
      "A Success output means unsynced data was applied. NotRun means nothing new needed a sync. The refresh can fail while another process is writing to the lakehouse."],
    ["Refresh materialized lake view",
      "This activity refreshes the materialized lake views in a lakehouse so cached results match the latest source data.",
      "Use it after ingestion or transformation when downstream queries read those views.",
      "Select the workspace and lakehouse. The current activity refreshes every materialized lake view in that lakehouse.",
      "Selective refresh of one view is not supported yet. The current activity also has limits for service principal and workspace identity authentication."],
    ["HDInsight",
      "The HDInsight activity runs a job on an HDInsight cluster.",
      "Use it when the Spark or Hadoop job already lives on HDInsight and the Fabric pipeline is the scheduler.",
      "Connect to the cluster and choose the job type and settings that cluster requires.",
      "A Fabric notebook or Spark job definition is the usual choice when the code already runs in the Fabric workspace."]
  ]],
  ["Read values and control the run", [
    ["Lookup",
      "Lookup reads rows and returns them to later activities. It can read a table, a file, a query, or a stored procedure.",
      "Use it to read a watermark, a list of tables, or a single control value before the pipeline decides what to do.",
      "Choose the source. Turn off First row only when later steps need every row. One row is in output.firstRow. Many rows are in output.value.",
      "Lookup returns at most 5,000 rows, and the output must stay within 4 MB. A query or procedure must return exactly one result set."],
    ["Get Metadata",
      "Get Metadata returns properties of a file, folder, or table, such as whether the item exists, its structure, or its column count.",
      "Use it to check that a file arrived, or to inspect a schema, before Copy or a notebook runs.",
      "Choose the connection and item, then select the metadata fields the later expression will read.",
      "Lookup returns data rows. Get Metadata returns properties about the item."],
    ["Filter",
      "Filter keeps the items in an array that match a condition and returns the smaller array in output.value.",
      "Use it after Lookup when a ForEach should process only the enabled feeds, and another step still needs the full list.",
      "Set Items to the source array. In Condition, item() is the current element.",
      "Filter changes the array. It does not start or skip pipeline activities by itself."],
    ["ForEach",
      "ForEach runs its inner activities once for each item in an array.",
      "Use it to copy each table from a control list, or to process each file returned by Lookup.",
      "Set Items to the array, usually @activity('GetTables').output.value. Inside the loop, @item() is the current element. Clear Sequential to process several items at once, and set Batch count to the parallel limit.",
      "Inner activities for one item still run in order. A pipeline variable shared by parallel iterations can mix values between items. Use item() for the per-item value."],
    ["Until",
      "Until repeats its inner activities until a condition becomes true. It checks the condition after each pass, so the inner steps run at least once.",
      "Use it to poll a job status, or to retry a readiness check, until the condition is met or the timeout expires.",
      "Set the exit expression and a timeout. Put the check, and usually a Wait, inside the loop.",
      "An inner activity failure does not stop the Until loop by itself. Plan the condition and the timeout so the loop cannot run forever."],
    ["If Condition",
      "If Condition evaluates a true or false expression, then runs the True activities or the False activities.",
      "Use it when a file event, a row count, or a status should choose between two paths.",
      "Write a Boolean expression, such as a check on a Lookup result. Add the activities for each branch.",
      "A successful activity can still return a business failure. Test the returned value in the condition."],
    ["Switch",
      "Switch evaluates one expression and runs the case whose value matches. The Default case runs when no case matches.",
      "Use it when a market, file type, or status can take several known values.",
      "Set the expression, add a case for each expected value, and put the activities inside that case.",
      "If Condition is enough for a yes or no choice. Switch is clearer when there are several named outcomes."],
    ["Set variable",
      "Set variable writes a new value into an existing pipeline variable of type String, Bool, or Array. It can also set a pipeline return value.",
      "Use it to remember a watermark, a status, or a path for a later activity.",
      "Create the variable on the pipeline Variables tab first, then choose it in the activity and set the value.",
      "A parameter is an input supplied when the run starts. A variable can change during the run."],
    ["Append variable",
      "Append variable adds one value to an existing array variable.",
      "Use it to collect file names, table names, or status messages as the pipeline runs.",
      "Create an Array variable first. The appended value is stored as a string.",
      "Set variable replaces the variable. Append variable adds one more item."],
    ["Wait",
      "Wait pauses the pipeline for a number of seconds, then continues.",
      "Use it between readiness checks, or to give an upstream system time to finish.",
      "Enter the seconds, or an expression that calculates them.",
      "A fixed wait does not follow daylight saving changes. Separate schedules with their own time zones are the reliable way to run at a local clock time."],
    ["Fail",
      "Fail marks the pipeline as failed and records a custom error message and error code.",
      "Use it when a query succeeded but the returned data breaks a rule, such as a positive reject count.",
      "Place Fail on the True branch of an If Condition. Write a message that names the rule that failed.",
      "An On failure path detects an activity error. Fail is how a successful check still produces a failed run."],
    ["Invoke pipeline",
      "Invoke pipeline starts another pipeline and can pass parameters to it.",
      "Use it to reuse a tested child pipeline, such as one standard load, from a parent pipeline.",
      "Select the child pipeline and its parameters. Wait on completion when the parent must see the child result before continuing.",
      "The current Invoke pipeline activity can call a pipeline in another Fabric workspace, and it can call Azure Data Factory or Synapse pipelines. The legacy activity can call only a Fabric pipeline in the same workspace."],
    ["Web",
      "Web calls a REST endpoint and returns the response to later activities. It supports GET, POST, PUT, PATCH, and DELETE.",
      "Use it when an API call finishes immediately and the pipeline can continue with the response.",
      "Create a connection with the base URL and credentials, then set the method, relative URL, headers, and body.",
      "The response payload limit is 4 MB."],
    ["Webhook",
      "Webhook sends a POST request and gives the remote service a callback URL. The pipeline waits until that callback arrives.",
      "Use it when the remote job takes time and must tell Fabric when it has finished.",
      "Set the connection, URL, and body. The remote service must call the callback URL when the job completes.",
      "Web continues when the HTTP call returns. Webhook waits for the later callback."],
    ["Functions",
      "The Functions activity runs a Fabric user data function or an Azure Function.",
      "Use a Fabric user data function for shared Python business logic. Use an Azure Function when the code needs another runtime or an Azure service outside Fabric.",
      "Choose the function type, connection, and function, then supply the input parameters.",
      "A gateway is available for Azure Functions behind a private network. Fabric user data functions use Fabric identity and workspace permissions."],
    ["Teams",
      "The Teams activity posts a message to a Teams channel or group chat.",
      "Use it to tell operators that a load finished, or that a checked condition needs attention.",
      "Choose the destination and write the message. Dynamic content can include the pipeline name, run time, or a status value.",
      "A notification does not replace a failed run. Use Fail when monitoring must show that the pipeline did not succeed."],
    ["Fabric actions",
      "Fabric actions runs one Microsoft Fabric REST operation from a form, such as starting a job, creating an item, or updating an item.",
      "Use it when the pipeline must perform a Fabric management action and a dedicated activity does not already cover that action.",
      "Choose the action, fill in its inputs, and use the returned output in a later step. The call uses the permissions of the connection identity.",
      "This activity is in preview. Supported operations can change before general availability."],
    ["Approval",
      "Approval pauses the pipeline and waits for a designated reviewer to approve or reject the run.",
      "Use it when a person must accept a load, a release, or a sensitive change before later activities run.",
      "Set the reviewers and the message they receive. Connect the later steps so they run only after approval.",
      "The pipeline stays paused until the decision arrives. Plan the timeout and the reject path."],
    ["Business action",
      "Business action runs an enterprise application action through a Logic Apps connector.",
      "Use it when the pipeline must call a business application step that the connector already supports.",
      "Choose the connector action and supply its inputs.",
      "A custom REST API usually belongs in Web or Webhook. Use Business action when the connector action is the required integration."],
    ["Azure Batch",
      "Azure Batch runs a Batch script as a pipeline step.",
      "Use it when the compute job already runs in Azure Batch.",
      "Connect to the Batch account and provide the script settings the job requires.",
      "Fabric Spark work belongs in a Notebook or Spark Job Definition activity."],
    ["Azure Databricks",
      "The Azure Databricks activity runs a Databricks notebook, JAR, Python file, or job.",
      "Use it when the transformation already lives in Azure Databricks.",
      "Choose the job type, path, and parameters. A notebook can return a value with dbutils.notebook.exit, and a later activity can read output.runOutput. That return value is limited to 2 MB.",
      "A Fabric notebook uses the Notebook activity."],
    ["Azure Machine Learning",
      "This activity runs an Azure Machine Learning job from the pipeline.",
      "Use it when a published machine learning job must start after data preparation finishes.",
      "Connect to the Azure Machine Learning workspace and select the job to run.",
      "Data preparation can stay in Fabric. This activity starts the external machine learning job."],
    ["Deactivate",
      "Deactivate leaves an activity on the canvas and skips it during validation and runs. You can mark the skipped activity as Succeeded, Failed, or Skipped so later branches still follow the path you choose.",
      "Use it to hold a step that is not ready yet, or to bypass a step that is known to fail, without deleting the activity.",
      "Set Activity state to Deactivated, then choose the marked result. Reactivate the activity when it should run again.",
      "A deactivated activity does not produce its normal output. A later expression that reads those fields can fail."]
  ]]
];

const pipeExamples = [
  ["Load a list of tables",
    "Lookup reads the control table. ForEach copies each enabled table.",
    `Lookup control rows
→ ForEach table
→ Copy that table into the lakehouse`,
    "Turn off First row only. Set ForEach Items to @activity('GetTables').output.value. In the Copy activity, use @item().TableName."],
  ["Stop when rejected rows exist",
    "A successful Lookup can still show that the batch is unsafe.",
    `Lookup reject count
→ If Condition: RejectedCount > 0
→ True: Fail with PAY_17
→ False: continue the load`,
    "The Lookup can succeed and still return a positive count. Fail makes that business rule visible as a failed run."],
  ["Publish after the lakehouse write",
    "Reports need the SQL analytics endpoint to see the new lakehouse data.",
    `Notebook writes the lakehouse
→ Lakehouse maintenance Optimize
→ Refresh SQL analytics endpoint`,
    "Run the refresh once, after the writes and maintenance finish. A refresh during another lakehouse write can fail because of lock contention."]
];

const pipeChecks = [
  ["Which activity returns the list for the loop?",
    "A control table stores one row per source table. The pipeline must copy every listed table.",
    "Lookup, with First row only turned off, then ForEach. Copy reads @item().TableName inside the loop."],
  ["The query succeeded. Why should the run fail?",
    "Lookup returns RejectedCount = 4. Settlement must not continue, and monitoring must show a failed run.",
    "If Condition tests the returned count. The True branch runs Fail with a custom message and code. The query success does not prove the batch is valid."],
  ["The remote job takes several minutes.",
    "A service accepts a request, works for several minutes, and then reports completion.",
    "Webhook. It sends the callback URL and waits until the service calls back. Web continues as soon as the HTTP response returns."],
  ["Parallel copies wrote the wrong folder.",
    "A parallel ForEach sets one pipeline variable to the current path, then Copy reads that variable. Some files land in another item's folder.",
    "Keep the loop parallel and read @item() in the Copy activity. A shared variable can be overwritten by another iteration."]
];

const pipeReading = [
  ["Activity overview", "Microsoft's current list of movement, transformation, and control activities.", "https://learn.microsoft.com/en-us/fabric/data-factory/activity-overview"],
  ["Pipeline overview", "How activities, parameters, schedules, and triggers fit together.", "https://learn.microsoft.com/en-us/fabric/data-factory/pipeline-overview"],
  ["Copy data activity", "Source, destination, mapping, staging, and retries for a copy.", "https://learn.microsoft.com/en-us/fabric/data-factory/copy-data-activity"],
  ["Copy job activity", "Run a full or incremental Copy job from a pipeline.", "https://learn.microsoft.com/en-us/fabric/data-factory/copy-job-activity"],
  ["Choose a data movement option", "When to use a Copy job, a Copy activity, mirroring, or Eventstream.", "https://learn.microsoft.com/en-us/fabric/data-factory/decision-guide-data-movement"],
  ["Lookup activity", "First row, all rows, and the 5,000-row limit.", "https://learn.microsoft.com/en-us/fabric/data-factory/lookup-activity"],
  ["ForEach activity", "Items, item(), sequential runs, and batch count.", "https://learn.microsoft.com/en-us/fabric/data-factory/foreach-activity"],
  ["Expressions and functions", "Parameters, variables, and activity output in pipeline expressions.", "https://learn.microsoft.com/en-us/fabric/data-factory/expression-language"],
  ["Orchestrate processes and data movement", "Microsoft Learn module with a pipeline ingestion exercise.", "https://learn.microsoft.com/en-us/training/modules/use-data-factory-pipelines-fabric/"]
];

function pipeCount() {
  return pipeGroups.reduce((n,[,items]) => n + items.length, 0);
}

function pipePage() {
  const total = pipeCount(), done = state.pipe.length;
  return heading("Pipeline activities", `<button class="secondary" data-act="print-pipe">Print activities</button>`) +
    `<p>A Fabric pipeline is the Data Factory item that runs a sequence of activities. The pipeline page is the canvas where you add those activities, connect them, and inspect each run. A schedule or an event trigger starts the pipeline. The activities do the work.</p>
    <p>Connect activities with a dependency. On success runs the next activity after a success. On failure runs a recovery step. On completion runs after success or failure, which suits cleanup. On skip runs when the earlier branch did not run.</p>
    <section class="panel"><h2>Start with these nine</h2>
      <p>These activities cover most DP-700 pipeline questions. The sections below explain every activity on the current Microsoft list.</p>
      ${meter(done, total)}
      <p class="small">${done} of ${total} activities marked done</p>
      <div class="scroll"><table><thead><tr><th>Activity</th><th>Use it to</th></tr></thead>
      <tbody>${pipeStart.map(([name,use])=>`<tr><td>${name}</td><td>${use}</td></tr>`).join("")}</tbody></table></div>
    </section>
    <section class="panel"><h2>Expressions you will see</h2>
      <p>An expression starts with @. A pipeline parameter is an input for this run. A variable can change during the run. Inside ForEach, item() is the current element.</p>
      <pre><code>@pipeline().parameters.LoadDate
@activity('GetTables').output.value
@activity('GetBound').output.firstRow.HighId
@item().TableName</code></pre>
    </section>
    <input class="search" aria-label="Search pipeline activities" placeholder="Search activities, e.g. ForEach, watermark, Fail…" type="search">
    <p id="nohits" hidden>No matching activities. Try a shorter term.</p>
    ${pipeGroups.map(([group,items])=>`${subhead(group)}${items.map(([name,what,when,how,watch],i)=>`<details class="sheet" ${group==="Move data"&&i===0?"open":""}>
      <summary>${name}</summary><div>
      <label class="weak"><input type="checkbox" data-pipe="${name}" ${state.pipe.includes(name)?"checked":""}> Mark this activity done</label>
      <p>${what}</p><p><strong>When to use it.</strong> ${when}</p><p><strong>How you use it.</strong> ${how}</p><p><strong>Watch for.</strong> ${watch}</p>
      </div></details>`).join("")}`).join("")}
    ${subhead("How the activities work together")}
    ${pipeExamples.map(([title,prompt,code,why])=>`<details class="sheet"><summary>${title}</summary><div>
      <p>${prompt}</p><pre><code>${code}</code></pre><p>${why}</p></div></details>`).join("")}
    ${subhead("Check your understanding")}
    ${pipeChecks.map(([title,prompt,answer])=>`<details class="sheet"><summary>${title}</summary><div>
      <p>${prompt}</p><p>${answer}</p></div></details>`).join("")}
    ${subhead("Reading")}
    ${pipeReading.map(([title,body,url])=>`<div class="panel"><h3>${title}</h3><p>${body}</p>${link(url,"Open")}</div>`).join("")}
    <div class="actions">${button("orchestration","Try the orchestration quiz")}<a class="secondary" href="#sheets">Pipeline cheat sheet</a></div>`;
}
