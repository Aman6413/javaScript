function factorial(num) {
    let f = 1;

    if(num === 0 || num === 1) {     
        return f;
    }else {
        for(let i = num; i >= 1; i--) {
            f = f * i;
        };
        return f;
    }
}
console.log(factorial(4));