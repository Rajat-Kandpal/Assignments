                                                /* Assignment and Task for JAVASCRIPT */



// 1. Write a program that determines whether a given number is positive or negative.

let num = -15;

if (num > 0) {
  console.log(num + " is Positive");
} else if (num < 0) {
  console.log(num + " is Negative");
} else {
  console.log("Number is Zero");
}



// 2. Write a program that checks if a number is even or odd.

let val = 17;

if (val % 2 === 0) {
  console.log(val + " is Even");
} else {
  console.log(val + " is Odd");
}


// 3. Write a program to determine the greater of two numbers.

let num1 = 45;
let num2 = 78;

if (num1 > num2) {
  console.log(num1 + " is greater than " + num2);
} else if (num2 > num1) {
  console.log(num2 + " is greater than " + num1);
} else {
  console.log("Both numbers are equal");
}


// 4. Write a program that transforms a numerical grade to a letter grade (e.g., grade 10 should display “A”).

let score = 85;
let letterGrade;

if (score >= 90) {
  letterGrade = "A";
} else if (score >= 80) {
  letterGrade = "B";
} else if (score >= 70) {
  letterGrade = "C";
} else if (score >= 60) {
  letterGrade = "D";
} else {
  letterGrade = "F";
}

console.log("Grade: " + letterGrade);


// 5. - Write a program that calculates the ticket price based on age with the following conditions:
//     - Age below 12 → ticket price = 5
//     - Age below 18 → ticket price = 10
//     - Age below 60 → ticket price = 20
//     - Age over 60 → ticket price = 15

let visitorAge = 25;
let ticketPrice;

if (visitorAge < 12) {
  ticketPrice = 5;
} else if (visitorAge < 18) {
  ticketPrice = 10;
} else if (visitorAge < 60) {
  ticketPrice = 20;
} else {
  ticketPrice = 15;
}

console.log("Ticket Price: $" + ticketPrice);




// 6. Write a program that determines if a year is a leap year.

let checkYear = 2024;

if ((checkYear % 4 === 0 && checkYear % 100 !== 0) || (checkYear % 400 === 0)) {
  console.log(checkYear + " is a Leap Year");
} else {
  console.log(checkYear + " is not a Leap Year");
}


// 7. - Write a program that calculates a discount based on the purchase amount.
//     - Prices ≥ 100 → discount = 20
//     - Prices ≥ 50 → discount = 10
//     - Otherwise → discount = 0

let purchaseAmount = 120;
let discountPercent;

if (purchaseAmount >= 100) {
  discountPercent = 20;
} else if (purchaseAmount >= 50) {
  discountPercent = 10;
} else {
  discountPercent = 0;
}

console.log("Discount: " + discountPercent + "%");


// 8. Write a program that greets the user based on the time of day. Display “Good morning”, “Good afternoon”, or “Good evening” depending on when the code runs.

let currentHour = new Date().getHours();
let greetingMessage;

if (currentHour >= 5 && currentHour < 12) {
  greetingMessage = "Good morning";
} else if (currentHour >= 12 && currentHour < 17) {
  greetingMessage = "Good afternoon";
} else {
  greetingMessage = "Good evening";
}

console.log(greetingMessage);


// 9. Write a program that calculates the Body Mass Index (BMI) and categorizes it.
//     Formula: BMI = weight / (height * height)

let weightKg = 70;
let heightMeters = 1.75;

let bmi = weightKg / (heightMeters * heightMeters);
let category;

if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi >= 18.5 && bmi <= 24.9) {
  category = "Normal weight";
} else if (bmi >= 25 && bmi <= 29.9) {
  category = "Overweight";
} else {
  category = "Obese";
}

console.log("BMI: " + bmi.toFixed(2) + " (" + category + ")");

// 10.Write a simple number guessing game. Provide a secret number and a guess. Based on those numbers, give players clues if their guess is higher, lower, or correct.

let secretNumber = 42;
let playerGuess = 35;

