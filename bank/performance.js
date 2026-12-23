register('performance', [
  [
    "Delta file layout",
    "A grocery chain appends receipts to a Lakehouse Delta table partitioned by SaleDate. Yesterday's closed partition contains 46,000 active files averaging 600 KB. Older partitions have 400 MB files. Spark spends most of its time opening files for yesterday's reconciliation. Which Spark SQL statement addresses this with the least maintenance work?",
    [
      "VACUUM Receipts RETAIN 168 HOURS",
      "OPTIMIZE Receipts WHERE SaleDate = DATE '2026-10-18'",
      "OPTIMIZE Receipts ZORDER BY (ReceiptId)",
      "ANALYZE TABLE Receipts COMPUTE STATISTICS"
    ],
    [1],
    "Compaction restricted to the fragmented partition reduces file opens without reorganizing older data. VACUUM removes obsolete files, not the thousands of small files in the current snapshot."
  ],
  [
    "Delta write strategy",
    "A trading platform writes Spark microbatches to Bronze every 20 seconds and reads each batch once. Gold is rebuilt nightly and scanned by 300 reports. A pilot shows that V-Order adds 16% to writes and cuts Gold scan time by 28%. Synchronous compaction causes Bronze to miss its deadline. Which changes fit both workloads?",
    [
      "Force V-Order for the Spark session shared by both writers.",
      "Run automatic compaction synchronously after each eligible Bronze write.",
      "Apply V-Order to Gold writes while leaving it off for Bronze.",
      "Leave Gold unchanged and apply V-Order during Bronze maintenance.",
      "Schedule Bronze compaction separately during a low-traffic period."
    ],
    [2, 4],
    "Gold amortizes the measured write penalty over many reads. Separate Bronze maintenance keeps compaction off its latency-sensitive write path. A session-wide setting would also tax Bronze, where the files are seldom reused."
  ],
  [
    "Delta file skipping",
    "An insurer must keep an existing Delta table partitioned by ClaimMonth. Investigators filter a single month by both ProviderId and ProcedureCode. Files are already 500 MB, but their min/max ranges for both columns overlap almost completely. Statistics exist for both columns. What should the engineer test on a closed month?",
    [
      "Run OPTIMIZE with VORDER alone to change the Parquet encoding.",
      "Raise the target file size and run ordinary bin compaction.",
      "Recompute Spark catalog statistics for the two filter columns.",
      "Run OPTIMIZE with ZORDER BY (ProviderId, ProcedureCode) in that month."
    ],
    [3],
    "Z-Order colocates similar values within the retained partition so selective filters can skip more files. V-Order improves the layout inside Parquet files but does not specifically cluster the two predicate columns."
  ],
  [
    "Delta retention",
    "A manufacturer rewrites its inventory table daily. It needs Spark time travel for the preceding 21 days while reclaiming older storage. A proposed policy keeps Delta log entries for 10 days and runs VACUUM RETAIN 168 HOURS every night. No history has yet been deleted. Which two changes make the plan viable?",
    [
      "Set delta.logRetentionDuration to 30 days.",
      "Keep the 10-day log policy and run OPTIMIZE weekly.",
      "Keep the seven-day file threshold and run VACUUM once a month.",
      "Use a 28-day retention threshold for every VACUUM run.",
      "Retain 30 days of Spark catalog statistics for the table."
    ],
    [0, 3],
    "A historical read needs both the transaction history and the data files referenced by that snapshot. Running a seven-day VACUUM less often still allows it to delete files needed for the 21-day window on the day it runs."
  ],
  [
    "Liquid clustering",
    "A delivery service enabled liquid clustering on DepotId and ScanTime in a new Fabric Lakehouse Delta table. Bulk appends arrive in random order, automatic compaction is off, and there is no scheduled maintenance. After a week, selective depot queries still touch nearly every file. The keys match the workload. What should be tried first?",
    [
      "Run OPTIMIZE after the bulk load and compare files read for the same depot.",
      "Reapply the existing clustering keys after each load and refresh the catalog.",
      "Add ZORDER BY on the same keys while keeping liquid clustering enabled.",
      "Increase the write target size and compare the compressed bytes per row."
    ],
    [0],
    "Defining liquid clustering keys does not physically cluster ordinary appends. OPTIMIZE applies the policy to the data. Reapplying the metadata alone leaves the scattered values in place, and Z-Order is not combined with liquid clustering."
  ],
  [
    "MERGE pruning",
    "A railway corrects one day of ticket sales in a Delta table partitioned by ServiceDate. TicketNo is unique only within a day. Every row in the validated source is for 2026-10-18, and tickets never change service date. The MERGE inserts unmatched rows. Which ON condition exposes a static target partition filter while preserving the correct match?",
    [
      "t.TicketNo = s.TicketNo AND s.ServiceDate = DATE '2026-10-18'",
      "t.TicketNo = s.TicketNo AND t.ServiceDate >= DATE '2026-10-18'",
      "t.TicketNo = s.TicketNo AND t.ServiceDate = s.ServiceDate AND t.ServiceDate = DATE '2026-10-18'",
      "t.TicketNo = s.TicketNo AND month(t.ServiceDate) = month(s.ServiceDate)"
    ],
    [2],
    "The target-side literal identifies one partition before matching, and the composite key preserves ticket identity. Restricting just the source does not stop a reused ticket number from matching other dates in the target."
  ],
  [
    "Sparse Delta updates",
    "A Fabric Spark job updates 0.4% of rows spread across most files in a wide Delta table. A legacy configuration explicitly disables low shuffle merge. Profiling shows that copying unchanged rows through the second join dominates runtime. Which change targets this cost, and what should be monitored afterward?",
    [
      "Enable V-Order and watch for increased broadcast traffic.",
      "Enable low shuffle merge and watch for additional output files.",
      "Increase shuffle partitions and watch for fewer target files touched.",
      "Increase compaction target size and watch for fewer unchanged rows per touched file."
    ],
    [1],
    "Low shuffle merge keeps unchanged rows out of the expensive update shuffle. Separate writes for changed and unchanged rows can increase file counts. More shuffle partitions redistribute work but do not remove those rows from it."
  ],
  [
    "Parallel SQL extraction",
    "A Fabric pipeline copies one month from an unpartitioned Azure SQL Database table with 2 billion rows. OrderId is a dense bigint and the source can serve eight readers. The team must retain parallel extraction and exclude every row outside October 2026. Which two settings should be used together?",
    [
      "Select Dynamic range on OrderId and cap Degree of copy parallelism at eight.",
      "Choose Physical partitions of table and set eight reader threads.",
      "Use a query with WHERE ?DfDynamicRangePartitionCondition AND OrderDate >= '20261001' AND OrderDate < '20261101'.",
      "Use the first and last October OrderId as partition bounds in place of a date filter.",
      "Use a date-filtered custom query without the dynamic range placeholder and set throughput to Maximum."
    ],
    [0, 2],
    "Dynamic range creates parallel slices of the unpartitioned source, and the additional SQL predicate restricts their combined result. Partition bounds determine stride, not which rows qualify. A custom parallel range query also needs the placeholder."
  ],
  [
    "Pipeline concurrency",
    "A ForEach processes 36 independent clinics. Each iteration runs a Copy activity using at most three parallel readers. A shared database allows this pipeline 12 simultaneous data readers. Each copy performs poorly below three readers, and there is no overlap between pipeline runs. Which configuration permits the most concurrent clinics within the worst-case budget while retaining three readers per copy?",
    [
      "Parallel ForEach, batch count 12, copy parallelism 3",
      "Sequential ForEach, batch count 4, copy parallelism 3",
      "Parallel ForEach, batch count 6, copy parallelism 2",
      "Parallel ForEach, batch count 4, copy parallelism 3"
    ],
    [3],
    "Four simultaneous iterations with up to three readers each consume at most 12 data readers. Six iterations at two readers also respect the total but violate the measured per-copy requirement. Sequential execution would leave most of the budget idle."
  ],
  [
    "Copy throughput",
    "During a payroll export, one partitioned Copy activity uses 64 parallel copies. Source CPU reaches 99%, requests wait for workers, and throughput falls from 180 MB/s to 95 MB/s. The destination and network have spare capacity. The DBA asks for a predictable ceiling on readers within this activity. What should you change first?",
    [
      "Set Degree of copy parallelism to the tested sustainable reader count.",
      "Set Intelligent throughput optimization to Standard and keep parallel copies on Auto.",
      "Increase the destination write batch size and keep 64 readers.",
      "Raise Intelligent throughput optimization to Maximum and double the range count."
    ],
    [0],
    "The source is overcommitted, so cap the parallel copy threads and retest throughput and source waits. Intelligent throughput optimization governs available copy resources; it is not a specific upper bound on concurrent readers."
  ],
  [
    "Copy partition balance",
    "A utility performs a full backfill from Azure SQL Database. Fifteen range queries finish in four minutes; one runs for 53 minutes. The partition column is ReadingDate, and 79% of rows share the latest date after a migration. ReadingId is an indexed, densely populated bigint. No physical table partitions exist. Which change most directly shortens the long-running slice?",
    [
      "Increase parallel copies from 16 to 32 while retaining ReadingDate.",
      "Specify the observed minimum and maximum ReadingDate explicitly.",
      "Use Dynamic range on ReadingId and keep the initial reader limit.",
      "Assign a separate Copy activity to each date, ordered by date descending."
    ],
    [2],
    "Ranges on a dense ID distribute the migrated rows across readers. Finer date ranges cannot split a single repeated date, and explicitly setting the date bounds saves discovery work without fixing that imbalance."
  ],
  [
    "File landing",
    "A publisher copies 80,000 compressed files between two Azure Blob Storage accounts through a Fabric pipeline. Files in different customer folders often share names. The landing contract requires identical bytes and relative paths. The current flow decompresses, parses and rewrites each file before a later job reads it. Which two copy settings remove unnecessary work and meet the contract?",
    [
      "Select Flatten hierarchy and let the service generate destination file names.",
      "Use Binary on both connections with no compression codec configured.",
      "Enable source decompression and recompress with the original algorithm.",
      "Use Preserve hierarchy for the destination copy behavior.",
      "Use a delimited-text mapping that passes through every column."
    ],
    [1, 3],
    "Binary transfer without a codec copies the original bytes, and Preserve hierarchy retains customer paths. Recompression can change the byte stream even when the decoded contents match. Flattening changes the required paths."
  ],
  [
    "Pipeline critical path",
    "An airline pipeline runs FlightCopy (18 min), CrewCopy (12 min), CrewClean (7 min), then BuildRoster (4 min). CrewClean reads only CrewCopy output. BuildRoster requires both FlightCopy and CrewClean to succeed. The sources are independent and tests show no slowdown when they overlap. Which dependency design achieves the shortest safe run?",
    [
      "Start both copies together, wait for both, then run CrewClean followed by BuildRoster.",
      "Start both copies together, start CrewClean after CrewCopy, and join the two required success paths at BuildRoster.",
      "Run CrewCopy first, then start FlightCopy and CrewClean together and wait for both before BuildRoster.",
      "Start both copies together, run CrewClean after CrewCopy, and start BuildRoster as soon as FlightCopy succeeds."
    ],
    [1],
    "The independent paths take 18 and 19 minutes, so the final four-minute activity finishes at minute 23. Waiting for both copies before cleaning pushes completion to minute 29. Waiting only for FlightCopy can expose incomplete crew data."
  ],
  [
    "Query Insights",
    "An operations team wants to rank recurring Warehouse query patterns from the available Query Insights history. It needs at least 20 executions per pattern and wants the slowest typical execution first, without letting a single incident dominate. Which query uses the existing aggregation directly?",
    [
      "SELECT TOP 10 query_hash FROM queryinsights.exec_requests_history GROUP BY query_hash HAVING COUNT(*) >= 20 ORDER BY MAX(total_elapsed_time_ms) DESC",
      "SELECT TOP 10 query_hash FROM queryinsights.long_running_queries WHERE number_of_runs >= 20 ORDER BY last_run_total_elapsed_time_ms DESC",
      "SELECT TOP 10 query_hash FROM queryinsights.exec_requests_history GROUP BY query_hash HAVING COUNT(*) >= 20 ORDER BY SUM(total_elapsed_time_ms) DESC",
      "SELECT TOP 10 query_hash FROM queryinsights.long_running_queries WHERE number_of_runs >= 20 ORDER BY median_total_elapsed_time_ms DESC"
    ],
    [3],
    "The aggregated view provides run count and median duration by query pattern. A maximum is dominated by an outlier, while a sum ranks cumulative workload and can put a frequently executed fast query first."
  ],
  [
    "Warehouse cache evidence",
    "A team tests a Warehouse SQL rewrite immediately after a quiet weekend. The original takes 68 seconds and the rewrite takes 9 seconds on the same snapshot. Both return identical rows. Result-set reuse is excluded. Which two steps help distinguish a change in SQL efficiency from data-cache warming?",
    [
      "Compare data_scanned_remote_storage_mb with the sum of data_scanned_memory_mb and data_scanned_disk_mb for each request.",
      "Treat different distributed_statement_id values as evidence that neither execution used cached data.",
      "Compare only the two row_count values to establish equivalent storage reads.",
      "Rank the two sessions by total elapsed time, including idle periods.",
      "Repeat both variants under comparable load and compare executions with similar cache conditions."
    ],
    [0, 4],
    "Per-request scan counters in queryinsights.exec_requests_history show how much came from OneLake versus local cache. Repeating both variants under comparable conditions controls for warming. Unique statement IDs distinguish executions, not the source of their data."
  ],
  [
    "Warehouse statistics",
    "A wholesaler replaces 60% of a Warehouse fact table at 04:00. The first report at 06:00 pays a large statistics refresh cost on CustomerKey. Later reports are fast and remote reads are negligible. A single-column histogram named st_CustomerKey already exists. How can you move that work into the maintenance window without running reports?",
    [
      "Run UPDATE STATISTICS dbo.FactSales (st_CustomerKey) after the load.",
      "Run UPDATE STATISTICS dbo.FactSales (st_CustomerKey) immediately before the replacement.",
      "Refresh the histogram on the customer dimension's key after the fact load.",
      "Run SELECT COUNT_BIG(*) FROM dbo.FactSales after the load to refresh the key histogram."
    ],
    [0],
    "Refreshing the affected fact histogram after the distribution changes moves its cost ahead of users. Updating it before replacement describes the old data, and a table row count does not describe the distribution of CustomerKey."
  ],
  [
    "Warehouse clustering",
    "A parcel company is evaluating Fabric Warehouse data clustering for an 8 TB table loaded in 20-million-row batches. Most queries use DepotId equality and a narrow ScanTime range. Status has three values, and the unique ParcelEventId is returned but rarely filtered. Which CTAS clause best targets file pruning with minimal unrelated clustering work?",
    [
      "WITH (CLUSTER BY ParcelEventId)",
      "WITH (CLUSTER BY Status, DepotId, ScanTime, ParcelEventId)",
      "WITH (CLUSTER BY DepotId, ScanTime)",
      "WITH (CLUSTER BY Status)"
    ],
    [2],
    "The recurring depot and time predicates can exploit locality on those two columns. A unique ID has high cardinality but contributes little if it is merely projected. Extra clustering dimensions can dilute locality and add ingestion work."
  ],
  [
    "Warehouse ingestion",
    "An auction service sends 2 million bids per hour into a Fabric Warehouse with one committed INSERT per bid. Reports can lag by five minutes. The service already lands validated rows in a Lakehouse, and monitoring shows many tiny files and heavy compaction work. What change addresses the cause while staying inside the latency budget?",
    [
      "Run more concurrent clients issuing single-row commits against the same table.",
      "Load each completed two-minute slice with one INSERT INTO ... SELECT from the Lakehouse and verify it finishes within the remaining budget.",
      "Keep the single-row commits and refresh statistics on the bid timestamp every two minutes.",
      "Rebuild the reporting table from the Lakehouse with CTAS once per hour."
    ],
    [1],
    "Set-based microbatches reduce the number of small writes and leave three minutes for processing the oldest bid. More parallel singleton commits still fragment the table. An hourly rebuild would violate the freshness requirement."
  ],
  [
    "Warehouse write conflicts",
    "Two pipeline branches issue MERGE operations on the same Warehouse table for disjoint territories. One often fails with error 24556 near commit, wasting 14 minutes of work. The staging steps write to separate tables. Which two changes reduce wasted work and safely handle residual transient conflicts?",
    [
      "Run both MERGE operations concurrently with smaller territory ranges.",
      "Cluster the target by territory so each MERGE obtains a separate file-level transaction.",
      "Keep staging parallel but serialize the two target MERGE operations.",
      "Start both MERGE transactions together and delay the commit of the larger one.",
      "Retry the aborted transaction with bounded backoff after checking that the operation is safe to replay."
    ],
    [2, 4],
    "Warehouse write conflicts can occur at table scope even for different rows. Serializing only target mutations avoids that overlap, and delayed retries handle remaining transient aborts. Clustering changes data locality, not conflict granularity."
  ],
  [
    "Warehouse V-Order",
    "A finance team wants to test disabling V-Order for transient staging tables that are read once. They currently share a Fabric Warehouse with heavily used reporting tables. The reporting warehouse must keep its current write layout, and the team must be able to abandon the trial without rebuilding it. Which plan meets the constraints?",
    [
      "Disable V-Order on the shared warehouse only during the overnight staging window.",
      "Move staging to its own schema and turn off V-Order for that schema.",
      "Set spark.sql.parquet.vorder.default to false in the notebook submitting the Warehouse T-SQL loads.",
      "Benchmark a dedicated staging warehouse with V-Order disabled and leave the reporting warehouse enabled."
    ],
    [3],
    "Disabling V-Order in Warehouse is a warehouse-wide, irreversible setting. A separate staging warehouse isolates the trial. A schema boundary does not isolate the setting, and a Spark writer setting does not govern Warehouse engine writes."
  ],
  [
    "Eventstream source throughput",
    "A gaming company uses an Azure Event Hubs source in Eventstream basic features mode. A single partition supplies about 9 MB/s while producers need 25 MB/s. Raising Eventstream throughput from Medium to High has little effect. The destination has passed a 40 MB/s test, and the producers can distribute events by player. What should the team test next?",
    [
      "Use an event hub with more partitions and distribute player keys evenly across them.",
      "Keep one partition and increase the retention period for unprocessed events.",
      "Keep one partition and use a second consumer group to read the same feed into the same destination.",
      "Increase the destination batch size and move the Eventstream back to Medium."
    ],
    [0],
    "With very few Event Hubs partitions, source parallelism can constrain Eventstream even at a higher throughput level. More well-used partitions address that limit. Another consumer group reads an independent copy of the feed rather than splitting one partition's work."
  ],
  [
    "Eventstream monitoring",
    "A port authority filters out routine GPS messages before sending alerts to an Eventhouse. Only 2% of inputs usually produce output. With workspace monitoring enabled, engineers need evidence that the processor is falling behind during ship arrivals, not merely discarding more routine events. Which two trends together provide the strongest evidence?",
    [
      "The ratio of output events to input events drops from 2% to 1.5%.",
      "Backlogged Input Events climbs steadily for 15 minutes.",
      "Incoming bytes per minute rises while the average message size is unchanged.",
      "Watermark Delay grows from 4 seconds to 190 seconds over the same interval.",
      "The number of active input sources remains constant."
    ],
    [1, 3],
    "A growing queue and increasing processing delay together show that work is accumulating. A smaller output ratio is expected when the filter rejects more events, and higher traffic alone does not prove a backlog."
  ],
  [
    "Eventstream processing",
    "A cold-chain operator needs a count of over-temperature readings per truck in each five-minute tumbling window, only for windows containing a breach. The source emits 90,000 events/s, 0.3% of which exceed the threshold. A separate unmodified branch already archives every event. Which design minimizes events entering the alert branch's stateful aggregation while preserving the result?",
    [
      "Compute average temperature by truck and window, then filter averages above the threshold.",
      "Compute the maximum temperature and total reading count by truck and window, then keep windows above the threshold.",
      "Filter individual readings above the threshold, then count by truck in the same event-time windows.",
      "Count readings by truck in each window, then join the counts to trucks with at least one breach."
    ],
    [2],
    "The condition applies to each reading. Filtering before windowing removes 99.7% of input events from that aggregation and still counts every breach. A maximum can identify affected windows, but their total count includes normal readings."
  ],
  [
    "Eventhouse queued ingestion",
    "An Eventhouse receives one small blob every 20 seconds through queued ingestion. BatchDurationSec stays near 300 seconds, batches seal on time rather than size or count, and downstream processing takes 12 seconds. The business wants roughly two-minute visibility but prefers to keep batching. Which change should be tested first?",
    [
      "Increase the maximum number of items in a batch to 1,000.",
      "Increase the maximum raw batch size while retaining the current time limit.",
      "Request an immediate flush for each arriving blob.",
      "Reduce the table's maximum batching time to 90 seconds and monitor ingestion latency and batch size."
    ],
    [3],
    "The time trigger is the binding constraint. A 90-second window leaves room for observed processing while retaining batching. Per-blob flushing gives up aggregation efficiency, and raising a threshold that is never reached does not shorten the wait."
  ],
  [
    "Eventhouse cache policy",
    "An energy provider must query 365 days of telemetry. Operators frequently investigate the most recent 14 days, but days 4 through 14 incur many cold reads. The table has 365-day retention, a three-day hot cache policy and enough SSD space for 14 days. Events arrive promptly. Which change targets the misses without excluding forensic data?",
    [
      "Keep the three-day policy and apply datascope=hotcache to every investigation.",
      "Set the table's hot cache period to 14 days and leave retention at 365 days.",
      "Set retention to 14 days and keep the three-day hot cache period.",
      "Extend retention to 730 days while keeping the current hot cache period."
    ],
    [1],
    "Caching prioritizes recent extents for fast access; retention determines how long data remains queryable. Restricting the query to hot cache under the current policy can omit the very days operators need."
  ],
  [
    "Materialized view freshness",
    "A transit dashboard queries an Eventhouse materialized view named StationCounts every 15 seconds. It may use the precomputed part if materialization ran within the last two minutes. During longer gaps it must include the unmaterialized delta. Which KQL expression avoids combining the delta whenever the freshness allowance permits?",
    [
      "materialized_view('StationCounts', 2m)",
      "materialized_view('StationCounts')",
      "StationCounts | where WindowStart >= ago(2m)",
      "StationCounts"
    ],
    [0],
    "The max_age argument uses only the materialized part when recent enough and otherwise falls back to the full view. Omitting it from the function allows arbitrarily old materialization. Referencing the view by name always requests current results."
  ],
  [
    "Eventhouse extraction cost",
    "A fleet's Eventhouse retains raw JSON payloads for replay. More than 90% of queries extract the same six fields from a dynamic column across hundreds of millions of events. Different time ranges and filters make result reuse rare. Ingestion has spare capacity. How can the team pay the extraction cost once per new record and retain flexible filtering?",
    [
      "Put the six extraction expressions in a stored KQL function called by each query.",
      "Use materialize() around the raw table inside each dashboard query.",
      "Populate a typed table from the raw table through an update policy and query the typed columns.",
      "Extend the raw table's hot cache period and keep extracting the fields in each query."
    ],
    [2],
    "An update policy can extract and type the fields as new data arrives, while the source retains the original payload. A stored function centralizes the code but repeats the computation. Query-local materialization does not share work across requests."
  ],
  [
    "Spark join skew",
    "In the Fabric Spark UI, a sort-merge join has a median task duration of 8 seconds and a maximum of 11 minutes. One reducer reads 31 GB versus a 90 MB median. One merchant accounts for 38% of the fact rows, neither table can be broadcast, and AQE is disabled. Which two approaches can split the hot key's join work without dropping matches?",
    [
      "Enable adaptive query execution with skew join handling for the sort-merge join.",
      "Repartition both inputs by MerchantId alone using twice as many hash buckets.",
      "Coalesce both inputs to fewer partitions before joining on MerchantId.",
      "Assign a random salt independently to each side and join on MerchantId plus salt.",
      "Salt hot fact rows across buckets and replicate matching dimension rows across those salts before joining."
    ],
    [0, 4],
    "AQE can split skewed shuffle partitions, and coordinated salting distributes the hot key while preserving matches. More hash buckets still send a single unsalted key to one bucket. Independent random salts lose valid pairs."
  ],
  [
    "Spark join planning",
    "A 3 TB Delta fact table is left-joined to a product history table. After filtering to current products and selecting two columns, the right side is 6 MB and fits comfortably on each executor. The physical plan still shows a sort-merge join with exchanges on both sides. Which PySpark expression most directly avoids shuffling the fact side for this join?",
    [
      "broadcast(facts).join(currentProducts, 'ProductId', 'left')",
      "facts.repartition('ProductId').join(currentProducts.repartition('ProductId'), 'ProductId', 'left')",
      "facts.join(broadcast(productHistory), 'ProductId', 'left').filter('IsCurrent = true')",
      "facts.join(broadcast(currentProducts), 'ProductId', 'left')"
    ],
    [3],
    "Broadcasting the reduced right side supports a left outer broadcast hash join without exchanging the large fact input. Repartitioning explicitly incurs a shuffle. Joining the full history and then filtering can also remove unmatched facts."
  ],
  [
    "Spark persistence",
    "A geospatial notebook derives a 9 GB DataFrame from 700 GB of input using expensive normalization. Three separate actions reuse the same normalized rows. The Spark UI shows normalization running three times, and executors have 25 GB of spare aggregate memory. A later stage needs that memory. Which change best fits the workload?",
    [
      "Cache the 700 GB input and leave it cached until the session ends.",
      "Persist the normalized DataFrame before its first action and unpersist it after the third.",
      "Call count() on the normalized DataFrame before the three actions without persisting it.",
      "Register the normalized DataFrame as a temporary view and issue three separate SQL queries against it."
    ],
    [1],
    "Persisting the compact shared result lets the first action populate it and the others reuse it. Unpersisting releases resources for the later stage. A temporary view or a preliminary count alone does not retain computed partitions across actions."
  ],
  [
    "Spark task sizing",
    "A Spark job has already produced 2,400 evenly sized partitions totaling 12 GB after filtering. The next step is a straightforward file export. The target is about 96 output partitions, exact balance is unnecessary, and the team wants to avoid another full data exchange. Which operation fits?",
    [
      "df.coalesce(96)",
      "df.repartition(96)",
      "df.repartitionByRange(96, 'OrderId')",
      "df.sortWithinPartitions('OrderId')"
    ],
    [0],
    "Coalesce can reduce the partition count through a narrow dependency, which is suitable for already balanced inputs. Repartition also changes the count but introduces a shuffle to redistribute rows. Local sorting does not reduce the partition count."
  ],
  [
    "Adaptive Spark execution",
    "A claims job uses 4,000 initial shuffle partitions because month-end input is large. Most weekdays a selective filter leaves only 650 MB for a shuffled aggregation. The Spark UI shows thousands of tiny post-shuffle tasks with scheduling time exceeding compute time. Which two settings work together to adapt the post-shuffle task count without lowering the initial count for peak days?",
    [
      "Set spark.sql.files.maxPartitionBytes to a larger value.",
      "Set spark.sql.adaptive.enabled to true.",
      "Set spark.sql.autoBroadcastJoinThreshold to a larger value.",
      "Set spark.sql.adaptive.coalescePartitions.enabled to true.",
      "Set spark.sql.adaptive.skewJoin.enabled to true."
    ],
    [1, 3],
    "AQE and its partition coalescing rule use runtime shuffle statistics to combine small partitions. Input split sizing governs file scans, and skew join handling targets oversized join partitions rather than tiny aggregation tasks."
  ],
  [
    "Spark native execution",
    "A Fabric team enables the native execution engine for a batch notebook. Delta scans accelerate, but one transformation still accounts for 72% of elapsed time. The execution plan reports fallback around an unsupported expression. An equivalent supported built-in expression exists. What is the most targeted next experiment?",
    [
      "Double the executor count and measure only the scan stage again.",
      "Disable adaptive execution so that all operators follow the initial physical plan.",
      "Replace the expression, compare results on edge cases, and inspect the new plan and stage duration.",
      "Rewrite the Delta source as Parquet and keep the same transformation expression."
    ],
    [2],
    "Unsupported operations can fall back to the traditional Spark engine even when scans run natively. A verified equivalent expression tests that specific bottleneck. Changing an already accelerated input format does not remove the unsupported operation."
  ],
  [
    "SQL date predicates",
    "A Warehouse report scans three years of orders to return September 2026. OrderedAt is datetime2(6) in UTC and files have narrow timestamp ranges. The existing filter formats every stored timestamp as text. Which replacement gives the engine a direct range for pruning and preserves all September instants?",
    [
      "WHERE OrderedAt BETWEEN '20260901' AND '20260930'",
      "WHERE OrderedAt >= '20260901' AND OrderedAt <= '2026-09-30T23:59:59.999'",
      "WHERE CONVERT(char(6), OrderedAt, 112) = '202609'",
      "WHERE OrderedAt >= '20260901' AND OrderedAt < '20261001'"
    ],
    [3],
    "The half-open range leaves the stored column unmodified and includes every fractional second before October. A millisecond upper limit misses later microseconds. Converting each value to text obscures the direct timestamp range."
  ],
  [
    "SQL join types",
    "A Warehouse joins a 4-billion-row fact table to a 120,000-row dimension on a numeric customer key. The dimension uses bigint, but the fact stores canonical decimal strings and the join runs CONVERT(bigint, f.CustomerKey) on each fact row. The key is validated, fits bigint and has no meaningful leading zeros. The team can change the next full load. What best removes repeated conversion work?",
    [
      "Load a bigint key into the fact table and compare the two bigint columns directly.",
      "Convert both keys to varchar(50) in a view before every join.",
      "Move the conversion of the fact key into a common table expression used by the join.",
      "Refresh the fact table's string histogram after every load and retain the existing predicate."
    ],
    [0],
    "Aligning the stored types pays conversion once at ingestion and leaves a direct numeric equality predicate. A CTE can improve readability but does not guarantee materialization or remove the conversion from subsequent executions."
  ],
  [
    "SQL aggregation grain",
    "A telecom Warehouse calculates monthly revenue by region. The filtered call table has 900 million rows but only 2 million distinct AccountId values. Accounts contains exactly one current row per AccountId. Revenue is a non-null decimal amount, and the report uses the current region with an inner join. The join dominates data movement. Which rewrite reduces join input while preserving the totals?",
    [
      "Select DISTINCT AccountId, Amount from the filtered calls, join Accounts, then sum by region.",
      "Sum the filtered amounts by AccountId, join those subtotals to Accounts, then sum by region.",
      "Average amounts per account, join Accounts, then sum the account averages by region.",
      "Rank calls by time per account, join only the latest call to Accounts, then sum by region."
    ],
    [1],
    "Each account maps to one region, so additive subtotals can be computed before joining, reducing the input to at most 2 million rows. DISTINCT would collapse separate calls that happen to have equal charges."
  ],
  [
    "KQL term search",
    "A rail operator searches an Eventhouse string column containing space-separated status words. It must match the uppercase term BRAKE anywhere in the message, but not BRAKED, HANDBRAKE or lowercase brake. Which predicate expresses the requirement and can use the term index?",
    [
      "where Message contains_cs 'BRAKE'",
      "where Message has 'BRAKE'",
      "where Message startswith_cs 'BRAKE'",
      "where Message has_cs 'BRAKE'"
    ],
    [3],
    "has_cs looks for a complete case-sensitive term, and BRAKE is long enough for term indexing. contains_cs also finds substrings inside longer words, while has accepts lowercase variants."
  ],
  [
    "KQL enrichment",
    "A streaming service enriches 600 GB of playback events with a 4 MB country reference table that has one row per CountryCode. The output must retain unknown codes. Which KQL expression distributes the small reference input automatically while preserving every playback event?",
    [
      "Playback | join kind=leftouter hint.strategy=broadcast (Countries) on CountryCode",
      "Countries | lookup kind=leftouter (Playback) on CountryCode",
      "Playback | lookup kind=leftouter (Countries) on CountryCode",
      "Countries | join kind=inner hint.strategy=broadcast (Playback) on CountryCode"
    ],
    [2],
    "KQL lookup broadcasts its small right side, and leftouter retains unmatched playback rows. A broadcast join instead expects the small input on the left. Putting Countries on the left of an inner join loses unknown codes."
  ],
  [
    "KQL distributed joins",
    "An Eventhouse reconciles two filtered datasets of 95 GB and 130 GB. The ordinary inner join reaches a memory limit. Both sides must retain duplicate matches. SessionId has 180 million well-distributed values; Platform has four. Which expression distributes the work on the most useful key without changing the match criteria?",
    [
      "Starts | join kind=inner hint.shufflekey=SessionId (Ends) on SessionId, Platform",
      "Starts | join kind=inner hint.strategy=broadcast (Ends) on SessionId, Platform",
      "Starts | join kind=innerunique hint.shufflekey=SessionId (Ends) on SessionId, Platform",
      "Starts | join kind=inner hint.shufflekey=Platform (Ends) on SessionId, Platform"
    ],
    [0],
    "A high-cardinality, evenly distributed shuffle key spreads both large inputs across nodes while kind=inner preserves repeated matches. Platform offers only four buckets, and innerunique would deduplicate left-side keys."
  ],
  [
    "KQL shared expressions",
    "A billing investigation uses one KQL request with two branches: total charge by tenant and failed-request count by tenant. Both use the same expensive parse of the last hour's production events. The raw day is 80 GB; the filtered, parsed projection of TenantId, Charge and Outcome is 140 MB and fits the available materialization cache. Which two changes avoid repeated parsing without changing either branch's population?",
    [
      "Filter to failed requests inside the shared expression before either branch runs.",
      "Bind the common parsed expression to a let name without materialize() and reference it twice.",
      "Apply the shared time and environment filters before parsing and project only the three required fields after parsing.",
      "Materialize each branch's final aggregation separately after parsing the source in that branch.",
      "Wrap the reduced common expression in materialize() and reference that result from both branches."
    ],
    [2, 4],
    "Early shared filters limit parsing, and a narrow materialized result can be reused within the request. A let binding alone can be evaluated repeatedly. Moving the failure filter into the common input would understate total charges."
  ]
]);
