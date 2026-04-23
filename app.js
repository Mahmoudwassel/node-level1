const express = require('express')
const app = express()
const port = 3000


// هنا عشان اعرض كلمات وعباراة علي طول
// app.get('/' , (req , res)=>{
//     res.send("<h1> hello world ~~~~~++!!!</h1>")
// })


// عشان اعرض صفحة بقي
app.get('/' , (req , res)=>{
    res.sendFile('./views/home.html' , {root: __dirname})// i use the (rote) to show html page
})
app.listen(port , ()=>{
    console.log(`http://localhost:${port}/`)
})