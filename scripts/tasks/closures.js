function taskCollector(){
    let logs=[];
    let timer=null;

    function flush(logs){
        if(logs.length===0)
            return;
        const batch=[...logs]
        clearTimeout(timer)
        timer=null;
        console.log("requests send")
    }

    return function track(event){
        logs.push({event})
        if(logs.length===1)
        const timer=setTimeout(flush,5000)

        if(logs.length===10){
            flush()
        }
    }

}

const track=taskCollector()

// a closure is a function that binds its local and lexical environment of its parent and parent's parent.
// the reference of its parent's lexical environment is maintained even when the parent function has finished executing and removed
// from call stack.