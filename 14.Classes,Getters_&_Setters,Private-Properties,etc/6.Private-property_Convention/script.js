class Wallet{
    constructor(){
        this._balance = 0;// _ stand for private but it doesn't prevent them from accessing.
        this._transactions = [];
    }

    deposit(amt){
        this._processDeposit(amt);
        this._balance += amt;
    }

    withdraw(amt){
        if(amt > this._balance){
            console.log('Not enough funds');
            return;
        }

        this._processWithdraw(amt);
        this._balance -= amt;
    }

    _processDeposit(amt){
        console.log(`Depositing ${amt}`);

        this._transactions.push({
            type: 'deposit',
            amt
        });
    }

    _processWithdraw(amt){
        console.log(`Withdrawing ${amt}`);

        this._transactions.push({
            type: 'withdraw',
            amt
        });
    }

    get balance(){
        return this._balance;
    }

    get transactions(){
        return this._transactions;
    }
}

const wallet = new Wallet();

wallet.deposit(1000);
wallet.withdraw(500);

console.log(wallet.balance);
console.log(wallet.transactions);