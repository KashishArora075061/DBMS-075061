// ONLINE RETAIL — BUSINESS PROBLEM 2 — COUNTRY PERFORMANCE
// Database: Online_Retail_Assignment | Collection: Online_Retail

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
