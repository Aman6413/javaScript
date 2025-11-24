class App{
    constructor(){
        this.serverName = 'local host';

        document.querySelector('button')
        .addEventListener('click', this.getServerName.bind(this));
    }

    getServerName(){
        console.log(this.serverName);
    }
}

const app = new App();