//1. Create a constructor to crete a 'Player' object with a name.
//2. Player should have a 'name' as well as 'lvl' set to 1 by default and 'points' set 0 by default.
//3. Create a method on the prototype called 'gainXp' that takes in a number from 1-10 and adds it to the players 'points'. If the current 'points' are >= 10 then add 1 to the 'lvl' and decrement the points by 10.
//4. Create another prototype method called 'describe' that displays the players stats (name, lvl, points).


function Player(name, lvl = 1, points = 0){
    this.name = name;
    this.lvl = lvl;
    this.points = points;
}

Player.prototype.gainXp = function(xp){
    this.points += xp;

    if(this.points < 10){
        return;
    }else{
        this.lvl++;
        this.points -= 10;
    }
};

Player.prototype.describe = function(){
     return (`${this.name} is level ${this.lvl} with ${this.points} experience points`);
}

const player1 = new Player('Aman');
const player2 = new Player('Chirag');

player1.gainXp(5);
player2.gainXp(7);
player1.gainXp(3);
player2.gainXp(2);
player1.gainXp(8);
player2.gainXp(4);

console.log(player1.describe());
console.log(player2.describe());