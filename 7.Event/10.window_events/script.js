// document.querySelector('h1').textContent = 'About window events';
// because we have use java script before loading the page

// window.onload = function () {
//     document.querySelector('h1').textContent = 'About window events';
// };

window.addEventListener('load', () => {
    // document.querySelector('h1').textContent = 'About window events'
    console.log('Page was loaded');
});

window.addEventListener('DOMContentLoaded', () => {
    // document.querySelector('h1').innerText = 'About window events';
    console.log('DOM was loaded');
});

console.log('Run me');

document.querySelector('h1').innerText = 'About window events';

window.addEventListener('resize', () => {
document.querySelector('h1').innerText = `Resized to ${window.innerWidth} X ${window.innerHeight}`;
});

window.addEventListener('scroll', () => {
    console.log(`Scrolled: ${window.scrollX} X ${window.scrollY}`);
});

window.addEventListener('focus', () => {
    document.querySelector('p').style.color = 'blue'
});

window.addEventListener('blur', () => {
    document.querySelector('p').style.color = 'black'
});