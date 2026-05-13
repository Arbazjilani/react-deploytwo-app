import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function App() {
 let [userData,setdata]=useState([])

  useEffect(()=>{
    axios.get("http://localhost:3000/myData").then((res)=>{
            setdata(res.data);
            
    }).catch((err)=>{
      console.log(err)
    })

  },[])
  return (
    <div>
      <h1>Lets learn Deployment</h1>
      <div >
        {
          userData.map((cv)=>{
            return <div key={cv.id}>
              <h1>name{cv.name}</h1>
              <h1>name{cv.price}</h1>
            </div>
          })
        }
      </div>
    </div>
  )
}