if (playerGuess > secretNumber) {
  console.log("Too high! Try a lower number.");
} else if (playerGuess < secretNumber) {
  console.log("Too low! Try a higher number.");
} else {
  console.log("Correct guess! You won.");
}


// 11. How can you check if a variable’s value makes someone an adult or a minor with If Else?

let userAge = 17;

if (userAge >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}





                                            /* Ternary Operator Conversion Exercises */

// Exercise 1: Pass ya Fail

let marks = 65;
let result = marks >= 40 ? "Pass" : "Fail";
console.log(result);


// Exercise 2: Even ya Odd Number

let number = 7;
let type = number % 2 === 0 ? "Even" : "Odd";
console.log(type);



// Exercise 3: Driving License Eligibility

let age = 19;
let message = age >= 18 ? "Eligible to drive" : "Not eligible to drive";
console.log(message);


// Exercise 4: Discount Checker

let totalAmount = 1200;
let discount = totalAmount > 1000 ? 200 : 0;
console.log(discount);


// Exercise 5: Day Time Greeting

let hour = 11;
let greeting = hour < 12 ? "Good Morning" : "Good Day";
console.log(greeting);


// Exercise 6: Game Score High Alert

let scoreVal = 95;
let isHighScore = scoreVal > 90 ? true : false;
console.log(isHighScore);


// Exercise 7: Weather Advice

let isRaining = true;
let action = isRaining ? "Take an umbrella" : "Enjoy the sun";
console.log(action);


// Exercise 8: Speed Limit Warning

let currentSpeed = 85;
let statusspeed = currentSpeed > 80 ? "Over-speeding!" : "Normal speed";
console.log(statusspeed);


// Exercise 9: Login Check

let isLoggedIn = false;
let buttonText = isLoggedIn ? "Logout" : "Login";
console.log(buttonText);


// Exercise 10: Bigger Number Finder
let a = 15;
let b = 25;
let max = a > b ? a : b;
console.log(max);





                                              /* String Questions and Solution */


// Q1. Palindrome Checker

let originalStr = "madam";
let reversedStr = originalStr.split("").reverse().join("");

if (originalStr === reversedStr) {
  console.log(originalStr + " is a Palindrome");
} else {
  console.log(originalStr + " is not a Palindrome");
}


// Q2. Reverse a String

let inputWord = "JavaScript";
let outputWord = inputWord.split("").reverse().join("");
console.log(outputWord);


// Q3. Check if Two Strings are Anagrams

let str1 = "listen";
let str2 = "silent";

let cleanStr1 = str1.toLowerCase().split("").sort().join("");
let cleanStr2 = str2.toLowerCase().split("").sort().join("");

if (cleanStr1 === cleanStr2) {
  console.log("Strings are Anagrams");
} else {
  console.log("Strings are not Anagrams");
}


// Q4. Longest Word in a String

let sentence = "I love developing web applications";
let wordsArray = sentence.split(" ");
let longest = wordsArray[0];

for (let i = 1; i < wordsArray.length; i++) {
  if (wordsArray[i].length > longest.length) {
    longest = wordsArray[i];
  }
}

console.log("Longest word: " + longest);


// Q5. Count Number of Words

let myText = "Learning full stack development is fun";
let trimmedText = myText.trim();
let totalWords = trimmedText === "" ? 0 : trimmedText.split(/\s+/).length;
console.log("Total words: " + totalWords);


// Q6. Capitalize First Letter of Each Word

let titleCaseInput = "react and nodejs mastery";
let words = titleCaseInput.split(" ");

for (let i = 0; i < words.length; i++) {
  words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
}

let titleCaseOutput = words.join(" ");
console.log(titleCaseOutput);


// Q7. Count Number of Vowels

let testSentence = "Full Stack Web Developer";
let vowelsCount = 0;
let validVowels = "aeiouAEIOU";

for (let i = 0; i < testSentence.length; i++) {
  if (validVowels.includes(testSentence[i])) {
    vowelsCount++;
  }
}

console.log("Vowel count: " + vowelsCount);


// Q8. Count Substring Occurrences

let mainText = "cat and dog, a cat is cute, feed the cat";
let subPattern = "cat";

