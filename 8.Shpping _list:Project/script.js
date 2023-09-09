const itemForm = document.getElementById('item-form');
const itemInput = document.getElementById('item-input');
const itemList = document.getElementById('item-list');

function addItem(e){
    e.preventDefault();
 
    const newItem = itemInput.value;
    
    //validate input
    if(newItem === ''){
        alert('Please add item');
        return;
    }

    //create list item
    const li = document.createElement('li');
    li.innerText = newItem;
    itemList.appendChild(li);

    const button = document.createElement('button');
    button.className = 'remove-item btn-link text-red'
    li.appendChild(button);

    const icon = document.createElement('i');
    icon.classList = 'fa-solid fa-xmark'
    button.appendChild(icon);

}

//event listener
itemForm.addEventListener('submit', addItem);