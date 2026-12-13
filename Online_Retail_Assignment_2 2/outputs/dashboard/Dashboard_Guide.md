# MongoDB Charts Dashboard Guide

Dashboard name: **Online Retail Sales Dashboard**

The supplied screenshots show these visual panels:
1. Country-wise Quantity Distribution — donut chart.
2. Country-Wise Quantity Distribution — bar chart.
3. Top 10 Products by Revenue — the current panel is misconfigured and plots `TotalRevenue` against a count of `_id`; it does not present a meaningful revenue ranking.
4. Top 10 Products by Quantity Sold — horizontal bar chart.
5. Total Orders by Country — bar chart visible in the lower dashboard area.

## Interpretation
- The country quantity charts show the United Kingdom dominating the sample, with France, Australia and the Netherlands much smaller.
- The quantity chart shows Red Toadstool LED Night Light and Fairy Tale Cottage Nightlight among the leading products by quantity.
- The orders chart shows the United Kingdom with substantially more invoices than the other displayed countries.

## Important correction
Do not use the existing “Top 10 Products by Revenue” dashboard panel as evidence of revenue ranking. For product revenue ranking, use MongoDB Query 6 and its output. To repair the chart in MongoDB Charts, configure the category axis to product `Description` and the numeric axis to the sum of `Quantity × UnitPrice` (a calculated field or pre-aggregated result), then sort descending and limit to 10.

The screenshots are evidence of the dashboard as captured; this guide does not claim the live dashboard was edited.
