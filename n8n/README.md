# Route quote discounts for review in n8n

A sales manager receives a batch of quotes before a CRM import. One reference appears twice, an owner is missing and a discount exceeds the manager’s limit. This workflow separates rows that need correction from valid quotes that need a commercial decision.

Tested in n8n 2.50.20 using the manual trigger and built-in nodes.

## Run the example

1. Download [quote-review.json](./quote-review.json) using the download button on GitHub. In a new n8n workflow, import the JSON file.
2. Run the manual trigger. The example is already in the **Paste CSV and set review limit** node. No credential setup is needed.
3. Open each of the three final nodes and compare the records with the table below. Record numbers count the header as record 1. Multiline fields still count as one record.
4. Change the limit from 10 to 12 and run again. QA-102 should move to standard checks because it is exactly on the new limit.

| Output at 10% | Records | Why |
| --- | --- | --- |
| Fix source rows | 5, 6, 7, 8 | Both copies of QA-105, missing owner for QA-106, invalid discount for QA-107 |
| Manager review | 2 | QA-102 has a 12% discount |
| Standard checks | 3, 4 | QA-103 and QA-104 have discounts of 10% and 7.5% |

Standard checks do not constitute approval. The final nodes only display results. The workflow never sends a message or updates a CRM.

## Try a different batch

Use [quotes.csv](./quotes.csv) for the intentionally flawed example, or get a [clean packaging CSV](https://www.mosswarelabs.com/templates/packaging/quote-approval-csv/) for another test. Replace the fixed text in **Paste CSV and set review limit**. Keep all seven headers in their original order. Set the limit as a number from 0 to 100. Enter 12 for 12%.

The checks trim whitespace, match references case-sensitively and flag every copy of a repeated reference within the batch. A new revision needs its own reference. A blank required field or a discount outside 0–100 takes precedence over the discount rule. Invalid headers and broken quoting stop the run. The input is limited to 5,000 data rows and 500,000 characters. This workflow checks the current batch only.

Use synthetic records. Your n8n installation may save input values and execution history. Remove any sensitive data before sharing a workflow or a run. If an export must stay on your computer, start with the [offline checker](../README.md).

## Build a regression test

Try the [CSV import test files](https://www.mosswarelabs.com/tools/import-tests/) with **Packaging** and **Quote approval** selected. Check the threshold and duplicate cases before connecting other nodes. If a malformed record lands in the standard queue, stop and compare your header with the sample.

Run `node n8n/test.cjs` from the repository root to check the embedded JavaScript and routing graph without installing n8n. The test uses only the checked-in fixture. Never run test scripts from an untrusted workflow.
