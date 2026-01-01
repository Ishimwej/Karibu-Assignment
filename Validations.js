// Project Author:HISHAMUNDA Jean de Dieu
// Course: JavaScript
// Project: K Business Systems

// Part A: Variable Declaration & Type Checking

// Project Author:HISHAMUNDA Jean de Dieu

const companyName = "KARIBU"; 
// const because company name should never change

const minimumTonnage = 1000; 
// const because minimum requirement is fixed

let isOperational = true; 
// let because operational status can change

let managerName; 
// let because value will be assigned later

const closedBranches = null; 
// const because null is intentional and fixed

console.log(typeof companyName);
console.log(typeof minimumTonnage);
console.log(typeof isOperational);
console.log(typeof managerName);
console.log(typeof closedBranches);


// Part B: String Manipulation & Validation

let dealerNameInput = " MWANA MBOKA";

// Remove spaces
let trimmedName = dealerNameInput.trim();

// Convert to Title Case
let cleanDealerName = trimmedName
  .toLowerCase()
  .split(" ")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

console.log(`Cleaned Dealer Name: ${cleanDealerName}`);

// Validation
if (cleanDealerName.length >= 2 && cleanDealerName !== "") {
  console.log("Valid dealer name");
} else {
  console.log("Invalid dealer name");
}


  // Part C: Conditional Logic & Business Rules


let userRole = "Sales Agent";
let procurementTonnage = 1500;
let produceType = "Beans";
let costInUgx = "50000";

let costNumber = Number(costInUgx);

if (userRole === "Sales Agent") {
  console.log("Error: Sales Agents are not allowed to record procurement");
} else if (procurementTonnage < 1000) {
  console.log("Error: Minimum tonnage is 1000kg");
} else if (costNumber < 10000) {
  console.log("Error: Cost must be at least 5 digits");
} else {
  console.log("Procurement record accepted");
}

// AND operator check
if (procurementTonnage >= 1000 && costNumber >= 10000) {
  console.log("Procurement record valid");
} else {
  console.log("Procurement record invalid");
}


// Part D: Arrays & Produce Management

let kglProduce = ["Beans", "Grain Maize", "Cow peas", "G-nuts", "Soybeans"];

kglProduce.push("Green Peas");
kglProduce.shift();

console.log(kglProduce.includes("G-nuts"));
console.log(kglProduce);
console.log("Length:", kglProduce.length);

let branch2Produce = ["Maize", "Beans"];
let allProduce = kglProduce.concat(branch2Produce);

console.log(allProduce); 