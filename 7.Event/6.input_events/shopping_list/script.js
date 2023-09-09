const itemInput = document.querySelector('#item-form');
const priorityInput = document.querySelector('#priority-input');
const checkbox = document.querySelector('#checkbox');
const heading = document.querySelector('h1');

function onInput(e){
    // heading.textContent = e.target.value;
}

function onCheckbox(e){
    const isChecked = e.target.checked;
    heading.textContent = isChecked ? 'Checked' : 'Not checked';
}

function onFocus(e){
    itemInput.style.outlineStyle = 'solid';
    itemInput.style.outlineWidth = '2px';
    itemInput.style.outlineColor = 'green';
}

function onBlur(e){
    itemInput.style.outlineStyle = 'none';
}

itemInput.addEventListener('input', onInput);
priorityInput.addEventListener('change', onInput);
checkbox.addEventListener('input', onCheckbox);
itemInput.addEventListener('focus', onFocus);
itemInput.addEventListener('blur', onBlur);