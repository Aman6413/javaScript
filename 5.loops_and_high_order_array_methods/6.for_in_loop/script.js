const colorObj = {
    c1:'red',
    c2:'green',
    c3:'black'
};
for(const co in colorObj){
    console.log(co, colorObj[co]);
}


const colorArr = ['red', 'green', 'black'];
for(const ca in colorArr){
     console.log(ca, colorArr[ca]);
}