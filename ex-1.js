// Exercise #1: Decrease the Student Scores
let scores = [89, 70, 60, 50, 100, 71];

// Start coding here

const studentScores = [89, 70, 60, 50, 100, 71];

const result = [];

for (let scores of studentScores) {
    
    result.push(score - 10);
}
console.log(result);