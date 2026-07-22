import {useEffect, useState} from "react"
import axios from "axios"
import api from "./api"
import "./interceptor"

function createAnalyticsTracker(){
    const events=[];
    let timer=null;
    let isFlushing=false;
   async function flush(){
     if (isFlushing || events.length === 0) return;
        const batch=[...events]
        events.length=0
        clearTimeout(timer)
       isFlushing=true
       timer=null
        try{const response=await fetch("http://localhost:3001/api/batch-execute", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(batch)
});}finally{
            isFlushing=false
        }
    }
    return function track(event){
        events.push(event)
        if(events.length===1)
        timer=setTimeout(flush,5000)

        if(events.length===3){
            flush()
        }
    }
}
const track=createAnalyticsTracker()
function handleClick(eventName){
    track(eventName)

}

export default function About(){
    useEffect(()=>{
api.get("/profile")
api.get("/cart")
    api.get("/orders")

    },[])
    return(
        <>
        <h1>About Page</h1>
        <div>
            <div>
                <button onClick={()=>handleClick("GET_ORDER")}>order</button>
                <button onClick={()=>handleClick("GET_PROFILE")}>profile</button>
                <button onClick={()=>handleClick("GET_CART")}>cart</button>
                {/* <button onClick={()=>handleClick("http://localhost:3001/api/orders")}>order2</button>
                <button onClick={()=>handleClick("http://localhost:3001/api/profile")}>profile 2</button>
                <button onClick={()=>handleClick("http://localhost:3001/api/cart")}>cart2</button> */}
            </div>
        </div>
        </>
    )
}