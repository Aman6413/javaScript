// setTimeout(() => {
//     console.log('hello');
// }, 2000);

// console.log('Hi');

// setTimeout(changeText, 2000);

function changeText(){
    document.querySelector('h1').textContent = 'Hello from callback';
}

const timerId = setTimeout(changeText, 2000);

document.querySelector("#cancel").addEventListener('click', () => {
    console.log(timerId);
    clearTimeout(timerId);
    console.log('Time Cancelled');
});