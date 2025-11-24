// document.getElementById()

// console.log(document.getElementById('app-title'));
// console.log(document.getElementById('app-title').id);
// console.log(document.getElementById('app-title').className);
// console.log(document.getElementById('app-title').getAttribute('id'));

// set attribute

// document.getElementById('app-title').id = 'hi-title';
// document.getElementById('hi-title').title = 'shopping';
// document.getElementById('hi-title').setAttribute('hello', 'hi');

// get/change content

// let title = document.getElementById('hi-title');

// console.log(title.textContent);
// title.textContent = 'items list';
// title.innerText = 'list of shopping'; 
// title.innerHTML = '<strong>Shopping List</strong>';

// change style

// title.style.color = 'red';
// title.style.backgroundColor = 'yellow';
// title.style.padding = '10px';
// title.style.borderRadius = '10px';

// document.querySelector

// console.log(document.querySelector('h1'));
// console.log(document.querySelector('#hi-title'));
// console.log(document.querySelector('.container'));
// console.log(document.querySelector('input[type="text"]'));
// console.log(document.querySelector('li:nth-child(4)').innerText);

// const secondItem = document.querySelector('li:nth-child(4)');

// secondItem.innerText = 'juice'; 
// secondItem.style.color = 'red';

// use these methods to other elements

// const list = document.querySelector('ul');
// console.log(list);

// const firstItem = list.querySelector('li');
// firstItem.style.color = 'red';