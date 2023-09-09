const div = document.createElement('div');

div.className = 'my-element';
div.id = 'my-element';
div.setAttribute('title', 'hello');

// div.innerText = 'Hello World';
const text = document.createTextNode('Hello World');
div.appendChild(text);

// document.body.appendChild(div); // at the bottom of the page
document.querySelector('ul').appendChild(div); // at the bottom of the list

console.log(div);