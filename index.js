// --- CONFIGURATION ---
const TOTAL_HOURS = 720; // 30 days
const HALF_LIFE_HOURS = 24; // The half-life for the decay formula
const MANIPULATION_DURATION_HOURS = 72; // Manipulate the last 72 hours

// --- CORE FUNCTIONS ---

/**
 * Generates an array of random prices.
 * @param {number} count - The number of prices to generate.
 * @param {number} min - The minimum price.
 * @param {number} max - The maximum price.
 * @returns {number[]} An array of random prices.
 */
function generateRandomPrices(count, min, max) {
  const prices = [];
  for (let i = 0; i < count; i++) {
    prices.push(Math.random() * (max - min) + min);
  }
  return prices;
}

/**
 * Calculates the final weighted price based on the paper's formula.
 * @param {number[]} prices - An array of 720 hourly prices.
 * @returns {number} The final calculated TWAP.
 */
function calculateFinalPrice(prices) {
  let weightedPriceSum = 0;
  let weightSum = 0;

  for (let i = 0; i < prices.length; i++) {
    const price = prices[i];
    const t = i + 1; // t goes from 1 to 720
    const weight = Math.pow(2, -t / HALF_LIFE_HOURS);

    weightedPriceSum += price * weight;
    weightSum += weight;
  }

  if (weightSum === 0) return 0;

  return weightedPriceSum / weightSum;
}

// --- SCRIPT EXECUTION ---

const basePrices = generateRandomPrices(TOTAL_HOURS, 3.0, 5.0);

// --- SCENARIO 1: CALCULATION WITH COMPLETELY RANDOM PRICES ---
console.log("======================================================");
console.log(" Scenario 1: Final Price with Random Prices (Baseline)");
console.log("======================================================");

console.log("\nSample of the first 5 hourly prices (highest weight):");
for (let i = 0; i < 5; i++) {
  const t = i + 1;
  const weight = Math.pow(2, -t / HALF_LIFE_HOURS);
  console.log(`  Price at Hour ${t}: $${basePrices[i].toFixed(4)} (Weight: ${weight.toFixed(4)})`);
}

console.log("\nSample of the last 5 hourly prices (lowest weight):");
for (let i = TOTAL_HOURS - 5; i < TOTAL_HOURS; i++) {
  const t = i + 1;
  const weight = Math.pow(2, -t / HALF_LIFE_HOURS);
  console.log(`  Price at Hour ${t}: $${basePrices[i].toFixed(4)} (Weight: ${weight.toExponential(4)})`);
}

const finalPriceRandom = calculateFinalPrice(basePrices);

console.log("\n------------------------------------------------------");
console.log(`>>> Final Price per Token (Random): $${finalPriceRandom.toFixed(15)}`);
console.log("------------------------------------------------------\n\n");

// --- SCENARIO 2: SIMULATING A "PUMP" IN THE LAST 72 HOURS ---
console.log("======================================================");
console.log(` Scenario 2: Price with Last ${MANIPULATION_DURATION_HOURS}h Manipulated (Pump)`);
console.log("======================================================");

const pumpedPrices = [...basePrices];
const pumpPrice = 50.0;
const startIndexPump = TOTAL_HOURS - MANIPULATION_DURATION_HOURS;

for (let i = startIndexPump; i < TOTAL_HOURS; i++) {
  pumpedPrices[i] = pumpPrice;
}

console.log(`\nPrices for the last ${MANIPULATION_DURATION_HOURS} hours have been pumped to $${pumpPrice.toFixed(2)}.`);
console.log("Sample of manipulated prices (note the tiny weights):");

// Print the first 3 manipulated prices
for (let i = startIndexPump; i < startIndexPump + 3; i++) {
    const t = i + 1;
    const weight = Math.pow(2, -t / HALF_LIFE_HOURS);
    console.log(`  Price at Hour ${t}: $${pumpedPrices[i].toFixed(4)} (Weight: ${weight.toExponential(4)}) - MANIPULATED`);
}

console.log(`  ...`);

// Print the very last manipulated price
const lastIndex = TOTAL_HOURS - 1;
const last_t = lastIndex + 1;
const last_weight = Math.pow(2, -last_t / HALF_LIFE_HOURS);
console.log(`  Price at Hour ${last_t}: $${pumpedPrices[lastIndex].toFixed(4)} (Weight: ${last_weight.toExponential(4)}) - MANIPULATED`);


const finalPricePumped = calculateFinalPrice(pumpedPrices);

console.log("\n------------------------------------------------------");
console.log(`>>> Final Price per Token (Pumped): $${finalPricePumped.toFixed(15)}`);
console.log("------------------------------------------------------\n\n");

// --- SCENARIO 3: SIMULATING A "DUMP" IN THE LAST 72 HOURS ---
console.log("======================================================");
console.log(` Scenario 3: Price with Last ${MANIPULATION_DURATION_HOURS}h Manipulated (Dump)`);
console.log("======================================================");

const dumpedPrices = [...basePrices];
const dumpPrice = 0.10;
const startIndexDump = TOTAL_HOURS - MANIPULATION_DURATION_HOURS;

for (let i = startIndexDump; i < TOTAL_HOURS; i++) {
  dumpedPrices[i] = dumpPrice;
}

console.log(`\nPrices for the last ${MANIPULATION_DURATION_HOURS} hours have been dumped to $${dumpPrice.toFixed(2)}.`);
console.log("Sample of manipulated prices (note the tiny weights):");

// Print the first 3 manipulated prices
for (let i = startIndexDump; i < startIndexDump + 3; i++) {
    const t = i + 1;
    const weight = Math.pow(2, -t / HALF_LIFE_HOURS);
    console.log(`  Price at Hour ${t}: $${dumpedPrices[i].toFixed(4)} (Weight: ${weight.toExponential(4)}) - MANIPULATED`);
}

console.log(`  ...`);

// Print the very last manipulated price
const lastIndexDump = TOTAL_HOURS - 1;
const last_t_dump = lastIndexDump + 1;
const last_weight_dump = Math.pow(2, -last_t_dump / HALF_LIFE_HOURS);
console.log(`  Price at Hour ${last_t_dump}: $${dumpedPrices[lastIndexDump].toFixed(4)} (Weight: ${last_weight_dump.toExponential(4)}) - MANIPULATED`);

const finalPriceDumped = calculateFinalPrice(dumpedPrices);

console.log("\n------------------------------------------------------");
console.log(`>>> Final Price per Token (Dumped): $${finalPriceDumped.toFixed(15)}`);
console.log("------------------------------------------------------");
console.log("\nCONCLUSION: As shown, even an extreme pump or dump in the final 72 hours has a negligible effect on the final average price. This is because the most recent prices have an exponentially small weight, successfully preventing last-minute manipulation.");