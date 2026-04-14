let arr = [4,5,734,43,45];

// Your code here, use the push() function and the 2 Math functions
for(let number = 1; number <=2; number++) {
    // Print the number
    let randNumber = Math.floor(Math.random() * number * 300);
    arr.push(randNumber)
}  



console.log(arr);
