
// todo :- Creating Object using (.) Operator (or) Direct literals 

let car = {
    Name:'BMW',
    color:'Blue',
    model:2025,
    milage:9.5,
};

// console.log(car)   //{Name: 'BMW', color: 'Blue', model: 2025, milage: 9.5}
// console.log(car.Name); //BMW

//! Modifing the object

//*Adding Value
car.regno = 'ka 05 ab 1234'
// console.log(car)
//{Name: 'BMW', color: 'Blue', model: 2025, milage: 9.5, regno: 'ka 05 ab 1234'}

//* Updating Value
car.color='white'
// console.log(car)
//{Name: 'BMW', color: 'white', model: 2025, milage: 9.5, regno: 'ka 05 ab 1234'}

//* Deleting the value
delete car.regno
// console.log(car)
// {Name: 'BMW', color: 'white', model: 2025, milage: 9.5}




// todo:-  Creating Object using new Keyword

let person = new Object()

// * Adding Value
person.fname=('Dinga')
person.lname=('Raja')
// console.log(person)
// {fname: 'Dinga', lname: 'Raja'}

// * updating value
person.lname=('Rani')
// console.log(person)
// {fname: 'Dinga', lname: 'Rani'}

//*Deleting value
delete person.lname
// console.log(person)
// {fname: 'Dinga'}




// todo:- object using Constructor

function Employe (empno , ename , sal , job , loc ){
    this.eno=empno,
    this.name=ename,
    this.salary=sal,
    this.Job=job,
    this.location=loc
}

// let emp = new Employe(1001,'allen',12000,'Sales','Bangalore')
// console.log(emp)
// Employe {eno: 1001, name: 'allen', salary: 12000, Job: 'Sales', location: 'Bangalore'}