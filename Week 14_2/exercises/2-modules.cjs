const student = require('./student.cjs');
const greet = require('./greet.cjs');

console.log(greet(student.name));
console.log(student.describe());

console.log(
  'student exports:',
  Object.keys(student).join(', ')
);

console.log(
  'greet is a function:',
  typeof greet === 'function'
);
