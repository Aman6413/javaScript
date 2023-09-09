function removeClearBtn(){
    document.querySelector('#clear').remove();
}
// removeClearBtn();


function removeFirstItem(){
    const ul = document.querySelector('ul');
    
    const li = document.querySelector('li:first-child');

    ul.removeChild(li);
}
// removeFirstItem();


function removeItem(itemIndex){
    const li = document.querySelectorAll('li');
    
    li[itemIndex - 1].remove();
}
// removeItem(1);


function removeItem2(itemIndex){
    const ul = document.querySelector('ul');

    const li = document.querySelector(`li:nth-child(${itemIndex})`);

    ul.removeChild(li);
}
// removeItem2(2);


function removeItem3(itemIndex){
    const ul = document.querySelector('ul');
    
    const li = document.querySelectorAll('li')[itemIndex - 1];

    ul.removeChild(li);
}
removeItem3(1);