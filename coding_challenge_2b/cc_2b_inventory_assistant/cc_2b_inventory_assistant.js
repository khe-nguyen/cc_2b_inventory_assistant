// Coding Challenge 2b: Inventory Assistant

// Step 1: Create and Initialize Variables
const itemName = "Luxury Perfume";
const unitCost = 90.00;             
let currentStock = 20;              // using let bc stock value can be change
const reorderLevel = 30;            // threshold so has to be fixed -> const
const targetStock = 100;           
const weeklyDemand = 15;            
const supplierLeadTimeWeeks = 2;   

// Step 2: Calculate Inventory Metrics
let weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity;
let stockDeficit = Math.max(0, targetStock - currentStock);
let reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) 
    ? Math.ceil(stockDeficit) 
    : 0;
let estimatedReorderCost = reorderQuantity * unitCost;
let reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks;

// Step 3:  Print to Console
console.log(`
INVENTORY REPORT
================
Item Name               : ${itemName}
Weeks of Cover          : ${weeksOfCover.toFixed(2)}
Reorder Now?            : ${reorderNow}
Recommended Reorder Qty : ${reorderQuantity}
Estimated Cost          : $${estimatedReorderCost.toFixed(2)}
------------------------
`);

console.log("JS file loaded successfully!");