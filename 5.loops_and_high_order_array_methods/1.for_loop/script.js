// for ([initialExpression]; [conditionExpression]; [incrementExpression])
 // statement ;

 // initialExpression - initializes a variable/counter
 // conditionExpression - condition that the loop will
 // continue to run as long as it is met or until the condition is false
 // incrementExpression - usually increment the variable
 // statement - code that will be executed each time the 
 // loop is run. To execute a 'block' of code, use the '{}' syntax.


//  for(let i = 0; i <= 10; i++){
//     if(i===6){
//         console.log('6 is my lucky no');
//     }else{
//          console.log('number' + i);
//     }
   
//  }

// nesting

// for(let i = 1; i <= 10; i++){
//     console.log('Number '+i);
//     for(let j = 1; j <= 10; j++){
//         console.log(`${i} * ${j} = ${i*j}`);
//     }
// }


// loop through an array

const names = ['aman', 'chirag', 'kohli', 'dhoni'];

for(let i = 0; i < names.length; i++){
    if(i===2){
        console.log('kohli is the best');
    }else{
    console.log(names[i]);
    }
}