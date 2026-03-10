console.log(studName);
var studName = "mani";
console.log("student",studName);
try{
    console.log(totalMarks);
}catch(err){
    console.log("TDZ error",err.message);
}
let totalMarks = 0;
const s1 = 80;
const s2 = 30;
const s3 = 90;

let avg;
{
    let tot = s1 + s3 + s2;
    avg = tot/3;
}
console.log("average",avg);
if(avg >= 80){
    let grade = "A";
    console.log("Grade",grade);
}else if(avg >= 60){
    let grade = "B";
    console.log("Grade",grade);
}else{
    let grade = "c";
    console.log("grade :",grade);
}
