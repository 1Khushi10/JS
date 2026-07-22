let counter=0

function getData(){
    console.log("Fetching Data...",counter++)
}

const debounce=function(fn,delay){
    let timer;
    let args;
    return function (){
        // timer is cleared if another event fires before the completion of previous timer
clearTimeout(timer)
//new timer has started for new event
timer=setTimeout(()=>{
    fn.apply(this,args)
},delay)
    }
    
}

const search=debounce(getData,300)
// const search=()=>{
//     var timer;
//     let args;
//     clearTimeout(timer)
//     timer=setTimeout(()=>{
//         getData.apply(this,args)
//     },300)
// }



// debouncing is used when we want to execute an event if it has been completed and end result is important.
// instead of making calls on firing of evry event we make call when there is a certain pause between two events.
// ex- search function