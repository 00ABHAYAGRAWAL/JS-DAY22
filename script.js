////////

// Encapsulation

class BankAccount {
    #balance;
    constructor(initialBalance) {
        this.#balance = initialBalance;
    }

    deposit(amount) {
        if(amount > 0) {
            this.#balance += amount;

            console.log(` Deposited : ${amount} and new Balance : ${this.#balance}`);
        } else {
            console.log("Deposited Amount must be positive");
            
        }
    }

withdraw(amount){
    if(amount > 0 && amount <= this.#balance){
        this.#balance -= amount;
        console.log(`withdraw = ${amount} and New Balance : ${this.#balance} `);
    }

    else{
        console.log("invalid withdraw");
        
    }
}

 getBalance(){
    return this.#balance;
 }
}
const myAccount = new BankAccount(120);
myAccount.deposit(50);
myAccount.withdraw(20);
console.log(myAccount.getBalance());

// Inheritance 

class Animal{
    constructor(name){
        this.name = name;
    }
 speak(){
    console.log(`${this.name} makes noise`);
    
 }
}

class Dog extends Animal{
    constructor(name, breed){
        super(name)
        this.breed = breed;
    }
    speak(){
        console.log(`${this.name} barks`);
        
    }
    fetch(){
        console.log(`${this.name} fetchs the ball`);
        
    }
}

let myDog = new Dog("Buddy", "Golden Retriver");
myDog.speak()
myDog.fetch();