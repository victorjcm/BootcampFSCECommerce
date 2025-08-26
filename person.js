class Person{
    constructor(name){
        this.name = name;
    }
    sayMyName(){
        return `my name is ${this.name}! e eu como pipoca`;
    }
}

module.exports={
    Person,
};