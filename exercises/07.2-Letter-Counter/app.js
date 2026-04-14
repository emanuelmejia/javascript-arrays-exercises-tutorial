let par = "Lorem ipsum dolor sit amet consectetur adipiscing elit Curabitur eget bibendum turpis Curabitur scelerisque eros ultricies venenatis mi at tempor nisl Integer tincidunt accumsan cursus"
let counts = {};

// Your code here
for(let i in par){
    let value = par[i].toLowerCase();
    if(value == " ") continue;

    if(counts[value] == undefined) {
        counts[value] = 1;
    } 
    else {
        counts[value] = counts[value] + 1;
    }
}

console.log(counts);
