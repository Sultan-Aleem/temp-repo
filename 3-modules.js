// CommonJS, every file is module (by Default)
// Modules - Encapsulated code (only share minimum)

const name = require("./4-module1");
const sayHi = require("./5-utils");
const data = require("./6-alternate-flavour");

require("./7-mind-granade");
console.log(data);
sayHi(name.john);
console.log(name);
// sayHi(john);
// sayHi(peter);
