# Data Preparation and Validation Log

## Dataset source and import
1. Source: UCI Machine Learning Repository, Online Retail dataset: https://archive.ics.uci.edu/dataset/352/online+retail
2. The working file is a 500-record sample, saved as `dataset/Original_Online_Retail_Sample.csv`.
3. MongoDB Compass evidence shows database `Online_Retail_Assignment`, collection `Online_Retail`, with 500 imported documents.
4. The CSV contains 500 records and 8 fields: InvoiceNo, StockCode, Description, Quantity, InvoiceDate, UnitPrice, CustomerID, Country.
5. The recorded transaction dates in this sample range from 2010-12-01 08:26:00 to 2010-12-01 11:45:00.

## Validation observations from the supplied CSV
- Exact duplicate rows: 0.
- Negative-quantity rows: 9.
- Zero-quantity rows: 0.
- Non-positive unit-price rows: 0.
- Selected-field missing-value counts are recorded in `verification/verified_results.json`.

## MongoDB checks
- Query 1 checks collection count.
- Query 2 checks missing values in selected fields.
- Query 3 checks exact duplicate transaction lines.
- Query 4 flags zero quantity and non-positive unit-price records.
- Query 5 lists negative-quantity lines for review as possible returns/credit adjustments.

## Cleaning decision
No rows are claimed to have been deleted, corrected or transformed. The original CSV is preserved unchanged. Negative quantity is not automatically treated as an error because it may represent a return or credit adjustment. The verification script independently checks the CSV; it is not a substitute for MongoDB Compass screenshots.
