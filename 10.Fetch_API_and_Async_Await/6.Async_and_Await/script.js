const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve({Name: 'Aman', Age: 19});
    }, 1000);
});

// promise.then(data => console.log(data));

async function getPromise(){
    const res = await promise;
    console.log(res);
}

getPromise();

async function getUser(){
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await res.json();

    console.log(data);
}

getUser();

const getPosts = async() => {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await res.json();

    console.log(data);
}

getPosts();