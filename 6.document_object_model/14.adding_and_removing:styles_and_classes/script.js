const text = document.querySelector('p');
const itemList = document.querySelector('.item-list');
const items = document.querySelectorAll('li');

document.querySelector('button').onclick = run;

function run(){
    // className
    // console.log(itemList.className);
    // text.className = 'card dark';

    // classList
    console.log(itemList.classList); // DOMTokenList[]

    // itemList.classList.forEach(c => console.log(c));

    // text.classList.add('dark');
    // text.classList.remove('card');

    // text.classList.toggle('hidden');
    // text.classList.replace('card', 'dark');

    // change style
    // itemList.style .lineHeight = '3';
    
    items.forEach((item, index) => {
        item.style.color = 'red';

        if(index === 2){
            item.style.color = 'blue';
        }
    });
}