// ONLINE RETAIL — BUSINESS PROBLEM 1 — PRODUCT PERFORMANCE
// Database: Online_Retail_Assignment | Collection: Online_Retail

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
