let arr = [45,67,87,23,5,32,60];

let invArr = []
let counter = 0
// Your code here
for(let i = arr.length - 1 ; i >= 0; i = i - 1)
{
	invArr[counter] = arr[i];
    counter = counter + 1
}

console.log(invArr)
