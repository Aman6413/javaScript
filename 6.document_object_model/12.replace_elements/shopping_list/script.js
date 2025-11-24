// function replaceFirstItem() {
//     const firstItem = document.querySelector('li:first-child');

//     const li = document.createElement('li');
//     li.innerHTML = `firstItem
//     <button class="remove-item btn-link text-red">
//         <i class="fa-solid fa-xmark"></i>
//     </button>`

//     firstItem.replaceWith(li);
// }
// replaceFirstItem();


// function replaceSecondItem() {
//     const secondItem = document.querySelector('li:nth-child(2)');

//     secondItem.outerHTML = `secondItem
//     <button class="remove-item btn-link text-red">
//         <i class="fa-solid fa-xmark"></i>
//     </button>`;
// }
// replaceSecondItem();


function replaceAllItems() {
    const lis = document.querySelectorAll('li');

    lis.forEach((item, index) => {
        item.outerHTML = '<li>replaceAll</li>';

//     //     if(index === 0){
//     //         item.innerHTML = 'replaceFirstItem';
//     //     }else{
//     //         item.innerHTML = 'replaceAllItem';
//     //     }
    })

//     lis.forEach((item, index) => 
//     item.outerHTML = index === 1 ? '<li>replaceSecondItem</li>'
//     : '<li>replaceAll</li>')
}
replaceAllItems();


// function replaceChildElement() {
//     const header = document.querySelector('header');

//     const h1 = document.querySelector('header h1');

//     const h2 = document.createElement('h2');
//     h2.textContent = 'Shopping Items';

//     header.replaceChild(h2, h1);
// }
// replaceChildElement();