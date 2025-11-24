// // querySelectorAll()

// const listItems = document.querySelectorAll('li');
// console.log(listItems[1].innerText); // Nodelist can access high order array methods while html collection can't

// // style.color is applied on element not on NodeList

// listItems[1].style.color = 'red';

// listItems.forEach((item, index)=>{
//     item.style.color = 'blue';

//     if(index === 1){
//         item.remove();
//     }

//     if(index === 0){
//         item.innerHTML = `Orange Juice
//         <button class="remove-item btn-link text-red">
//             <i class="fa-solid fa-xmark"></i>
//         </button>`
//     } // use template literals to add button also
// });

// const listItems2 = document.getElementsByClassName('items');
// console.log(listItems2);

// // as it is a html collection therefore we can't use 
// //high order array methods directly , therefore we have
// // to convert it into array by using .from

// const listItemsArray = Array.from(listItems2);

// listItemsArray.forEach(item => 
//     console.log(item.innerText)    
// );

// const listItems3 = document.getElementsByTagName('li');
// console.log(listItems3);

// // it is also a html collection 