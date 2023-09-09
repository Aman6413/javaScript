const clearBtn = document.querySelector('#clear');

// function onClear(){
//     alert('clear item');
// }

// using event listener

// clearBtn.onclick = () => alert('clear item');
// clearBtn.onclick = () => console.log('clear item');
// only console work when we use alert and console both

// addEventListener()

// clearBtn.addEventListener('click', () => alert('clear item'));

// clearBtn.addEventListener('click', () => console.log('clear item'));
// runs both but alert runs first because it is a blocked function

// clearBtn.addEventListener('click', onClear);

// setInterval(() => clearBtn.removeEventListener('click', onClear), 5000);
// after 5s clearBtn will not be clicked

// setTimeout(() => clearBtn.click(), 5000);
// after 5s automatically button will be clicked


// function clearAllItems(){
//     const lis = document.querySelectorAll('li');

//     lis.forEach(item => 
//         item.remove()   
//     );
// }
// clearBtn.addEventListener('click', clearAllItems);


// clearBtn.onclick = () =>{
//     const listItem = document.querySelector('ul');

//     listItem.innerHTML = '';
// }


// clearBtn.addEventListener('click', () => {
//     const ul = document.querySelector('ul');

//     ul.removeChild(lis);
// }
// )
