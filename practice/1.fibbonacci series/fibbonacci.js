function fibonacciSeries(n) {
    
    let fibonacciSeriesArray = [];

    for (let i = 0; i < n; i++) {
        if (i == 0 || i == 1) fibonacciSeriesArray.push(i);
        else fibonacciSeriesArray.push(fibonacciSeriesArray[i-1] + (fibonacciSeriesArray[i-2]));
    }

    return fibonacciSeriesArray;
}

console.log(fibonacciSeries(10))