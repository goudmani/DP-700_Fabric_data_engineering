const assessment = "https://aka.ms/DP700-PA";
const learn = "https://learn.microsoft.com/en-us/fabric/";
const labs = "https://microsoftlearning.github.io/mslearn-fabric/";
const notes = [
  ["01 · Pick the right Fabric item", [
    ["Files, notebooks, Delta → Lakehouse.", "Keep raw JSON or CSV under Files; expose curated Delta tables under Tables. A folder of Parquet files alone is not a Delta table. Bronze preserves source evidence, silver standardizes, gold serves a defined business grain."],
    ["Relational writes in T-SQL → Warehouse.", "Use it for managed SQL tables, set-based DML and multi-table transactions. The Lakehouse SQL analytics endpoint can define views, functions and procedures, but cannot INSERT, UPDATE or DELETE its underlying Delta rows. Use Spark for those writes."],
    ["Telemetry → Eventhouse.", "Use a KQL database for time-series exploration and high-volume events. Eventstream ingests, filters, transforms and routes; it is not your long-term historical query store."],
    ["Low-code transformations → Dataflow Gen2.", "Power Query handles joins, types and reshaping. A pipeline coordinates activities, dependencies and retries. Copy moves data. A notebook is appropriate for custom Python, distributed joins or stateful Spark logic."],
    ["Tie-breaker.", "First rule out tools that fail a hard constraint: language, latency, data movement or security boundary. Only then minimize maintenance or cost."]
  ], "", learn+"data-warehouse/tsql-surface-area"],
  ["02 · Workspace settings and releases", [
    ["Domain ≠ permission.", "A domain groups workspaces for discovery, ownership and delegated governance. Domain assignment alone does not grant access to underlying data."],
    ["Spark settings.", "Start with the workspace default runtime, pool and environment. Check any environment attached to the actual notebook, its published libraries and session settings. Start a fresh session to test a changed dependency. Autoscale changes pool nodes; dynamic allocation adjusts executors."],
    ["Airflow jobs.", "A starter pool suits idle development and shuts down automatically. A custom pool supports sizing, extra nodes, autoscale and an always-on runtime until paused. Configure the default in workspace Data Factory settings, not the Spark pool."],
    ["Git vs deployment.", "Use Git for branching, diffs and versioned definitions. Commit workspace changes to the branch; update the workspace to bring in remote commits. A deployment pipeline promotes supported items between stages. Neither is a general backup of table rows."],
    ["Database project.", "Store declarative SQL object definitions in source control, build a .dacpac, inspect the target schema diff and review possible data loss before publishing. Load data separately."],
    ["Release check.", "Check paired dependencies, supported deployment rules or parameters, target identity, connections, credentials and schedules. Verify the resolved target with a known row before accepting a release."]
  ], "", learn+"data-factory/apache-airflow-jobs-workspace-settings"],
  ["03 · Permissions and governance", [
    ["Who needs what?", "Share one item for a narrow requirement. Viewer is a workspace-wide role. Contributor can create and edit content; Member and Admin have broader management capabilities. Do not give a writer role to someone you need to restrict as a reader."],
    ["Check the route.", "Item Read is not blanket data access. Distinguish SQL ReadData from OneLake ReadAll. With OneLake security enabled on a lakehouse, ReadAll normally works through DefaultReader. Check inherited folder permissions, other groups and broad grants; writers have elevated access."],
    ["Rows vs columns vs objects.", "Use RLS for permitted records, column permissions for forbidden fields and object permissions for whole tables or views. Use OneLake roles for supported storage paths. A SQL-only restriction does not automatically protect a separate Spark path."],
    ["Mask vs deny.", "Dynamic data masking changes returned values for callers without UNMASK. It is not encryption or a substitute for denying access to a sensitive field. Test as the actual reader, not an admin."],
    ["Label vs endorsement vs audit.", "Sensitivity labels classify data and can carry protection. Promotion signals usefulness; certification signals authorized review. Use audit activity records to answer who shared or changed an item and when."]
  ], "", learn+"onelake/security/get-started-onelake-security"],
  ["04 · Shortcuts, mirroring and copies", [
    ["Reference in place → shortcut.", "A shortcut exposes an existing location. For a lakehouse table, point to a valid Delta root under Tables. For raw heterogeneous files, use Files. A shortcut is not a historical snapshot."],
    ["Continued replication → mirroring.", "For a supported operational source, replicate changes into OneLake with managed synchronization. Confirm connector support and latency. For explicit schedules, custom filters or snapshots, use a copy pipeline."],
    ["Access fails.", "Internal shortcuts require the applicable path and target permissions. For external sources, also check the stored connection identity, source permissions, credentials and network access. Compare the failing identity with the successful one."],
    ["RTI shortcut or native table?", "Read an existing Delta table occasionally via a standard shortcut. For repeated low-latency reads, consider query acceleration with a managed cache. Its period follows Delta modification time, not the event timestamp. Ingest natively when you need KQL-controlled data lifecycle and ingestion policies."]
  ], "", learn+"real-time-intelligence/query-acceleration"],
  ["05 · Pipeline expressions and orchestration", [
    ["Lookup → ForEach.", "Disable first-row-only for an array in output.value. For one row use output.firstRow. Inside a loop, item() is the current element. Pipeline parameters are inputs, variables are mutable run state. Avoid shared mutable variables across parallel iterations."],
    ["Expression type.", "A direct @ expression can return an array, integer or Boolean. Interpolation with @{…} returns a string. Pass notebook base parameters to matching names in a designated parameter cell."],
    ["Arrival vs clock.", "Use a supported file event trigger for unpredictable arrivals, a schedule for calendar runs. Filter paths, expect duplicate notifications and make the sink idempotent. Do not assume a file event proves an entire batch is ready."],
    ["Dependencies.", "Use success for downstream work, failure for recovery, completion for cleanup after success or failure, and skipped when an upstream branch did not run. If callers must see a failed run, ensure a successful handler does not accidentally swallow it."],
    ["Troubleshoot.", "Look at resolved inputs, output and errors for the failing iteration. Retry transient throttling with bounded concurrency and backoff. A wrong credential, schema or expression needs a correction."]
  ], `@activity('GetTables').output.value
@item().TableName
@pipeline().parameters.LoadDate
@concat('Files/landing/', item().TableName, '/')
@activity('GetBound').output.firstRow.HighId`, learn+"data-factory/expression-language"],
  ["06 · Incremental loads and dimensions", [
    ["Stable upper bound.", "Read last committed L, capture source H, extract (L,H], stage and validate, merge, then persist H. Retry with the same bounds. This assumes a reliable change key; timestamps assigned before commit can miss late transactions."],
    ["Ties or late commits.", "Use a stable composite cursor for paging. For late arrivals, re-read an overlap and deduplicate by business key and version, or use a reliable change feed. A modified timestamp cannot reveal a hard delete by itself; use CDC, tombstones or reconciliation."],
    ["Idempotency.", "Running the same batch twice must leave the same target. Collapse multiple changes per key before MERGE. Match on business key; put newer-version conditions in WHEN MATCHED. Do not infer deletes from rows absent in a partial extract."],
    ["Type 1 vs Type 2.", "Type 1 overwrites a correction. Type 2 closes the current interval and inserts a new surrogate key. Resolve facts against the dimension version at event time using [from,to). Late dimension? Use an inferred member or an unknown key plus a repair process."],
    ["Define the grain.", "One order can have many lines. Aggregate lines to order level before summing order-level amounts. SUM(DISTINCT amount) can collapse unrelated orders. Denormalize dimensions when you need simpler reads and accept repetition."]
  ], `-- Warehouse: unique, staged source row per OrderId
MERGE dbo.Orders AS t
USING dbo.Latest AS s ON t.OrderId = s.OrderId
WHEN MATCHED AND s.Rev > t.Rev THEN
  UPDATE SET Amount = s.Amount, Rev = s.Rev
WHEN NOT MATCHED THEN
  INSERT (OrderId, Amount, Rev)
  VALUES (s.OrderId, s.Amount, s.Rev);`, learn+"data-warehouse/tsql-surface-area"],
  ["07 · T-SQL patterns and traps", [
    ["One deterministic winner.", "ROW_NUMBER assigns a unique ordinal; add a unique tie-breaker. RANK gives ties and gaps, DENSE_RANK gives ties without gaps. LAG reads the previous row in the specified order."],
    ["Joins.", "A LEFT JOIN keeps unmatched left rows. A right-side equality test in WHERE can remove them. Put the right-side filter in ON if unmatched left rows must survive. NOT EXISTS avoids the NULL trap of NOT IN."],
    ["Aggregation.", "WHERE filters input rows; HAVING filters groups. COUNT(*) includes rows with null values; COUNT(x) and AVG(x) skip null x. COALESCE before averaging changes the denominator. OVER preserves row detail."],
    ["Fabric-specific.", "Warehouse supports MERGE. Do not rely on NOT ENFORCED primary, foreign or unique constraints to validate incoming data. Check duplicate business keys and orphaned references explicitly."]
  ], `WITH Ranked AS (
  SELECT OrderId, ChangedAt, Amount,
    ROW_NUMBER() OVER (
      PARTITION BY OrderId
      ORDER BY ChangedAt DESC, ChangeId DESC
    ) AS rn
  FROM dbo.Stage
)
SELECT OrderId, Amount FROM Ranked WHERE rn = 1;
-- Orphans: exclude genuinely missing optional keys as needed
SELECT f.CustomerKey FROM dbo.Fact AS f
WHERE NOT EXISTS (SELECT 1 FROM dbo.Dim AS d
                  WHERE d.CustomerKey = f.CustomerKey);`, learn+"data-warehouse/tsql-surface-area"],
  ["08 · PySpark transformations", [
    ["Lazy evaluation.", "select, filter and join build a plan. count, collect and writes trigger work. collect moves the full result to the driver. Inspect a small sample instead and use explain to inspect the plan."],
    ["Keep the latest.", "dropDuplicates(['id']) does not promise the newest row. Use a deterministic Window ordered by change time and a unique tie-breaker. A left_anti join returns records with no matching right key."],
    ["Missing or evolving fields.", "isNull tests missing values; fill only when a default is justified. union aligns columns by position; unionByName aligns by name and can allow missing columns. explode_outer preserves null or empty collections."],
    ["Write semantics.", "Append adds rows; overwrite replaces the chosen target scope. Use Delta MERGE for updates. Adding columns via schema evolution does not fix incompatible casts or arbitrary renames."]
  ], `from pyspark.sql import functions as F, Window
w = Window.partitionBy("id").orderBy(
    F.desc("changed_at"), F.desc("change_id"))
latest = (df.withColumn("rn", F.row_number().over(w))
          .filter(F.col("rn") == 1).drop("rn"))
orphans = latest.join(customers, "customer_id", "left_anti")
totals = (latest.groupBy("region")
          .agg(F.sum("amount").alias("sales")))`, labs],
  ["09 · KQL for events", [
    ["Read the pipe left to right.", "where removes rows, project chooses columns, extend adds calculated values, summarize changes the grain. Parse dynamic fields and cast before numeric comparisons. Filter on native time columns early."],
    ["Latest state.", "max(T) returns a timestamp; arg_max(T, *) returns a row. Filter after arg_max for devices currently offline. Filter first for the latest offline event even if the device later recovered. Define a tie-break rule when time is not unique."],
    ["Counting.", "count() counts rows; dcount(x) estimates distinct values. bin(T,5m) makes fixed buckets, not a rolling window. Empty bins need separate handling."],
    ["Joining.", "KQL’s default innerunique deduplicates left-side join keys. Use kind=inner to preserve matching duplicates; leftouter keeps unmatched left rows. For token searches use has rather than contains when whole terms are intended."]
  ], `Events
| where T >= ago(1d)
| summarize arg_max(T, *) by DeviceId
| where Status == "offline"
| project DeviceId, T

Events
| where T >= ago(1h)
| extend speed = todouble(parse_json(Payload).speed)
| summarize meanSpeed=avg(speed), n=count()
    by DeviceId, bin(T, 5m)
| order by T desc`, "https://learn.microsoft.com/en-us/kusto/query/best-practices"],
  ["10 · Streaming decisions", [
    ["Tumbling vs hopping.", "A five-minute bucket emitted every five minutes does not overlap. A five-minute window starting each minute overlaps; a typical event contributes to five intervals. A session window closes after inactivity. Distinguish event time from arrival time."],
    ["Watermark vs checkpoint.", "A watermark tracks event-time progress using observed timestamps and a lateness delay. It bounds state for supported operations and allows late data; older events may be dropped. It is not a wall-clock schedule. A checkpoint persists progress and state for restart."],
    ["Output modes.", "Append emits new finalized results for supported watermarked aggregations. Update emits changed rows; complete emits the whole result table. Check sink support. Give each streaming query its own durable checkpoint directory."],
    ["Replay safety.", "Source replay, checkpoint recovery and sink behavior all matter. A custom foreachBatch write needs idempotency, often via batch ID or a keyed merge. For immediate alerts branch before delayed finalization."]
  ], `from pyspark.sql import functions as F
# events is a streaming DataFrame; ts is a timestamp
counts = (events.withWatermark("ts", "15 minutes")
    .groupBy(F.window("ts", "5 minutes", "1 minute"), "device")
    .count())
query = (counts.writeStream.format("delta")
    .outputMode("append")
    .option("checkpointLocation", "Files/checkpoints/counts")
    .toTable("device_counts"))`, "https://spark.apache.org/docs/latest/streaming/index.html"],
  ["11 · Troubleshooting order", [
    ["Start at the first broken boundary.", "Align run IDs and UTC timestamps. Compare expected and actual counts, min/max change keys, rejected rows and freshness per step. A successful run with zero copied rows can still violate the business requirement."],
    ["Pipeline or Dataflow Gen2.", "Open run details and inspect the failed activity or query step, evaluated parameters, data types, credentials, gateway and destination mapping. If a preview succeeds but refresh fails, check the refresh identity and rows outside the sample."],
    ["Notebook.", "Read the first meaningful exception in driver or executor logs. Check the default lakehouse and schema, parameter values, published environment and runtime. Distinguish driver collection failures from an executor spilling on one skewed partition."],
    ["Eventstream → Eventhouse.", "Compare input and output rates, preview before and after transformations, then inspect destination permissions, ingestion failures and JSON paths. Normal row counts plus null fields usually suggest schema or mapping drift."],
    ["Report stale.", "Check the source commit time and query the target directly. For Import, inspect semantic model refresh history, credentials and partition ranges. A refresh before the source commit cannot see later changes. Direct Lake framing is not the same as importing rows."],
    ["Alert design.", "Set a measurable threshold and time window. Use Activator for supported conditions and actions. Include the item, run ID and recovery owner. A zero-event outage requires a heartbeat or absence check, not just a bad-row filter."]
  ], "", learn+"admin/monitoring-hub"],
  ["12 · Optimize by symptom", [
    ["Many small Delta files.", "OPTIMIZE compacts active files. V-Order improves Parquet layout for read-heavy consumers at a write cost. VACUUM removes unreferenced files older than retention, not active small files. The default seven days is not a universal safe retention period: consider time travel and lagging readers."],
    ["Long Spark tail.", "Compare task durations, shuffle bytes and spill in Spark UI. A hot key is not cured by more hash buckets alone. Broadcast a genuinely small side, preaggregate or use suitable adaptive skew handling. Cache only reused expensive results and unpersist them."],
    ["Too much data scanned.", "Project required columns and push selective filters early. Use half-open ranges on native timestamps rather than formatting every row. Choose physical partitions that are frequently filtered and large enough, not one per unique ID."],
    ["Slow Warehouse.", "Use Query Insights for completed requests, DMVs for live requests, Capacity Metrics for shared pressure. Check data scanned, join fan-out, query shape, statistics and repeated tiny writes. For KQL, filter early and tune hot cache separately from retention."],
    ["Throughput plateaus.", "Determine whether source, network, destination or capacity limits throughput before increasing parallelism. For Eventstream, compare ingress, output, lag and partition balance. More concurrency against a throttled sink can worsen retries."]
  ], `-- Warehouse: recent completed requests
SELECT TOP (20) start_time, allocated_cpu_time_ms, command
FROM queryinsights.exec_requests_history
ORDER BY start_time DESC;

-- Spark SQL on Delta, not the lakehouse SQL endpoint
OPTIMIZE sales;
-- Inspect candidate files without deleting them
VACUUM sales DRY RUN;`, learn+"data-engineering/lakehouse-table-maintenance"]
];

