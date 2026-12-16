const fibonacci = function(num) {
if(typeof num  !== 'number' || Number.isNaN(num)|| num <= 0) {
    return "OOPS";
}
let a = 1;
let b = 0;

for(let i = 2; i <= num; i++) {
    let temp = a + b;
    a = b;
    b = temp;
}
return b === num;
};

// Do not edit below this line
module.exports = fibonacci;
