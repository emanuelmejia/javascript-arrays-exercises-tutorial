let arr = [4,5,734,43,45];

//*****************
// Your code here
// you need to loop 10 times, for example, using a for loop
//*****************
for(let number = 1; number <=10; number++) {
    // Print the number
    let randNumber = Math.floor(Math.random() * number * 100);
    arr.push(randNumber)
}  



console.log(arr);
