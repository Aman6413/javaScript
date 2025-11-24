const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        let error = false;

        if(error){
            resolve({name: 'Aman', age: 19});   
        }else{
            reject('Error: Something went wrong');
        }
    }, 1000);
});

promise
.then((user) => {
    console.log(user);
    return user.name;
})
.then((name) => {
    console.log(name);
    return name.length;
})
.then((length) => {
    console.log(length);
}).catch((error) => {
    console.log(error);
})
.then(() => {
    console.log('This will not run');
});