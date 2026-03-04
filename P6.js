//for given array with marks of students = [85,97,44,37,76,60]. Find the average marks of the entire class.
let markss = [85,97,44,37,76,60];
let summ= 0;
for(let val of markss){
    summ+=val;
}
let avg = summ/markss.length;
console.log('avg marks of the class = ', avg);