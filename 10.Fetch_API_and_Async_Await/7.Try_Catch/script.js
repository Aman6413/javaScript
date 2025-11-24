// try{
//     console.log(x);
// }catch(error){
//     console.log(error);
// }

function dbl(number){
    if(isNaN(number)){
        throw new Error(number + ' is not a number');
    }

    return number * 2;
}

try{
    const x = dbl('hi');
    console.log(x);
}catch(error){
    console.log(error);
}