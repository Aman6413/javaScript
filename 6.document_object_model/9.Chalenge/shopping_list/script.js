// to add the list item
// 1. using simple method
function createListItem(item){
    const li = document.createElement('li');
    li.innerText = `${item}`;

    const button = document.createElement('button');
    button.className = 'remove-item btn-link text-red';
    li.appendChild(button);

    const i = document.createElement('i');
    i.className = 'fa-solid fa-xmark';
    button.appendChild(i);

    document.querySelector('ul').appendChild(li);
}
createListItem('eggs');


// 2. using innerHTML

function createNewListItem(item){
    const li = document.createElement('li');
    li.innerHTML = `${item}
    <button class="remove-item btn-link text-red">
        <i class="fa-solid fa-xmark"></i>
    </button>`
    document.querySelector('ul').appendChild(li);
}
createNewListItem('cheese');

// 3. using multiple functions


function createLI(item){
    const li = document.createElement('li');
    li.innerText = `${item}`;

    const button = createButton('remove-item btn-link text-red');

    li.appendChild(button);

    document.querySelector('ul').appendChild(li);
}
createListItem('Banana');

function createButton(classes){

    const button = document.createElement('button');
    button.className = 'class';

    const icon = createIcon('fa-solid fa-xmark');
    button.appendChild(i);

    return button;
}

function createIcon(classes){

    const i = document.createElement('i');
    i.className = 'class';
    return icon ;
}