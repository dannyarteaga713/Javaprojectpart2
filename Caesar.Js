// --- PROJECT CAESAR: DYNAMIC SHIFT MODULE ---

// Step 1: Generate a random decimal between 0 and 1
const randomDecimal = Math.random();

// Step 2: Determine the range (3 to 33 inclusive)
const range = 33 - 3 + 1; 

/* 
 * Question 1: Why add 1?
 * Answer: To include both endpoints (3 and 33). Without it, we'd only have 30 
 * possible values instead of 31.
 */

// Step 3: Scale the decimal by our range
const randomInRange = randomDecimal * range;

/* 
 * Question 2: Why multiply?
 * Answer: It scales the 0-1 decimal up to a 0-31 decimal.
 */

// Step 4: Floor the decimal to get a whole integer
const randomInt = Math.floor(randomInRange);

/* 
 * Question 3: Why Math.floor() instead of Math.round()?
 * Answer: Math.floor() provides an equal distribution and ensures we stay 
 * within the 0-30 bounds. Math.round() would just round the number.
 */

// Step 5: Offset the result to start at 3
const shiftValue = randomInt + 3;

/* 
 * Question 4: How does adding 3 help?
 * Answer: It shifts our 0-30 result to 3-33, perfectly hitting our target.
 */

// --- LOGGING FOR REVIEW ---
console.log(`Random Decimal: ${randomDecimal.toFixed(4)}`); //ToFixed 4 we work with 4 decimals.
console.log(`Final Secret Shift Value: ${shiftValue}`);     //show the random number
