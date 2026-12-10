const greet = require('./greet.cjs');
const student = require('./student.cjs');

console.log(greet(student.name));
console.log(`Major: ${student.major}`);
