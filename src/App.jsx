import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function App() {
 let [userData,setdata]=useState([])

  useEffect(()=>{
    axios.get("https://react-deploytwo-app-2.onrender.com/myData").then((res)=>{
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
              <h3>Products</h3>
              <h4>name:{cv.name}</h4>
              <h4>price:{cv.price}</h4>
            </div>
          })
        }
      </div>
    </div>
  )
}
