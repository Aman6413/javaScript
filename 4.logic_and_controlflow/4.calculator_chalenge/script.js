//Create a function called `calculator` that takes three parameters:
// `num1`, `num2` and `operator`. The operator can be `+`, `-`, `*` or `/`.
// The function should return the result of the calculation. If anything
// other than the four operators is passed in, the function
// should return an error message.


// function calculator(num1, num2, operator){
//     if(operator=='+'){
//         console.log(num1+num2);
//     }else if(operator=='-'){
//         console.log(num1-num2);
//     }else if(operator=='*'){
//         console.log(num1*num2);
//     }else if(operator=='/'){
//         console.log(num1/num2);
//     }else{
//         console.log('error');
//     }
// }
// calculator(2,3,'+');
// calculator(3,2,'-');
// calculator(2,3,'*');
// calculator(6,3,'/');

function calculator(num1, num2, operator){
    switch(operator){
       case operator='+':
        console.log(num1+num2);
        break;
        case operator='-':
            console.log(num1-num2);
            break;
            case operator='*':
                console.log(num1*num2);
                break;
                case operator='/':
                    console.log(num1/num2);
                    break;
                    default:
                    console.log('error');
    }
}
calculator(2,3,'+');
calculator(3,2,'-');
calculator(2,3,'*');
calculator(6,3,'/');