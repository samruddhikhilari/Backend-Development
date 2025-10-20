const express = require('express')
 
require("dotenv").config();

const app = express()
const port = process.env.PORT || 5000

const data = [
  {
    "id": 27,
    "firstName": "Daniel",
    "email": "daniel.cook@x.dummyjson.com",
    "age": 41
  },
  {
    "id": 28,
    "firstName": "Lily",
    "email": "lily.lee@x.dummyjson.com",
    "age": 29
  },
  {
    "id": 29,
    "firstName": "Henry",
    "email": "henry.hill@x.dummyjson.com",
    "age": 38
  },
  {
    "id": 30,
    "firstName": "Addison",
    "email": "addison.wright@x.dummyjson.com",
    "age": 32
  }
]


app.get('/api/users', (req, res) => {
  res.send(data);
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
