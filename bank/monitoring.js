register('monitoring', [
  ["Copy reconciliation", "A bank's tabular Copy activity reports Succeeded and passes data consistency verification. The source manifest lists 85,000 payments, but the empty staging table receives 84,976. The activity permits incompatible rows and logs skips. Which pieces of evidence from this run would establish whether Copy rejected the missing payments and identify their keys?", [
    "Compare rowsRead, rowsCopied and rowsSkipped in the activity output.",
    "Compare dataRead and dataWritten after subtracting the header size.",
    "Inspect the skipped records in the session log referenced by logPath.",
    "Match the number of files read to the number of files written.",
    "Inspect the pipeline job's terminal status and failure type."
  ], [0,2], "For a tabular copy, verification can pass when rows read equal rows copied plus incompatible rows skipped. The counters quantify the gap and the skip log identifies affected records. Byte counts can change with storage format and cannot identify payments."],

  ["Copy job diagnostics", "A retailer uses a single Fabric Copy job with 36 source-to-destination mappings. Two runs overlapped yesterday. Workspace monitoring was active. You have the parent run ID of the failed run and need the failing source name, destination name, rows written and error code. Which investigation isolates the evidence?", [
    "Filter ItemJobEventLogs by ItemId and select the most recent failed job.",
    "Filter CopyJobActivityRunDetailsLogs by RunId equal to the parent run ID.",
    "Group CopyJobActivityRunDetailsLogs by ItemId and SourceName for yesterday.",
    "Filter CopyJobActivityRunDetailsLogs by CopyJobRunId and inspect the failed mappings."
  ], [3], "CopyJobRunId groups the mapping records for one parent execution. RunId identifies an individual mapping run, and ItemId alone combines the overlapping executions."],

  ["Ingestion boundary", "A freight company copies gzipped CSV files as binary objects to a lakehouse. The incident report says 'No rows ingested' because the Copy output lacks rowsRead. The source manifest lists 18 files. Operations must verify that the files arrived intact without parsing them. What should the engineer check?", [
    "Read rowsCopied from the activity and substitute zero when the property is absent.",
    "Reconcile file counts with the manifest and inspect enabled binary consistency verification results.",
    "Compare the total compressed bytes written with the manifest's uncompressed byte total.",
    "Use the row count of the downstream Delta table before the parsing notebook starts."
  ], [1], "An as-is binary transfer does not parse records, so missing row metrics do not imply an empty load. File counts and binary consistency checks address delivery and integrity; the Delta table measures a later transformation."],

  ["Transformation audit", "A ticketing company lands 120,000 distinct sale IDs. A notebook joins sales to a versioned venue dimension and writes 120,000 rows. The nightly reconciliation still reports '418 sale IDs missing'. Each sale must have exactly one output row. Which check can distinguish join losses offset by duplicate matches from a simple short load?", [
    "Compare the input and output sums of ticket quantities for each sales region.",
    "Compare the notebook's written row count with the Copy activity's rowsRead.",
    "Anti-join input IDs to output IDs and group the output by sale ID to find counts above one.",
    "Count distinct venue IDs before and after applying the effective-date predicate."
  ], [2], "Equal totals can hide lost sales balanced by repeated sales. The anti-join finds missing keys and the grouped counts expose fan-out. Venue counts cannot establish the required grain of one row per sale."],

  ["Lookup output", "A manufacturer expands a pipeline from one plant to 17. The Plants Lookup returns firstRow: {PlantId: 7}. A ForEach with Items set to @activity('Plants').output.value fails with 'property value does not exist'. The SQL query returns all 17 plants. Which change processes every plant?", [
    "Clear First row only and retain the expression that references output.value.",
    "Keep First row only and use @array(activity('Plants').output.firstRow).",
    "Clear First row only and set Items to @activity('Plants').output.count.",
    "Keep First row only and pass @activity('Plants').output.firstRow.PlantId to Items."
  ], [0], "With First row only enabled, the Lookup exposes one object, not the result array. Wrapping firstRow in an array would satisfy the collection requirement but still process only plant 7."],

  ["Watermark recovery", "A utility copies meter changes with sequence numbers greater than the saved watermark and at most the batch high value. Copy failed with 'Connection reset' after committing some rows in (4100, 4800]. A procedure linked by On completion saved 4800. New readings now reach 5200. Which actions recover the gap without duplicates and prevent this failure mode?", [
    "Reset the watermark to 4100 and append the entire range into the existing target.",
    "Replay (4100, 4800] through staging and merge by the unique change sequence.",
    "Use the maximum sequence in the partially loaded target as the recovery lower bound.",
    "Commit the captured high value only after the load and reconciliation succeed.",
    "Save the latest source maximum when the pipeline's error notification succeeds."
  ], [1,3], "On completion allowed the checkpoint to advance after a failed load. A keyed replay handles previously committed rows, and a success gate protects later checkpoints. The maximum committed sequence cannot prove that every lower sequence arrived."],

  ["Pipeline failure handling", "A hospital pipeline receives a valid but empty admissions file. Copy reports rowsCopied = 0. An If Condition routes the batch to a successful audit activity, so the pipeline ends Succeeded and its failure alert stays silent. For an empty batch, the audit must finish first and the run history must display code ADM_EMPTY. What should you change?", [
    "Set Copy retries to zero and configure its On failure dependency to write the audit.",
    "Add a Fail activity after the audit in the empty branch with error code ADM_EMPTY.",
    "Set a pipeline variable named errorCode to ADM_EMPTY after the audit completes.",
    "Change the audit dependency from On success to On completion on the Copy activity."
  ], [1], "A successful zero-row transfer is a business failure only if the pipeline enforces that rule. Fail records the specified code after auditing. An On failure link from Copy would never fire for this successful transfer."],

  ["Metadata-driven ingestion", "A university's metadata query returns 5,240 distinct course partitions in a stable order. The Fabric Lookup succeeds, its output is under 1 MB and its value array contains exactly 5,000 rows. Every ForEach iteration succeeds, but the same 240 partitions are absent each day. Which correction addresses the loss?", [
    "Increase the ForEach batch count so more partition identifiers can enter the loop.",
    "Increase the Lookup timeout and retain the current single result set.",
    "Page the metadata query by a stable unique key and process each bounded Lookup result.",
    "Return several result sets from the same Lookup procedure, one per faculty."
  ], [2], "Lookup returns at most 5,000 rows even when the output is below the size limit. Key-based paging supplies the missing rows. ForEach concurrency cannot recover identifiers absent from its input, and Lookup expects one result set."],

  ["Refresh phases", "A hotel chain's Import semantic model shows Data: Completed and Query Cache: Failed for the same refresh attempt. A fresh query against the model returns today's occupancy, but a pinned dashboard tile shows yesterday's figure. Where should the engineer focus first?", [
    "The source gateway credentials used by the successful Data operation",
    "The warehouse transaction that committed the latest occupancy rows",
    "The incremental refresh range used to select today's partition",
    "The Query Cache error details and the affected tile's query"
  ], [3], "The model already serves today's values. Cache and tile processing follows the data load and can fail independently. Changing the partition range would address absent model data, not the observed stale tile."],

  ["Disabled refresh", "A publisher's actively used Import model failed four scheduled refreshes in succession while an on-premises gateway host was offline. The schedule now shows Disabled. The host is still stopped, the stored credentials are valid and the existing time slots must be retained. Which actions restore recurring refresh?", [
    "Bring the gateway service online and confirm the model's mapped connection is reachable.",
    "Run Refresh now after recovery to reset the schedule to its previous enabled state.",
    "Increase the consecutive-failure threshold in the model's refresh settings.",
    "Republish the report using the existing model to reset the inactivity counter.",
    "Turn the model's refresh schedule back on and apply the settings."
  ], [0,4], "Repeated failures can deactivate the schedule. Restore the gateway and explicitly re-enable the schedule. A manual refresh can test recovery but does not switch a disabled schedule back on; inactivity is not the cause here."],

  ["Gateway matching", "After a finance model is republished, scheduled refresh says no suitable gateway is available. The gateway is online and the owner can use its SQL Server connection. The model references sql01.corp.example and Ledger; the gateway references 10.8.0.14 and Ledger. Both names reach the same instance. The model must keep the DNS name. What should you do?", [
    "Configure a gateway connection with the model's server and database names and map the model to it.",
    "Add the DNS name to the gateway host's local name resolution and keep the IP-based mapping.",
    "Change the gateway cluster display name to the fully qualified SQL Server name.",
    "Re-enter the database credentials on the IP-based connection and retain its server value."
  ], [0], "Gateway matching uses the server and database identifiers in the model, not whether two names resolve to the same machine. Name resolution alone leaves the connection identifiers different."],

  ["Refresh attempts", "A transit authority sees one scheduled semantic model refresh marked Completed at 06:28. The supplier reports a database outage from 06:00 to 06:12. You must determine whether the service retried the load within that refresh, without generating a new request. Which evidence is most conclusive?", [
    "The difference between the configured schedule time and the refresh end time",
    "The number of report visual queries recorded during the outage",
    "The indexed attempts and error details under the refresh history entry's Data operation",
    "The count of Query Cache entries after the final successful data load"
  ], [2], "Refresh history can expose failed attempts followed by a successful one within a single refresh. Elapsed time alone also includes scheduling delays, and cache operations run after data succeeds."],

  ["Job event alerts", "An insurer runs ClaimsClose manually during corrections and on a nightly schedule. Operations wants a Teams notification upon a failed run from either invocation method. The pipeline definition is release-locked and the workspace contains unrelated pipelines. Which configuration meets the requirement with no polling query?", [
    "Subscribe an Activator rule to item updates for ClaimsClose and inspect the modified time.",
    "Subscribe an Activator rule to Microsoft.Fabric.ItemJobFailed scoped to ClaimsClose.",
    "Subscribe to Microsoft.Fabric.ItemJobStatusChanged and filter for a terminal Failed state.",
    "Configure failure email recipients on the nightly schedule and route that mailbox to Teams."
  ], [1], "The failed job event covers executions of the selected item, including manual runs. ItemJobStatusChanged reports nonterminal transitions, while schedule-specific notifications do not cover manual runs."],

  ["Alert coverage", "A logistics team polls a KQL queryset from Activator every ten minutes. It filters ItemJobEventLogs for failed pipelines with JobStartTime in the last five minutes. A job started at 09:01, failed at 09:21 and its failure log arrived at 09:23. The 09:30 poll missed it. Which changes jointly address delayed log arrival and gaps between polls while keeping the ten-minute cadence?", [
    "Use JobEndTime with the existing five-minute lookback.",
    "Group by ItemName and keep the latest start time for each pipeline.",
    "Measure the lookback from ingestion_time() on the failure records.",
    "Use an overlapping lookback longer than the polling interval, such as fifteen minutes.",
    "Select only jobs whose JobScheduleTime follows the previous poll."
  ], [2,3], "Ingestion time measures when the evidence became queryable, even for long jobs or late logs. A window longer than the interval covers the gap. A five-minute end-time window would still miss this failure; overlapping results may need deduplication by job instance."],

  ["Missing-run alert", "An exchange must alert at 07:15 UTC if a required settlement pipeline has no successful run for the current business day. Yesterday's run succeeded. Today the schedule was inadvertently disabled, so no job was created. A KQL calendar lists each expected item and its UTC window. Which Activator input detects both a missing run and a run that failed without recovery?", [
    "A scheduled query returning due calendar rows left-anti joined to successful jobs by item and business window",
    "A job failure event subscription filtered to the settlement pipeline's item ID",
    "A query grouping today's observed jobs by item and returning groups with zero successes",
    "A query returning the latest terminal status for each item across the previous 48 hours"
  ], [0], "Starting from the expected schedule produces a row even when no job exists. An anti-join removes expectations satisfied by a successful run. Grouping observed jobs cannot produce a group for an entirely absent item."],

  ["Dataflow destination", "A food distributor's Dataflow Gen2 refresh fails. In Recent runs, the Products table shows Succeeded, but WriteToDatabaseTableFrom_Products shows Failed. The warehouse still contains yesterday's prices. Which action best distinguishes a successful staging load from a rejected destination write?", [
    "Open the Products table details and use its staging row count as the warehouse commit count.",
    "Refresh the final Power Query preview and compare the displayed prices to yesterday's file.",
    "Check the parent pipeline's duration and the number of Dataflow activity retries.",
    "Open the failed write activity and inspect its destination endpoint, error and reported write statistics."
  ], [3], "The Tables section can show a successful load into staging while a destination activity fails. The write activity provides destination-specific evidence. Preview and staging success do not confirm a warehouse commit."],

  ["Power Query navigation", "A laboratory migrates a SQL source from dbo.Assays to lab.Assays. The Dataflow Gen2 connection still lists lab.Assays and can preview its rows. Refresh fails at Source{[Schema=\"dbo\",Item=\"Assays\"]}[Data] with 'Expression.Error: The key didn't match any rows in the table.' What should you repair?", [
    "Change the destination mapping for the assay's business key.",
    "Reselect lab.Assays in the Navigation step and verify the subsequent transformations.",
    "Remove duplicate assay IDs before the first merge operation.",
    "Change the query's join from inner to left outer to retain unmatched assays."
  ], [1], "The failing key selects an object from the source navigation table, not an assay record. The new schema is visible to the connection, so the stale selector must change before any join or destination mapping runs."],

  ["Dataflow schema contract", "An airport loads a Warehouse table through Dataflow Gen2 using Replace and a fixed schema. A revised query emits GateCode instead of Gate and adds DebugNote. Publishing fails with a destination schema mismatch. Consumers require the existing columns and types; DebugNote is for developers only. Which change is appropriate?", [
    "Select dynamic schema on the Warehouse destination and republish the revised query.",
    "Switch from Replace to Append and keep the revised query's output columns.",
    "Project the contracted columns, rename GateCode to Gate and verify the destination mappings and types.",
    "Clear the existing destination rows before publishing the revised query."
  ], [2], "The failure is a structural mismatch at publish time. Restore the expected projection and mappings. Warehouse destinations support fixed schema, and deleting rows or changing the write method cannot reconcile renamed columns."],

  ["Conversion errors", "A UK clinic's Dataflow Gen2 converts VisitText to a date with en-US rules. '31/03/2026' raises DataFormat.Error and '04/05/2026' becomes April 5 instead of May 4. Some rows contain 'pending'. The clinic needs correct dates plus a separate exception output containing the original text and parsing error. Which actions meet both requirements?", [
    "Apply en-GB formatting to the date column after the existing conversion.",
    "Parse the original text with an explicit dd/MM/yyyy format and en-GB culture before any automatic date conversion.",
    "Replace date conversion errors with null and use null dates to reconstruct the original text.",
    "Keep the en-US conversion and retry only its failed rows using en-GB.",
    "Retain VisitText, capture the parse with try and route HasError records with their error details to exceptions."
  ], [1,4], "An ambiguous date can parse successfully into the wrong day, so retrying only errors misses silent corruption. Parsing the raw value with the specified format fixes both date cases; a try record preserves diagnostic information for genuinely invalid inputs."],

  ["Mashup diagnostics", "A travel agency's cloud-only Dataflow Gen2 hit a transient HTTP 429 yesterday. The portal shows the failed refresh, but support needs the sequence of Mashup engine requests across parallel query evaluations for that exact run. What should you provide after redacting sensitive details?", [
    "The detailed logs downloaded from that refresh, combining engine records by their Start timestamps",
    "The current editor's query plan and a recording of a new preview evaluation",
    "The parent pipeline's exported definition and its activity dependency graph",
    "The final destination's write statistics sorted by output table name"
  ], [0], "The refresh-specific archive contains Mashup engine logs, potentially from multiple instances running in parallel. Ordering their records by Start reconstructs the incident. A new preview uses today's conditions, not yesterday's request sequence."],

  ["Notebook run evidence", "A mining company edited its Fabric notebook after a pipeline failure. The original run printed the selected ore batch on the Spark driver and then raised a Python ValueError. You need the code and parameters used at failure time and the printed diagnostic immediately preceding the exception. Which artifacts should you collect from that Spark application?", [
    "The notebook entry under Item snapshots",
    "The notebook's current parameter cell in the workspace editor",
    "The executor task duration distribution for the final stage",
    "The driver logs, including the relevant standard output and error streams",
    "The pipeline's current schedule and default parameter definitions"
  ], [0,3], "Item snapshots preserve the executed code and parameter values, and driver logs capture the driver's output and traceback. The live editor may have changed, and executor task metrics do not contain the driver's printed batch identifier."],

  ["Notebook parameters", "A pipeline passes region = 'West' to a notebook. The marked parameter cell contains two lines:\nregion = 'East'\npath = 'Files/' + region\nThe next authored cell prints West and Files/East, then fails with PATH_NOT_FOUND. The folder Files/West exists. How should the engineer fix the notebook while retaining an interactive default?", [
    "Move the path calculation into a cell before the marked parameter cell.",
    "Set the parameter cell's region default to West for every deployment.",
    "Keep region in the parameter cell and calculate path in the following authored cell.",
    "Use an f-string for path in the same parameter cell instead of concatenation."
  ], [2], "Fabric injects pipeline assignments immediately after the parameter cell. The path was already evaluated using East and is not recomputed when region changes. An f-string evaluated in that same cell has the same problem."],

  ["Notebook exit status", "A regulator requires invalid batches to fail the Notebook activity itself so its On failure dependency runs. After logging 11 invalid accounts, a notebook calls notebookutils.notebook.exit('FAILED:11'). The pipeline records Succeeded with that exit value. Which change satisfies the requirement?", [
    "Return a JSON exit string containing status Failed and an error count.",
    "Raise an exception after logging the validation failure and let it propagate out of the notebook.",
    "Print the validation error to standard error and return an empty exit value.",
    "Test the exit value in a downstream If Condition and run a pipeline Fail activity."
  ], [1], "An exit value is data returned to the caller, not the activity's failure status. An unhandled exception fails the notebook. A downstream Fail activity could fail the pipeline, but it would not make the notebook's own failure dependency execute."],

  ["Spark session startup", "A climate research notebook starts with a Python cell that reads a configuration file using Spark. Its next cell uses %%configure to select a different default lakehouse. Interactive testing succeeds after accepting a session restart, but the pipeline fails at the configuration cell because the session cannot restart. The target lakehouse IDs are available before execution. What should you do?", [
    "Run the configuration cell again after clearing the cached DataFrames.",
    "Move the configuration into a child notebook invoked with notebookutils.notebook.run after the read.",
    "Keep the cell order and configure the Notebook activity to retry the failed session.",
    "Supply the target settings up front and put %%configure in the first code cell before the Spark read."
  ], [3], "The initial Spark read starts a session before the requested settings are applied. A pipeline cannot accept the interactive restart. Retrying the same order reproduces the conflict, and a referenced notebook does not reconfigure the caller's session this way."],

  ["Eventhouse ingestion logs", "An energy provider uses queued ingestion into an Eventhouse KQL database. Workspace monitoring is enabled. An auditor needs both successful and unsuccessful ingestion results for a batch, including source paths and failure details, rather than just errors from management commands. Which source should you query?", [
    "EventhouseIngestionResultsLogs in the monitoring database",
    "The target database's .show ingestion failures output",
    "ItemJobEventLogs filtered to the Eventhouse item ID",
    "The target database's .show queries output filtered to the ingestion principal"
  ], [0], "EventhouseIngestionResultsLogs records queued ingestion outcomes and source-level diagnostics. The failures command is useful for specific management-command failures but cannot supply the successful half of the audit."],

  ["KQL operation tracking", "A telecom engineer submitted an asynchronous .set-or-append command 12 minutes ago and saved its operation ID. The client disconnected before it received a terminal result. Submitting the same command twice could duplicate events. What is the most direct way to check whether that operation completed or failed?", [
    "Run .show ingestion failures and interpret an absent row as a completed append.",
    "Compare the latest ingestion_time() in the target with the client's disconnect time.",
    "Run .show operations with the saved operation ID and inspect State and Status.",
    "Search .show queries for the command text and use the newest query's duration."
  ], [2], "The operation ID identifies the asynchronous administrative operation and exposes its latest state and status. No failure row could also mean that work is still in progress, and other writers can advance the target's ingestion time."],

  ["Update policy recovery", "A port's RawMoves table feeds CuratedMoves through an enabled Eventhouse update policy with IsTransactional:false. RawMoves contains all of batch B79, but CuratedMoves contains none of it. Diagnostics show UpdatePolicy_QuerySchemaDoesNotMatchTableSchema after a function change. The raw copy must remain unique. Which actions restore the flow and repair B79?", [
    "Set IsTransactional to true and wait for the policy to revisit existing raw extents.",
    "Correct the function's projected column order and types to match CuratedMoves.",
    "Reingest B79 into RawMoves under a new source identifier to trigger the policy.",
    "Retry the same unmodified policy query until the schema error becomes transient.",
    "Apply the corrected transformation to the missing B79 rows and append the results directly to CuratedMoves."
  ], [1,4], "A nontransactional policy can leave the source committed despite a failed transformation. Fix the output schema and backfill the missing target rows from the retained source. Changing the transactional flag affects future ingestion; replaying into RawMoves would duplicate B79."],

  ["Eventhouse mappings", "An automotive plant's ingestion request references the named JSON mapping Telemetry_v3 on SensorRaw. The error says the mapping was not found. The release created Telemetry_v3 at table scope on SensorTest in the same KQL database. SensorRaw has matching columns but no table or database mapping with that name available to it. The producer cannot change. Which fix preserves the request contract?", [
    "Rename SensorTest's mapping to SensorRaw and retain its existing scope.",
    "Add a transformation function named Telemetry_v3 to the SensorRaw update policy.",
    "Create an identically named CSV mapping on SensorRaw using column ordinals.",
    "Create the named JSON ingestion mapping on SensorRaw with the required paths."
  ], [3], "A table-scoped mapping on SensorTest cannot resolve a JSON mapping reference for SensorRaw. The name, format and scope must match. An update policy runs after source ingestion and therefore cannot repair a missing ingestion mapping."],

  ["Eventstream input errors", "A connected-car provider switches an Azure Event Hubs producer from JSON to Avro. Fabric Eventstream still expects JSON. Source input bytes continue, deserialization errors rise and both destination branches go quiet. Neither destination reports conversion errors. What should you correct first?", [
    "Widen the numeric columns in both destination tables to accept Avro values.",
    "Configure the source to deserialize the producer's Avro format and validate decoded events.",
    "Replace the Eventhouse destination's JSON ingestion mapping with an Avro mapping.",
    "Change the downstream filter to retain records whose vehicle identifier is null."
  ], [1], "The shared input is failing before events reach either branch. Align the source decoder with the producer. A destination mapping cannot recover payloads that Eventstream never deserialized."],

  ["Lakehouse stream projection", "A factory adds FirmwareVersion to device messages. Eventstream preview shows the field, and DeviceId and Reading still land in the existing lakehouse Delta table. FirmwareVersion is absent from the table schema and no conversion errors appear. What explains the symptom and enables future capture?", [
    "The destination projects onto its existing schema; add a compatible column and align the stream output.",
    "The source is dropping the new field during deserialization; recreate the Event Hubs consumer group.",
    "The destination buffers new columns until a full batch arrives; reduce the batch interval.",
    "The SQL analytics endpoint is hiding the column; refresh its metadata without changing the Delta table."
  ], [0], "A lakehouse destination can omit extra incoming fields when projecting onto an existing schema. The preview rules out source loss, and SQL metadata refresh cannot expose a column missing from the Delta schema itself."],

  ["Eventstream branch diagnosis", "A retailer routes checkout events to a lakehouse and an Eventhouse using event processing before ingestion. The lakehouse is current. The Eventhouse branch stopped writing just after a type conversion was introduced. Workspace monitoring is off. Which checks in the Eventstream editor would quantify output conversion failures and reveal the associated error messages for that branch?", [
    "Read the source node's Backlogged input events metric.",
    "Inspect the lakehouse node's Output events metric.",
    "Review Data conversion errors in Data insights on the Eventhouse destination node.",
    "Filter the Eventhouse destination node's Runtime logs by severity and time of the incident.",
    "Inspect Deserialization errors on the shared Event Hubs source node."
  ], [2,3], "Destination Data insights counts output conversion failures, and the node's Runtime logs provide diagnostic messages. Source deserialization measures decoding before branching and would not isolate a failure unique to the Eventhouse output."],

  ["Stream error counts", "A water utility enabled Eventstream workspace monitoring. A dashboard counts rows in EventStreamDiagnosticLogs and reports three conversion errors in a minute, but one message describes 600 affected events. Operations needs minute-level error totals by node and must retain the messages for diagnosis. Which approach is correct?", [
    "Count distinct CorrelationId values in the diagnostic records for each node and minute.",
    "Subtract output counts from input counts at each node, including filters and aggregates.",
    "Count diagnostic messages marked IsFatal and group them by the time of the last message.",
    "Aggregate the Data Conversion Errors metric in EventStreamErrorMetrics and use diagnostic logs for context."
  ], [3], "Repeated diagnostics can be aggregated or throttled, so log row counts are not error counts. The error metric measures occurrences. Input minus output is also unreliable because valid filters and aggregations change event counts."],

  ["Warehouse query history", "An analyst connects to FinanceWH and executes a cross-database SELECT against StagingWH.dbo.Payments. The query starts, then fails with an arithmetic overflow. An hour later, an administrator needs the exact submitted statement and execution error code. Where should the administrator look?", [
    "In StagingWH, query sys.dm_exec_requests for the analyst's completed session.",
    "In StagingWH, query queryinsights.exec_requests_history for the referenced table.",
    "In FinanceWH, query queryinsights.exec_requests_history for the failed execution.",
    "In FinanceWH, query sys.dm_tran_locks for the statement's original session ID."
  ], [2], "Query Insights records a cross-database request in the connection's execution context, FinanceWH. The historical view includes command and error_code. StagingWH owns the data but was not the connection context; live DMVs cannot reconstruct the finished request."],

  ["Lakehouse SQL writes", "A procurement team can SELECT from dbo.Orders and create views on its lakehouse SQL analytics endpoint. A stored procedure that issues UPDATE dbo.Orders fails because the DML operation is unsupported. The original Delta table must be corrected in place, and existing SQL readers must continue using it. Which change meets the requirement?", [
    "Grant the procedure owner UPDATE permission through the SQL analytics endpoint.",
    "Perform the update with Spark against the lakehouse Delta table and retain the SQL endpoint for reads.",
    "Create an updatable view over dbo.Orders on the endpoint and direct the procedure to the view.",
    "Connect to a Warehouse and issue a three-part UPDATE targeting the lakehouse SQL endpoint."
  ], [1], "The lakehouse SQL analytics endpoint allows SQL metadata objects but is read-only for Delta data. Spark can modify the original table. A procedure, view or cross-database reference does not turn that endpoint into a writable target."],

  ["Warehouse write conflicts", "Two warehouse jobs update different regions of the same inventory table in overlapping transactions. One receives error 24556: 'Snapshot isolation transaction aborted due to update conflict.' Each transaction also changes a batch ledger. Which measures reduce recurrence and safely recover an aborted batch as a unit?", [
    "Serialize the conflicting table modifications across the regional jobs.",
    "Set READ COMMITTED at the start of each regional transaction.",
    "Retry only the last statement against the original transaction's snapshot.",
    "Add nonoverlapping region predicates while retaining concurrent updates.",
    "Retry the entire aborted transaction with bounded backoff and a fresh snapshot."
  ], [0,4], "Fabric Warehouse can detect write conflicts at table level even for disjoint rows. Serialization avoids overlap, and retrying the whole aborted transaction preserves the ledger and inventory unit. Changing the isolation setting does not override Warehouse snapshot isolation."],

  ["T-SQL conversion failures", "A billing Warehouse load fails with 'Error converting data type varchar to numeric' while casting AmountText to decimal(12,2). SQL NULL is valid; malformed non-null values and amounts outside the target range must go to an exception table with their invoice ID. Which predicate selects the rejected source rows?", [
    "WHERE CAST(AmountText AS decimal(12,2)) IS NULL AND AmountText IS NOT NULL",
    "WHERE TRY_CAST(AmountText AS float) IS NULL AND AmountText IS NOT NULL",
    "WHERE TRY_CAST(AmountText AS decimal(12,2)) IS NULL",
    "WHERE AmountText IS NOT NULL AND TRY_CAST(AmountText AS decimal(12,2)) IS NULL"
  ], [3], "TRY_CAST to the actual target type returns null for conversion failure or overflow. Excluding source nulls distinguishes allowed missing values. A float test accepts values that can exceed decimal(12,2), and ordinary CAST can abort the diagnostic query."],

  ["Internal shortcut access", "A research analyst can list a OneLake-to-OneLake shortcut in a shared lakehouse but receives 403 Forbidden when reading it through Spark. A colleague can read the same path. Both have Read access on the shortcut path; only the colleague has data access on the target folder in the other workspace. The shortcut uses identity passthrough. What is the least-privilege remedy?", [
    "Grant the analyst read access to the target folder through the target's OneLake security role, with required item access.",
    "Grant the analyst Write permission on the lakehouse that contains the shortcut.",
    "Have the colleague recreate the shortcut so Spark reads under the creator's identity.",
    "Grant SELECT on a view over the target folder in the target SQL analytics endpoint."
  ], [0], "For an internal passthrough shortcut, the caller needs access on both paths. Only target access is missing. Recreating the shortcut does not delegate the creator's rights, and a SQL view grant does not authorize the Spark file read."],

  ["External shortcut credentials", "An ADLS Gen2 shortcut uses a stored service principal connection. Every lakehouse user starts receiving 403 AuthorizationPermissionMismatch after a storage role cleanup. A user's direct read with their own account works. The connection principal still authenticates but lost its storage data role. The account is dedicated to this feed and account-wide read is approved. Which change restores read-only access?", [
    "Grant Storage Blob Data Reader to the individual lakehouse users on the storage account.",
    "Assign the Azure resource Reader role to the connection principal at storage account scope.",
    "Assign Storage Blob Data Reader to the connection principal at storage account scope.",
    "Assign Storage Blob Data Reader to the Fabric workspace identity without changing the connection."
  ], [2], "The external shortcut delegates storage access through the configured service principal. Storage Blob Data Reader restores data access for that principal. Azure Reader covers management metadata, and a user's successful direct read tests a different identity."],

  ["Shortcut table discovery", "A media company creates a shortcut named AdEvents under Files/Partner in a lakehouse. Spark reads it by path as Delta and the target contains a valid transaction log. After synchronization, SELECT * FROM dbo.AdEvents still reports 'Invalid object name'. The company needs automatic SQL table discovery without copying data or creating a view. What should it do?", [
    "Force SQL endpoint metadata synchronization again while retaining only the Files shortcut.",
    "Create a table shortcut in the lakehouse Tables section pointing to the Delta table root.",
    "Point the Files shortcut directly to the Delta table's _delta_log directory.",
    "Grant SELECT on the lakehouse's dbo schema and retain the existing Files path."
  ], [1], "A Files shortcut supports path access but does not automatically register a SQL table. A Tables shortcut to the Delta root enables discovery. Resynchronizing metadata cannot change which lakehouse section contains the shortcut."],

  ["Shortcut network access", "An insurer restricts an ADLS Gen2 account to selected networks. Its shortcut now returns 403. The Fabric workspace is on purchased F capacity, the shortcut uses the correct DFS URL, and its service principal retains Storage Blob Data Reader. The workspace has no identity and the account has no resource instance rule. Security approves trusted workspace access for this workspace alone. Which configuration changes are required?", [
    "Promote the shortcut service principal to Storage Blob Data Contributor on the account.",
    "Create a workspace identity and ensure it has Contributor access to the Fabric workspace.",
    "Switch the shortcut connection from the DFS endpoint to the Blob endpoint.",
    "Configure a storage resource instance rule allowing the specific Fabric workspace.",
    "Replace the service principal connection with a read-only SAS on the same endpoint."
  ], [1,3], "Trusted workspace access requires the workspace identity setup and a storage rule admitting that workspace. The shortcut principal already has data authorization. Increasing its role or switching credentials would not grant the missing network access."]
]);
