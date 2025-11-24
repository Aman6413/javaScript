class Wallet{
    #balance = 0;
    #transactions = [];    

    deposit(amt){
        this.#processDeposit(amt);
        this.#balance += amt;
    }

    withdraw(amt){
        if(amt > this.#balance){
            console.log('Not enough funds');
            return;
        }

        this.#processWithdraw(amt);
        this.#balance -= amt;
    }

    #processDeposit(amt){
        console.log(`Depositing ${amt}`);

        this.#transactions.push({
            type: 'deposit',
            amt
        });
    }

    #processWithdraw(amt){
        console.log(`Withdrawing ${amt}`);

        this.#transactions.push({
            type: 'withdraw',
            amt
        });
    }

    get balance(){
        return this.#balance;
    }

    get transactions(){
        return this.#transactions;
    }
}

const wallet = new Wallet();

wallet.deposit(1000);
wallet.withdraw(500);

console.log(wallet.balance);