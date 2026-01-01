const { createSalesRecord } = require("./Function");

// Weekly Tonnage Analytics

let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];

let total = weeklyTonnage.reduce((sum, val) => sum + val, 0);
let average = total / weeklyTonnage.length;

console.log(`Total Tonnage: ${total}`);
console.log(`Average Daily Tonnage: ${average}`);


// Credit Sales Count

let salesRecords = [
  createSalesRecord("Beans", 200, "A", 10000),
  createSalesRecord("Maize", 300, "B", 15000),
  createSalesRecord("G-nuts", 100, "C", 20000),
  createSalesRecord("Soybeans", 400, "D", 25000),
  createSalesRecord("Cow peas", 150, "E", 18000),
];

salesRecords[1].isCreditSale = true;
salesRecords[3].isCreditSale = true;

let creditCount = 0;

for (let record of salesRecords) {
  if (!record.isCreditSale) continue;
  creditCount++;
}

console.log(`Total credit sales: ${creditCount}`);


// Inventory Stock Check

let inventory = [
  { name: "Beans", tonnage: 500 },
  { name: "Maize", tonnage: 0 },
  { name: "G-nuts", tonnage: 300 }
];

for (let item of inventory) {
  if (item.tonnage === 0) {
    console.log(`Manager Alert: ${item.name} is out of stock`);
    break;
  }
}


// Higher Order Functions, Sets & Maps


let procurementRecords = [
  { id: 1, dealerName: "1", produceType: "Beans", tonnageInKgs: 1200, costInUgx: 6000000, procurementDate: new Date() },
  { id: 2, dealerName: "2", produceType: "Maize", tonnageInKgs: 800, costInUgx: 3500000, procurementDate: new Date() },
  { id: 3, dealerName: "3", produceType: "G-nuts", tonnageInKgs: 1500, costInUgx: 9000000, procurementDate: new Date() }
];

// map
let withCostPerKg = procurementRecords.map(r => ({
  ...r,
  costPerKg: r.costInUgx / r.tonnageInKgs
}));

// filter
let filtered = procurementRecords.filter(r => r.tonnageInKgs >= 1000);

// reduce
let totalTonnage = procurementRecords.reduce((sum, r) => sum + r.tonnageInKgs, 0);
let totalCost = procurementRecords.reduce((sum, r) => sum + r.costInUgx, 0);

console.log(`Total Tonnage: ${totalTonnage}`);
console.log(`Total Cost: ${totalCost}`);


// Sets & Maps

function getUniqueDealers(records) {
  return [...new Set(records.map(r => r.dealerName))];
}

let authorizedRoles = new Set(["Manager", "Director"]);

function isAuthorizedForProcurement(role) {
  return authorizedRoles.has(role);
}

let kglPriceList = new Map([
  ["Beans", 5500],
  ["Grain Maize", 4800],
  ["Cow peas", 6000],
  ["G-nuts", 7200],
  ["Soybeans", 5800]
]);

function calculateSaleTotal(produceName, tonnage) {
  if (!kglPriceList.has(produceName)) return "Price not found";
  return kglPriceList.get(produceName) * tonnage;
}

let highestPrice = Math.max(...kglPriceList.values());
console.log("Highest Price:", highestPrice)