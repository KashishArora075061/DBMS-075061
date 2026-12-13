// ONLINE RETAIL — DATA QUALITY AND RETURNS CHECKS
// Database: Online_Retail_Assignment | Collection: Online_Retail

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
