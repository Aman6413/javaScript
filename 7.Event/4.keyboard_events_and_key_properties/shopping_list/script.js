const itemInput = document.querySelector('#item-form');

// function onKeyPress(e){
//     console.log('keypress');
// }

// function onKeyUp(e){
//     console.log('keyup');
// }

function onKeyDown(e){
    console.log('keydown');
    
    //key

    console.log(e.key);
    if(e.key === 'Enter'){
        alert('You Presses Enter');
    }

    //keyCode - every key has a code

    if(e.keyCode === 13){
        alert('You Presses Enter');
    }

    //code

    console.log(e.code);
    if(e.code === 'Digit1'){
        console.log('You Pressed One');
    }

    if(e.repeat){
        console.log('You are holding' + e.key);
    }

    console.log('Shift: ' + e.shiftKey);
    console.log('Control: ' + e.ctrlKey);
    console.log('Alt: ' + e.altKey);

    if(e.shiftKey && e.key === 'K'){
        console.log('You hit shift + k');
    }
}

// itemInput.addEventListener('keypress', onKeyPress);
// itemInput.addEventListener('keyup', onKeyUp); // releases a key
itemInput.addEventListener('keydown', onKeyDown); // presses a key