let occurrences = mainText.split(subPattern).length - 1;
console.log("Occurrences: " + occurrences);


// Q9. String Compression (Run Length Encoding)

function compressString(str) {
  let result = "";
  let count = 1;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) {
      count++;
    } else {
      result += str[i] + count;
      count = 1;
    }
  }
  return result;
}

let sampleData = "aaabbbccc";
console.log(compressString(sampleData));


// Q10. Count Occurrences of Each Letter

let lettersInput = "engineering";
let frequency = {};

for (let i = 0; i < lettersInput.length; i++) {
  let char = lettersInput[i];
  if (frequency[char]) {
    frequency[char]++;
  } else {
    frequency[char] = 1;
  }
}

console.log(frequency);


// Q11. Check Character Position

let searchStr = "Frontend";
let targetChar = "t";

let index = searchStr.indexOf(targetChar);
console.log("Index: " + index);


// Q12. Check String Ending

function checkEnding(str, target) {
  
  return str.endsWith(target);
}

console.log(checkEnding("JavaScript", "Script"));
console.log(checkEndingManual("JavaScript", "Script"));


// Q13. Replace Specific Word

function replaceWord(originalString, targetWord, newWord) {
  return originalString.split(targetWord).join(newWord);
}

let originalParagraph = "Delhi is very hot. Delhi has nice food.";
let updatedParagraph = replaceWord(originalParagraph, "Delhi", "New Delhi");
console.log(updatedParagraph);


// Q14. Remove Whitespace

let rawInput = "   hello world   ";
let cleanedInput = rawInput.trim();
console.log("'" + cleanedInput + "'");


// Q15. Extract Substring (First N Characters)

function extractFirstN(str, n) {
  return str.slice(0, n);
}

let sampleWord = "Developer";
console.log(extractFirstN(sampleWord, 4));


// Q16. Mask Last Digits

function maskString(str) {
  let visiblePart = str.slice(-4);
  let maskedPart = "#".repeat(str.length - 4);
  return maskedPart + visiblePart;
}

let cardNumber = "1234567890123456";
console.log(maskString(cardNumber));


// Q17. Check Substring Presence (Case-Insensitive)

function containsWord(sentence, word) {
  return sentence.toLowerCase().includes(word.toLowerCase());
}

let doc = "Welcome to MongoDB tutorial";
console.log(containsWord(doc, "mongodb"));


// Q18. Remove All Occurrences of a Specific Character

function removeChar(str, char) {
  return str.split(char).join("");
}

let fruit = "banana";
console.log(removeChar(fruit, "a"));


// Q19. Repeat a String

function repeatString(str, count) {
  return str.repeat(count);
}

let greet = "Hi";
console.log(repeatString(greet, 3));


// Q20. Convert Case (Toggle Case)

let toggleText = "Hello World";
let toggledOutput = "";

for (let i = 0; i < toggleText.length; i++) {
  let ch = toggleText[i];
  if (ch === ch.toUpperCase()) {
    toggledOutput += ch.toLowerCase();
  } else {
    toggledOutput += ch.toUpperCase();
  }
}

console.log(toggledOutput);




                                                  /* Function Question */

// Q20. Simple Square Calculator

function square(number) {
  return number * number;
}

let myNumber = 8;
console.log(square(myNumber));


// Q21. Temperature Converter

function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

function fahrenheitToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

let tempInC = 37;
let tempInF = 98.6;

console.log(tempInC + "°C = " + celsiusToFahrenheit(tempInC) + "°F");
console.log(tempInF + "°F = " + fahrenheitToCelsius(tempInF).toFixed(1) + "°C");


// Q22. Shopping Cart Tax & Total Calculator

function calculateTotal(price, quantity, taxRate) {
  let subtotal = price * quantity;
  let taxAmount = subtotal * (taxRate / 100);
  return subtotal + taxAmount;
}

let itemPrice = 10;
let qty = 2;
let tax = 5;

console.log("Total: $" + calculateTotal(itemPrice, qty, tax));


// Q23. Grade Assigner Function

