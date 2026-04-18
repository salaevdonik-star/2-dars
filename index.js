// 1-masala

// const { add, subtract } = require('./math');

// console.log(add(5, 5));      
// console.log(subtract(10, 3)); 

// 2-masala
// const fs = require('fs');

// fs.writeFileSync('salom.txt', 'Salom, dunyo!');

// const data = fs.readFileSync('salom.txt', 'utf8');

// console.log(data);

// 3-masala
// const fs = require('fs');

// let nums = [];
// for (let i = 0; i < 10; i++) {
//     nums.push(Math.floor(Math.random() * 100));
// }
// console.log("Yaratilgan sonlar:", nums);

// let myBuffer = Buffer.from(JSON.stringify(nums));

// fs.writeFileSync('data.txt', myBuffer);
// console.log("Buffer faylga yozildi.");

// let newBuffer = fs.readFileSync('data.txt');

// let result = newBuffer.toString();
// console.log("Fayldan o'qilgan matn:", result);

// 4-masala
// const fs = require('fs');

// function createProjectStructure() {
//     if (!fs.existsSync('html')) fs.mkdirSync('html');
//     if (!fs.existsSync('static')) fs.mkdirSync('static');

//     fs.writeFileSync('html/index.html', '');
//     fs.writeFileSync('static/script.js', '');
//     fs.writeFileSync('static/script.ts', '');
//     fs.writeFileSync('static/style.css', '');
//     fs.writeFileSync('go.mod', '');
//     fs.writeFileSync('go.sum', '');
//     fs.writeFileSync('main.go', '');
//     fs.writeFileSync('README.md', '# Mening Loyiham');
//     fs.writeFileSync('tsconfig.json', '{}');

//     console.log("Struktura muvaffaqiyatli yaratildi!");
// }

// createProjectStructure();