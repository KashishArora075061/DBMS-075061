#!/usr/bin/env python3
"""Independent CSV verification for Online Retail Assignment 2.
Run: python verification/verify_dataset.py dataset/Original_Online_Retail_Sample.csv
This verifies the supplied CSV; it does not execute MongoDB queries.
"""
import sys, json
import pandas as pd

path = sys.argv[1] if len(sys.argv) > 1 else "dataset/Original_Online_Retail_Sample.csv"
df = pd.read_csv(path)
for c in ["Quantity", "UnitPrice"]:
    df[c] = pd.to_numeric(df[c], errors="coerce")
dates = pd.to_datetime(df["InvoiceDate"], errors="coerce")
positive = df[(df.Quantity > 0) & (df.UnitPrice > 0) & (~df.InvoiceNo.astype(str).str.startswith("C"))].copy()
positive["LineValue"] = positive.Quantity * positive.UnitPrice
out = {
    "records": int(len(df)),
    "columns": list(df.columns),
    "date_min": str(dates.min()),
    "date_max": str(dates.max()),
    "exact_duplicate_rows": int(df.duplicated().sum()),
    "negative_quantity_rows": int((df.Quantity < 0).sum()),
    "zero_quantity_rows": int((df.Quantity == 0).sum()),
    "non_positive_unit_price_rows": int((df.UnitPrice <= 0).sum()),
    "top_10_products_by_revenue": positive.groupby("Description").LineValue.sum().sort_values(ascending=False).head(10).round(2).to_dict(),
    "top_10_products_by_quantity": positive.groupby("Description").Quantity.sum().sort_values(ascending=False).head(10).to_dict(),
    "country_revenue": positive.groupby("Country").LineValue.sum().sort_values(ascending=False).round(2).to_dict(),
}
print(json.dumps(out, indent=2, ensure_ascii=False))
