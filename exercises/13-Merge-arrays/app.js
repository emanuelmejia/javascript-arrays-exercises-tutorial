let chunkOne = [ 'Lebron', 'Aaliyah', 'Diamond', 'Dominique', 'Aliyah', 'Jazmin', 'Darnell' ];
let chunkTwo = [ 'Lucas', 'Jake', 'Scott', 'Amy', 'Molly', 'Hannah', 'Lucas' ];

const mergeArrays = (firstArray, secondArray) => {
    let newArray = []
    // Your code here
    for(let i in firstArray){
        newArray.push(firstArray[i])
    }
     for(let j in secondArray){
        newArray.push(secondArray[j])
    }

    return newArray
}

console.log(mergeArrays(chunkOne, chunkTwo));
