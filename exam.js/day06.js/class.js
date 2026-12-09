// class : template untuk membuat object

// const { useCallback } = require("react");

// const { use } = require("react");
class user{
    username = '';
    email = '';
    addres = '';

    constructor(username, email){
        this.username = username;
        this.email = email;
    }

    addAdrres(newaddres){
        this.addres = newaddres
    }

    greeting(){
        console.log('Hello, User!');
    }
};

const user1 = new user('defryan', 'defryan@gmial.com');
const user2 = new user('immanuel', 'imm@gmial.com');
console.log(user1);
console.log(user2);
user1.addAdrres('bogor');
console.log(user1)





// encapsulation
class BankAccount{
    fullName = ' ';
    #balance = 0;

    constructor(fullName, initbalance){
        this.fullName = fullName;
        this.#balance = initbalance;
        Object.freeze(this);
    }

    set updateBalance(newBalance){
        if(newBalance <= 0) return

        this.#balance += newBalance;
    }


    get readBalance(){
        return this.#balance
    }
};

const user01 = new BankAccount('M Defryan', 1000000);
// user01.balance = -999;
user01.updateBalance = 500000;
console.log(user01.readBalance)
console.log(user01); 






class product {
    constructor(name, price, category, discont){
        this.name = name;
        this.price = price;
        this.category = category;
        this.discont = discont;
    }
}

class FoodAndBeverage{
    constructor(name, price, wight,category,discont){
        super(name, price,category,discont, )
    
        this.wight = wight
    }
}

class fashion{
    material =' ';
    size = 0;
    type = ' ';

    constructor(type, material, price, size,name,category,discont){
        super(name,price,category,discont)
        this.material = material;
        this.price = price;
        this.size = size
        this.type = type;
    }
}






















