const jokeBtn = document.querySelector("#joke-btn");
const jokeEl = document.querySelector("#joke");

function generateJoke(){
    const xhr = new XMLHttpRequest();

    xhr.open('GET', 'http://api.chucknorris.io/jokes/random');

    xhr.onreadystatechange = function(){
        if(this.readyState === 4 && this.status === 200){
            jokeEl.innerHTML = JSON.parse(this.responseText).value;
        }else{
            jokeEl.innerHTML = 'Something went wrong';
        }
    }

    xhr.send();
}

jokeBtn.addEventListener("click", generateJoke);
document.addEventListener('DOMContentLoaded', generateJoke);