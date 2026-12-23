register('orchestration', [
  [
    "Initial Git synchronization",
    "A bank is connecting a Fabric workspace to an Azure DevOps branch for the first time. Both the workspace and the selected repository folder contain versions of the same pipelines. The branch contains the approved release. The workspace versions are disposable prototypes. How should the administrator initialize the connection?",
    [
      "Commit the workspace to the selected folder, then update the workspace from that branch.",
      "Choose the initial sync direction that updates the workspace from the selected branch.",
      "Connect to an empty folder on the branch and commit the workspace there.",
      "Initialize from the workspace and resolve each prototype as an incoming Git change."
    ],
    [1],
    "When both sides contain items, the initial sync direction determines which definitions prevail. Committing the prototypes first would change the approved branch rather than initialize the workspace from it."
  ],
  [
    "Isolated development",
    "A logistics team shares a development workspace connected to a protected main branch. An engineer needs to test a breaking change to a notebook and its calling pipeline in Fabric. Colleagues must continue using the current definitions, and reviewers must approve the change before it reaches the shared workspace. Which sequence meets these requirements?",
    [
      "Switch the shared workspace to a feature branch, test and commit, merge a pull request, then switch it back.",
      "Edit and test in the shared workspace, branch out to a new workspace, then submit a pull request from the new branch.",
      "Branch out to a new workspace, commit there, update the shared workspace from main, then merge the pull request without another sync.",
      "Branch out to a new workspace, test and commit there, merge an approved pull request into main, then update the shared workspace from Git."
    ],
    [3],
    "A separate workspace isolates live Fabric edits as well as the Git history. The shared workspace must pull main after the merge. Switching the shared workspace itself would expose colleagues to the feature definitions during testing."
  ],
  [
    "Selective Git commits",
    "A Fabric workspace has uncommitted changes to LoadRates and an unrelated notebook, ExploreRates. A teammate has just pushed a change to a third item on the connected branch. There are no conflicts. The engineer must publish only LoadRates to Git and retain the unfinished notebook edits in the workspace. Which actions are required?",
    [
      "Update the workspace from the connected branch to bring in the teammate's commit.",
      "Use Undo on ExploreRates so that it disappears from the Changes list.",
      "Select LoadRates alone in the Changes list when committing to the branch.",
      "Restrict Update from Git to LoadRates and exclude the teammate's item.",
      "Commit both edited items and then revert ExploreRates on the branch."
    ],
    [0,2],
    "Pending branch updates must be pulled before a commit. Update synchronizes the branch, but Commit lets the engineer select individual items. Undo would discard the notebook edits that must remain available."
  ],
  [
    "Git conflict resolution",
    "A retailer's warehouse load pipeline shows Conflict in Fabric. After comparing versions, the team decides the workspace definition should replace the incoming version in the connected feature branch. No branch policy prevents a commit. Which sequence records that decision in Git?",
    [
      "Select Keep current content, complete the update, then commit the remaining workspace change.",
      "Select Keep current content and complete the update; this also writes the selected definition to Git.",
      "Select Accept incoming changes, complete the update, then commit the synchronized item.",
      "Undo the workspace change, pull the branch, then select Keep current content for the pipeline."
    ],
    [0],
    "Keep current content preserves the Fabric definition as an uncommitted change after the update. It still needs a commit. Accept incoming changes would replace the version the team chose to keep."
  ],
  [
    "Release branch isolation",
    "A university must validate an urgent fix against its last production release. The shared development workspace already tracks newer, incompatible changes on main. The release commit is tagged, and the fix must later be incorporated into main. Which approach keeps the validation baseline correct and leaves the shared workspace unchanged?",
    [
      "Branch out from the current development workspace into a new workspace and apply the fix to its latest definitions.",
      "Create a branch at the release tag and switch the shared development workspace to that branch for validation.",
      "Create a hotfix branch at the release commit, sync it to a separate workspace, validate and commit the fix, then integrate the fix into main through review.",
      "Sync main to a separate workspace, apply the fix there, and tag the resulting commit as a revision of the production release."
    ],
    [2],
    "The hotfix needs both the released definitions and an isolated test workspace. Branching from current main provides isolation but includes the unreleased changes, so it cannot validate the production baseline."
  ],
  [
    "SQL project deployment order",
    "An insurer stores its Fabric Warehouse schema in a SQL database project. A new view depends on a column added in the same change. The release board must review the exact T-SQL proposed for the existing test warehouse before any change is applied. Which sequence should the engineer use?",
    [
      "Edit both definitions, build the project, publish to Test, then generate a script against Test for approval.",
      "Edit both definitions, build the project, generate a deployment script against Test, then apply the reviewed script after approval.",
      "Edit both definitions, build the project, generate a script against an empty warehouse, then execute that script against Test.",
      "Edit both definitions, extract a package from Test, generate a script from that package against Test, then publish the edited project."
    ],
    [1],
    "The build validates the combined schema model. Generating a script compares that model with the actual target without changing it. A script against an empty warehouse describes creation, not the changes needed in the existing test warehouse."
  ],
  [
    "Warehouse publish safeguards",
    "A Fabric Warehouse contains operations-owned audit tables absent from the application SQL project. Production policy prohibits dropping objects merely because the project omits them. It also requires the publish operation to stop when the deployment analysis detects potential data loss in a modeled table. Which publish settings implement these safeguards?",
    [
      "Set DropObjectsNotInSource to True.",
      "Set BlockOnPossibleDataLoss to True.",
      "Set BlockOnPossibleDataLoss to False.",
      "Set DropObjectsNotInSource to False.",
      "Set AllowIncompatiblePlatform to False."
    ],
    [1,3],
    "Disabling drops for objects missing from the source protects the separately managed tables. Blocking possible data loss addresses risky changes to modeled objects. A platform compatibility check does not enforce either data protection policy."
  ],
  [
    "Schema extraction",
    "A lending company has an existing SQL database in Fabric with tables and stored procedures but no database project. A build agent must capture the current schema as a DACPAC for comparison with future releases. Customer rows must not be packaged. Which SqlPackage operation should the agent use?",
    [
      "Export the database to a BACPAC and omit the optional table selection list.",
      "Publish an empty SQL project's DACPAC against the existing database with object drops disabled.",
      "Extract the database to a DACPAC with ExtractAllTableData set to True.",
      "Extract the database to a DACPAC using the default schema-only data selection."
    ],
    [3],
    "Extract produces a schema model from the live database and does not include table rows by default. Export normally packages data in a BACPAC, and explicitly enabling ExtractAllTableData would violate the privacy requirement."
  ],
  [
    "SQL project dependencies",
    "A build agent with no connection to Fabric compiles a SQL project for a warehouse. A new view references dbo.Claims.PolicyKey. The column exists in the developer's warehouse, but the committed dbo.Claims definition omits it. Validation reports an unresolved column. The next release must also create the correct schema in a blank warehouse. What should the developer do?",
    [
      "Add PolicyKey to the project's dbo.Claims definition, commit it with the view, and rebuild.",
      "Create PolicyKey manually in Test before publishing the current build.",
      "Add an ALTER TABLE statement to a post-deployment script and leave the modeled table unchanged.",
      "Point a publish profile at the developer's warehouse so the offline build can infer its columns."
    ],
    [0],
    "The offline build resolves the view against the project model. The column must be part of that model. A post-deployment statement runs after schema deployment and cannot resolve a missing column during compilation."
  ],
  [
    "Promoting a DACPAC",
    "A freight company tests a warehouse release in QA. Production has an older schema than QA had before testing. The release manager requires the same compiled schema model in both environments and a review of changes specific to Production. Which actions meet those requirements?",
    [
      "Save the T-SQL used to upgrade QA and execute it unchanged against Production.",
      "Build a fresh DACPAC from the head of main immediately before the production release.",
      "Retain the DACPAC that passed QA as the versioned release artifact.",
      "Extract the production schema and use that package as the desired model for the release.",
      "Generate the production deployment script from the approved DACPAC against Production using the production publish settings."
    ],
    [2,4],
    "The DACPAC represents the tested desired state, while the deployment script depends on the target's current state and settings. Reusing the QA script could omit changes that Production still needs. Rebuilding main could introduce untested changes."
  ],
  [
    "Deployment item pairing",
    "Development and Test were assigned to adjacent stages before either contained a notebook named MarginCheck. Engineers then independently created a notebook with that name in the same folder in each workspace. The deployment pipeline shows them on separate rows. What should the release manager expect when deploying the development notebook to Test without changing the pairing?",
    [
      "The Test notebook is overwritten because its name, type, and folder match at deployment time.",
      "Fabric compares modification times and retains the more recently edited notebook.",
      "Fabric creates a new paired copy in Test and leaves the independently created notebook unpaired.",
      "Fabric pairs the existing notebooks but waits for a second deployment to update their contents."
    ],
    [2],
    "Separate rows indicate unpaired items. Creating matching items after stage assignment does not automatically pair them. A clean deployment creates a paired copy instead of overwriting an unrelated item with the same name."
  ],
  [
    "Selective promotion",
    "A new sales report in Test uses a new semantic model in the same workspace. Neither item exists in Production. The stage also contains unrelated experimental reports that must stay in Test. The model has no other Fabric item dependencies. How should the release manager promote the report in one deployment?",
    [
      "Select the report alone and rely on automatic binding to provision its missing model.",
      "Select the report, use Select related to include its model, verify the selection, and deploy.",
      "Select the semantic model alone and let its downstream reports follow the model automatically.",
      "Deploy the entire stage and use a data source rule to exclude the experimental reports."
    ],
    [1],
    "Select related includes the upstream model needed by the report without releasing unrelated content. Automatic binding can connect to a corresponding item, but it does not create a missing model omitted from the deployment."
  ],
  [
    "Notebook deployment rules",
    "A fraud notebook reads tables by unqualified name from its default lakehouse. Its paired lakehouse already exists in Test, but compliance requires the notebook to use a different, masked lakehouse for every deployment into Test. Development must retain its existing binding. Which configuration is most maintainable?",
    [
      "Set the masked lakehouse as the notebook default in Development and rely on automatic binding in both stages.",
      "Add a data source rule to the Test notebook that replaces the SQL analytics endpoint.",
      "Attach a Test Spark environment to the notebook and leave its default lakehouse on automatic binding.",
      "Configure a default lakehouse rule on the Test notebook that explicitly maps to the masked lakehouse."
    ],
    [3],
    "A target-stage default lakehouse rule overrides notebook automatic binding. Without that override, the paired lakehouse is the expected target. A Spark environment controls runtime configuration, not the notebook's default data location."
  ],
  [
    "Variable library promotion",
    "A team deploys a variable library and a pipeline to an empty Production stage. The library has Default, QA, and Prod value sets. Default contains development paths, and QA was active in the source workspace. The pipeline reads the library at runtime. Which statements should guide the production runbook?",
    [
      "Activate Prod in the target workspace and save the library before running the pipeline for the first time.",
      "Activate Prod in QA before every release so the source workspace selection is copied to Production.",
      "Expect Fabric to match the Production stage name to a value set automatically.",
      "Expect later deployments to preserve the target's active selection if the Prod set remains available.",
      "Remove the Default set from the source library so the target must use an alternative."
    ],
    [0,3],
    "The first deployment to an empty stage activates Default. The active selection is local to the workspace, so the team must set Prod there. Later deployments do not copy QA's active selection over that target setting."
  ],
  [
    "Lakehouse deployment scope",
    "A utility deploys a lakehouse and its transformation notebook to an empty Test stage. The notebook is bound to the new Test lakehouse. Its first run fails because a locally stored Delta table named MeterReads is missing. The source lakehouse contains the table and several years of readings. What should the team add to its release process?",
    [
      "Run a Test initialization or ingestion step that creates and populates MeterReads with approved test data.",
      "Use Select related on the lakehouse to include its managed Delta tables in the deployment.",
      "Commit the lakehouse again after optimizing MeterReads so that its latest Delta snapshot is tracked.",
      "Redeploy the notebook with a default lakehouse rule pointing to the same Test lakehouse."
    ],
    [0],
    "Lakehouse lifecycle operations promote supported metadata, not the local Delta tables and their rows. The binding already points to Test, so changing how the notebook resolves the same empty lakehouse cannot supply the missing table."
  ],
  [
    "Controlled environment promotion",
    "A pharmaceutical team has a Git-connected Development workspace and a deployment pipeline with Development, Test, and Production stages. Test signs off version A of a notebook. Development then receives version B, which must not ship. Test has not changed since sign-off, and Production has its own default lakehouse rule. How should the team release A while retaining B in Development?",
    [
      "Update Test from the latest main branch and promote the notebook from Test to Production.",
      "Redeploy the notebook from Development to Test and then use the Production lakehouse rule to select version A.",
      "Confirm the signed-off notebook in Test and deploy it from Test to Production with the target rule in place.",
      "Switch Development to the commit for A, deploy it through Test, and leave Development at that commit for future promotions."
    ],
    [2],
    "The source for the final promotion is the unchanged Test stage. A fresh Development-to-Test deployment would replace A with B. The Production rule controls the lakehouse binding, not which version of the notebook is deployed."
  ],
  [
    "Low-code transformation",
    "An admissions team already maintains Power Query M steps that unpivot monthly columns, merge campus codes, and standardize applicant categories. It wants to edit the transformations visually in Fabric and write the results to a lakehouse on a daily schedule. Which item should own the transformations to minimize redevelopment?",
    [
      "A pipeline Copy activity with source-to-destination column mappings",
      "A Dataflow Gen2 with a lakehouse destination",
      "A Spark notebook using DataFrame transformations and a scheduled run",
      "A pipeline Script activity executing a warehouse stored procedure"
    ],
    [1],
    "Dataflow Gen2 provides the Power Query authoring experience and can write to a lakehouse. A Copy activity can map columns, but mapping alone does not implement the existing unpivot and merge logic."
  ],
  [
    "Orchestration boundary",
    "A manufacturer already has a Dataflow Gen2 for reference data and a PySpark notebook for anomaly detection. A run must copy sensor files, refresh the reference data independently of that copy, start detection after both succeed, and notify operations if detection fails. Operations wants to inspect and retry the individual steps visually. Which item should coordinate the run?",
    [
      "A parent Dataflow Gen2 with separate queries for the sensor files and reference data",
      "A notebook that calls the refresh API and submits the anomaly notebook from Python",
      "A set of item schedules staggered by the observed duration of each job",
      "A Data Factory pipeline with Copy, Dataflow, and Notebook activities and conditional dependencies"
    ],
    [3],
    "The requirement is to coordinate existing heterogeneous items and expose their individual outcomes. A pipeline expresses parallel work, a success join, and a failure path directly. A parent notebook could implement API polling but would add code and hide those steps inside the notebook run."
  ],
  [
    "Custom Spark processing",
    "A genomics analytics team has a tested Python package that applies a custom scoring algorithm to partitions of a large Delta table. The package must run on Spark executors, and the output must be merged into another Delta table. A pipeline already handles file arrival. Which implementation best reuses the package?",
    [
      "Call a Fabric notebook from the pipeline and run the package in a configured Spark environment.",
      "Use a Dataflow Gen2 custom M function to import the package and apply it to each partition.",
      "Configure a Copy activity to invoke the package through its column mapping settings.",
      "Run a ForEach over partition identifiers and call the package from a pipeline dynamic expression."
    ],
    [0],
    "The package needs a Python runtime on Spark executors. A notebook with the required environment provides that runtime and Delta operations. Iterating over partition names in a pipeline does not make the expression language a Python execution engine."
  ],
  [
    "Dataflow runtime parameters",
    "A CI/CD-enabled Dataflow Gen2 filters orders using a required text parameter named Region. The workspace supports the public parameters preview, but parameter discovery is disabled. One pipeline must refresh this dataflow for a different region on each run without editing the saved query. Which changes are needed?",
    [
      "Create a separate dataflow deployment rule for each Region value.",
      "Enable parameter discovery and execution overrides in the dataflow options and save the change.",
      "Give the pipeline parameter the same name and rely on name matching without an activity mapping.",
      "Update the default Region value in the stored M query before each refresh.",
      "Refresh the parameter list in the pipeline's Dataflow activity and map Region to the pipeline's runtime input."
    ],
    [1,4],
    "Public parameter mode exposes the dataflow's parameter to callers. The Dataflow activity must then supply the required runtime value. Defining a similarly named pipeline parameter does not by itself pass that value into the dataflow."
  ],
  [
    "Parameterized schedules",
    "A travel company must run the same Fabric pipeline at 06:00 London local time for market GB and at 06:00 Toronto local time for market CA. The pipeline accepts a Market parameter. Runs must follow each city's daylight saving changes without time calculations in the pipeline. Which design requires the least maintenance?",
    [
      "Use two daily UTC schedules with fixed offsets calculated from the cities' current local times and pass the market on each.",
      "Use one daily schedule with an array containing both markets and process them in a parallel ForEach.",
      "Create two schedules on the same pipeline, each with its local time zone and the appropriate Market value.",
      "Schedule the pipeline in London time and use a fixed five-hour Wait before processing the Toronto market."
    ],
    [2],
    "Separate schedules can supply different parameter values and use different time zones for one pipeline. Fixed offsets or a constant wait are unreliable because the two regions do not always change clocks on the same dates."
  ],
  [
    "Storage event filtering",
    "An Azure Blob container receives invoice CSV files under inbound/invoices/, acknowledgments under outbound/, and temporary files under both prefixes. Deletions are frequent. A Fabric pipeline must start promptly for new invoice CSVs, and unrelated events must not create pipeline runs. Where should filtering occur?",
    [
      "Select BlobCreated events and constrain the event Subject to the invoice path prefix and the .csv suffix in the trigger.",
      "Select BlobCreated events for the container and check the folder and extension in the pipeline's first If Condition.",
      "Select creation and deletion events, then restrict the Subject to the invoice path prefix and the .csv suffix.",
      "Select BlobCreated events and filter the event source resource ID for the invoice folder and extension."
    ],
    [0],
    "The Subject carries the blob path and file name, while the event type distinguishes creation from deletion. An If Condition can skip processing but runs only after the pipeline has already started. The source resource ID identifies the event source, not the individual blob."
  ],
  [
    "Event and manual inputs",
    "A file-triggered pipeline reads one file per run. Its ReplayFile parameter defaults to 'sample.csv' and support staff override it for manual replays. Manual runs have no TriggerEvent object. The pipeline must use the event file name when available and otherwise use ReplayFile. Which expressions satisfy the requirement?",
    [
      "@coalesce(pipeline().parameters.ReplayFile, pipeline()?.TriggerEvent?.FileName)",
      "@concat(pipeline()?.TriggerEvent?.FileName, pipeline().parameters.ReplayFile)",
      "@coalesce(pipeline()?.TriggerEvent?.FileName, pipeline().parameters.ReplayFile)",
      "@if(equals(pipeline()?.TriggerEvent?.FileName, null), pipeline().parameters.ReplayFile, pipeline()?.TriggerEvent?.FileName)",
      "@if(equals(pipeline()?.TriggerEvent?.FileName, null), pipeline()?.TriggerEvent?.FileName, pipeline().parameters.ReplayFile)"
    ],
    [2,3],
    "Null-safe navigation handles a missing event on manual runs. Event-first coalesce and the explicit null test both implement the fallback. Putting ReplayFile first would mask a real event whenever ReplayFile has a non-null default."
  ],
  [
    "Batch arrival signals",
    "A supplier uploads between 5 and 80 files to a unique batch folder over several hours. After closing every file, it writes a single ready.json manifest listing the complete batch. The consumer must begin as soon as a batch is ready, without launching a pipeline for each data file or assuming a fixed upload duration. Which trigger design fits?",
    [
      "Trigger on creation of each data file and wait until the folder has been quiet for ten minutes.",
      "Schedule an hourly folder scan that starts processing when the number of files reaches five.",
      "Trigger on creation of the batch folder and delay processing by the average delivery time.",
      "Trigger on creation of ready.json under the delivery prefix and process the files listed in that batch's manifest."
    ],
    [3],
    "The manifest is the producer's explicit completion signal and identifies the inputs. A quiet period can occur during a slow delivery, and triggering on every file would also create the unwanted extra runs."
  ],
  [
    "Parallel success dependencies",
    "An astronomy pipeline copies observations and refreshes a calibration dataflow. The steps are independent and have unpredictable durations. A notebook must start as soon as both have succeeded and must not run if either fails. Which dependency layout gives the shortest eligible critical path?",
    [
      "Run the copy and refresh in parallel, then connect both to the notebook with On completion.",
      "Run the copy and refresh in parallel, then connect each to the notebook with On success.",
      "Connect the copy to the refresh with On success and the refresh to the notebook with On success.",
      "Run both in parallel, with On success from the copy and On completion from the refresh to the notebook."
    ],
    [1],
    "Two incoming success dependencies require both prerequisites to succeed while allowing them to overlap. A serial chain is safe but slower. On completion could admit a failed prerequisite."
  ],
  [
    "Child pipeline completion",
    "A parent pipeline invokes a reusable child pipeline to load daily seat inventory. The parent's reconciliation notebook occasionally reads yesterday's data even though the Invoke activity shows success. Monitoring shows that reconciliation began while the child was still copying rows. What should the engineer change?",
    [
      "Keep asynchronous invocation and replace the notebook's On success dependency with On completion.",
      "Increase the Invoke activity timeout and keep asynchronous invocation.",
      "Enable Wait on completion for the child invocation and run reconciliation on the Invoke activity's success.",
      "Add a Wait activity equal to the child's median duration after the asynchronous invocation."
    ],
    [2],
    "An asynchronous invocation can finish once the child is started. Waiting on completion makes the success dependency reflect the child run's outcome. Changing the dependency alone still observes the early return of the asynchronous invocation."
  ],
  [
    "Business-rule failures",
    "A payments pipeline's Lookup activity, CheckPayments, has First row only enabled. It successfully returns a row with a numeric field named RejectedCount. A positive count must prevent settlement and mark the run as failed with error code PAY_17, even though the SQL query succeeded. Which steps should the engineer implement?",
    [
      "After Lookup succeeds, evaluate @greater(activity('CheckPayments').output.firstRow.RejectedCount, 0) in an If Condition.",
      "Attach a failure dependency to CheckPayments to detect a returned count above zero.",
      "Run settlement on completion of CheckPayments and log the count afterward.",
      "Set a string variable to PAY_17 in the rejection branch and let that branch end normally.",
      "Place a Fail activity with code PAY_17 in the positive-count branch and settlement in the other branch."
    ],
    [0,4],
    "A successful query can return a business-rule violation. The condition tests the returned number, and Fail makes that violation visible as a failed run. An On failure dependency on Lookup detects query execution errors, not the contents of a successful result."
  ],
  [
    "Notebook dependency graph",
    "A data scientist wants one driver notebook to coordinate three existing Fabric notebooks within its Spark session. DecodeA and DecodeB are independent. Combine must run only after both decoders succeed. Each decoder needs different arguments. Which design expresses the dependencies without serializing the decoders?",
    [
      "Call notebookutils.notebook.run for DecodeA, DecodeB, and Combine in three consecutive driver statements.",
      "Pass the three notebook paths as a flat list to notebookutils.notebook.runMultiple in the desired finish order.",
      "Use runMultiple with DecodeB dependent on DecodeA and Combine dependent on DecodeB.",
      "Use notebookutils.notebook.runMultiple with per-activity args, no dependencies on the decoders, and both decoder activity names in Combine's dependencies."
    ],
    [3],
    "A runMultiple dependency graph permits independent roots to overlap and gates Combine on both named activities. A flat list allows parallel work but does not make the last entry wait for the preceding entries. Chaining the decoders would sacrifice concurrency."
  ],
  [
    "Notebook parameter evaluation",
    "A PySpark notebook has a designated parameter cell containing these two lines:\nregion = 'east'\npath = 'Files/' + region\nA pipeline passes region = 'west' as a matching base parameter. A later cell prints region as west but reads Files/east. What is the smallest reliable fix that retains an interactive default?",
    [
      "Leave region in the parameter cell and compute path in a subsequent cell before reading the file.",
      "Move path above region in the parameter cell and keep both assignments there.",
      "Rename the pipeline parameter to path and pass west as its entire value.",
      "Change the default region to west in the parameter cell before each pipeline run."
    ],
    [0],
    "Fabric injects the supplied values in a new cell immediately after the parameter cell. The original path was computed before that override. Computing the derived value later uses the effective region and still works interactively."
  ],
  [
    "Structured notebook input",
    "A pipeline parameter named Rules is an array of objects. A PySpark notebook must receive the entire rule set in one activity call, including strings containing commas and quotation marks. The notebook parameter cell accepts a string named rulesJson. Which mapping preserves the structure?",
    [
      "Use @join(pipeline().parameters.Rules, ',') and split rulesJson on commas in Python.",
      "Use @string(pipeline().parameters.Rules) and call json.loads(rulesJson) after the parameter cell.",
      "Pass @pipeline().parameters.Rules as a native array to a list-valued notebook base parameter.",
      "Use @length(pipeline().parameters.Rules) and call json.loads(rulesJson) to reconstruct the objects."
    ],
    [1],
    "Serializing the array as JSON preserves object boundaries and escaped characters through a supported string parameter. A delimiter split is ambiguous for embedded commas, and notebook base parameters do not directly carry a Python list."
  ],
  [
    "Dynamic object access",
    "A Lookup named Limits returns output.firstRow with numeric fields Standard and Express. A string pipeline parameter named Service contains the field name to use for this run. The routing condition needs the numeric value, not the field name or the entire row. Which expression retrieves it without hard-coding the service names?",
    [
      "@activity('Limits').output.firstRow.Service",
      "@activity('Limits').output.firstRow['Service']",
      "@activity('Limits').output.firstRow[pipeline().parameters.Service]",
      "@concat('activity(''Limits'').output.firstRow.', pipeline().parameters.Service)"
    ],
    [2],
    "Bracket notation evaluates the parameter to select the property dynamically and retains its numeric type. Quoting Service looks for a literal field named Service. Concatenating text that resembles an expression does not evaluate that text."
  ],
  [
    "Typed dynamic expressions",
    "A pipeline has an integer parameter named PageSize with value 250. A child activity property is validated as an integer and performs no implicit string conversion. The engineer is reviewing expressions in the pipeline definition. Which expressions evaluate to the integer 250?",
    [
      "@{pipeline().parameters.PageSize}",
      "@pipeline().parameters.PageSize",
      "@string(pipeline().parameters.PageSize)",
      "@int(string(pipeline().parameters.PageSize))",
      "@concat('', string(pipeline().parameters.PageSize))"
    ],
    [1,3],
    "A direct expression preserves the integer, and int converts the serialized value back to an integer. Interpolation with @{...} always produces text, even when the entire field consists of one interpolated value."
  ],
  [
    "Metadata-driven iteration",
    "A publisher stores one row per enabled feed in a control table. A Lookup named Feeds returns all rows in output.value, with fields SourceFolder and TargetTable. A ForEach must copy each feed into its own target table. Which pair of expressions belongs in the ForEach Items field and the nested Copy destination table field, respectively?",
    [
      "@activity('Feeds').output.firstRow and @item().TargetTable",
      "@activity('Feeds').output.value and @activity('Feeds').output.value[0].TargetTable",
      "@activity('Feeds').output.count and @item().TargetTable",
      "@activity('Feeds').output.value and @item().TargetTable"
    ],
    [3],
    "ForEach needs the array of metadata rows, and item() refers to the row for the current iteration. Indexing value[0] inside the loop would send every feed to the first target table even though the loop visits every row."
  ],
  [
    "ForEach concurrency",
    "A pipeline receives 60 independent partner IDs. Each iteration issues one request at a time to a partner API and waits for its response before the iteration ends. The API permits up to four concurrent requests from this pipeline. No other runs overlap. Which setting allows the most parallelism without exceeding the limit?",
    [
      "Clear Sequential and set the ForEach Batch count to 4.",
      "Enable Sequential and set the ForEach Batch count to 4.",
      "Clear Sequential, set Batch count to 15, and set the request activity's retry count to 4.",
      "Clear Sequential, leave Batch count at 60, and add the same four-second Wait before each request."
    ],
    [0],
    "Batch count caps concurrent iterations when Sequential is off. With one outstanding request per iteration, four is the appropriate cap. Sequential would restrict the loop to one request, while identical waits can still produce a burst."
  ],
  [
    "Iteration state isolation",
    "A hospital runs a parallel ForEach over department records. Each iteration sets a pipeline variable CurrentPath from its record and then uses that variable in a Copy activity. Sporadically, one department's file is copied to another department's folder. The team must retain parallelism. What is the most direct correction?",
    [
      "Set CurrentPath immediately before Copy and add an On success dependency between the two activities.",
      "Move CurrentPath to a pipeline parameter and assign a new value to it at the start of every iteration.",
      "Remove the shared assignment and build the Copy path directly from @item().DepartmentPath.",
      "Keep CurrentPath but reduce the parallel batch count to two and increase the Copy retry interval."
    ],
    [2],
    "The shared pipeline variable can be overwritten by another iteration between assignment and use. Referencing the current item avoids mutable shared state. Ordering activities within one iteration does not prevent another iteration from changing the variable."
  ],
  [
    "Filtering control rows",
    "A control query must return every source for an audit step, including disabled ones. Its Lookup named Sources returns output.value as an array of records with a Boolean Enabled field. The engineer wants a second, smaller array containing only enabled records before starting any ForEach iterations, without another source query. Which settings should be used?",
    [
      "Set the ForEach Items expression to @activity('Sources').output.value and branch inside the loop on Enabled.",
      "Use a Filter named ActiveSources with Items set to @activity('Sources').output.value and condition @equals(item().Enabled, true).",
      "Set the Filter condition to @equals(activity('Sources').output.value[0].Enabled, true).",
      "Set the ForEach Items expression to @activity('ActiveSources').output.count.",
      "Set the ForEach Items expression to @activity('ActiveSources').output.value."
    ],
    [1,4],
    "Filter evaluates each record and emits the matching array in output.value. The original Lookup result remains available for the audit. Branching inside ForEach would still create iterations for disabled sources, and a count cannot supply the records."
  ],
  [
    "Restartable load windows",
    "A claims source assigns a strictly increasing immutable sequence to each committed event. A load reads events after the last successful sequence L. New events can arrive during the load. Operations must be able to replay exactly the same window after a failure, and no event may be skipped. Which sequence should the pipeline follow?",
    [
      "Read L, copy all events above L, query the latest source maximum after the copy, and store that maximum as the checkpoint.",
      "Read L, store the current maximum H as the successful checkpoint, then merge L < sequence <= H and restart from the checkpoint on failure.",
      "Read L, copy events above L, advance the checkpoint when staging finishes, then merge the staged rows into the final table.",
      "Persist the pending bounds L and H, merge L < sequence <= H idempotently using those bounds on retries, then mark H successful."
    ],
    [3],
    "A persisted upper bound fixes the replay window, and the successful checkpoint advances only after the target commit. Taking the maximum after the copy can include events never read. Advancing before the merge can strand a failed batch."
  ],
  [
    "Retry-safe Delta writes",
    "A notebook appends a daily batch of immutable meter events to a Delta table. The write can commit just before the activity loses its response, causing the pipeline to retry. Each input batch has one row per globally unique EventId, and only one writer runs at a time. How should the notebook write so that replaying a committed batch adds no duplicates and preserves prior days?",
    [
      "Append the batch with a new pipeline RunId and remove duplicate RunId values within the incoming batch.",
      "MERGE on EventId and insert only rows that do not match an existing event.",
      "Drop duplicate EventId values from the incoming DataFrame, then append the remaining rows.",
      "Overwrite the entire target table with the current day's deduplicated DataFrame."
    ],
    [1],
    "An insert-only MERGE checks the stable event key against rows already committed. Deduplicating only the incoming DataFrame cannot detect a successful earlier attempt, and replacing the whole target would discard history."
  ],
  [
    "Replay-safe notifications",
    "After publishing a settlement batch, a pipeline calls a partner API that accepts an idempotency key. The API may accept a request before the caller times out. An operator can also restart the entire pipeline under a new RunId. A notification is unique per merchant and settlement date, and the API retains keys throughout the replay window. Which measures support safe recovery without losing notifications?",
    [
      "Construct the API key from the merchant ID and settlement date and reuse it for every attempt at that notification.",
      "Construct the API key from the pipeline RunId and the current retry attempt number.",
      "Persist pending notifications by business key, retry unconfirmed deliveries with the same key, and mark them complete after acknowledgment.",
      "Mark each notification complete immediately before calling the API so a restart skips it.",
      "Treat a timeout as a confirmed delivery and retry only requests that returned an explicit rejection."
    ],
    [0,2],
    "The stable business key lets the receiver recognize duplicates across retries and new pipeline runs. Durable pending state allows recovery when delivery is uncertain. Marking completion before acknowledgment could suppress a request that never reached the partner."
  ],
  [
    "Partial batch recovery",
    "An airline's nightly pipeline runs a parallel ForEach for 120 airports. Each airport produces an independent snapshot for a business date. A run stops after 93 snapshots commit, and some completion records may be missing because the interruption occurred between writing data and updating the control table. The restart must reuse confirmed work, preserve other dates, and publish the network summary only when all 120 snapshots are confirmed. Which design meets the requirements?",
    [
      "Replace each unconfirmed airport-date snapshot, record success after each commit, and verify the expected set of airports for the date before publishing.",
      "Resume at array index 93 in the original list, replace each remaining airport-date snapshot, and publish when the restarted ForEach succeeds.",
      "Append snapshots for airports without a success record, record success after each commit, and verify 120 distinct successful airports for the date before publishing.",
      "Clear the date's snapshot partition, reload only airports missing a success record, and publish when the control table confirms every airport for the date."
    ],
    [0],
    "Parallel completion does not imply a completed prefix of the input array. A missing success record can also hide an already committed snapshot, so pending writes must be safe to repeat. Checking the expected airport keys for the date prevents a partial network summary."
  ]
]);
