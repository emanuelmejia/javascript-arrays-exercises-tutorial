function sumTheElements(theArray) {
	let total = 0;
	// Your code here
	for(let i in theArray){
		total = total + theArray[i]
	}
	return total;
}
