const date = new Date();
console.log(date);

const hour = date.getHours();
console.log(hour);

//else-if

if(hour<12){
    console.log('good morning');
}else if(hour==12){
    console.log('good noon');
}else if(hour<=18){
    console.log('good afternoon');
}else{
    console.log('good night');
}

//nesting

if(hour<12){
    console.log('good morning');
    if(hour==6){
        console.log('wake up');
    }
}else if(hour==12){
    console.log('good noon');
}else if(hour<=18){
    console.log('good afternoon');
}else{
    console.log('good night');
    if(hour>=20){
        console.log('zzzzzz');
    }
}


if(hour>8 && hour<16){    // and operator
    console.log('work time');
}

if(hour==6 || hour==20){   // or operator
    console.log('brush');
}