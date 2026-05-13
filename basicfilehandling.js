const fs = require('fs');

fs.readFile('sample.txt', 'utf8', (err, data) => { //utf-8 converts data into readable format;(err, data) is the Callback function executed after reading 
    if (err) {
        console.log(err);
        return; // Stops the execution if there's an error
    }

    console.log(data);
});
fs.writeFile('output.txt', 'Playwright Test Passed', (err) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log('File written successfully');
});