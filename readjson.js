const fs = require('fs');

const data = fs.readFileSync('sampledataarray.json', 'utf8');

const jsonData = JSON.parse(data);

console.log(jsonData[0].id);
console.log(jsonData[0].name);
console.log(jsonData[1].username);
console.log(jsonData[1].Password);
console.log(jsonData[1])