// Exercise #1: Decrease the Student Scores
let scores = [89, 70, 60, 50, 100, 71];

// Start coding here
//เปลี่ยนค่าใน Array
for(let newScores = 0; newScores < scores.length; newScores++){
    console.log(scores[newScores]-10);
}

//แสดงค่าใน Array ใหม่
let checkScores =[];
for (let checknewScores of scores){
    checkScores.push(checknewScores - 10)
}  
console.log(checkScores);