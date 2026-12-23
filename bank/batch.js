register('batch', [
  [
    "Analytical store",
    "A reinsurer publishes two billion claim lines and a monthly reserve summary. Its existing T-SQL procedure corrects lines and replaces the affected summary rows. Both changes must commit or roll back together, and analysts must query the published tables directly. Which Fabric design meets these requirements with the least rewriting?",
    [
      "Use two lakehouse Delta tables and issue both updates through the SQL analytics endpoint.",
      "Use two tables in one Warehouse and run the procedure in an explicit transaction.",
      "Use two lakehouse Delta tables and run both Spark SQL writes in one notebook cell.",
      "Use two Warehouse tables and run each update as a separate pipeline Script activity with a success dependency."
    ],
    [1],
    "A Warehouse supports a T-SQL transaction spanning both tables. A success dependency controls execution order but cannot roll back a committed first activity if the second fails."
  ],
  [
    "Mixed-format landing",
    "A survey company receives aerial images, JSON flight manifests and calibration tables. It wants one Fabric item where engineers can retain source files, run distributed Python transformations and publish managed Delta tables that analysts can query with T-SQL. Which layout fits?",
    [
      "Store the images as binary columns and the manifests as text in a Warehouse; expose the results through views.",
      "Store the files in a lakehouse Files folder and write the results as partitioned Parquet under Files.",
      "Ingest the manifests into an Eventhouse and attach the original images to a KQL materialized view.",
      "Land the originals in lakehouse Files and use a Spark notebook to write registered tables in the same lakehouse."
    ],
    [3],
    "A lakehouse provides file storage and Spark-managed Delta tables with a SQL analytics endpoint. Writing plain Parquet under Files does not automatically register the results as SQL tables."
  ],
  [
    "Operational replication",
    "A booking platform uses a supported Azure SQL Database primary with no existing change capture service. Analysts need a near-real-time read-only copy of selected tables in OneLake for nightly joins. They cannot run reporting queries on the primary or maintain extraction schedules and checkpoints. Which approach should you use?",
    [
      "Enable Fabric mirroring for the database and select the required tables.",
      "Create OneLake table shortcuts to the relational tables on the primary.",
      "Schedule a Copy job using the booking modification time and a merge destination.",
      "Create a pipeline that queries the primary through a view before each nightly join."
    ],
    [0],
    "Mirroring manages the initial replication and ongoing changes into OneLake. A scheduled Copy job still needs a schedule, and a shortcut to files is not a replication mechanism for Azure SQL Database tables."
  ],
  [
    "Shortcut placement",
    "A lab stores a Delta table at an ADLS Gen2 path and raw instrument JSON in a sibling folder. In a Fabric lakehouse without schemas, analysts need the Delta table through the SQL analytics endpoint and scientists need the original JSON paths in Spark. Neither dataset may be materialized again. Which actions meet the requirements together?",
    [
      "Create a Files shortcut to the Delta root and rely on SQL endpoint metadata synchronization.",
      "Create a Tables shortcut to the folder containing only the Delta table's Parquet data files, excluding the log.",
      "Create a table shortcut under Tables targeting the Delta root that contains _delta_log.",
      "Create a shortcut under Files targeting the raw JSON folder.",
      "Create a schema shortcut to the JSON folder so that each instrument file becomes a table."
    ],
    [2, 3],
    "A Tables shortcut to a valid Delta root exposes the table to SQL and Spark. Files shortcuts preserve file access for Spark but do not automatically register tables, and raw JSON files are not Delta tables."
  ],
  [
    "Mirrored data enrichment",
    "A finance team queries a mirrored Azure SQL Database through its Fabric SQL analytics endpoint. Each month it needs both the unmodified replica and a reusable T-SQL projection that derives a risk band from Balance. The projection must reflect newly replicated balances without another refresh or storage copy. What should you deploy?",
    [
      "A Warehouse table populated by CREATE TABLE AS SELECT from the replica",
      "A view on the mirrored database's SQL analytics endpoint with a CASE expression",
      "A computed column added to the replicated table through the SQL analytics endpoint",
      "A notebook that merges the derived band into the replicated Delta files after each load"
    ],
    [1],
    "The endpoint permits SQL views over the read-only replica. A view evaluates the expression at query time, whereas a table created from a SELECT captures the balances at creation time."
  ],
  [
    "Transformation engine",
    "Payroll analysts maintain Power Query steps that unpivot twelve month columns, merge a cost center lookup and replace invalid amounts. The source is a set of workbooks. A Fabric pipeline must refresh a lakehouse table after the workbooks arrive, and the analysts must be able to edit individual steps visually. What should perform the transformation?",
    [
      "A Copy activity with an explicit source-to-destination column mapping",
      "A Warehouse stored procedure executed by a Script activity",
      "A Dataflow Gen2 invoked by a Dataflow activity",
      "A parameterized notebook that uses the Spark DataFrame API"
    ],
    [2],
    "Dataflow Gen2 provides editable Power Query steps and can run inside a pipeline. Copy mappings align fields but do not implement the required unpivot and lookup join."
  ],
  [
    "Medallion design",
    "A utility can retrieve a meter file from its vendor for only 48 hours. It must replay six months of deliveries after parser defects, share validated interval readings with two teams, and serve daily consumption by tariff to finance. Which responsibilities should you assign in a bronze, silver and gold design?",
    [
      "Retain each original delivery with its arrival metadata in bronze.",
      "Store only the latest file for each meter in bronze and keep its earlier file names in an audit log.",
      "Standardize units and resolve duplicate interval readings at meter and interval grain in silver.",
      "Replace interval readings in silver with one daily total per tariff before sharing the data.",
      "Build daily consumption by tariff from validated readings in gold."
    ],
    [0, 2, 4],
    "Replay requires the original payloads, shared silver data must retain interval detail, and the finance aggregate belongs in gold. File names alone cannot recover expired vendor files, and early aggregation loses detail."
  ],
  [
    "Full replacement",
    "A regulator publishes a complete list of 18,000 valid permits nightly. Permit numbers can disappear and old records can be corrected. There is no change feed or reliable modification column. The reporting table needs only the current list, and a truncated delivery must not remove valid permits. What should the pipeline do?",
    [
      "Append each delivery and select the most recently seen row for every permit number.",
      "Use the largest permit number in the target as the lower bound for the next extract.",
      "Upsert delivered permits by number, leaving target rows absent from the delivery unchanged.",
      "Stage the full file, verify it against the supplier's control totals, then replace the published contents transactionally."
    ],
    [3],
    "A verified full snapshot captures corrections and removals without a change column. An upsert that preserves unmatched target rows would retain withdrawn permits, while validating before publication protects against a partial file."
  ],
  [
    "Watermark boundaries",
    "A Fabric pipeline copies an append-only ledger. Committed sequence numbers are unique and become visible in increasing order. The last successful run processed through 816. A Lookup captures 942 as this run's maximum, but 943 commits before Copy starts. The pipeline will save 942 after success. Which predicate reads exactly the intended batch?",
    [
      "WHERE SeqNo > 816 AND SeqNo <= 942",
      "WHERE SeqNo >= 816 AND SeqNo < 942",
      "WHERE SeqNo > 816 AND SeqNo <= (SELECT MAX(SeqNo) FROM Ledger)",
      "WHERE SeqNo >= 816 AND SeqNo <= 942"
    ],
    [0],
    "The saved lower bound was already processed, and the captured upper bound must be included. Recomputing MAX during Copy could include 943, which would be read again after checkpointing 942."
  ],
  [
    "Restartable loads",
    "A pipeline copies an immutable sequence range of toll events into staging and publishes to a Warehouse. A failed connection can leave a partial staging load or lose the acknowledgement of a successful publish. Retries use the same batch ID. Only one run writes the target at a time. Which measures together make retries safe?",
    [
      "Advance the extraction checkpoint immediately after reading the upper bound.",
      "Clear the batch's staging rows before recopying its complete sequence range.",
      "Append the staged rows with the pipeline run ID as the event's new business key.",
      "Insert only missing event IDs and advance the checkpoint in the same Warehouse transaction.",
      "Set the checkpoint to the maximum sequence in staging whenever Copy finishes, including on failure."
    ],
    [1, 3],
    "Replacing the staged batch removes partial attempts. Publishing by stable event ID and committing progress with the target prevents duplicates or skipped events. A maximum from a failed copy says nothing about gaps below it."
  ],
  [
    "Change capture",
    "A distributor schedules a Fabric Copy job every four hours from a CDC-enabled Azure SQL Database to a supported Warehouse destination. Product rows can be physically deleted. The target must contain one row per live product, with no expired versions, and full comparisons are too expensive. Which read and write methods should you choose?",
    [
      "Watermark on ModifiedAt with Merge by ProductID",
      "CDC with SCD Type 2 by ProductID",
      "CDC with Merge (SCD Type 1) by ProductID",
      "Watermark on ProductID with Append"
    ],
    [2],
    "CDC supplies delete events and Merge applies them to the current-state target. A timestamp on a deleted row cannot be read by a watermark query, and Type 2 preserves expired versions."
  ],
  [
    "CDC recovery",
    "A retailer's custom CDC pipeline was offline for five days. The source retains changes for three days, and the saved position now precedes the oldest available change. The destination stores only current stock by SKU. Historical events cannot be recovered, but the source can provide a consistent snapshot aligned to a change position. Which actions restore correct synchronization?",
    [
      "Reconcile the target to a fresh consistent snapshot, including removal of keys absent from that snapshot.",
      "Replay the oldest remaining change onward against the existing target without a baseline.",
      "Extend retention now and request the discarded changes from the same change feed.",
      "Set the checkpoint to the source position observed after the entire snapshot load finishes.",
      "Resume from the snapshot's corresponding change boundary and process subsequent changes."
    ],
    [0, 4],
    "A new baseline repairs changes lost during the retention gap, and its aligned position covers writes made while the snapshot loads. A position sampled at the end can skip changes not visible in that snapshot."
  ],
  [
    "Late source records",
    "Offline ticket machines can upload journeys weeks after travel. The source assigns each inserted or corrected row a new globally increasing commit sequence in visibility order. JourneyTime and TicketID never change on correction. There are no deletes. A current-state table must include delayed uploads and corrections without periodic rescans. Which design works?",
    [
      "Watermark on JourneyTime and append journeys in travel order.",
      "Watermark on TicketID and merge by commit sequence.",
      "Read the previous seven travel days and overwrite those date partitions.",
      "Watermark on commit sequence and merge the latest changed row per TicketID into the target."
    ],
    [3],
    "The commit sequence tracks when data becomes available, independently of travel time, and TicketID identifies the row to replace. A travel-date lookback can miss both old corrections and delayed uploads."
  ],
  [
    "Metadata-driven copying",
    "A Fabric Lookup named Routes reads 75 enabled rows containing SourceTable and TargetPath. A single ForEach must run one Copy per route without storing the current route in a shared variable. Which settings and expressions should you use?",
    [
      "Enable First row only and set Items to @array(activity('Routes').output.firstRow).",
      "Disable First row only and set Items to @activity('Routes').output.value.",
      "Set the Copy source table to @item().SourceTable.",
      "Set the Copy destination path to @activity('Routes').output.value[0].TargetPath.",
      "Set the Copy destination path to @item().TargetPath."
    ],
    [1, 2, 4],
    "The multirow Lookup returns the route array in value. Both Copy properties must use the current iterator. Indexing the first array element would send every route to the same destination."
  ],
  [
    "File transfer",
    "A legal archive receives ZIP packages over SFTP. Each package contains several documents and a manifest. The lakehouse must retain the original archive bytes and relative folder path because different offices reuse file names. How should you configure Copy activity?",
    [
      "Use Binary at both ends, no compression conversion, and preserve the source hierarchy in Lakehouse Files.",
      "Use Binary with ZipDeflate decompression at the source and preserve the extracted hierarchy in Lakehouse Files.",
      "Use Binary at both ends with no compression conversion and flatten the hierarchy in Lakehouse Files.",
      "Use Binary with ZipDeflate decompression at the source and ZipDeflate compression at the destination."
    ],
    [0],
    "Binary copy without decompression preserves the archive itself, and preserving hierarchy retains the office path. Recompressing extracted content can produce a different archive even if its documents are unchanged."
  ],
  [
    "Arrival checks",
    "A supplier writes a large CSV and then creates an empty file named orders.ready in the same ADLS Gen2 folder. Its absence is a normal outcome on holidays. A scheduled Fabric pipeline must skip the load successfully when the marker is missing and must not open the CSV to decide. Which design should you use?",
    [
      "Run Lookup on orders.ready and check whether firstRow contains a value.",
      "Get the CSV's lastModified value and compare it to the pipeline start time.",
      "Request exists for orders.ready with Get Metadata and branch on its Boolean output in If Condition.",
      "Request the size of orders.ready with Get Metadata and copy only when the size exceeds zero."
    ],
    [2],
    "The exists field tests the completion signal without reading its contents and can return false when the marker is missing. A size test rejects a valid zero-byte marker, and the CSV can exist before delivery finishes."
  ],
  [
    "Pipeline concurrency",
    "A ForEach processes 60 independent source tables. For each table, a Copy is followed on success by a validation procedure. The source permits at most four concurrent table copies from this pipeline. No other run overlaps and each iteration has one Copy. How should you maximize concurrency within the limit?",
    [
      "Enable Sequential on ForEach and set the Copy activity's degree of copy parallelism to four.",
      "Disable Sequential on ForEach and set Batch count to four, keeping validation inside the iteration.",
      "Disable Sequential on ForEach and set each Copy activity's degree of copy parallelism to four, leaving Batch count at 20.",
      "Split the routes into four lists and execute four parallel ForEach activities, each with Batch count set to four."
    ],
    [1],
    "Batch count caps concurrent iterations, so at most four copies can be active. Copy parallelism controls work inside a copy, not the number of simultaneous table iterations."
  ],
  [
    "Change ordering",
    "A notebook compacts a day's CDC events before updating a current-state Delta table. Inserts and updates carry complete after-images. Account 17 exists in the target. Its events are (81, update, 40), (83, update, 70), (85, delete, null), where the first value is unique CommitSeq. Which rule produces the correct result for this account and also handles deletion followed by reinsertion for other accounts?",
    [
      "Discard delete events before ranking and merge the greatest CommitSeq per account.",
      "Apply all deletes first and then upsert the most recent non-delete event per account.",
      "Apply all upserts first and then remove every account that had any delete in the batch.",
      "Rank all events per account by descending CommitSeq and apply the winning operation, deleting account 17."
    ],
    [3],
    "The last operation determines current state when upserts contain complete after-images. Applying deletes last happens to remove account 17 correctly but would also remove accounts reinserted after a delete."
  ],
  [
    "Fact grain",
    "A wholesaler records OrderID, LineNo, ProductID, Quantity, LineAmount and LineCost. A product can appear twice on an order at different negotiated prices. Each order also has one FreightAmount. Reports need exact line-level margin before freight and freight totals by order and across orders. No freight allocation is authorized. Which model preserves both measures?",
    [
      "Store one fact row per order and product, with summed line amounts and the order freight.",
      "Store one row per line, repeat the order freight, and use SUM(DISTINCT FreightAmount) for totals across orders.",
      "Store line facts at OrderID and LineNo grain and freight separately at order grain, linked by the order identifier.",
      "Store one row per line and divide the order freight equally across its lines before computing margin."
    ],
    [2],
    "OrderID and LineNo preserve separately priced lines. Freight belongs at order grain without an approved allocation. SUM(DISTINCT FreightAmount) also collapses equal freight charges belonging to different orders."
  ],
  [
    "Denormalization",
    "An online grocer has one current subcategory per product and one category per subcategory. A product may also carry several independent dietary labels. The sales fact must stay at receipt-line grain. Analysts want a flat product hierarchy and the ability to filter by individual labels. Which changes should you make?",
    [
      "Join subcategory and category descriptions into the product dimension during its load.",
      "Create one product dimension row per product and label pair and join sales by product code.",
      "Keep a delimited list of labels as the sole label key in the sales fact.",
      "Build a product-to-label bridge with a distinct row for each valid pair and a label dimension.",
      "Expand receipt lines by dietary label before loading the sales fact and repeat each line amount."
    ],
    [0, 3],
    "The single-valued hierarchy can be flattened without multiplying product rows. A bridge represents the multivalued labels separately; joining sales directly to several product rows per code would multiply line amounts."
  ],
  [
    "Mixed SCD rules",
    "A bank's customer dimension has several versions per CustomerID. A spelling correction to LegalName must appear on every historical report. A change in RiskClass must affect only transactions from its effective date onward. Both changes arrive together for a current customer. How should the dimension load handle them?",
    [
      "Overwrite both attributes on the current row and leave earlier rows unchanged.",
      "Expire the current row and insert a new version containing both changes, without touching older names.",
      "Overwrite both attributes on every row for the customer and retain the existing surrogate keys.",
      "Correct LegalName across the customer's versions, expire the current risk version and insert a new version with a new surrogate key."
    ],
    [3],
    "LegalName follows a Type 1 correction across versions; RiskClass requires Type 2 history. Simply adding a new version would leave the misspelling attached to earlier facts."
  ],
  [
    "Inferred members",
    "An insurer receives claims before the policy master feed. The policy number is verified and unique, but the policy attributes are missing. Claims must be queryable immediately, grouped separately by policy, and never rekeyed when the original attributes arrive. Which actions satisfy the design?",
    [
      "Assign every unmatched claim to one Unknown policy key and retain only that key on the fact.",
      "Create or reuse an inferred dimension row for the policy number and store its surrogate key on each claim.",
      "Expire the inferred row and create a new Type 2 row when the initial details arrive.",
      "Keep the claims in staging until the first complete policy version is available.",
      "Populate the inferred row in place when the original details arrive and clear its inferred flag."
    ],
    [1, 4],
    "A placeholder per known policy preserves grouping and provides a permanent key. Expiring it as a real historical change would leave the early claims pointing at placeholder attributes."
  ],
  [
    "Late fact lookup",
    "A parcel scanned at exactly 2026-07-01 00:00 arrives in September. For its depot, surrogate key 41 is valid from May 1 to July 1, key 58 from July 1 to August 1, and key 72 from August 1 onward. End times are exclusive and open ends are NULL. Which T-SQL join condition, in addition to matching DepotCode, returns the correct single version?",
    [
      "f.ScanTime >= d.ValidFrom AND (f.ScanTime < d.ValidTo OR d.ValidTo IS NULL)",
      "f.ScanTime BETWEEN d.ValidFrom AND COALESCE(d.ValidTo, '9999-12-31')",
      "f.ArrivalTime >= d.ValidFrom AND (f.ArrivalTime < d.ValidTo OR d.ValidTo IS NULL)",
      "f.ScanTime > d.ValidFrom AND (f.ScanTime <= d.ValidTo OR d.ValidTo IS NULL)"
    ],
    [0],
    "The scan belongs to key 58 at its inclusive start. BETWEEN includes both endpoints and would also match key 41, while arrival time selects the September version."
  ],
  [
    "Retroactive Type 2",
    "A sales territory dimension shows North from January 1 to April 1 and West from April 1 onward. In June, an approved correction establishes East from March 10 until April 1. Sales facts store the territory surrogate key resolved at load time. Reports must reflect the corrected history without changing dates outside that interval. What should you do?",
    [
      "Rename the North version to East and keep the existing keys on all sales.",
      "Append East as the current version starting in June and close West in June.",
      "End North on March 10, insert East for March 10 through the exclusive April 1 boundary, and rekey affected sales in that interval.",
      "Insert East for the corrected interval and leave the original North interval and fact keys unchanged."
    ],
    [2],
    "The correction splits a historical interval, and existing facts must point to the inserted version. Merely inserting East leaves overlapping validity and does not change joins that use stored surrogate keys."
  ],
  [
    "Retired members",
    "A manufacturer removes discontinued components from its complete active catalog. Seven years of repair facts still reference their dimension keys. Technicians must see the original descriptions on old repairs, while new repair entry lists must exclude discontinued parts. Which load rule meets both needs?",
    [
      "Delete unmatched dimension members and remap their historical repair facts to Unknown.",
      "Retain the existing keys and descriptions, flag unmatched components as inactive, and filter active entry lists.",
      "Rebuild the component dimension from the active catalog with new surrogate keys each night.",
      "Overwrite the description of every missing component with Discontinued and keep it selectable."
    ],
    [1],
    "A soft delete preserves historical relationships and descriptions while allowing active-only lists. Remapping to Unknown keeps fact counts intact but loses the component identity required for repair history."
  ],
  [
    "Periodic snapshots",
    "A warehouse holds one closing inventory row per store, SKU and calendar day. For one SKU, store A closes at 8 and 11 units on two successive days, and store B closes at 5 and 4. Both stores reported on both days. What should the two-day report return for ending inventory, and how should it be calculated?",
    [
      "28, by summing every closing balance in the period",
      "16, by summing the largest balance for each store in the period",
      "14, by averaging the two daily totals across stores",
      "15, by summing both stores' closing balances on the last day"
    ],
    [3],
    "Closing stock is additive across stores at a point in time, not across dates. The final balances are 11 and 4; independent store maxima combine observations from different dates."
  ],
  [
    "Missing matches",
    "A Warehouse report must list every clinic and the number of completed visits in May, including zero for clinics with only cancelled visits. VisitID is non-null. The VisitsMay view already restricts dates. Which pair of fragments fills blanks A and B?\nSELECT c.ClinicID, [A] AS Completed\nFROM Clinic c LEFT JOIN VisitsMay v ON c.ClinicID = v.ClinicID [B]\nGROUP BY c.ClinicID;",
    [
      "A: COUNT(*)   B: AND v.Status = 'Completed'",
      "A: COUNT(v.VisitID)   B: WHERE v.Status = 'Completed' OR v.VisitID IS NULL",
      "A: COUNT(v.VisitID)   B: AND v.Status = 'Completed'",
      "A: COUNT(*)   B: WHERE v.Status = 'Completed'"
    ],
    [2],
    "Filtering in ON preserves clinics without a completed visit. COUNT(v.VisitID) ignores the null-extended row, whereas COUNT(*) counts it. Filtering after the join also loses clinics with only cancellations."
  ],
  [
    "Aggregate output",
    "A Fabric Warehouse staging table has four rows for route R: (PassengerID, Fare) = (7, 12), (7, 12), (NULL, 5), (9, NULL). A quality check runs before deduplication. Which tuple does it return?\nSELECT COUNT(*), COUNT(PassengerID), COUNT(DISTINCT PassengerID), SUM(Fare)\nFROM Trips WHERE Route = 'R';",
    [
      "(4, 3, 2, 29)",
      "(4, 3, 3, 29)",
      "(4, 3, 2, 17)",
      "(3, 2, 2, 17)"
    ],
    [0],
    "COUNT(*) includes all four rows. Three IDs are non-null and only 7 and 9 are distinct. SUM ignores the null fare but includes both 12s; DISTINCT applies only to the passenger count."
  ],
  [
    "Deterministic deduplication",
    "A product feed has different revisions for the same (SupplierID, SKU). Keep the row with greatest ChangedAt, breaking ties by greatest LoadSeq. LoadSeq is unique within each pair and neither sort column is null. Which T-SQL designs independently return exactly the required source row per pair?",
    [
      "Group by SupplierID and SKU and select MAX(ChangedAt), MAX(LoadSeq) and MAX(Price) independently.",
      "Use ROW_NUMBER() partitioned by SupplierID and SKU, ordered by ChangedAt DESC, LoadSeq DESC, then filter to row 1 in an outer query.",
      "Use RANK() partitioned by SupplierID and SKU, ordered by ChangedAt DESC, then filter to rank 1.",
      "Use NOT EXISTS to exclude a row when the same pair has a later ChangedAt or an equal ChangedAt with a larger LoadSeq.",
      "Use ROW_NUMBER() partitioned by SKU, ordered by ChangedAt DESC, LoadSeq DESC, then filter to row 1."
    ],
    [1, 3],
    "A total order within the complete business key gives one winner, equivalently the row with no better competitor. Ranking on time alone retains ties, and independent maxima can assemble values from different revisions."
  ],
  [
    "Group filters",
    "A marketplace stores one row per invoice line. A merchant qualifies if at least three distinct paid invoices together have a paid line total above 5,000. An invoice can have multiple lines, and each line carries its invoice status. Which clauses complete the Warehouse query?\nSELECT MerchantID, SUM(Amount) AS PaidTotal FROM InvoiceLine\n___",
    [
      "WHERE Status = 'Paid' GROUP BY MerchantID HAVING COUNT(*) >= 3 AND SUM(Amount) > 5000",
      "WHERE Status = 'Paid' GROUP BY MerchantID, InvoiceID HAVING COUNT(*) >= 3 AND SUM(Amount) > 5000",
      "WHERE Status = 'Paid' AND Amount > 5000 GROUP BY MerchantID HAVING COUNT(DISTINCT InvoiceID) >= 3",
      "WHERE Status = 'Paid' GROUP BY MerchantID HAVING COUNT(DISTINCT InvoiceID) >= 3 AND SUM(Amount) > 5000"
    ],
    [3],
    "Filter paid rows before grouping, then test both aggregate conditions per merchant. Counting lines can qualify a merchant with one three-line invoice, and a line-level amount filter discards smaller qualifying contributions."
  ],
  [
    "Join fan-out",
    "For shipment 51, Charges contains two rows of 25 each and Refunds contains three rows of 3, 4 and 5. A Warehouse query joins the tables on ShipmentID and computes SUM(Charge) - SUM(Refund). What does the query return for 51, and which rewrite gives the correct net amount for every shipment represented in both tables?",
    [
      "126; aggregate each table by ShipmentID before joining the totals.",
      "38; keep the join and replace both sums with SUM(DISTINCT ...).",
      "126; apply SELECT DISTINCT to the joined amount pairs before summing.",
      "76; aggregate only Refunds by ShipmentID, then sum both columns after the join."
    ],
    [0],
    "The join produces six rows: charges total 150 and refunds total 24. Preaggregation gives 50 minus 12, or 38. DISTINCT would collapse two legitimate charges of the same amount."
  ],
  [
    "Running balances",
    "A bank needs a reproducible running balance after each posting, starting from zero for each account. Several postings can share PostedAt; within that timestamp, the smaller EntryID is applied first. EntryID is unique per account. Which expression completes the T-SQL projection?",
    [
      "SUM(Delta) OVER (PARTITION BY AccountID ORDER BY PostedAt RANGE UNBOUNDED PRECEDING)",
      "SUM(Delta) OVER (PARTITION BY AccountID, PostedAt ORDER BY EntryID ROWS UNBOUNDED PRECEDING)",
      "SUM(Delta) OVER (PARTITION BY AccountID ORDER BY PostedAt, EntryID ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)",
      "SUM(Delta) OVER (PARTITION BY AccountID ORDER BY PostedAt ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)"
    ],
    [2],
    "The account defines the partition and both ordering columns define the posting sequence. A ROWS frame with time alone leaves tie order unspecified; a time-only RANGE gives peers the same subtotal."
  ],
  [
    "PySpark window",
    "Each machine reports a cumulative reading several times per day. A Fabric notebook must subtract the previous reading for the same machine, leaving the first difference null. SampleTime is unique within each machine. F is pyspark.sql.functions and Window is imported. Which expression replaces the blank?\nw = Window.partitionBy('MachineID').orderBy('SampleTime')\nresult = samples.withColumn('Usage', F.col('Reading') - ___)",
    [
      "F.lead('Reading', 1).over(w)",
      "F.lag('Reading', 1).over(w)",
      "F.lag('Reading', 1, 0).over(w)",
      "F.first('Reading').over(w)"
    ],
    [1],
    "lag with offset one returns the previous reading within the ordered machine partition and defaults to null at its start. Supplying zero would report the entire first cumulative reading as usage."
  ],
  [
    "PySpark anti join",
    "A lakehouse notebook must quarantine every payment row whose MerchantID is absent from a reference DataFrame. MerchantID is never null. Multiple payments can have the same missing ID, and the quarantine must retain the original payment columns and multiplicity. Which expression should you use?",
    [
      "payments.join(merchants, 'MerchantID', 'left_semi')",
      "payments.select('MerchantID').subtract(merchants.select('MerchantID'))",
      "merchants.join(payments, 'MerchantID', 'left_anti')",
      "payments.join(merchants, 'MerchantID', 'left_anti')"
    ],
    [3],
    "A left anti join keeps the unmatched rows from payments without changing their columns or deduplicating them. Subtracting projected keys returns distinct missing IDs rather than the payment records."
  ],
  [
    "Nested arrays",
    "A Fabric notebook reads three shipment records with (id, codes) values (10, ['A','B']), (11, []) and (12, null). F is pyspark.sql.functions. What does this code return as (rows, populated)?\nr = df.select('id', F.explode_outer('codes').alias('code'))\nr.agg(F.count('*').alias('rows'), F.count('code').alias('populated')).first()",
    [
      "(4, 2)",
      "(2, 2)",
      "(3, 2)",
      "(4, 4)"
    ],
    [0],
    "explode_outer emits two codes for shipment 10 and one null row each for the empty and null arrays. The row count includes those placeholders; the column count does not. Ordinary explode would produce only two rows."
  ],
  [
    "Null-safe comparisons",
    "A PySpark notebook compares incoming and stored nullable string columns named new_zone and old_zone after a join. It must flag a change if exactly one is null or the two non-null values differ. Empty strings are valid zones distinct from null. With n = F.col('new_zone') and o = F.col('old_zone'), which filter expressions independently meet the requirement?",
    [
      "n != o",
      "~n.eqNullSafe(o)",
      "F.coalesce(n, F.lit('')) != F.coalesce(o, F.lit(''))",
      "(n.isNull() != o.isNull()) | (n.isNotNull() & o.isNotNull() & (n != o))",
      "F.coalesce(n != o, F.lit(True))"
    ],
    [1, 3],
    "Negated null-safe equality and the explicit null-status test both distinguish one null from two. Ordinary inequality returns null when either input is null, while coalescing that result to true incorrectly flags two nulls."
  ],
  [
    "Delta upserts",
    "A Fabric notebook uses a Delta MERGE keyed on DeviceID with an unconditional matched update. The target already contains device 8 at revision 11. The source batch contains full rows for device 8 at revisions 10 and 12 and may replay older revisions for other devices. Revisions increase per device and are unique within the batch per device. Which change avoids ambiguous updates and prevents regression?",
    [
      "Sort the source by revision descending and retain the unconditional matched update.",
      "Use dropDuplicates(['DeviceID']) and update any target that matches the retained row.",
      "Keep the highest revision per device, match on DeviceID, and update only when the source revision exceeds the target revision.",
      "Match on DeviceID and revision together and insert every unmatched source row."
    ],
    [2],
    "Reducing the source to one winner per key removes competing updates, and the revision guard rejects stale replays. Sorting does not reduce the number of matches, and dropDuplicates by key does not specify which revision survives."
  ],
  [
    "PySpark grouping",
    "A batch DataFrame has (Branch, Agent, Amount) rows ('N','A',10), ('N','A',20), ('N','B',null), ('S','C',40). F is pyspark.sql.functions. Which rows remain as (Branch, agents, total)?\nr = df.groupBy('Branch').agg(F.countDistinct('Agent').alias('agents'), F.sum('Amount').alias('total'))\nr.where((F.col('agents') >= 2) & (F.col('total') >= 30)).show()",
    [
      "('N', 3, 30)",
      "('N', 2, 30) and ('S', 1, 40)",
      "No rows",
      "('N', 2, 30)"
    ],
    [3],
    "Branch N has two distinct agents even though B's amount is missing, and its non-null amounts sum to 30. Branch S meets the amount threshold but fails the agent threshold."
  ],
  [
    "Partition repair",
    "A notebook builds a gold Delta table partitioned by ServiceDate. A parser fix affects only May 4 and May 5. Silver contains a complete corrected replacement for those dates, including removal of previously duplicated trips. Other dates must remain untouched. The repair must use one atomic Delta write and be safe to rerun. Which steps should you combine?",
    [
      "Recompute the complete gold result for both affected dates from corrected silver data.",
      "Read only silver rows inserted after the last successful gold refresh.",
      "Append the recomputed rows and call dropDuplicates on the incoming DataFrame before each append.",
      "Delete the existing dates in one commit and append the replacement in a second commit.",
      "Write in overwrite mode with a replaceWhere predicate restricted to the two ServiceDate values."
    ],
    [0, 4],
    "A complete recomputation plus a predicate-scoped overwrite replaces the affected slice in one Delta commit, including removal of obsolete rows. Separate delete and append commits expose a gap if the second operation fails."
  ],
  [
    "Weighted metrics",
    "A Fabric Warehouse table stores one row per production shift with integer columns Passed and Tested. Counts are non-null, 0 <= Passed <= Tested, and totals fit in an int. A plant's monthly yield must weight every tested unit equally and return NULL when no units were tested. Which expressions independently calculate the correct ratio in a query grouped by plant and month?",
    [
      "AVG(1.0 * Passed / NULLIF(Tested, 0))",
      "1.0 * SUM(Passed) / NULLIF(SUM(Tested), 0)",
      "CAST(SUM(Passed) / NULLIF(SUM(Tested), 0) AS decimal(18,6))",
      "SUM(CAST(Passed AS decimal(18,6))) / NULLIF(SUM(Tested), 0)",
      "COALESCE(1.0 * SUM(Passed) / NULLIF(SUM(Tested), 0), 0)"
    ],
    [1, 3],
    "Divide total passed by total tested using decimal arithmetic before division, and turn a zero denominator into NULL. Averaging shift ratios weights shifts equally, while casting after integer division cannot restore the lost fraction."
  ]
]);
