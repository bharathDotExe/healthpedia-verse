const fs = require('fs');
const path = require('path');

const docsDir = path.join(__dirname, 'documentation');
const outputFile = path.join(__dirname, 'HealthPedia-Verse_Complete_Documentation.md');

// Define the order of files explicitly or read and sort
const files = [
    '01_Part1.md',
    '02_Part2.md',
    '03_Part3.md',
    '04_Part4.md',
    '05_Part5.md',
    '06_Part6.md'
];

let finalMarkdown = '';

files.forEach(file => {
    const filePath = path.join(docsDir, file);
    if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, 'utf-8');
        finalMarkdown += content + '\n\n';
    }
});

fs.writeFileSync(outputFile, finalMarkdown, 'utf-8');
console.log(`Successfully compiled documentation to ${outputFile}`);
