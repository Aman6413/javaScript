const form = document.getElementById('item-form');

function onSubmit(e){
    e.preventDefault();

    const itemInput = document.getElementById('item-input').value;
    const priorityInput = document.getElementById('priority-input').value;

    if(itemInput  === '' || priorityInput === '0'){
        alert('fill the boxes');
        return;
    }     

    console.log(itemInput, priorityInput);
}

function onSubmit2(e){
    const formData = new FormData(form);

    // const item = formData.get('item');
    // const priority = formData.get('priority');

    const entries = formData.entries();

    for(let entry of entries){
        console.log(entry[1]);
    }
}

form.addEventListener('submit', onSubmit);
// form.addEventListener('submit', onSubmit2);