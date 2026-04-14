// Your code here
function matrixBuilder(dim){
    let mat = []
    for(let i = 0; i < dim ; i++){
        let row = []
        for(let j = 0; j < dim; j ++){
            binary = Math.random() < 0.5 ? 0 : 1;
            row[j] = binary
        }
        mat[i] = row
    }
    return mat
}

// Do not change anything from this line down
console.log(matrixBuilder(5))
