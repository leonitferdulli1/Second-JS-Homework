// 1. Write a function `isSame(a, b)` that returns true if the two values are equal.
function isSame(a, b) {
  if (a === b) {
    return "True";
  } else {
    return "False";
  }
}

const theNumbers = isSame(2, 2);
console.log(theNumbers);

// 2. Write a function `isEmptyString(str)` that returns true if the string is empty.
function isEmptyString(str) {
  if (str === "") {
    return "True";
  } else {
    return "False";
  }
}

const theString = isEmptyString("");
console.log(theString);

// 3. Write a function `startsWithA(word)` that returns true if the word starts with "A" or "a".
function startsWithA(word) {
  if (word[0] === "A" || word[0] === "a") {
    return "True";
  } else {
    return "False";
  }
}

const theWord = startsWithA("Arra");
console.log(theWord);

// 4. Write a function `endsWithS(word)` that returns true if the word ends with "s".
function endsWithS(word) {
  if (word[word.length - 1] === "S" || word[word.length - 1] === "s") {
    return "True";
  } else {
    return "False";
  }
}

const theSWord = endsWithS("appleS");
console.log(theSWord);

// 5. Write a function `isPasswordLongEnough(password)` that returns true if the password has at least 8 characters.
function isPasswordLongEnough(password) {
  if (password.length >= 8) {
    return "True";
  } else {
    return "Password is not long enough!";
  }
}

const tryPassword = isPasswordLongEnough("Pineapple");
console.log(tryPassword);

// 6. Create an array with 3 numbers and print the first element.
const numArray = [4, 16, 22];
console.log("The first number is:", numArray[0]);

// 7. Create an array with 4 numbers and print the last element.
const fourNumberArray = [16, 24, 10, 22];
const lastNumber = fourNumberArray.length - 1;
console.log("The last number is:", fourNumberArray[lastNumber]);

// 8. Create an array with 3 names and print the second name.
const threeNameArray = ["Anna", "John", "Hank"];
console.log("The second name is:", threeNameArray[1]);

// 9. Create an array with 5 numbers and print the sum of the first two elements.
const fiveNumberArray = [18, 222, 81, 9, 266];
console.log(
  "The sum of the first two numbers is:",
  fiveNumberArray[0] + fiveNumberArray[1],
);

// 10. Create an array with 3 numbers and print the sum of all three elements.
const threeNumberArray = [26, 242, 322];
console.log(
  "The total sum is:",
  threeNumberArray[0] + threeNumberArray[1] + threeNumberArray[2],
);

// 11. Create an array with 3 numbers and print the product of the first and third elements.
const otherThreeNumberArray = [26, 42, 33];
const threeNumberSum = otherThreeNumberArray[0] + otherThreeNumberArray[2];
console.log("The sum of the first and last numbers are", threeNumberSum);

// 12. Create an array with 3 words and print the first and last word.
const threeWordArray = ["Planet", "Weird", "Coffee"];
const threeWordPrint = threeWordArray[0] + " " + threeWordArray[2];
console.log("The first and last words are:", threeWordPrint);
