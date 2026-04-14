// Your code here
function lyricsGenerator(arr){
    let lyric = '';
    let count = 0;
    for (let num of arr){
        if (num === 0){
            count = 0;
            lyric = lyric + 'Boom ';
        }else{
            count += 1
            lyric = lyric + 'Drop the bass ';
            if (count === 3){
                lyric = lyric + '!!!Break the bass!!! ';
            }
        }
    }
    return lyric
}

// Don't change anything below this line
console.log(lyricsGenerator([0,0,1,1,0,0,0]))
console.log(lyricsGenerator([0,0,1,1,1,0,0,0]))
console.log(lyricsGenerator([0,0,0]))
console.log(lyricsGenerator([1,0,1]))
console.log(lyricsGenerator([1,1,1]))
