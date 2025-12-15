const readline = require('readline');

// Create readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Function to perform calculations
function calculate(num1, operator, num2) {
  switch (operator) {
    case '+':
      return num1 + num2;
    case '-':
      return num1 - num2;
    case '*':
      return num1 * num2;
    case '/':
      if (num2 === 0) {
        throw new Error('Division by zero is not allowed');
      }
      return num1 / num2;
    case '%':
      return num1 % num2;
    case '**':
      return num1 ** num2;
    default:
      throw new Error('Invalid operator');
  }
}

// Function to start the calculator
function startCalculator() {
  console.log('\n=== Simple Calculator ===');
  console.log('Supported operations: +, -, *, /, %, ** (exponent)');
  console.log('Example: 5 + 3, 10 / 2, 2 ** 3');
  console.log('Type "exit" to quit\n');

  askForCalculation();
}

// Function to ask for calculation input
function askForCalculation() {
  rl.question('Enter calculation (e.g., 5 + 3): ', (input) => {
    // Check if user wants to exit
    if (input.toLowerCase() === 'exit') {
      console.log('Goodbye!');
      rl.close();
      return;
    }

    try {
      // Parse the input
      const parts = input.split(' ');
      
      if (parts.length < 3) {
        console.log('Error: Please enter in format: number operator number');
        console.log('Example: 5 + 3\n');
        askForCalculation();
        return;
      }

      // Extract numbers and operator
      const num1 = parseFloat(parts[0]);
      const operator = parts[1];
      const num2 = parseFloat(parts.slice(2).join(' ')); // Handle multi-word numbers

      // Validate input
      if (isNaN(num1) || isNaN(num2)) {
        console.log('Error: Please enter valid numbers\n');
        askForCalculation();
        return;
      }

      // Calculate and display result
      const result = calculate(num1, operator, num2);
      console.log(`Result: ${num1} ${operator} ${num2} = ${result}\n`);

    } catch (error) {
      console.log(`Error: ${error.message}\n`);
    }

    // Ask for next calculation
    askForCalculation();
  });
}

// Function to handle graceful exit
rl.on('close', () => {
  console.log('\nCalculator closed');
  process.exit(0);
});

// Start the calculator
startCalculator();