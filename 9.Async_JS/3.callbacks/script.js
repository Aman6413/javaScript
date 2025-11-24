// function toggle(e){
//     e.target.classList.toggle('danger');
// }

// document.querySelector('button').addEventListener('click', toggle);

const posts = [
    {title: 'Post one', body: 'This is post one'},
    {title: 'Post two', body: 'This is post two'}
];

function createPost(post, cb){
    setTimeout(() => {
        posts.push(post);
        cb();
    }, 2000);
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

// createPost({title: 'Post three', body: 'This is post three'});
// Post three will not display because it is not known that how much will it take to execute the createPost() function.

createPost({title: 'Post three', body: 'This is post three'}, getPosts);