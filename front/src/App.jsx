import React, { useEffect, useState } from 'react'
import axios from "axios";

const App = () => {

  const [info, setData] = useState([]);
  useEffect(()=>{
    axios.get("/api/users")
    .then((resp)=>{
        console.log(resp.data)
        setData(resp.data);
    })
  },[])

  return (
    <div>
      <h1>working</h1>
      {
        info.map((arr, index)=>{
          return (
            <div key={index} >
              <h3>id : {arr.id}</h3>
              <h3>first name :{arr.firstName}</h3>
              <h3>email : {arr.email}</h3>
              <h3>age : {arr.age}</h3>
              <br />]
            </div>
          )
        })
      }
    </div>
  )
}

export default App
