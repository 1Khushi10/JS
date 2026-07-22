// let a=10;

// {
//     let a=20;
//     console.log(a)

// }
// console.log(a)

//Illegal Shadowing- we cant shadow let or const using var as it will get out of its scope and will modify the outer variable.
// But we can do this in case of function as var is function scoped.

let a=10;
{
    var a=20
    console.log(a)
}
console.log(a)

// block level shadowing follows lexical scope