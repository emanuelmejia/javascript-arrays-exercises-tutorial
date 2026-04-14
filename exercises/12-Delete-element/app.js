let people = ['juan','ana','michelle','daniella','stefany','lucy','barak', 'emilio'];

// Your code below
function deletePerson(undesirable) {
	// Your code here
    let newTeam = people.filter((p) => p != undesirable)
	return newTeam;
}



console.log(deletePerson('daniella'));
console.log(deletePerson('juan'));
console.log(deletePerson('emilio'));
