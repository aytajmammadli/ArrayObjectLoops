let sum=0;
let a=153;
let num=a;
while (a>0) {
   let b=a%10
    sum+=b*b*b  
    a=Math.floor(a/10);
}
if(sum==num) {
    console.log(`${num} is an armstrong number` );
}

else {
    console.log(`${num} is not an armstrong number`);
}



for (let i=1; i<=10; i++) {
    let a='';
    for (let j=1; j<=10; j++) {
        a+=i*j
    }
    console.log(a);
}



let arr = [203, 19, 2, 13, 196, 86, 35, 77,];
let max=arr[0]
for(i=1; i<arr.length; i++) {
    if(arr[i]>max){
        max=arr[i];
    }
}
console.log("the biggest number in the array",max);



let arr2 = [203, 19, 2, 13, 196, 86, 35, 77];
let num1 = 150;  
let found = false;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] === num) {
        found = true;
        break;  
    }
}
if (found) {
    console.log(`${num} exist in the array`);
} else {
    console.log(`${num}doesnt exist in the array`);
}