const plan = [
  ["Baseline · 40 min","Take the mixed diagnostic closed-book. Mark every guess, even a correct one. Compare weak topics with the three official domains, each worth 30–35%.","#practice"],
  ["Workspace & security · 60 min","Complete the security drill. In a test workspace or on paper, map one reader’s SQL and Spark access separately. Predict what changes if the reader becomes a Contributor.","#sheets"],
  ["Orchestration · 75 min","Open Pipelines and read Copy, Lookup, ForEach, If Condition, and Fail. Then run the orchestration drill. Build or trace a Lookup → ForEach → Copy pipeline. Fail one file after the target write. Explain how a retry avoids duplication.","#pipe"],
  ["Batch & SQL · 90 min","Finish the batch drill and retail case. Create two versions of a customer and join payments before, at and after the boundary. Check that each fact matches exactly once.",labs],
  ["Mock 1 · 100 + 30 min","Take a fresh mock in one sitting. For each miss write the requirement you overlooked, the tempting wrong option and the deciding rule.","#exams"],
  ["Streaming · 75 min","Start with Learn KQL if the pipe syntax is new. Then complete the streaming drill and transit case. Sketch overlapping windows and a late event. Write KQL for latest status and compare filtering before versus after arg_max.","#kql"],
  ["Operations · 90 min","Take the monitoring and performance drills. Diagnose a stale report from a timeline, a hot key from task metrics and a slow Delta table from file sizes. Review the insurance case.","#practice"],
  ["Mock 2 · 100 + 30 min","Compare domain scores with Mock 1. Recreate two failures in a lab or trace them by hand. Explain why each proposed fix would or would not help.","#exams"],
  ["Official assessment · 75 min","Sign in to AI Skills Navigator and launch the DP-700 Practice Assessment. Mark weak topics under Practice. Review the official rationales and retry your site mistakes.",assessment],
  ["Mock 3 · 100 + 30 min","No hints or breaks. Flag guesses. Aim for 90% as a personal target. Review the weakest domain even if the overall score is strong.","#exams"],
  ["Mock 4 · 100 + 30 min","Use the last fresh set as a readiness check. Explain flagged answers aloud. Revisit only the notes behind recurring mistakes.","#exams"],
  ["Final review · 40 min","Try the Microsoft exam sandbox. Check your appointment, time zone, ID and test requirements. Recite SQL vs Spark access, shortcut vs copy, watermark vs checkpoint and OPTIMIZE vs VACUUM. Rest.", "https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/"]
];
