let mix = [42, true, "towel", [2,1], 'hello', 34.4, {"name": "juan"}];
let types = []
// Your code here

for(let i in mix)
{
	types[i] = typeof(mix[i])
}

console.log(types)