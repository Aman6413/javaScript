const d = new Date();
console.log(d);

const days = d.getDay();
console.log(days);

const hour = d.getHours();
console.log(hour);

switch(days){
    case 0:
        console.log('sunday');
        break;
    case 1:
        console.log('monday');
        break;
    case 2:
        console.log('tuesday');
        break;
    case 3:
        console.log('wednesday');
        break;
    default:
        console.log('hi');        
}


switch(true){
    case hour<12:
        console.log('morning');
        break;
        case hour==12:
            console.log('noon');
            break;
            default:
                console.log('afternoon or night');
}