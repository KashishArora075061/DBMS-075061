# Online Retail — MongoDB Assignment 2

## Project setup
- Database: `Online_Retail_Assignment`
- Collection: `Online_Retail`
- Imported records shown in Compass: 500
- Dataset file included: `dataset/Original_Online_Retail_Sample.csv`
- Official dataset source: https://archive.ics.uci.edu/dataset/352/online+retail

## Folder contents
- `report/` — assignment report and verification addendum
- `dataset/` — original 500-record, 8-field sample CSV
- `queries/` — consolidated ten-query script and stage-wise scripts
- `documentation/` — business analysis, data dictionary, dataset description and validation log
- `outputs/query_evidence/` — 14 supplied MongoDB Compass screenshots and compiled PDF
- `outputs/dashboard/` — three dashboard screenshots, compiled PDF and dashboard guide
- `verification/` — reproducible CSV verification script and its results

## How to run
1. Open MongoDB Compass and select `Online_Retail_Assignment`.
2. Open collection `Online_Retail`.
3. Run the numbered query blocks in `queries/Online_Retail_MongoDB_Queries.js` or use the four stage-wise scripts.
4. Use Documents > Filter for `find()` queries and Aggregations for aggregation pipelines.
5. Compare your Compass outputs with the screenshots; output ordering may differ if the collection changes.

## Important interpretation notes
- The project uses a 500-record sample, not the complete UCI dataset.
- Each document is a transaction line, not a full order.
- Negative quantities can represent returns/credit adjustments.
- Gross line value (`Quantity × UnitPrice`) is not profit or net cash collected.
- The dashboard's current revenue panel is misconfigured; use Query 6 for revenue ranking until the chart is corrected.
- `verification/verified_results.json` contains independent CSV checks, not MongoDB execution logs.
