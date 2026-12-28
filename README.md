# CSV Check for CRM imports

Check a CSV before importing it, then compare two exports to catch deals linked to the wrong buyer. Works offline in a browser or on the Node.js command line. Files stay on your device.

**[Download the offline checker (ZIP)](https://github.com/Mossware-Labs/csv-check/raw/refs/heads/main/download/Mossware-CSV-Check.zip)**

Extract the single HTML file and open it in a browser. Select **Check the example** to see how all four deals can survive migration while just one buyer link matches. Try each correction. The exercise uses fictional records and leaves your files alone.

## Use the browser version

1. To compare two exports, open **Compare deal and contact links** and choose the original and returned files. The [example below](#check-deal-and-contact-links-after-a-crm-migration) explains the column names.
2. To check one file, choose an industry and process. Download a sample for the expected column order.
3. Replace the sample row with your records. Choose the UTF-8 CSV and select **Check file**. The browser shows up to 20 issues at a time.

There are 25 layouts per industry across 100 industries. They use the same columns as the [Mossware Labs business templates](https://www.mosswarelabs.com/templates/). These are staging layouts. Map the fields and import a single test record in your destination system before attempting a batch.

## Check deal and contact links after a CRM migration

Four deals went into a CRM and four came back. Did each deal keep its buyer? Open **Compare deal and contact links** in the browser version and choose [the source](./examples/source.csv) and [the export](./examples/export.csv). Both files are fictional. You can also run this example from the repository root.

```sh
node check.cjs --links examples/source.csv examples/export.csv
```

Only one link matches. The example intentionally exits with code 1. The rows are in different orders, so the checker pairs them by deal key.

| Deal | Source contact | Export contact | Finding |
|---|---|---|---|
| D-81 | C-15 | C-15 | Link retained |
| D-82 | C-15 | C-71 | Wrong contact |
| D-83 | C-06 | Empty | Link missing |
| D-84 | Empty | C-13 | Missing source link |

Try the same records in the [Excel deal and contact link audit](https://www.mosswarelabs.com/excel-crm/deal-contact-links/). Change the returned contact for D-82 to C-15 and check that the two other issues remain.

For your own test, make two UTF-8 CSVs with the header `Deal key,Contact key` and one row per deal. Use the same original identifiers on both sides. If your new CRM assigns IDs, map them back before running the comparison. Check each contact role separately. Keep keys as text so [leading zeros survive the export](https://www.mosswarelabs.com/excel-crm/preserve-ids/).

The limit is 5 MiB and 50,000 deals per file. An invalid layout, blank deal key, duplicate deal key or surrounding whitespace pauses comparison. Keys are case-sensitive. Contact keys may repeat across different deals. The browser can save a plain text report of all issues using record numbers, without including file names or field values. The header is record 1. A match checks the relationship only.

## Try a packaging quote

A quote can change when the board grade or die line changes. Use a separate reference for each revision so a new discount never silently overwrites the old quote.

```csv
Reference,Item or service,Board grade,Die line,Quote revision,Owner,Discount percent
QA-102,printed cartons,E flute,BX-28 revision C,R2,Sales manager,12
QA-103,"printed cartons, large",B flute,BX-40 revision A,R1,Sales manager,7.5
```

The example passes. Change the second reference to `QA-102` to get a duplicate warning. Use `12` for a 12% discount. The related [approval rule simulator](https://www.mosswarelabs.com/templates/packaging/quote-approval-workflow/) lets you test when a manager should review a quote and copy the formula into H2.

## Check a batch in n8n

The [quote review workflow](./n8n/README.md) checks a packaging CSV, holds both copies of a repeated reference and separates discount exceptions from ordinary quotes. Run the seven fictional records at two limits to see how the routing changes. It needs no external accounts or CRM credentials.

## Command line

Use Node.js 20 or later. Run the commands from this directory.

```sh
node check.cjs --list
node check.cjs packaging quote-approval --sample > example.csv
node check.cjs packaging quote-approval example.csv
node test.cjs
```

The CLI returns JSON with a record count and format errors. Exit codes are 0 for success, 1 for a validation failure and 2 for an invalid command or unreadable file. File paths may appear in local I/O errors. Do not include customer records in issue reports or commits.

## What the single-file industry check covers

- UTF-8, comma-separated files up to 5 MiB. Quoted commas, embedded line breaks and escaped double quotes are supported.
- Seven required columns in the specified order. The first record is the header. Whitespace around values is trimmed.
- Nonempty values and a case-sensitive unique reference within the file. Reported record numbers count the header as record 1.
- A non-negative number in the final field, using a decimal point if needed.

The checker does not verify business limits, dates, existing database records or spreadsheet formula safety. Only open spreadsheet files from trusted sources. The output does not modify your original file.

For the rest of the migration, see [Moving from Excel to a CRM](https://www.mosswarelabs.com/guides/excel-to-crm/).


## Rebuild the offline edition

From the repository root, run `node test.cjs`, then `python3 package.py` to rebuild the download after a change. Run `python3 package.py --check` to verify that the ZIP contains only the current browser edition. This needs Python 3 and Node.js, with no third-party packages. The source version also works by opening `index.html` with its scripts and examples alongside it.

The portable page embeds the two fictional CSVs and the three local scripts. It makes no upload requests. The optional workbook, guide and [CRM setup](https://www.mosswarelabs.com/services/crm-systems/) links open the Mossware Labs site when clicked. File contents and names stay out of those links.
