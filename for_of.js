let str = "Hello World";
let count = 0;
for(let ch of str.toLowerCase()){
    if(ch === 'a'|| ch=== 'e'|| ch === 'i'|| ch==='o'|| ch=== 'u'    ){
        count++;
    }
}
console.log("Number of vowels =", count);