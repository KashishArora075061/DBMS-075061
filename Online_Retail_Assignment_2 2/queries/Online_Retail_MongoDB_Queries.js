// ONLINE RETAIL — MONGODB ASSIGNMENT 2
// Database: Online_Retail_Assignment
// Collection: Online_Retail
// Run in mongosh. For Compass, use Documents > Filter for find queries
// and Aggregations for aggregation pipelines.

// 1. Total number of imported records
db.Online_Retail.countDocuments({});

// 2. Missing-value check for important fields
db.Online_Retail.aggregate([
  {$group:{
    _id:null, total:{$sum:1},
    missingInvoice:{$sum:{$cond:[{$in:["$InvoiceNo",[null,""]]},1,0]}},
    missingStockCode:{$sum:{$cond:[{$in:["$StockCode",[null,""]]},1,0]}},
    missingDescription:{$sum:{$cond:[{$in:["$Description",[null,""]]},1,0]}},
    missingQuantity:{$sum:{$cond:[{$eq:["$Quantity",null]},1,0]}},
    missingUnitPrice:{$sum:{$cond:[{$eq:["$UnitPrice",null]},1,0]}},
    missingCountry:{$sum:{$cond:[{$in:["$Country",[null,""]]},1,0]}}
  }}
]);

// 3. Exact duplicate transaction-line check
db.Online_Retail.aggregate([
  {$group:{_id:{
    InvoiceNo:"$InvoiceNo", StockCode:"$StockCode", Description:"$Description",
    Quantity:"$Quantity", InvoiceDate:"$InvoiceDate", UnitPrice:"$UnitPrice",
    CustomerID:"$CustomerID", Country:"$Country"
  }, count:{$sum:1}}},
  {$match:{count:{$gt:1}}}
]);

// 4. Zero quantity or non-positive unit-price records
db.Online_Retail.find({$or:[{Quantity:0},{UnitPrice:{$lte:0}}]});

// 5. Negative-quantity lines (review as returns/credit adjustments; not automatically errors)
db.Online_Retail.find({Quantity:{$lt:0}});

// 6. Top 10 products by gross line value (positive sales only)
db.Online_Retail.aggregate([
  {$match:{Quantity:{$gt:0},UnitPrice:{$gt:0},InvoiceNo:{$not:/^C/}}},
  {$group:{_id:"$Description",total_quantity:{$sum:"$Quantity"},
    total_revenue:{$sum:{$multiply:["$Quantity","$UnitPrice"]}}}},
  {$sort:{total_revenue:-1}},{$limit:10}
]);

// 7. Top 10 products by quantity sold
db.Online_Retail.aggregate([
  {$match:{Quantity:{$gt:0},UnitPrice:{$gt:0},InvoiceNo:{$not:/^C/}}},
  {$group:{_id:"$Description",total_quantity_sold:{$sum:"$Quantity"}}},
  {$sort:{total_quantity_sold:-1}},{$limit:10}
]);

// 8. Gross sales value by country
db.Online_Retail.aggregate([
  {$match:{Quantity:{$gt:0},UnitPrice:{$gt:0},InvoiceNo:{$not:/^C/}}},
  {$group:{_id:"$Country",total_revenue:{$sum:{$multiply:["$Quantity","$UnitPrice"]}},
    total_quantity:{$sum:"$Quantity"}}},
  {$sort:{total_revenue:-1}}
]);

// 9. Distinct invoice count by country (orders)
db.Online_Retail.aggregate([
  {$match:{Quantity:{$gt:0},InvoiceNo:{$not:/^C/}}},
  {$group:{_id:"$Country",invoices:{$addToSet:"$InvoiceNo"}}},
  {$project:{total_orders:{$size:"$invoices"}}},
  {$sort:{total_orders:-1}}
]);

// 10. Average order value by country
db.Online_Retail.aggregate([
  {$match:{Quantity:{$gt:0},UnitPrice:{$gt:0},InvoiceNo:{$not:/^C/}}},
  {$group:{_id:{invoice:"$InvoiceNo",country:"$Country"},
    invoice_value:{$sum:{$multiply:["$Quantity","$UnitPrice"]}}}},
  {$group:{_id:"$_id.country",average_order_value:{$avg:"$invoice_value"},
    total_orders:{$sum:1}}},
  {$sort:{average_order_value:-1}}
]);
