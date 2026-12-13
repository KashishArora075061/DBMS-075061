# Business Analysis

## Business Problem 1 — Product sales performance
**Stakeholder:** Retail / merchandising manager.  
**Decision:** Identify products contributing the largest gross sales value and highest unit volume to guide product focus and stock review.  
**Population:** Positive-quantity, positive-unit-price transaction lines excluding invoice numbers beginning with `C`.  
**Metrics:** Gross line value (`Quantity × UnitPrice`), quantity sold and product ranking.  
**Queries:** 6 and 7.

## Business Problem 2 — Country-level market performance
**Stakeholder:** Commercial / market manager.  
**Decision:** Compare geographic markets by sales value, order volume and average order value.  
**Population:** Positive sales transaction lines excluding credit/cancelled invoice identifiers.  
**Metrics:** Gross sales value by country, distinct invoice count and average invoice value.  
**Queries:** 8, 9 and 10.

## Supporting quality and returns review
Queries 1–4 check collection size and selected data-quality issues. Query 5 surfaces negative-quantity lines for review. Negative quantity should not automatically be treated as an error; it can represent a return or credit adjustment.
