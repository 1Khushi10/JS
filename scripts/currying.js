// function add(a,b){
//     console.log(a+b)
// }
// add(5)

function add(a){
    return function (b){
        return a+b
    }
}
console.log(add(2)(3))