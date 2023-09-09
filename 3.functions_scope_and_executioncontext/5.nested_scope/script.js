function first(){
    const x = 1;
    function second(){
        const y = 2;
        console.log(x + y);  // we can access parent function in child function
    }
    second();
    //console.log(y);  // we can't access child function in parent function
}
first();