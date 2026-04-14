let listOfNumbers = [4, 80, 85, 59, 37, 25, 5, 64, 66, 81, 20, 64, 41, 22, 76, 76, 55, 96, 2, 68];

// Your code here
function mergeTwoList(arr){
    let odd = []
    let even = []   
    for(let n in arr){
        if(arr[n] % 2 === 0){
            odd.push(arr[n])
        } else{
            even.push(arr[n])
        }
    }
    return even.concat(odd)
}  

console.log(mergeTwoList(listOfNumbers))