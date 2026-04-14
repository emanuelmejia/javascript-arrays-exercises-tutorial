let theBools = [0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];

// Your code here
let newArray = theBools.map(function(item) {
	// Your code here
    let wk = '';
    if (item === 1){
		wk = 'wiki'
	} else {
		wk = 'woko'
	}
	return wk
});

console.log(newArray);