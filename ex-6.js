// Exercise #6: Reverse the String
let companyName = "TechUp Thailand";
let reversedCompanyName = "";

// Start coding here
for (let name = companyName.length -1; name>=0; name--){
    reversedCompanyName = reversedCompanyName + companyName[name];
}
console.log(reversedCompanyName);
