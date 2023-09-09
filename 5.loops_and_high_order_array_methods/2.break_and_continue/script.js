// break

for(let i = 1; i<=6; i++){
    if(i===5){
        console.log('breaking...');
        break;
    }
    console.log(i);
}


// continue

for(let j=10; j>=1; j--){
    if(j===6){
        console.log('skipping 6...');
        continue;
    }
    console.log(j);
}