function getGrade(score) {
  if (score >= 90 && score <= 100) return "A";
  if (score >= 80 && score < 90) return "B";
  if (score >= 70 && score < 80) return "C";
  if (score >= 60 && score < 70) return "D";
  return "F";
}

let studentScore = 84;
console.log("Assigned Grade: " + getGrade(studentScore));


// Q24. Age in Days Calculator

function calculateAgeInDays(ageInYears) {
  return ageInYears * 365;
}

let currentAge = 21;
console.log("Age in Days: " + calculateAgeInDays(currentAge));


// Q25. Simple Password Validator

function isPasswordValid(password) {
  let isMinLength = password.length >= 8;
  let hasNoSpaces = !password.includes(" ");
  return isMinLength && hasNoSpaces;
}

let testPass1 = "admin1234";
let testPass2 = "pass word";

console.log(testPass1 + " valid? " + isPasswordValid(testPass1));
console.log(testPass2 + " valid? " + isPasswordValid(testPass2));



                                                        /* Array Question */


// 1. Creating Arrays & Accessing Items

const fruits = ["apple", "banana", "orange"];
console.log(fruits[1]); 


// 2. Array Length

const colors = ["red", "blue", "green", "yellow"];
console.log("Total items: " + colors.length);


// 3. Push & Pop

const numbers = [1, 2, 3];
numbers.push(4);
numbers.pop(); 

console.log("Final state:", numbers);


// 4. Shift & Unshift

const animals = ["cat", "dog"];
animals.unshift("elephant"); 
animals.shift();            

console.log("Final state:", animals);


// 5. Finding Index

const scores = [85, 92, 78, 90];
let targetScore = 78;
let scoreIndex = scores.indexOf(targetScore);

console.log("Index of 78: " + scoreIndex);
console.log("Not found index: " + scores.indexOf(999)); 


// 6. Check Inclusion

const items = ["phone", "tablet", "laptop", "watch"];
let checkItem = "laptop";
let isPresent = items.includes(checkItem);

console.log("Exists: " + isPresent); 


// 7. Array to String

const wordsList = ["JavaScript", "is", "awesome"];
let completeSentence = wordsList.join(" ");
console.log(completeSentence);


// 8. Iterating with forEach

const prices = [10, 20, 30];
prices.forEach(function(price) {
  console.log(price + 5);
});


// 9. Transforming with map

const nums = [1, 2, 3, 4, 5];
const squaredNums = nums.map(function(n) {
  return n * n;
});

console.log(squaredNums);


// 10. Filtering with filter

const ages = [12, 18, 25, 8, 30, 15];
const eligibleVoters = ages.filter(function(age) {
  return age >= 18;
});

console.log(eligibleVoters);


// 11. Finding an Element with find

const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

const foundUser = users.find(function(user) {
  return user.id === 2;
});

console.log(foundUser);


// 12. Slicing vs Splicing

const letters = ["a", "b", "c", "d"];


const middleElements = letters.slice(1, 3);
console.log("Extracted:", middleElements); 
console.log("Original untouched:", letters);
letters.splice(2, 1);
console.log("Array after removing 'c':", letters);


// 13. Sorting Numbers Ascending

const points = [40, 100, 1, 5, 25, 10];
points.sort(function(a, b) {
  return a - b;
});

console.log(points);


// 14. Merging Arrays

const ay = [1, 2];
const by = [3, 4];


const mergedConcat = ay.concat(by);
console.log("Merged with concat:", mergedConcat);


const mergedSpread = [...ay, ...by];
console.log("Merged with spread:", mergedSpread);


// 15. Reducing Data with reduce

const expenses = [50, 100, 25, 75];

const totalExpense = expenses.reduce(function(accumulator, current) {
  return accumulator + current;
}, 0);

console.log("Total Expenses: " + totalExpense);


// 16. Flattening Arrays

const nested = [1, [2, [3, 4]], 5];
const flattened = nested.flat(2);
console.log(flattened);


// 17. Checking Conditions (every and some)

