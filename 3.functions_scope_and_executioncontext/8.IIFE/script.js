// const user = 'chirag'; // because user is already defined at otherscript.js file

(function(){
    const user = 'chirag';
    console.log(user);
    const hello = () => console.log('hello from iife');
    hello();
})();

(function(name){
    console.log('hello ' + name);
})('kohli');

