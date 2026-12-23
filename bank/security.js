register('security', [
  ["Spark pool controls", "A retailer needs a new Spark pool with a larger node size than the starter pool. A workspace Admin cannot create a pool because customized workspace pools are disabled on the capacity. After the new pool becomes the workspace default, authors must not override its compute settings through environment items. Which configuration changes are required?", [
    "Enable Customize compute configurations for items in the workspace.",
    "Enable Customized workspace pools in the capacity's Spark Compute settings.",
    "Disable job-level bursting on the capacity.",
    "Disable Customize compute configurations for items in the workspace.",
    "Disable the starter pool on the capacity."
  ], [1,3], "The capacity switch permits creation of workspace pools. The workspace switch, when off, enforces the default pool and compute configuration. Disabling the starter pool would affect other workspaces and would not prevent overrides among custom pools."],

  ["Spark environment", "A research group published an environment containing a validated Spark runtime and two private Python packages. Forty notebooks and six Spark job definitions use Workspace default. A separate notebook is explicitly attached to a legacy environment and must stay there. How should the admin roll out the validated configuration for new sessions with the fewest item edits?", [
    "Set the workspace runtime to the validated version and leave the default environment off.",
    "Make the pool used by the validated environment the workspace default pool.",
    "Enable the workspace default environment and select the published environment.",
    "Attach the validated environment individually to the notebooks and Spark job definitions that use Workspace default."
  ], [2], "Items using Workspace default inherit the selected environment's runtime and libraries. A pool defines compute, not package dependencies. Explicitly attached items retain their own environment, so individual edits are unnecessary."],

  ["Spark scaling", "A manufacturer runs a Spark job whose wide joins alternate with short serial stages. Operations requires the custom pool to keep a fixed node count during the session, but wants Spark to vary the number of executors as tasks arrive and finish. Which pool configuration meets both requirements?", [
    "Disable node autoscale and enable dynamic executor allocation with different minimum and maximum values.",
    "Enable node autoscale with different node limits and disable dynamic executor allocation.",
    "Enable node autoscale and set the same minimum and maximum executor count.",
    "Disable node autoscale and use a fixed executor count sized for the widest join."
  ], [0], "Dynamic allocation adjusts executors within the configured bounds. Node autoscale changes the cluster size, which operations explicitly wants to keep fixed. Sizing a fixed executor count for the peak leaves it unchanged during serial stages."],

  ["Airflow runtime", "A logistics operator moves its Apache Airflow jobs from a test workspace to production. Dispatch DAGs can be idle for hours, but an event arriving after a quiet period must not wait for the Airflow runtime to resume. The team accepts continuous base compute charges. What should the workspace admin configure?", [
    "Use the starter pool and increase the parallelism of each DAG.",
    "Use the starter pool and shorten the scheduler's DAG parsing interval.",
    "Use a custom pool and pause it whenever the DAG queue becomes empty.",
    "Select a custom pool as the default Airflow runtime and keep it running."
  ], [3], "A running custom pool stays available until paused. A starter pool shuts down after inactivity; tuning DAG parallelism or parsing does not change that lifecycle. Pausing a custom pool would reintroduce resume latency."],

  ["Airflow worker capacity", "An insurer has a running custom Airflow pool. During month-end, independent tasks queue because every worker slot is busy. Individual tasks fit comfortably on the current nodes, DAG concurrency limits are not binding, and capacity has headroom. How should the team add parallelism while minimizing idle worker cost between peaks?", [
    "Select larger compute nodes and leave extra nodes at zero.",
    "Enable autoscale and configure an upper bound for extra nodes.",
    "Add a fixed set of extra nodes sized for the month-end queue.",
    "Raise the DAG concurrency limits and keep the worker configuration unchanged."
  ], [1], "Autoscaling adds worker capacity during bursts and releases extra nodes as demand drops. Fixed extra nodes would also increase throughput but stay allocated between peaks. The custom pool's base nodes remain running."],

  ["Domain assignment", "A bank restricts assignment to its Risk domain to approved people. Leena already administers the StressTests workspace. She must assign it to Risk from workspace settings, but must not manage the domain's description, contributors, or delegated tenant settings. Which additional role should she receive?", [
    "Domain admin for Risk",
    "Member of a workspace already assigned to Risk",
    "Domain contributor for Risk",
    "Admin of the capacity that hosts StressTests"
  ], [2], "A domain contributor can associate workspaces they administer with the authorized domain. A domain admin could also associate workspaces, but could change the domain metadata and manage contributors."],

  ["Default domain", "A university sets Science as the default domain for a group of principal investigators. A group member is the sole admin of LabA, which has no domain, and LabB, which is assigned to Medicine. After the initial scan, she creates LabC. No other default domain applies. What are the resulting assignments?", [
    "LabA and LabC belong to Science; LabB remains in Medicine.",
    "LabC belongs to Science; LabA remains unassigned and LabB remains in Medicine.",
    "LabA, LabB, and LabC belong to Science.",
    "LabA belongs to Science; LabB remains in Medicine and LabC awaits manual assignment."
  ], [0], "The default domain covers existing unassigned workspaces administered by the group and new workspaces its members create. The initial scan preserves an explicit assignment, so LabB does not move."],

  ["OneLake shortcut cache", "A studio enables OneLake shortcut caching with a seven-day retention period for an Amazon S3 shortcut. An unchanged 80 MB lookup file is read daily for a month. An unchanged 1.4 GB media file is also read daily. There are no cache resets. Which behavior should the team expect?", [
    "Both files remain cached because each read restarts the retention period.",
    "The lookup file expires every seventh day, and the media file is not cached.",
    "Both files expire seven days after the first read, regardless of later reads.",
    "Daily reads renew the lookup file's retention, and the media file is not cached."
  ], [3], "Retention measures time since the last access, not time since the initial load. The media file exceeds the 1 GB per-file caching limit, so frequent use does not make it eligible."],

  ["OneLake diagnostics", "A health network wants OneLake diagnostic events from its Admissions workspace on capacity East stored as JSON in a separate audit workspace. The operator is Admin of Admissions and currently has no access to either candidate destination. There are no private links. Which choices together meet the prerequisites with the least privilege?", [
    "Use a destination lakehouse on capacity West in the same tenant and region.",
    "Use a destination lakehouse on capacity East in the audit workspace.",
    "Assign the operator Viewer in the audit workspace and grant ReadAll on the destination.",
    "Make the operator an admin of capacity East without granting destination item access.",
    "Assign the operator Contributor in the destination audit workspace."
  ], [1,4], "The destination lakehouse must share the monitored workspace's capacity. The operator needs source workspace Admin and contributor access at the destination. Viewer plus ReadAll permits reading, not writing diagnostic events."],

  ["Diagnostic log retention", "Three workspaces send OneLake diagnostics to a central lakehouse in AuditHub. Compliance requires the original diagnostic JSON files to resist modification and deletion for the same retention period, even by users who can edit the lakehouse. Where should the team configure this protection?", [
    "Set the diagnostic immutability period separately in each sending workspace.",
    "Set the retention interval on the Delta tables produced by the audit transformation.",
    "Set the OneLake diagnostic immutability period in the AuditHub workspace.",
    "Remove the audit analysts' Write permission on the destination lakehouse."
  ], [2], "Immutability is configured in the workspace storing the diagnostic files and covers the events stored there. A Delta retention setting affects derived tables, and changing analyst permissions does not protect the originals from other writers."],

  ["Workspace authoring", "A transport company uses a service principal to create, update, and delete notebooks and pipelines throughout a development workspace. It must not add workspace users or change workspace settings. Which is the least privileged workspace role that supports this automation?", [
    "Viewer",
    "Contributor",
    "Member",
    "Admin"
  ], [1], "Contributor permits authoring and deleting these items, including through the API. Member adds authority to grant workspace roles, while Viewer can inspect content but cannot maintain it."],

  ["Delegated onboarding", "A BI lead must create lakehouses and onboard new analysts as workspace Viewers without submitting tickets. Security reserves the ability to remove other admins and delete the workspace for the platform team. Which workspace role should the lead receive?", [
    "Admin",
    "Contributor with Reshare on each lakehouse",
    "Viewer with Reshare on each lakehouse",
    "Member"
  ], [3], "Member can create items and add users to lower workspace roles. Reshare allows sharing an item, not assigning workspace membership. Admin includes the destructive workspace operations reserved for the platform team."],

  ["Warehouse sharing", "A municipal auditor with no Fabric access must query just the approved view audit.vPayments through a SQL client. The view and its underlying tables share an owner, and the auditor must have no direct table access or access to other workspace items. Which grants form the minimum solution?", [
    "Share the warehouse with the auditor using only the base Read permission.",
    "Assign the auditor the workspace Viewer role.",
    "Grant SELECT on OBJECT::audit.vPayments to the auditor.",
    "Grant the warehouse's ReadData permission to the auditor.",
    "Grant SELECT on SCHEMA::audit to the auditor."
  ], [0,2], "Fabric Read permits the connection, and the object grant permits the view query. ReadData grants broad SQL read access; a schema grant could expose other current or future objects. A SQL grant alone does not satisfy the Fabric connection check."],

  ["Warehouse read paths", "A data scientist already has item Read and ReadData on a Fabric warehouse. T-SQL queries work. From a notebook in a different workspace, she must also read that warehouse's files directly through their OneLake ABFS paths. The owner approves access to every file in this warehouse but no additional workspace items. What should the owner add?", [
    "ReadAll on the warehouse",
    "Viewer on the warehouse workspace",
    "SELECT on each warehouse schema",
    "Build on a semantic model sourced from the warehouse"
  ], [0], "ReadAll supplies direct OneLake and Spark read access to warehouse files. ReadData and SQL SELECT grants apply to the SQL path. Workspace Viewer would expand item visibility without supplying the required direct file access."],

  ["Inherited permissions", "An engineer removes a contractor's direct warehouse share. After permissions propagate and the contractor signs in again, she can still query every table. No explicit SELECT grants appear for her in sys.database_permissions. She belongs to a security group assigned Viewer on the workspace. Other group members need their current access. What should the engineer do?", [
    "Revoke SELECT from the contractor on each schema.",
    "Remove the contractor's ReadAll permission on the warehouse.",
    "Remove the contractor from the group that provides workspace Viewer access.",
    "Remove the warehouse's direct ReadData grant for the contractor a second time."
  ], [2], "Workspace Viewer supplies SQL read access through the group, independently of direct sharing. The SQL catalog query does not list grants inherited from Fabric workspace roles. Revoking an individual SQL grant cannot remove the group membership."],

  ["Warehouse row filters", "A franchise uses one warehouse table, sales.Orders, for all stores. An entitlement table maps each signed-in database user to multiple StoreId values. Users query the base table from several SQL tools. Which components enforce the mapping for every read without changing client queries?", [
    "A scalar function that returns the current user's primary StoreId for a report parameter",
    "An inline table-valued function that checks the row's StoreId against the current user's entitlements",
    "A view that joins Orders to the entitlement table while users retain direct table SELECT",
    "An enabled security policy that binds the function as a FILTER PREDICATE on sales.Orders",
    "A column-level SELECT grant that excludes StoreId from the returned columns"
  ], [1,3], "Warehouse RLS uses an inline table-valued predicate function enforced by a security policy on the table. A filtered view can be bypassed by querying the base table, which these users are required to do."],

  ["RLS coverage", "A wholesaler filters warehouse table Sales by territory with an enabled SQL security policy. A nightly process with access to every territory materializes a separate SalesDaily table grouped by TerritoryId and date. Analysts with SELECT on both tables see only their own orders but totals for every territory. They need direct queries against both tables. What should change?", [
    "Enable schema binding on the existing Sales predicate function.",
    "Rebuild SalesDaily under a user included in the Sales policy.",
    "Add a second filter predicate to Sales for the daily aggregation.",
    "Bind a territory filter predicate to SalesDaily as well."
  ], [3], "The materialized summary is a separate table with its own read boundary. A policy on Sales filters reads of Sales, not subsequent reads of stored results. Changing the loader's identity could omit data for everyone rather than filter by the reader."],

  ["Warehouse column grants", "A payroll analyst has item Read on a warehouse and receives only this SQL grant:\nGRANT SELECT ON dbo.Payroll(EmployeeId, Department) TO [PayrollReview];\nThe analyst belongs to PayrollReview. The table also contains Salary. A client issues SELECT * FROM dbo.Payroll. What happens, and how can the client retrieve the permitted data?", [
    "The query returns every row with Salary masked; no query change is needed.",
    "The query fails; explicitly select EmployeeId and Department.",
    "The query omits Salary automatically; refresh the client's cached column list.",
    "The query fails; grant table-level SELECT and retain the narrower column grant."
  ], [1], "The wildcard references Salary, which the role cannot select. Naming the permitted columns succeeds. A column grant does not mask values or narrow a broader table-level grant."],

  ["SQL object permissions", "A finance warehouse has a database role that receives SELECT on the reporting schema. One existing table, reporting.AcquisitionTargets, must become inaccessible to that role. Members are ordinary readers, have no separate column grants, and must continue to read new tables in reporting automatically. Which change meets the requirement?", [
    "DENY SELECT ON OBJECT::reporting.AcquisitionTargets TO [FinanceReaders];",
    "REVOKE SELECT ON OBJECT::reporting.AcquisitionTargets FROM [FinanceReaders];",
    "REVOKE SELECT ON SCHEMA::reporting FROM [FinanceReaders];",
    "DENY VIEW DEFINITION ON OBJECT::reporting.AcquisitionTargets TO [FinanceReaders];"
  ], [0], "An object-level DENY blocks the table despite the inherited schema SELECT grant. REVOKE on the table removes a direct permission at that scope but leaves the schema grant effective. Denying metadata access does not deny SELECT."],

  ["Semantic model OLS", "A benefits provider publishes a single import semantic model. Analysts have Build permission and consume it as workspace Viewers. A restricted group may explore enrollment data, but the ClaimsNotes table and its column names must be undiscoverable to that group through model clients. Other viewers still need the table. What should the model author configure?", [
    "An RLS role with a filter that returns no ClaimsNotes rows",
    "The Hidden property on ClaimsNotes in the model",
    "A model role with object-level security set to None for ClaimsNotes, assigned to the restricted group",
    "A SQL column mask on every string in the source ClaimsNotes table"
  ], [2], "Model OLS restricts the object and its metadata for the assigned viewers. RLS can remove rows while leaving the schema visible. Hiding a table is a modeling convenience, not an access control."],

  ["RLS troubleshooting", "A warehouse owner validates a new tenant isolation policy by running a direct SQL query against a protected table. The predicate allows only identities listed in TenantAccess, and the owner is not listed. The owner gets no rows, although an entitled analyst gets the expected rows. What explains the result?", [
    "Ownership bypasses the predicate, so a missing ReadData grant must be suppressing rows.",
    "The table owner must receive UNMASK before the policy can return rows.",
    "The security policy is disabled, so unlisted identities receive an empty result.",
    "The enabled filter applies to the owner too; the predicate has no matching entitlement."
  ], [3], "Warehouse SQL filter predicates apply even to the table owner when the policy is enabled. Authority to change a policy does not itself exempt a query. A disabled filter would stop restricting the results."],

  ["OneLake default access", "A lakehouse has OneLake security enabled. Temporary reviewers have item Read, a direct ReadAll grant, and a new role limited to Files/Samples. They can still read Files/Contracts through OneLake. DefaultReader is unchanged, and the reviewers have no workspace role or other grants. Permanent users depend on DefaultReader. What is the narrowest fix?", [
    "Delete DefaultReader and leave all individual item grants unchanged.",
    "Remove the reviewers' ReadAll grant while retaining item Read and the Samples role.",
    "Remove item Read from the reviewers while keeping their ReadAll grant.",
    "Replace the Samples role with one role for each subfolder under Samples."
  ], [1], "ReadAll qualifies the reviewers for the broad DefaultReader role. A narrower grant does not subtract that access. Removing just their ReadAll grant preserves the scoped role and avoids disrupting permanent readers."],

  ["OneLake role recovery", "To replace broad file access with explicit grants, a media company deletes DefaultReader from a OneLake-secured lakehouse. Producers still have item Read and ReadAll but no other roles. They can open the item yet cannot read video files. New policy allows producers to read only Files/Published. What restores compliant access?", [
    "Reissue ReadAll after removing and re-adding the producers' group.",
    "Grant ReadData on the SQL analytics endpoint to the producers.",
    "Assign the producers to a OneLake Read role scoped to Files/Published.",
    "Recreate DefaultReader with its original full-lakehouse scope and membership."
  ], [2], "With OneLake security enabled, ReadAll relies on DefaultReader for its default data grant. Reissuing ReadAll cannot restore a deleted role. An explicit folder grant restores only the approved data, unlike rebuilding the original default."],

  ["Elevated workspace roles", "An analyst must remain a Contributor in a development workspace to author notebooks. In the production workspace she is also a Contributor, solely through an obsolete group. Production has a OneLake-secured lakehouse with no DefaultReader. She must open that lakehouse and use OneLake APIs from development to read just Files/Approved. She has no other production permissions. Which changes together enforce the requirement?", [
    "Remove her from the group that grants production Contributor.",
    "Add a direct production Viewer assignment while leaving the group membership intact.",
    "Grant production lakehouse item Read without additional data permissions.",
    "Deny SELECT on production SQL endpoint tables outside the approved area.",
    "Assign her a production OneLake Read role scoped to Files/Approved."
  ], [0,2,4], "Production Contributor confers Write and full OneLake access, as do Member and Admin. A Viewer assignment does not cancel that grant. After removing it, item Read lets her open the lakehouse and the scoped role permits only the approved files. Development privileges are independent."],

  ["Folder and file access", "A law firm grants a paralegal item Read and a single OneLake Read role on Files/Cases/C17/Evidence. No other role supplies data access. Files/Cases/C17/Notes.txt and Files/Cases/C18/Evidence are outside the grant. Which actions are permitted through OneLake?", [
    "Read Notes.txt because its parent is on the path to Evidence.",
    "Traverse Files/Cases/C17 to reach the authorized Evidence folder.",
    "Read the Evidence files under C18 because the folder names match.",
    "Read a file uploaded later to Files/Cases/C17/Evidence/Photos.",
    "Upload a replacement for a file in Files/Cases/C17/Evidence."
  ], [1,3], "OneLake allows traversal of parent folders and passes a folder grant down to its descendants, including new files. Traversal does not confer access to sibling files or similarly named folders. Read does not authorize uploads."],

  ["Internal shortcut access", "A travel agency exposes a OneLake-to-OneLake shortcut in Files/Shared of the Consumer lakehouse. A user has item Read and OneLake Read on Files/Shared, but no data rights on the target folder Files/Fares in the Provider lakehouse. Both lakehouses use OneLake security. Access through the shortcut fails. How should the provider enable access without sharing unrelated data?", [
    "Grant the user a OneLake Read role on Files/Fares in Provider.",
    "Share Provider with base item Read and no data role.",
    "Add a separate OneLake role directly on the internal shortcut object in Consumer.",
    "Grant ReadAll through an unrestricted DefaultReader in Consumer."
  ], [0], "An internal shortcut requires access at its containing path and at the target. The consumer-side grant already covers the first condition. Provider item Read alone grants metadata access, and expanding Consumer access cannot replace the missing target grant."],

  ["Overlapping OneLake roles", "A rail operator grants two OneLake Read roles on the same Delta table. One role filters to Region = 'North'; another filters to Priority = 'Critical'. An engineer belongs to both, with no broader access. A supported Spark session reads four records: North/Normal, North/Critical, South/Critical, and South/Normal. Which records are visible?", [
    "North/Critical only",
    "North/Normal and North/Critical only",
    "North/Normal, North/Critical, and South/Critical",
    "North/Normal, North/Critical, South/Critical, and South/Normal"
  ], [2], "OneLake combines row grants from different roles with OR. The engineer can read every northern record and any critical record. Requiring both conditions would incorrectly exclude two authorized records."],

  ["SQL endpoint identity", "A hospital's OneLake roles filter encounters by facility for Spark users. Its lakehouse SQL analytics endpoint uses delegated identity mode and a separate set of SQL table grants. Governance wants the same OneLake table policies to follow each signed-in user through SQL, without duplicating predicates. All consumers already have item Read. What should the admin change?", [
    "Keep delegated identity mode and replace the SQL grants with ReadData.",
    "Keep delegated identity mode and assign each facility role to the item owner.",
    "Keep delegated identity mode and add facility-specific SQL database roles.",
    "Switch the SQL analytics endpoint to user identity mode."
  ], [3], "User identity mode passes the signed-in identity to OneLake for table authorization. Delegated mode uses the owner identity for storage access and enforces SQL permissions for consumers, so adding SQL roles would leave two policy sets to maintain."],

  ["Scoped OneLake writes", "A supplier integration has item Read on a lakehouse with OneLake security enabled. It must read, upload, and replace files through the OneLake API in Files/Inbound/Supplier7, without changing sibling folders or editing workspace items. No existing role grants it data access. Which permission should be added?", [
    "Workspace Contributor on the ingestion workspace",
    "A OneLake ReadWrite role scoped to Files/Inbound/Supplier7",
    "A OneLake Read role scoped to Files/Inbound plus lakehouse ReadAll",
    "A OneLake ReadWrite role scoped to Files/Inbound and a Read role scoped to Supplier7"
  ], [1], "A lakehouse ReadWrite role grants file operations within its selected folder to an item reader. A parent ReadWrite grant also covers sibling supplier folders; adding a narrower Read role would not reduce it. Contributor would grant workspace-wide authoring."],

  ["Partial masking", "A contact center queries a warehouse column MemberCode containing a two-letter branch code and ten digits. For agents with SELECT but no elevated permissions, the existing query must return ABXXXXXX7890 for AB1234567890 and CDXXXXXX4321 for CD0987654321. Supervisors with SELECT and UNMASK must see the originals. Which dynamic mask should be applied?", [
    "partial(2,\"XXXXXX\",4)",
    "partial(4,\"XXXXXX\",2)",
    "partial(2,\"XXXX\",6)",
    "partial(0,\"ABXXXXXX\",4)"
  ], [0], "The first and last numbers preserve two leading and four trailing characters, respectively. The padding supplies six X characters. Hard-coding AB would misrepresent codes from the CD branch."],

  ["Mask administration", "A compliance engineer must add and replace dynamic masks on an existing warehouse table, dbo.Patients. The engineer can connect but has no table privileges and must not receive database CONTROL or permission to retrieve original masked values. Which permissions are required for the mask changes?", [
    "UNMASK on dbo.Patients",
    "ALTER ANY MASK in the database",
    "SELECT on dbo.Patients",
    "CREATE TABLE in the database",
    "ALTER on dbo.Patients"
  ], [1,4], "Changing a mask on an existing column requires ALTER ANY MASK together with ALTER on the table. UNMASK concerns reading original values, not maintaining the rule. CREATE TABLE is not required for an existing table."],

  ["Masking boundaries", "A lender lets analysts run ad hoc SQL against dbo.Applications. A numeric default mask displays zero for CreditScore, but queries that filter by score ranges still return different sets of application IDs. Analysts must retain direct access to the table's approved columns and be unable to reference CreditScore even in predicates. They currently have table-level SELECT and no other grants. What should change?", [
    "Replace the default mask with a random numeric mask.",
    "Revoke UNMASK and keep the existing table-level SELECT.",
    "Replace table-level SELECT with a column-level SELECT grant listing only approved columns.",
    "Add an RLS predicate that excludes applications with null credit scores."
  ], [2], "Masking changes projected results, not the values tested by predicates. Column-level authorization prevents the analyst from referencing the restricted column. A random mask changes the displayed value but leaves the inference problem intact."],

  ["Classification and trust", "A risk team publishes a semantic model that contains confidential exposures. Its data quality review has passed. Catalog users must see both the organization's information classification and evidence that an authorized reviewer verified the model against enterprise standards. The model is not a master reference dataset. Which actions meet the requirements?", [
    "Apply the organization's Confidential sensitivity label to the model.",
    "Have the model author promote the model.",
    "Designate the model as Master data.",
    "Have an authorized reviewer certify the model.",
    "Assign the workspace to the Risk domain."
  ], [0,3], "A sensitivity label communicates the classification; certification records an authorized quality judgment. Promotion signals the creator's recommendation, not organizational review. Domain membership supplies business context rather than either designation."],

  ["Master data endorsement", "A manufacturer has three certified lakehouses with high-quality product data. Two contain regional projections, while one is the system of record for product codes used by every division. The data steward wants a catalog designation that specifically distinguishes the authoritative source of these identifiers. What should the steward request?", [
    "Promotion by the product engineering team",
    "Certification by reviewers from each region",
    "A higher sensitivity classification for the source lakehouse",
    "Master data endorsement by an authorized user"
  ], [3], "Master data identifies a core organizational source such as the canonical product list. Certification confirms quality and reliability, which all three lakehouses already share. Sensitivity describes handling requirements, not authority."],

  ["Self-service endorsement", "A planning team has finished testing a forecasting notebook and wants colleagues to know that its creators recommend reuse. The author has Write permission but is not an approved certifier. No enterprise review has occurred. Which action can the author take immediately to convey the correct level of assurance?", [
    "Certify the notebook using the author's workspace write access.",
    "Promote the notebook in its endorsement settings.",
    "Designate the notebook as the master data source for forecasts.",
    "Apply the same sensitivity label used by the certified forecast model."
  ], [1], "A writer can promote a notebook to signal readiness for reuse. Certification requires an authorized reviewer, not merely permission to edit. Copying a classification label would describe sensitivity rather than a recommendation."],

  ["Protected exports", "A brokerage permits staff to export a labeled Power BI report for offline review. The published sensitivity label includes encryption that permits only a named group to open protected files. The export must retain that protection after being forwarded outside Fabric. Which approach meets the requirement?", [
    "Use a supported export to Excel with the encryption-enabled sensitivity label applied.",
    "Export the visual data to CSV from the same labeled report.",
    "Export the visual data to CSV after restricting report access to the named group.",
    "Export to Excel after replacing the protected label with an unencrypted label of the same classification."
  ], [0], "A supported Excel export carries the label and its encryption restrictions. CSV does not carry this protection, even if report permissions are tight. An unencrypted classification label alone would not restrict who can open the workbook."],

  ["Default sensitivity labels", "A company already defaults new Office documents and email to Internal. In-scope employees create new standalone lakehouses interactively in Fabric, but the items start unlabeled. Labels are enabled and published to these employees. The desired behavior is automatic Internal classification at creation without asking the author to choose. What should the administrator configure?", [
    "Require authors to select a sensitivity label before saving content.",
    "Enable downstream label inheritance from labeled semantic models.",
    "Set Internal as the Fabric and Power BI default in the applicable highest-priority label policy.",
    "Increase the priority of the policy that sets Internal only for documents and email."
  ], [2], "Fabric and Power BI have a default-label setting independent of the one for files and email. Mandatory selection does not by itself choose Internal, and standalone items have no upstream label to inherit."],

  ["Fabric audit evidence", "A workspace was deleted last week. Compliance needs the identity that performed the deletion and the UTC time, including the possibility that automation performed it. Auditing was enabled and the investigator has the required audit permissions. Which source should the investigator use first?", [
    "The capacity metrics app filtered to the last interval with workspace consumption",
    "The last successful pipeline runs in the monitoring hub",
    "The destination lakehouse's OneLake file-access diagnostic logs",
    "Microsoft Purview Audit filtered to the Fabric workspace deletion activity"
  ], [3], "Purview Audit records Fabric administrative operations with actor and time information. OneLake diagnostics concern data access; the last file access or capacity consumption does not establish who deleted the workspace."],

  ["Audit search filters", "An incident occurred on May 6 from 18:00 to 19:00 at a branch observing UTC-7. An investigator searches Microsoft Purview Audit for the correct Fabric activity but uses May 6, 18:00 to 19:00 in the portal and enters the workspace owner's name in Users. A service account might have performed the action. Which search changes cover the incident without assuming an actor?", [
    "Set the interval to May 7, 01:00 to 02:00 UTC.",
    "Set the interval to May 6, 11:00 to 12:00 UTC.",
    "Replace the owner with the account that created the workspace.",
    "Clear the Users filter while retaining the activity filter.",
    "Remove the activity filter and keep the owner's name in Users."
  ], [0,3], "Purview displays UTC, so adding seven hours crosses midnight. Its filters are combined, and Users identifies the actor rather than the owner of the affected item. Leaving Users blank includes service accounts and other possible actors."],

  ["Activity log extraction", "An administrator archives Fabric activity events using the Power BI Admin Activity Events REST API. A job requests yesterday 23:30 UTC through today 00:30 UTC in one call. A separate test on a busy hour returns a continuation token, but the job saves only the first response. Which changes make the extraction valid and complete?", [
    "Express the full interval with a local offset so the request stays within one local date.",
    "Divide the interval into requests whose start and end fall on the same UTC date.",
    "For each interval, follow continuation tokens until the service returns no further token.",
    "End pagination when a response contains fewer events than the preceding response.",
    "Use the timestamp of the last event as the next start time instead of the returned token."
  ], [1,2], "Each initial activity-events interval must fit within a single UTC day. The REST API can paginate even a short interval, and its continuation token identifies the next page. Page size or the last event timestamp is not a reliable completion signal."]
]);
