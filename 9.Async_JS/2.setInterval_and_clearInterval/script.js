// const intervalId = setInterval(display, 2000, 'hello');

// function display(a){
//     console.log(a, Date.now());
// }

let intervalId;

function startChange(){
    intervalId = setInterval(changeColor, 2000);
}

function changeColor(){
    if(document.body.style.backgroundColor !== 'black'){
        document.body.style.backgroundColor = 'black';
        document.body.style.color = 'white';
    }else{
        document.body.style.backgroundColor = 'white';
        document.body.style.color = 'black';
    }
}

function stopChange(){
    clearInterval(intervalId);
}

document.getElementById('stop').addEventListener('click', stopChange);
document.getElementById('start').addEventListener('click', startChange);