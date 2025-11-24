
function logginUser(user){
    return `the user ${user.name} is logged in with id ${user.id}`;
}
const user = {
    name :'aman',
    id : 123
};
console.log(logginUser(user));