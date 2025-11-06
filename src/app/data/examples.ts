export const samplePrompts = [
  "Create a function that reverses a string",
  "Implement a TODO list component in React",
  "Write a python script to download files from URL",
  "Create a REST API Endpoint for user Authentication",
];

export const sampleCode = `// Sample: Fibonacci function
function fibonacci(n){
if(n<=1) return n;
return fibonacci(n-1) + fibonacci(n-2)
}
`;

export const sampleBuggyCode = `function CalculateTotal(items){
let total = 0;
for(let i = 0; i<= items.length; i++){
total += items[i].price;
}
return total;
}`;

export const languages = [
  "Javascript",
  "Python",
  "Java",
  "C#",
  "GOlang",
  "C++",
  "Ruby",
];
