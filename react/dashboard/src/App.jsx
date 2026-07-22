import { useEffect, useState} from 'react'
import { Routes, Route,Link } from "react-router-dom";
import './App.css'
import About from './About/page';

function App() {
  const [tab,setTab]=useState("")
useEffect(()=>{
  const controller= new AbortController()
  async function callServer(){

    const response=await fetch("http://localhost:3001/api/get-access-token",{credentials:"include"})
    const data1=await response.json()
    localStorage.setItem("token",data1.token)
    console.log(localStorage.getItem("token"))
let data
try{
  if(tab==="active"){

  data=await fetch("http://localhost:3001/api/get-orders",{
signal:controller.signal
  })
}
else if(tab==="history"){
  data=await fetch("https://dummyjson.com/carts",{
signal:controller.signal
  })
}else{
  data=await fetch("https://dummyjson.com/products?limit=10",{
signal:controller.signal
  })
}
  const response=await data.json()
console.log(response)

}catch(error){
  if(error.name==="AbortError"){
    alert("Previous request aborted")
    return;
  }
  alert("Some error occured")
}
  }
  callServer()
  return ()=>controller.abort()
},[tab])

  return (
    <>
    <div>
      <div>
        <button onClick={()=>setTab("active")}><h3>Active Orders</h3></button>
        <button onClick={()=>setTab("history")}><h3>Order History</h3></button>
      </div>
    </div>
  <div>
    
  </div>
  <div>
    <div>
      <Routes>
         <Route path="/" element={<h1>Home Page</h1>} />
      <Route path="/about" element={<About />}></Route>
</Routes>
 <Link to="/about">
        Go to About
      </Link>
      </div>
    </div>
     
    </>
  )
}

export default App
