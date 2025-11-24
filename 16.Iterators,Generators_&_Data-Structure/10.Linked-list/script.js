// const node1 = {
//     value: 100
// };

// const node2 = {
//     value: 200
// };

// const node3 = {
//     value: 300
// };

// node1.next = node2;
// node2.next = node3;
// node3.next = null;

// console.log(node1, node2, node3);

class Node{
    constructor(value){
        this._value = value;
        this.next = null;
    }
}

class LinkedList{
    constructor(){
        this._head = null;
        this._length = 0;
    }

    //Insert first node(head)
    insertFirst(value){
        const newNode = new Node(value);

        newNode.next = this._head;
        this._head = newNode;
        this._length++;
    }

    //Insert last node(tail)
    insertLast(value){
        const newNode = new Node(value);

        let curr = this._head;
        while(curr.next){
            curr = curr.next;
        }

        curr.next = newNode;
        this._length++;
    }

    //Insert at index
    insertAt(value, index){
        if(index > this._length){
            return;
        }

        if(index === 0){
            this.insertFirst(value);
            return;
        }

        if(index === this._length - 1){
            this.insertLast(value);
            return;
        }

        const newNode = new Node(value);

        let curr, prev;
        curr = this._head;

        let count = 0;

        while(count < index){
            prev = curr;
            curr = curr.next;
            count++;
        }

        newNode.next = curr;
        prev.next = newNode;
        this._length++;
    }

    //Get at index
    getAt(index){
        let curr = this._head;
        let count = 0;
        while(curr){
            if(count === index){
                console.log(curr._value);
            }

            count++;
            curr = curr.next;
        }

        return null;
    }

    //Remove at index
    removeAt(index){
        if(index > this._length){
            return;
        }

        let curr = this._head;
        let prev;
        let count = 0;

        if(index === 0){
            this._head = curr.next;
        }else{
            while(count < index){
                count++;
                prev = curr;
                curr = curr.next;
            }

            prev.next = curr.next;
        }

        this._length--;
    }

    //Print list data
    printListData(){
        let tmp = this._head;
        let list = '';

        while(tmp){
            list += tmp._value + ' ';
            tmp = tmp.next;
        }

        console.log(list);
    }

    //Clear data
    clearListData(){
        this._head = null;
        this._length = 0;
    }
}

const list = new LinkedList();

list.insertFirst(100);
list.insertFirst(200);
list.insertFirst(300);

list.insertLast(50);

list.insertAt(150, 2);
list.insertAt(250, 1);
list.insertAt(350, 0);
list.insertAt(25, 7);

list.removeAt(2);
list.removeAt(2);
list.removeAt(5);

// list.clearListData();

list.printListData();

list.getAt(0);
list.getAt(7);
list.getAt(5);