# Data Dictionary — Online Retail

One document represents one transaction line (a product line recorded on an invoice), not necessarily one complete order.

| Field | Meaning | Expected type / format |
|---|---|---|
| InvoiceNo | Invoice identifier; values beginning with C indicate a credit/cancelled invoice in the source convention | String |
| StockCode | Product / stock identifier | String |
| Description | Product description | String |
| Quantity | Units recorded on the invoice line; negative values can represent returns/credit adjustments | Numeric |
| InvoiceDate | Transaction date and time | Date or source-formatted string |
| UnitPrice | Price per unit, in GBP in the original dataset | Numeric |
| CustomerID | Customer identifier; may be missing in source records | Numeric/string |
| Country | Customer country | String |

The actual MongoDB BSON types should be confirmed from the imported collection; CSV import settings can affect type inference.
