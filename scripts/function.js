
var x=1

b()
c()
console.log(x)
function b(){
   var x=10
    console.log(x)
}

function c(){
  var x=100
    console.log(x)
}

// Every function has its own separate isolated execution context which has its own local memory.
// If we do not provide var,const,let befor x then it will modify global x. 