const numberGroup = [2, 4, 6, 8, 9];
let areAllEven = numberGroup.every(function(n) {
  return n % 2 === 0;
});
console.log("Are all even? " + areAllEven);

let hasOdd = numberGroup.some(function(n) {
  return n % 2 !== 0;
});
console.log("Is at least one odd? " + hasOdd); 


// 18. Removing Duplicates

function removeDuplicates(arr) {
  return [...new Set(arr)];
}

const duplicateArr = [1, 2, 2, 3, 4, 4, 5];
console.log(removeDuplicates(duplicateArr));


// 19. Grouping / Transforming Data with reduce

const inventory = [
  { name: "apple", type: "fruit" },
  { name: "carrot", type: "vegetable" },
  { name: "banana", type: "fruit" }
];

const countsByType = inventory.reduce(function(acc, item) {
  acc[item.type] = (acc[item.type] || 0) + 1;
  return acc;
}, {});

console.log(countsByType);


// 20. Custom Array Search Algorithm (twoSum)

function twoSum(nums, target) {
  let seenMap = new Map();

  for (let i = 0; i < nums.length; i++) {
    let complement = target - nums[i];
    if (seenMap.has(complement)) {
      return [seenMap.get(complement), i];
    }
    seenMap.set(nums[i], i);
  }
  return [];
}

let numbersList = [2, 7, 11, 15];
let targetVal = 9;
console.log(twoSum(numbersList, targetVal)); 



/*Object Question */

// 1. Creating Objects & Property Access

const car = {
  make: "Toyota",
  model: "Corolla",
  year: 2020
};

console.log(car.model);     
console.log(car["year"]); 


// 2. Adding & Updating Properties

const student = { name: "Alex", grade: 10 };

student.subject = "Math"; 
student.grade = 11;       

console.log(student); 


// 3. Deleting Properties

const product = { id: 101, name: "Laptop", price: 999, inStock: true };

delete product.inStock;
console.log(product);


// 4. Checking Property Existence

const user = { name: "Sam", age: 25 };

console.log("email" in user);                 
console.log(user.hasOwnProperty("name"));   


// 5. Counting Own Properties

const book = { title: "1984", author: "George Orwell", pages: 328 };

const keysArray = Object.keys(book);
console.log("Keys:", keysArray);
console.log("Total property count:", keysArray.length);


// 6. Nested Objects — Reading Deep Properties

const deepProfile = {
  id: 42,
  profile: {
    firstName: "Sarah",
    lastName: "Connor",
    contact: {
      email: "sarah@test.com",
      city: "Los Angeles"
    }
  }
};

console.log("Email: " + deepProfile.profile.contact.email);
console.log("City: " + deepProfile.profile.contact.city);


// 7. Property Shorthand & Object Methods

const personName = "John";
const personAge = 30;

const person = {
  personName,
  personAge,
  sayHello() {
    console.log("Hello, my name is " + this.personName + "!");
  }
};

person.sayHello();


// 8. Iterating Over Object Properties

const scoresRecord = { Math: 90, Science: 85, History: 88 };

for (let subject in scoresRecord) {
  if (scoresRecord.hasOwnProperty(subject)) {
    console.log(subject + ": " + scoresRecord[subject]);
  }
}


// 9. Transforming Object Values

const itemPrices = { apple: 1.5, banana: 0.8, orange: 1.2 };

const doubledPrices = {};
for (let key of Object.keys(itemPrices)) {
  doubledPrices[key] = itemPrices[key] * 2;
}

console.log(doubledPrices);


// 10. Shallow Copying Objects

const original = { a: 1, b: 2 };

const copy1 = Object.assign({}, original);
const copy2 = { ...original };

copy1.a = 99;

console.log("Original a:", original.a); 
console.log("Copy1 a:", copy1.a); 


// 11. Nested Objects — Immutable Updates

const userProfile = {
  name: "David",
  settings: {
    theme: "dark",
    notifications: true
  }
};

const updatedProfile = {
  ...userProfile,
  settings: {
    ...userProfile.settings,
    theme: "light"
  }
};

