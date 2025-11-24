const posts = [
    {title: 'Post one', body: 'This is post one'},
    {title: 'Post two', body: 'This is post two'}
];

function createPost(post){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let error = true;

            if(!error){
                posts.push(post);
                resolve();
            }else{
                reject('Error: Something went wrong')
            }
        }, 1000);
    });
}

function getPosts(){
    setTimeout(() => {
        posts.forEach(post => {
            const div = document.createElement('div');
            div.innerHTML = `${post.title} - ${post.body}`;
            document.querySelector('#posts').appendChild(div);
        });
    },1000);
}

function showError(error){
    const h2 = document.createElement('h2');
    h2.innerHTML = `${error}`;
    document.getElementById('posts').appendChild(h2);
}

createPost({title: 'Post three', body: 'This is post three'})
.then(getPosts)
.catch(showError);