console.log("Original Theme:", userProfile.settings.theme);    
console.log("Updated Theme:", updatedProfile.settings.theme); 
console.log("Notifications kept:", updatedProfile.settings.notifications);


// 12. Object Destructuring

const employee = { id: 501, name: "Emily", department: "Engineering" };

const { name: employeeName, department: dept, salary = 0 } = employee;

console.log(employeeName);
console.log(dept);
console.log(salary);


// 13. Basic Constructor Function


function Rectangle(width, height) {
  this.width = width;
  this.height = height;
  this.getArea = function() {
    return this.width * this.height;
  };
}

const rectA = new Rectangle(10, 5);
const rectB = new Rectangle(20, 4);

console.log("Area A:", rectA.getArea());
console.log("Area B:", rectB.getArea());


// 14. Instance & Prototype Inspection

function Animal(type) {
  this.type = type;
}

const dog = new Animal("Dog");

console.log(dog instanceof Animal); 
console.log(Object.getPrototypeOf(dog) === Animal.prototype); 


// 15. Prototype Method Sharing

function RectangleRefactored(width, height) {
  this.width = width;
  this.height = height;
}

RectangleRefactored.prototype.getArea = function() {
  return this.width * this.height;
};

RectangleRefactored.prototype.getPerimeter = function() {
  return 2 * (this.width + this.height);
};

const r1 = new RectangleRefactored(10, 5);
console.log("Area:", r1.getArea());
console.log("Perimeter:", r1.getPerimeter());


// 16. Object Immutability (freeze vs seal)



const frozenConfig = { host: "localhost", port: 8080 };
Object.freeze(frozenConfig);

frozenConfig.port = 3000;  
frozenConfig.debug = true; 
delete frozenConfig.host;  
console.log("Frozen:", frozenConfig); 


const sealedConfig = { host: "localhost", port: 8080 };
Object.seal(sealedConfig);

sealedConfig.port = 3000; 
sealedConfig.debug = true; 
delete sealedConfig.host;  
console.log("Sealed:", sealedConfig);


// 17. Encapsulation with Factory Functions

function createBankAccount(initialBalance) {
  let balance = initialBalance; // Private variable via closure

  return {
    deposit(amount) {
      if (amount > 0) {
        balance += amount;
        console.log("Deposited: $" + amount);
      }
    },
    withdraw(amount) {
      if (amount <= balance) {
        balance -= amount;
        console.log("Withdrawn: $" + amount);
      } else {
        console.log("Insufficient balance!");
      }
    },
    getBalance() {
      return balance;
    }
  };
}

const myAccount = createBankAccount(500);
myAccount.deposit(200);
myAccount.withdraw(100);
console.log("Current Balance:", myAccount.getBalance());
console.log(myAccount.balance); 


// 18. Safe Nested Property Accessor

function getNestedValue(obj, path) {
  let keys = path.split(".");
  let current = obj;

  for (let i = 0; i < keys.length; i++) {
    if (current === null || current === undefined) {
      return undefined;
    }
    current = current[keys[i]];
  }

  return current;
}

const testData = {
  user: {
    profile: {
      email: "user@domain.com"
    }
  }
};

console.log(getNestedValue(testData, "user.profile.email"));
console.log(getNestedValue(testData, "user.profile.age")); 


// 19. Inverting Keys and Values

function invertObject(obj) {
  let inverted = {};
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      inverted[obj[key]] = key;
    }
  }
  return inverted;
}

const sampleMap = { a: "x", b: "y" };
console.log(invertObject(sampleMap)); 


// 20. Custom Object Difference Detector

function getObjectDiff(obj1, obj2) {
  let diff = {};

  for (let key in obj2) {
    if (obj2.hasOwnProperty(key)) {
      if (!obj1.hasOwnProperty(key) || obj1[key] !== obj2[key]) {
        diff[key] = obj2[key];
      }
    }
  }

  return diff;
}

const objectA = { a: 1, b: 2 };
const objectB = { a: 1, b: 99, c: 3 };

console.log(getObjectDiff(objectA, objectB));